import json
from unittest.mock import Mock

from domain.enums import JobKind, JudgeStatus, Verdict
from domain.models import JudgeResult
from infrastructure.messaging.rabbitmq import JudgeJobConsumer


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


def delivery() -> Mock:
    method = Mock()
    method.delivery_tag = 42
    return method


def properties(headers: dict[str, object] | None = None) -> Mock:
    value = Mock()
    value.headers = headers or {}
    value.message_id = "message-id"
    value.correlation_id = None
    value.content_type = "application/json"
    value.content_encoding = "utf-8"
    value.type = "JudgeJob"
    return value


def consumer(
    channel: Mock, handler: Mock, publisher: Mock, max_retries: int = 3
) -> JudgeJobConsumer:
    return JudgeJobConsumer(channel, handler, publisher, "jobs", max_retries)


def test_result_is_confirmed_before_ack() -> None:
    order: list[str] = []
    channel = Mock()
    channel.basic_ack.side_effect = lambda **_: order.append("ack")
    handler = Mock(return_value=result())
    publisher = Mock()
    publisher.publish.side_effect = lambda _: order.append("publish")

    consumer(channel, handler, publisher).process(channel, delivery(), properties(), job_body())

    assert order == ["publish", "ack"]
    channel.basic_reject.assert_not_called()


def test_invalid_payload_is_dead_lettered() -> None:
    channel = Mock()

    consumer(channel, Mock(), Mock()).process(channel, delivery(), properties(), b"not-json")

    channel.basic_reject.assert_called_once_with(delivery_tag=42, requeue=False)
    channel.basic_ack.assert_not_called()


def test_failure_is_republished_with_finite_retry_header() -> None:
    channel = Mock()
    handler = Mock(return_value=result())
    publisher = Mock()
    publisher.publish.side_effect = ConnectionError("down")

    consumer(channel, handler, publisher).process(
        channel, delivery(), properties({"x-seeql-retry": 1}), job_body()
    )

    retried = channel.basic_publish.call_args.kwargs["properties"]
    assert retried.headers["x-seeql-retry"] == 2
    channel.basic_ack.assert_called_once_with(delivery_tag=42)
    channel.basic_reject.assert_not_called()


def test_exhausted_failure_is_dead_lettered() -> None:
    channel = Mock()
    handler = Mock(return_value=result())
    publisher = Mock()
    publisher.publish.side_effect = ConnectionError("down")

    consumer(channel, handler, publisher, max_retries=3).process(
        channel, delivery(), properties({"x-seeql-retry": 3}), job_body()
    )

    channel.basic_reject.assert_called_once_with(delivery_tag=42, requeue=False)
    channel.basic_ack.assert_not_called()


def test_retry_publish_failure_is_dead_lettered() -> None:
    channel = Mock()
    channel.basic_publish.side_effect = ConnectionError("retry route down")
    handler = Mock(return_value=result())
    publisher = Mock()
    publisher.publish.side_effect = ConnectionError("result route down")

    consumer(channel, handler, publisher).process(channel, delivery(), properties(), job_body())

    channel.basic_reject.assert_called_once_with(delivery_tag=42, requeue=False)
    channel.basic_ack.assert_not_called()
