import pytest
from pydantic import ValidationError

from domain.enums import JobKind, JudgeStatus
from domain.models import JudgeJob, JudgeResult, ResultSet

JOB = {
    "submissionId": 8801,
    "kind": "RUN",
    "dialect": "MYSQL",
    "questionType": "QUERY",
    "sqlQueryKey": "judge/runs/x/query.sql",
    "solutionQueryKey": "judge/runs/x/solution.sql",
    "schemaKey": "judge/runs/x/schema.sql",
    "testCases": [{"id": 101, "seedDataKey": None}],
    "timeLimitMs": 2000,
}


def test_job_parses_wire_contract() -> None:
    job = JudgeJob.model_validate(JOB)
    assert job.kind is JobKind.RUN
    assert job.test_cases[0].seed_data_key is None
    assert job.model_dump(mode="json", by_alias=True)["sqlQueryKey"] == JOB["sqlQueryKey"]


def test_job_rejects_duplicate_case_ids() -> None:
    with pytest.raises(ValidationError, match="unique"):
        JudgeJob.model_validate({**JOB, "testCases": [JOB["testCases"][0]] * 2})


def test_job_rejects_extra_legacy_fields() -> None:
    with pytest.raises(ValidationError, match="extra"):
        JudgeJob.model_validate({**JOB, "jobId": "legacy"})


def test_result_set_requires_rectangular_rows() -> None:
    with pytest.raises(ValidationError, match="column count"):
        ResultSet(columns=["one"], rows=[[1, 2]])


def test_failed_result_cannot_expose_details() -> None:
    with pytest.raises(ValidationError, match="FAILED"):
        JudgeResult(
            submission_id=8801,
            status=JudgeStatus.FAILED,
            verdict=None,
            passed_count=0,
            total_count=1,
            execution_time_ms=0,
            error_message="internal",
        )


def test_completed_result_requires_verdict() -> None:
    with pytest.raises(ValidationError, match="verdict"):
        JudgeResult(
            submission_id=8801,
            status=JudgeStatus.COMPLETED,
            verdict=None,
            passed_count=0,
            total_count=1,
            execution_time_ms=0,
        )
