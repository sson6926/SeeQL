import json
from unittest.mock import AsyncMock

import pytest
from aio_pika import DeliveryMode

from seeql_judge.domain.enums import JobKind, JudgeStatus, Verdict
from seeql_judge.domain.models import JudgeResult
from seeql_judge.infrastructure.messaging.rabbitmq import JudgeResultPublisher


@pytest.mark.asyncio
async def test_publish_sends_persistent_wire_contract() -> None:
    exchange = AsyncMock()
    publisher = JudgeResultPublisher(exchange, "judge.result")
    result = JudgeResult(
        job_id="8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
        submission_id=8801,
        kind=JobKind.SUBMIT,
        status=JudgeStatus.DONE,
        verdict=Verdict.ACCEPTED,
        passed_cases=2,
        total_cases=2,
        execution_time_ms=12,
    )

    await publisher.publish(result)

    message = exchange.publish.await_args.args[0]
    payload = json.loads(message.body)
    assert payload["jobId"] == str(result.job_id)
    assert payload["passedCases"] == 2
    assert payload["preview"] is None
    assert message.delivery_mode is DeliveryMode.PERSISTENT
    assert exchange.publish.await_args.kwargs == {
        "routing_key": "judge.result",
        "mandatory": True,
    }


@pytest.mark.asyncio
async def test_publish_failure_propagates() -> None:
    exchange = AsyncMock()
    exchange.publish.side_effect = ConnectionError("lost")
    publisher = JudgeResultPublisher(exchange, "judge.result")
    result = JudgeResult(
        job_id="8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
        submission_id=8801,
        kind=JobKind.SUBMIT,
        status=JudgeStatus.DONE,
        verdict=Verdict.ACCEPTED,
        passed_cases=1,
        total_cases=1,
        execution_time_ms=1,
    )

    with pytest.raises(ConnectionError):
        await publisher.publish(result)
