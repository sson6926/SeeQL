from unittest.mock import AsyncMock

import pytest

from seeql_judge.application.judge_service import JudgeService
from seeql_judge.domain.comparator import ResultComparator
from seeql_judge.domain.enums import JudgeStatus, Verdict
from seeql_judge.domain.errors import QuerySyntaxError, QueryTimeoutError
from seeql_judge.domain.models import ExecutionResult, JudgeJob, ResultSet
from seeql_judge.infrastructure.database.mysql_sandbox import Sandbox


def make_job(kind: str = "RUN") -> JudgeJob:
    return JudgeJob.model_validate(
        {
            "jobId": "8b3d1c7a-0d9f-4c8a-a96e-9df012345678",
            "submissionId": 8801,
            "kind": kind,
            "questionType": "QUERY",
            "queryKey": "query.sql",
            "solutionKey": "solution.sql",
            "schemaKey": "schema.sql",
            "testCases": [
                {"id": 1, "name": "sample", "seedKey": "seed-1.sql", "sample": True},
                {"id": 2, "name": "hidden", "seedKey": "seed-2.sql", "sample": False},
            ],
            "timeLimitMs": 1000,
        }
    )


def execution(value: int) -> ExecutionResult:
    return ExecutionResult(
        result_set=ResultSet(columns=["answer"], rows=[[value]]), execution_time_ms=5
    )


def build_service(
    *executor_results: object,
) -> tuple[JudgeService, AsyncMock, AsyncMock, AsyncMock]:
    storage = AsyncMock()
    storage.get_text.side_effect = lambda key: {
        "query.sql": "SELECT user",
        "solution.sql": "SELECT solution",
        "schema.sql": "CREATE TABLE data (n INT)",
        "seed-1.sql": "INSERT sample",
        "seed-2.sql": "INSERT hidden",
    }[key]
    sandbox_manager = AsyncMock()
    sandbox_manager.create.return_value = Sandbox("db", "runner", "password")
    executor = AsyncMock()
    executor.execute.side_effect = list(executor_results)
    service = JudgeService(storage, sandbox_manager, executor, ResultComparator())
    return service, storage, sandbox_manager, executor


@pytest.mark.asyncio
async def test_run_judges_samples_and_returns_preview() -> None:
    service, storage, sandbox, executor = build_service(execution(1), execution(1))

    result = await service.judge(make_job("RUN"))

    assert result.status is JudgeStatus.DONE
    assert result.verdict is Verdict.ACCEPTED
    assert result.total_cases == 1
    assert result.preview is not None
    assert result.preview.cases[0].expected_output is not None
    storage.get_text.assert_any_call("seed-1.sql")
    assert all(call.args[0] != "seed-2.sql" for call in storage.get_text.await_args_list)
    sandbox.apply_schema.assert_awaited_once()
    sandbox.drop.assert_awaited_once()
    assert executor.execute.await_count == 2


@pytest.mark.asyncio
async def test_submit_judges_all_cases_without_preview() -> None:
    service, _, sandbox, _ = build_service(execution(1), execution(1), execution(2), execution(3))

    result = await service.judge(make_job("SUBMIT"))

    assert result.verdict is Verdict.WRONG_ANSWER
    assert result.passed_cases == 1
    assert result.total_cases == 2
    assert result.preview is None
    assert sandbox.truncate.await_count == 2


@pytest.mark.asyncio
@pytest.mark.parametrize(
    ("error", "verdict"),
    [
        (QuerySyntaxError("syntax"), Verdict.COMPILE_ERROR),
        (QueryTimeoutError("slow"), Verdict.TIME_LIMIT),
    ],
)
async def test_user_errors_are_done_verdicts(error: Exception, verdict: Verdict) -> None:
    service, _, sandbox, _ = build_service(execution(1), error)

    result = await service.judge(make_job("SUBMIT"))

    assert result.status is JudgeStatus.DONE
    assert result.verdict is verdict
    assert result.preview is None
    sandbox.drop.assert_awaited_once()


@pytest.mark.asyncio
async def test_solution_failure_is_error_and_sandbox_is_dropped() -> None:
    service, _, sandbox, _ = build_service(QuerySyntaxError("broken solution"))

    result = await service.judge(make_job())

    assert result.status is JudgeStatus.ERROR
    assert result.verdict is None
    assert "solution" in (result.error_message or "").lower()
    sandbox.drop.assert_awaited_once()
