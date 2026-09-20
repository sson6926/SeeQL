import json
from unittest.mock import AsyncMock, Mock

import pytest

from seeql_judge.domain.enums import JobKind, JudgeStatus, Verdict
from seeql_judge.domain.models import JudgeResult
from seeql_judge.infrastructure.messaging.rabbitmq import JudgeJobConsumer


def job_body() -> bytes:
    return json.dumps(
        {
            "jobId": "8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
            "submissionId": 8801,
            "kind": "SUBMIT",
            "questionType": "QUERY",
            "queryKey": "query.sql",
            "solutionKey": "solution.sql",
            "schemaKey": "schema.sql",
            "testCases": [{"id": 1, "name": "case", "seedKey": "seed.sql", "sample": False}],
            "timeLimitMs": 1000,
        }
    ).encode()


def result() -> JudgeResult:
    return JudgeResult(
        job_id="8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
        submission_id=8801,
        kind=JobKind.SUBMIT,
        status=JudgeStatus.DONE,
        verdict=Verdict.ACCEPTED,
        passed_cases=1,
        total_cases=1,
        execution_time_ms=1,
    )


def message(body: bytes, headers: dict[str, object] | None = None) -> Mock:
    incoming = Mock()
    incoming.body = body
    incoming.headers = headers or {}
    incoming.message_id = "message-id"
    incoming.correlation_id = None
    incoming.content_type = "application/json"
    incoming.content_encoding = "utf-8"
    incoming.type = "JudgeJob"
    incoming.ack = AsyncMock()
    incoming.reject = AsyncMock()
    return incoming


def consumer(
    handler: AsyncMock, publisher: AsyncMock, retry_exchange: AsyncMock, max_retries: int = 3
) -> JudgeJobConsumer:
    return JudgeJobConsumer(handler, publisher, retry_exchange, "jobs", max_retries)


@pytest.mark.asyncio
async def test_result_is_confirmed_before_ack() -> None:
    order: list[str] = []
    handler = AsyncMock(return_value=result())
    publisher = AsyncMock()
    publisher.publish.side_effect = lambda _: order.append("publish")
    incoming = message(job_body())
    incoming.ack.side_effect = lambda: order.append("ack")

    await consumer(handler, publisher, AsyncMock()).process(incoming)

    assert order == ["publish", "ack"]
    incoming.reject.assert_not_awaited()


@pytest.mark.asyncio
async def test_invalid_payload_is_dead_lettered() -> None:
    incoming = message(b"not-json")

    await consumer(AsyncMock(), AsyncMock(), AsyncMock()).process(incoming)

    incoming.reject.assert_awaited_once_with(requeue=False)
    incoming.ack.assert_not_awaited()


@pytest.mark.asyncio
async def test_failure_is_republished_with_finite_retry_header() -> None:
    handler = AsyncMock(return_value=result())
    publisher = AsyncMock()
    publisher.publish.side_effect = ConnectionError("down")
    retry_exchange = AsyncMock()
    incoming = message(job_body(), {"x-seeql-retry": 1})

    await consumer(handler, publisher, retry_exchange, max_retries=3).process(incoming)

    retried = retry_exchange.publish.await_args.args[0]
    assert retried.headers["x-seeql-retry"] == 2
    incoming.ack.assert_awaited_once()
    incoming.reject.assert_not_awaited()


@pytest.mark.asyncio
async def test_exhausted_failure_is_dead_lettered() -> None:
    handler = AsyncMock(return_value=result())
    publisher = AsyncMock()
    publisher.publish.side_effect = ConnectionError("down")
    incoming = message(job_body(), {"x-seeql-retry": 3})

    await consumer(handler, publisher, AsyncMock(), max_retries=3).process(incoming)

    incoming.reject.assert_awaited_once_with(requeue=False)
    incoming.ack.assert_not_awaited()


@pytest.mark.asyncio
async def test_retry_publish_failure_is_dead_lettered() -> None:
    handler = AsyncMock(return_value=result())
    publisher = AsyncMock()
    publisher.publish.side_effect = ConnectionError("result route down")
    retry_exchange = AsyncMock()
    retry_exchange.publish.side_effect = ConnectionError("retry route down")
    incoming = message(job_body())

    await consumer(handler, publisher, retry_exchange).process(incoming)

    incoming.reject.assert_awaited_once_with(requeue=False)
    incoming.ack.assert_not_awaited()
