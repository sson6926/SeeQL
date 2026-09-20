from datetime import UTC, datetime

import aio_pika
from aio_pika.abc import AbstractExchange

from seeql_judge.domain.models import JudgeResult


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
