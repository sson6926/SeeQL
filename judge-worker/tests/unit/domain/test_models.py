from uuid import UUID

import pytest
from pydantic import ValidationError

from seeql_judge.domain.enums import JobKind, JudgeStatus, Verdict
from seeql_judge.domain.models import JudgeJob, JudgeResult, ResultSet

JOB = {
    "jobId": "8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
    "submissionId": 8801,
    "kind": "RUN",
    "questionType": "QUERY",
    "queryKey": "submissions/8801/query.sql",
    "solutionKey": "problems/15/solution.sql",
    "schemaKey": "problems/15/schema.sql",
    "testCases": [
        {
            "id": 101,
            "name": "Sample 1",
            "seedKey": "problems/15/tests/101/seed.sql",
            "sample": True,
        }
    ],
    "timeLimitMs": 2000,
}


def test_job_parses_wire_contract() -> None:
    job = JudgeJob.model_validate(JOB)

    assert job.kind is JobKind.RUN
    assert job.test_cases[0].seed_key.endswith("seed.sql")
    assert job.model_dump(mode="json")["jobId"] == JOB["jobId"]


def test_run_requires_sample_case() -> None:
    payload = {**JOB, "testCases": [{**JOB["testCases"][0], "sample": False}]}

    with pytest.raises(ValidationError, match="sample"):
        JudgeJob.model_validate(payload)


def test_job_rejects_duplicate_case_ids() -> None:
    payload = {**JOB, "testCases": [JOB["testCases"][0], JOB["testCases"][0]]}

    with pytest.raises(ValidationError, match="unique"):
        JudgeJob.model_validate(payload)


def test_result_set_requires_rectangular_rows() -> None:
    with pytest.raises(ValidationError, match="column count"):
        ResultSet(columns=["one"], rows=[[1, 2]])


def test_submit_result_does_not_allow_preview() -> None:
    with pytest.raises(ValidationError, match="preview"):
        JudgeResult(
            job_id=UUID(JOB["jobId"]),
            submission_id=8801,
            kind=JobKind.SUBMIT,
            status=JudgeStatus.DONE,
            verdict=Verdict.ACCEPTED,
            passed_cases=1,
            total_cases=1,
            execution_time_ms=5,
            preview={"cases": []},
        )
