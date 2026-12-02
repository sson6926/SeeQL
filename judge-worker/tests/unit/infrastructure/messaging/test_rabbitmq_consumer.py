import json
from unittest.mock import Mock

from domain.enums import JudgeStatus, Verdict
from domain.models import JudgeResult
from infrastructure.messaging.rabbitmq import JudgeJobConsumer


def job_body() -> bytes:
    return json.dumps(
        {
            "submissionId": 8801,
            "kind": "SUBMIT",
            "dialect": "MYSQL",
            "questionType": "QUERY",
            "sqlQueryKey": "query.sql",
            "solutionQueryKey": "solution.sql",
            "schemaKey": "schema.sql",
            "testCases": [{"id": 1, "seedDataKey": "seed.sql"}],
            "timeLimitMs": 1000,
        }
    ).encode()


def result() -> JudgeResult:
    return JudgeResult(
        submission_id=8801,
        status=JudgeStatus.COMPLETED,
        verdict=Verdict.ACCEPTED,
        passed_count=1,
        total_count=1,
        execution_time_ms=1,
    )


def delivery() -> Mock:
    method = Mock()
    method.delivery_tag = 42
    method.routing_key = "submit"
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
    return JudgeJobConsumer(channel, handler, publisher, "judge.retry", max_retries)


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
        channel, delivery(), properties({"judge-attempt": 1}), job_body()
    )

    retried = channel.basic_publish.call_args.kwargs["properties"]
    assert retried.headers["judge-attempt"] == 2
    assert channel.basic_publish.call_args.kwargs["exchange"] == "judge.retry"
    assert channel.basic_publish.call_args.kwargs["routing_key"] == "submit"
    channel.basic_ack.assert_called_once_with(delivery_tag=42)
    channel.basic_reject.assert_not_called()


def test_exhausted_failure_is_dead_lettered() -> None:
    channel = Mock()
    handler = Mock(return_value=result())
    publisher = Mock()
    publisher.publish.side_effect = ConnectionError("down")

    consumer(channel, handler, publisher, max_retries=3).process(
        channel, delivery(), properties({"judge-attempt": 3}), job_body()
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
