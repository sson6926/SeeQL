import logging
import time
from collections.abc import Callable, Mapping
from typing import Any

import pika
from pydantic import ValidationError

from domain.models import JudgeJob, JudgeResult
from settings import Settings

logger = logging.getLogger(__name__)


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
            message_id=str(result.job_id),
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
        retry_routing_key: str,
        max_retries: int,
    ) -> None:
        self._channel = channel
        self._handler = handler
        self._publisher = publisher
        self._retry_routing_key = retry_routing_key
        self._max_retries = max_retries

    def process(self, channel: Any, method: Any, properties: Any, body: bytes) -> None:
        try:
            job = JudgeJob.model_validate_json(body)
        except (ValidationError, ValueError, TypeError):
            logger.warning("Rejecting invalid judge job messageId=%s", properties.message_id)
            channel.basic_reject(delivery_tag=method.delivery_tag, requeue=False)
            return

        try:
            result = self._handler(job)
            self._publisher.publish(result)
        except Exception:
            logger.exception(
                "Judge message processing failed jobId=%s submissionId=%s",
                job.job_id,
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

        headers["x-seeql-retry"] = retry_count + 1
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
                exchange="",
                routing_key=self._retry_routing_key,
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
        value = headers.get("x-seeql-retry", 0)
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

        channel.exchange_declare(
            exchange=self._settings.rabbitmq_result_exchange,
            exchange_type="direct",
            durable=True,
        )
        channel.exchange_declare(
            exchange=self._settings.rabbitmq_dead_letter_exchange,
            exchange_type="direct",
            durable=True,
        )
        channel.queue_declare(queue=self._settings.rabbitmq_dead_letter_queue, durable=True)
        channel.queue_bind(
            queue=self._settings.rabbitmq_dead_letter_queue,
            exchange=self._settings.rabbitmq_dead_letter_exchange,
            routing_key=self._settings.rabbitmq_dead_letter_routing_key,
        )
        channel.queue_declare(
            queue=self._settings.rabbitmq_job_queue,
            durable=True,
            arguments={
                "x-dead-letter-exchange": self._settings.rabbitmq_dead_letter_exchange,
                "x-dead-letter-routing-key": self._settings.rabbitmq_dead_letter_routing_key,
            },
        )

        consumer = JudgeJobConsumer(
            channel=channel,
            handler=self._handler,
            publisher=JudgeResultPublisher(
                channel,
                self._settings.rabbitmq_result_exchange,
                self._settings.rabbitmq_result_routing_key,
            ),
            retry_routing_key=self._settings.rabbitmq_job_queue,
            max_retries=self._settings.rabbitmq_max_retries,
        )
        channel.basic_consume(
            queue=self._settings.rabbitmq_job_queue,
            on_message_callback=consumer.process,
            auto_ack=False,
        )
        logger.info("Consuming judge jobs queue=%s", self._settings.rabbitmq_job_queue)
        channel.start_consuming()

    def stop(self) -> None:
        if self._connection is not None and self._connection.is_open and self._channel is not None:
            self._connection.add_callback_threadsafe(self._channel.stop_consuming)

    def close(self) -> None:
        if self._channel is not None and self._channel.is_open:
            self._channel.close()
        if self._connection is not None and self._connection.is_open:
            self._connection.close()
