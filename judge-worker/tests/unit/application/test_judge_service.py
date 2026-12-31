from unittest.mock import Mock

import pytest

from application.judge_service import JudgeService
from domain.comparator import ResultComparator
from domain.enums import JudgeStatus, Verdict
from domain.errors import QuerySyntaxError, QueryTimeoutError, ResultLimitError
from domain.models import ExecutionResult, JudgeJob, ResultSet, Sandbox


def make_job(kind: str = "RUN") -> JudgeJob:
    return JudgeJob.model_validate({
        "submissionId": 8801,
        "kind": kind,
        "dialect": "MYSQL",
        "questionType": "QUERY",
        "sqlQueryKey": "query.sql",
        "solutionQueryKey": "solution.sql",
        "schemaKey": "schema.sql",
        "testCases": [
            {"id": 1, "seedDataKey": "seed-1.sql"},
            {"id": 2, "seedDataKey": None},
        ],
        "timeLimitMs": 1000,
    })


def execution(value: int, time_ms: int = 5) -> ExecutionResult:
    return ExecutionResult(
        result_set=ResultSet(columns=["answer"], rows=[[value]]), execution_time_ms=time_ms
    )


def build_service(*executor_results: object) -> tuple[JudgeService, Mock, Mock, Mock]:
    storage = Mock()
    storage.get_text.side_effect = lambda key: {
        "query.sql": "SELECT user", "solution.sql": "SELECT solution",
        "schema.sql": "CREATE TABLE data (n INT)", "seed-1.sql": "INSERT sample",
    }[key]
    sandbox = Mock()
    sandbox.create.return_value = Sandbox("db", "runner", "password", "loader", "password")
    executor = Mock()
    executor.execute.side_effect = list(executor_results)
    return JudgeService(storage, sandbox, executor, ResultComparator()), storage, sandbox, executor


def test_run_returns_cases_and_supports_empty_seed() -> None:
    service, storage, sandbox, executor = build_service(
        execution(1), execution(1, 10), execution(2), execution(3, 20)
    )
    result = service.judge(make_job("RUN"))
    assert result.status is JudgeStatus.COMPLETED
    assert result.verdict is Verdict.WRONG_ANSWER
    assert result.total_count == 2
    assert result.execution_time_ms == 15
    assert result.cases is not None and len(result.cases) == 2
    storage.get_text.assert_any_call("seed-1.sql")
    assert sandbox.apply_seed.call_count == 1
    assert executor.execute.call_count == 4


def test_submit_hides_cases() -> None:
    service, _, sandbox, _ = build_service(execution(1), execution(1), execution(2), execution(3))
    result = service.judge(make_job("SUBMIT"))
    assert result.verdict is Verdict.WRONG_ANSWER
    assert result.passed_count == 1
    assert result.total_count == 2
    assert result.cases is None
    assert sandbox.truncate.call_count == 2


@pytest.mark.parametrize(("error", "verdict", "message"), [
    (QuerySyntaxError("raw syntax"), Verdict.RUNTIME_ERROR, "raw syntax"),
    (QueryTimeoutError("slow"), Verdict.TIME_LIMIT_EXCEEDED, None),
    (ResultLimitError("large"), Verdict.OUTPUT_LIMIT_EXCEEDED, None),
])
def test_user_errors_are_completed_verdicts(
    error: Exception, verdict: Verdict, message: str | None
) -> None:
    service, _, sandbox, _ = build_service(execution(1), error)
    payload = {
        **make_job("SUBMIT").model_dump(by_alias=True),
        "testCases": [{"id": 1, "seedDataKey": None}],
    }
    result = service.judge(JudgeJob.model_validate(payload))
    assert result.status is JudgeStatus.COMPLETED
    assert result.verdict is verdict
    assert result.error_message == message
    assert result.cases is None
    sandbox.drop.assert_called_once()


def test_run_case_keeps_raw_database_error() -> None:
    service, _, _, _ = build_service(execution(1), QuerySyntaxError("raw database error"))
    payload = {
        **make_job().model_dump(by_alias=True),
        "testCases": [{"id": 1, "seedDataKey": None}],
    }
    result = service.judge(JudgeJob.model_validate(payload))
    assert result.cases is not None
    assert result.cases[0].error_message == "raw database error"


def test_internal_failure_is_failed_without_details() -> None:
    service, _, sandbox, _ = build_service(QuerySyntaxError("broken solution"))
    result = service.judge(make_job())
    assert result.status is JudgeStatus.FAILED
    assert result.verdict is None
    assert result.error_message is None
    sandbox.drop.assert_called_once()


@pytest.mark.parametrize("kind", ["RUN", "SUBMIT"])
def test_hash_judge_executes_user_query_once_per_case(kind: str) -> None:
    service, storage, _, executor = build_service(execution(1), execution(3))
    by_key = storage.get_text.side_effect
    storage.get_text.side_effect = lambda key: (
        execution(1 if key == "expected-1" else 2).result_set.model_dump_json()
        if key.startswith("expected-") else by_key(key)
    )
    payload = make_job(kind).model_dump(by_alias=True, exclude={"solution_query_key"})
    payload["testCases"] = [
        {
            "id": case,
            "seedDataKey": "seed-1.sql" if case == 1 else None,
            "expectedHash": ResultComparator().fingerprint(execution(case).result_set),
            "expectedOutputKey": f"expected-{case}" if kind == "RUN" else None,
        }
        for case in (1, 2)
    ]
    result = service.judge(JudgeJob.model_validate(payload))
    assert result.verdict is Verdict.WRONG_ANSWER
    assert result.passed_count == 1
    assert executor.execute.call_count == 2
    assert all(call.args[1] == "SELECT user" for call in executor.execute.call_args_list)
    assert all(call.args[0] != "solution.sql" for call in storage.get_text.call_args_list)
    if kind == "RUN":
        assert result.cases is not None
        assert result.cases[1].expected_output == execution(2).result_set
    else:
        assert result.cases is None
        assert all(
            not call.args[0].startswith("expected-") for call in storage.get_text.call_args_list
        )
