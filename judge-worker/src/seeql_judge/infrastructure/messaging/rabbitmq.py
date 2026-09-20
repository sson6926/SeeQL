import asyncio
import logging
from collections.abc import Awaitable, Callable, Mapping
from datetime import UTC, datetime

import aio_pika
from aio_pika.abc import (
    AbstractChannel,
    AbstractExchange,
    AbstractIncomingMessage,
    AbstractQueue,
    AbstractRobustConnection,
)
from pydantic import ValidationError

from seeql_judge.domain.models import JudgeJob, JudgeResult
from seeql_judge.settings import Settings

logger = logging.getLogger(__name__)


class JudgeResultPublisher:
    def __init__(self, exchange: AbstractExchange, routing_key: str) -> None:
        self._exchange = exchange
        self._routing_key = routing_key

    async def publish(self, result: JudgeResult) -> None:
        message = aio_pika.Message(
            body=result.model_dump_json(by_alias=True).encode("utf-8"),
            content_type="application/json",
            content_encoding="utf-8",
            delivery_mode=aio_pika.DeliveryMode.PERSISTENT,
            message_id=str(result.job_id),
            timestamp=datetime.now(UTC),
            type="JudgeResult",
        )
        await self._exchange.publish(message, routing_key=self._routing_key, mandatory=True)


class JudgeJobConsumer:
    def __init__(
        self,
        handler: Callable[[JudgeJob], Awaitable[JudgeResult]],
        publisher: JudgeResultPublisher,
        retry_exchange: AbstractExchange,
        retry_routing_key: str,
        max_retries: int,
    ) -> None:
        self._handler = handler
        self._publisher = publisher
        self._retry_exchange = retry_exchange
        self._retry_routing_key = retry_routing_key
        self._max_retries = max_retries
        self._active = 0
        self._idle = asyncio.Event()
        self._idle.set()

    async def process(self, message: AbstractIncomingMessage) -> None:
        self._active += 1
        self._idle.clear()
        try:
            await self._process(message)
        finally:
            self._active -= 1
            if self._active == 0:
                self._idle.set()

    async def _process(self, message: AbstractIncomingMessage) -> None:
        try:
            job = JudgeJob.model_validate_json(message.body)
        except (ValidationError, ValueError, TypeError):
            logger.warning("Rejecting invalid judge job messageId=%s", message.message_id)
            await message.reject(requeue=False)
            return

        try:
            result = await self._handler(job)
            await self._publisher.publish(result)
        except Exception:
            logger.exception(
                "Judge message processing failed jobId=%s submissionId=%s",
                job.job_id,
                job.submission_id,
            )
            await self._retry_or_reject(message)
            return

        await message.ack()

    async def wait_idle(self) -> None:
        await self._idle.wait()

    async def _retry_or_reject(self, message: AbstractIncomingMessage) -> None:
        headers = dict(message.headers or {})
        retry_count = self._retry_count(headers)
        if retry_count >= self._max_retries:
            await message.reject(requeue=False)
            return

        headers["x-seeql-retry"] = retry_count + 1
        retry_message = aio_pika.Message(
            body=message.body,
            headers=headers,
            content_type=message.content_type or "application/json",
            content_encoding=message.content_encoding or "utf-8",
            delivery_mode=aio_pika.DeliveryMode.PERSISTENT,
            message_id=message.message_id,
            correlation_id=message.correlation_id,
            type=message.type,
        )
        try:
            await self._retry_exchange.publish(
                retry_message,
                routing_key=self._retry_routing_key,
                mandatory=True,
            )
        except Exception:
            logger.exception("Unable to republish judge job; sending it to the dead-letter queue")
            await message.reject(requeue=False)
            return
        await message.ack()

    @staticmethod
    def _retry_count(headers: Mapping[str, object]) -> int:
        value = headers.get("x-seeql-retry", 0)
        return value if isinstance(value, int) and value >= 0 else 0


class RabbitMQWorker:
    def __init__(
        self,
        settings: Settings,
        handler: Callable[[JudgeJob], Awaitable[JudgeResult]],
    ) -> None:
        self._settings = settings
        self._handler = handler
        self._connection: AbstractRobustConnection | None = None
        self._channel: AbstractChannel | None = None
        self._queue: AbstractQueue | None = None
        self._consumer_tag: str | None = None
        self._consumer: JudgeJobConsumer | None = None

    async def start(self) -> None:
        self._connection = await aio_pika.connect_robust(self._settings.rabbitmq_url)
        channel = await self._connection.channel(publisher_confirms=True)
        self._channel = channel
        await channel.set_qos(prefetch_count=self._settings.rabbitmq_prefetch)

        result_exchange = await channel.declare_exchange(
            self._settings.rabbitmq_result_exchange,
            aio_pika.ExchangeType.DIRECT,
            durable=True,
        )
        dead_exchange = await channel.declare_exchange(
            self._settings.rabbitmq_dead_letter_exchange,
            aio_pika.ExchangeType.DIRECT,
            durable=True,
        )
        dead_queue = await channel.declare_queue(
            self._settings.rabbitmq_dead_letter_queue, durable=True
        )
        await dead_queue.bind(
            dead_exchange,
            routing_key=self._settings.rabbitmq_dead_letter_routing_key,
        )
        self._queue = await channel.declare_queue(
            self._settings.rabbitmq_job_queue,
            durable=True,
            arguments={
                "x-dead-letter-exchange": self._settings.rabbitmq_dead_letter_exchange,
                "x-dead-letter-routing-key": self._settings.rabbitmq_dead_letter_routing_key,
            },
        )

        consumer = JudgeJobConsumer(
            handler=self._handler,
            publisher=JudgeResultPublisher(
                result_exchange, self._settings.rabbitmq_result_routing_key
            ),
            retry_exchange=channel.default_exchange,
            retry_routing_key=self._settings.rabbitmq_job_queue,
            max_retries=self._settings.rabbitmq_max_retries,
        )
        self._consumer = consumer
        self._consumer_tag = await self._queue.consume(consumer.process, no_ack=False)
        logger.info("Consuming judge jobs queue=%s", self._settings.rabbitmq_job_queue)

    async def close(self) -> None:
        if self._queue is not None and self._consumer_tag is not None:
            await self._queue.cancel(self._consumer_tag)
            self._consumer_tag = None
        if self._consumer is not None:
            await self._consumer.wait_idle()
        if self._channel is not None and not self._channel.is_closed:
            await self._channel.close()
        if self._connection is not None and not self._connection.is_closed:
            await self._connection.close()
