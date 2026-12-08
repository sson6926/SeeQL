import logging
import time
from collections.abc import Callable, Mapping
from typing import Any

import pika
from prometheus_client import Counter, Gauge, Histogram
from pydantic import ValidationError

from domain.models import JudgeJob, JudgeResult
from settings import Settings

logger = logging.getLogger(__name__)

JOBS_ACTIVE = Gauge("seeql_worker_jobs_active", "Judge attempts currently running", ("kind", "dialect"))
JUDGE_DURATION = Histogram(
    "seeql_worker_judge_duration_seconds",
    "Time spent judging one delivery",
    ("kind", "dialect"),
    buckets=(0.1, 0.5, 1, 3, 5, 10, 30, 60, 120, 300),
)
JOB_FAILURES = Counter(
    "seeql_worker_job_failures", "Judge delivery failures", ("kind", "dialect", "stage")
)


class JudgeResultPublisher:
    def __init__(self, channel: Any, exchange: str, routing_key: str) -> None:
        self._channel = channel
        self._exchange = exchange
        self._routing_key = routing_key

    def publish(self, result: JudgeResult) -> None:
        properties = pika.BasicProperties(
            content_type="application/json",
            content_encoding="utf-8",
            delivery_mode=2,
            message_id=str(result.submission_id),
            timestamp=int(time.time()),
            type="JudgeResult",
        )
        self._channel.basic_publish(
            exchange=self._exchange,
            routing_key=self._routing_key,
            body=result.model_dump_json(by_alias=True).encode("utf-8"),
            properties=properties,
            mandatory=True,
        )


class JudgeJobConsumer:
    def __init__(
        self,
        channel: Any,
        handler: Callable[[JudgeJob], JudgeResult],
        publisher: JudgeResultPublisher,
        retry_exchange: str,
        max_retries: int,
    ) -> None:
        self._channel = channel
        self._handler = handler
        self._publisher = publisher
        self._retry_exchange = retry_exchange
        self._max_retries = max_retries

    def process(self, channel: Any, method: Any, properties: Any, body: bytes) -> None:
        try:
            job = JudgeJob.model_validate_json(body)
        except (ValidationError, ValueError, TypeError):
            logger.warning("Rejecting invalid judge job messageId=%s", properties.message_id)
            channel.basic_reject(delivery_tag=method.delivery_tag, requeue=False)
            return

        labels = (job.kind.value.lower(), job.dialect.value.lower())
        stage = "judge"
        try:
            with JOBS_ACTIVE.labels(*labels).track_inprogress(), JUDGE_DURATION.labels(*labels).time():
                result = self._handler(job)
            stage = "result_publish"
            self._publisher.publish(result)
        except Exception:
            JOB_FAILURES.labels(*labels, stage).inc()
            logger.exception(
                "Judge message processing failed submissionId=%s",
                job.submission_id,
            )
            self._retry_or_reject(channel, method, properties, body)
            return

        channel.basic_ack(delivery_tag=method.delivery_tag)

    def _retry_or_reject(self, channel: Any, method: Any, properties: Any, body: bytes) -> None:
        headers = dict(properties.headers or {})
        retry_count = self._retry_count(headers)
        if retry_count >= self._max_retries:
            channel.basic_reject(delivery_tag=method.delivery_tag, requeue=False)
            return

        headers["judge-attempt"] = retry_count + 1
        retry_properties = pika.BasicProperties(
            headers=headers,
            content_type=properties.content_type or "application/json",
            content_encoding=properties.content_encoding or "utf-8",
            delivery_mode=2,
            message_id=properties.message_id,
            correlation_id=properties.correlation_id,
            type=properties.type,
        )
        try:
            self._channel.basic_publish(
                exchange=self._retry_exchange,
                routing_key=method.routing_key,
                body=body,
                properties=retry_properties,
                mandatory=True,
            )
        except Exception:
            logger.exception("Unable to republish judge job; sending it to the dead-letter queue")
            channel.basic_reject(delivery_tag=method.delivery_tag, requeue=False)
            return
        channel.basic_ack(delivery_tag=method.delivery_tag)

    @staticmethod
    def _retry_count(headers: Mapping[str, object]) -> int:
        value = headers.get("judge-attempt", 0)
        return value if isinstance(value, int) and value >= 0 else 0


class RabbitMQWorker:
    def __init__(
        self,
        settings: Settings,
        handler: Callable[[JudgeJob], JudgeResult],
    ) -> None:
        self._settings = settings
        self._handler = handler
        self._connection: Any | None = None
        self._channel: Any | None = None

    def run(self) -> None:
        self._connection = pika.BlockingConnection(pika.URLParameters(self._settings.rabbitmq_url))
        channel = self._connection.channel()
        self._channel = channel
        channel.confirm_delivery()
        channel.basic_qos(prefetch_count=self._settings.rabbitmq_prefetch)

        consumer = JudgeJobConsumer(
            channel=channel,
            handler=self._handler,
            publisher=JudgeResultPublisher(
                channel,
                self._settings.rabbitmq_result_exchange,
                self._settings.rabbitmq_result_routing_key,
            ),
            retry_exchange=self._settings.rabbitmq_retry_exchange,
            max_retries=self._settings.rabbitmq_max_retries,
        )
        for queue in (self._settings.rabbitmq_run_queue, self._settings.rabbitmq_submit_queue):
            channel.basic_consume(
                queue=queue,
                on_message_callback=consumer.process,
                auto_ack=False,
            )
        logger.info(
            "Consuming judge jobs queues=%s,%s",
            self._settings.rabbitmq_run_queue,
            self._settings.rabbitmq_submit_queue,
        )
        channel.start_consuming()

    def stop(self) -> None:
        if self._connection is not None and self._connection.is_open and self._channel is not None:
            self._connection.add_callback_threadsafe(self._channel.stop_consuming)

    def close(self) -> None:
        if self._channel is not None and self._channel.is_open:
            self._channel.close()
        if self._connection is not None and self._connection.is_open:
            self._connection.close()
