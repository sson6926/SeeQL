import json
from unittest.mock import Mock

import pytest

from domain.enums import JobKind, JudgeStatus, Verdict
from domain.models import JudgeResult
from infrastructure.messaging.rabbitmq import JudgeResultPublisher


def make_result() -> JudgeResult:
    return JudgeResult(
        job_id="8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
        submission_id=8801,
        kind=JobKind.SUBMIT,
        status=JudgeStatus.DONE,
        verdict=Verdict.ACCEPTED,
        passed_cases=2,
        total_cases=2,
        execution_time_ms=12,
    )


def test_publish_sends_persistent_wire_contract() -> None:
    channel = Mock()
    publisher = JudgeResultPublisher(channel, "results", "judge.result")

    publisher.publish(make_result())

    arguments = channel.basic_publish.call_args.kwargs
    payload = json.loads(arguments["body"])
    assert payload["jobId"] == str(make_result().job_id)
    assert payload["passedCases"] == 2
    assert payload["preview"] is None
    assert arguments["exchange"] == "results"
    assert arguments["routing_key"] == "judge.result"
    assert arguments["mandatory"] is True
    assert arguments["properties"].delivery_mode == 2


def test_publish_failure_propagates() -> None:
    channel = Mock()
    channel.basic_publish.side_effect = ConnectionError("lost")
    publisher = JudgeResultPublisher(channel, "results", "judge.result")

    with pytest.raises(ConnectionError):
        publisher.publish(make_result())
