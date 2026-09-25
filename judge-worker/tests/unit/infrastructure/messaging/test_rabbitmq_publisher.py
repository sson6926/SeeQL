import json
from unittest.mock import Mock

import pytest

from domain.enums import JudgeStatus, Verdict
from domain.models import JudgeResult
from infrastructure.messaging.rabbitmq import JudgeResultPublisher


def make_result() -> JudgeResult:
    return JudgeResult(
        submission_id=8801,
        status=JudgeStatus.COMPLETED,
        verdict=Verdict.ACCEPTED,
        passed_count=2,
        total_count=2,
        execution_time_ms=12,
    )


def test_publish_sends_persistent_wire_contract() -> None:
    channel = Mock()
    publisher = JudgeResultPublisher(channel, "judge.results", "result")

    publisher.publish(make_result())

    arguments = channel.basic_publish.call_args.kwargs
    payload = json.loads(arguments["body"])
    assert payload["submissionId"] == 8801
    assert payload["passedCount"] == 2
    assert payload["cases"] is None
    assert arguments["exchange"] == "judge.results"
    assert arguments["routing_key"] == "result"
    assert arguments["mandatory"] is True
    assert arguments["properties"].delivery_mode == 2


def test_publish_failure_propagates() -> None:
    channel = Mock()
    channel.basic_publish.side_effect = ConnectionError("lost")
    publisher = JudgeResultPublisher(channel, "judge.results", "result")

    with pytest.raises(ConnectionError):
        publisher.publish(make_result())
