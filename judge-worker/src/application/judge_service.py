import logging
from typing import Protocol

from application.judge_results import completed_result, failed_result
from domain.comparator import ResultComparator
from domain.enums import Verdict
from domain.errors import (
    QueryRuntimeError,
    QueryTimeoutError,
    ResultLimitError,
)
from domain.models import (
    CaseResult,
    ExecutionResult,
    JudgeJob,
    JudgeResult,
    JudgeTestCase,
)
from infrastructure.database.mysql_sandbox import Sandbox

logger = logging.getLogger(__name__)

_ERROR_VERDICTS = (
    (ResultLimitError, Verdict.OUTPUT_LIMIT_EXCEEDED),
    (QueryTimeoutError, Verdict.TIME_LIMIT_EXCEEDED),
    (QueryRuntimeError, Verdict.RUNTIME_ERROR),
)


class TextStore(Protocol):
    def get_text(self, key: str) -> str: ...


class SandboxManager(Protocol):
    def create(self, submission_id: int) -> Sandbox: ...

    def apply_schema(self, sandbox: Sandbox, sql: str) -> None: ...

    def truncate(self, sandbox: Sandbox) -> None: ...

    def apply_seed(self, sandbox: Sandbox, sql: str) -> None: ...

    def drop(self, sandbox: Sandbox) -> None: ...


class QueryExecutor(Protocol):
    def execute(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ExecutionResult: ...


class JudgeService:
    def __init__(
        self,
        storage: TextStore,
        sandbox_manager: SandboxManager,
        executor: QueryExecutor,
        comparator: ResultComparator,
        max_run_result_bytes: int = 512_000,
    ) -> None:
        self._storage = storage
        self._sandbox_manager = sandbox_manager
        self._executor = executor
        self._comparator = comparator
        self._max_run_result_bytes = max_run_result_bytes

    def judge(self, job: JudgeJob) -> JudgeResult:
        try:
            return self._judge(job)
        except Exception:
            logger.exception(
                "Judge job failed submissionId=%s", job.submission_id
            )
            return failed_result(job)

    def _judge(self, job: JudgeJob) -> JudgeResult:
        user_sql = self._storage.get_text(job.sql_query_key)
        solution_sql = self._storage.get_text(job.solution_query_key)
        schema_sql = self._storage.get_text(job.schema_key)

        sandbox = self._sandbox_manager.create(job.submission_id)
        try:
            self._sandbox_manager.apply_schema(sandbox, schema_sql)
            return self._judge_cases(job, sandbox, solution_sql, user_sql)
        finally:
            self._sandbox_manager.drop(sandbox)

    def _judge_cases(
        self,
        job: JudgeJob,
        sandbox: Sandbox,
        solution_sql: str,
        user_sql: str,
    ) -> JudgeResult:
        case_results: list[CaseResult] = []
        passed_cases = 0
        execution_time_ms = 0

        for test_case in job.test_cases:
            self._sandbox_manager.truncate(sandbox)
            if test_case.seed_data_key is not None:
                seed_sql = self._storage.get_text(test_case.seed_data_key)
                self._sandbox_manager.apply_seed(sandbox, seed_sql)

            expected = self._execute_solution(sandbox, solution_sql, job.time_limit_ms)
            case_result = self._execute_user(
                sandbox, test_case, user_sql, job.time_limit_ms, expected
            )
            case_results.append(case_result)
            execution_time_ms += case_result.execution_time_ms

            if case_result.verdict is Verdict.ACCEPTED:
                passed_cases += 1
            elif case_result.verdict is not Verdict.WRONG_ANSWER:
                break

        verdict = self._aggregate_verdict(case_results, passed_cases, len(job.test_cases))
        return completed_result(
            job, case_results, verdict, passed_cases, execution_time_ms,
            self._max_run_result_bytes,
        )

    def _execute_solution(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ExecutionResult:
        try:
            return self._executor.execute(sandbox, sql, timeout_ms)
        except (QueryTimeoutError, QueryRuntimeError) as error:
            raise RuntimeError("Reference solution execution failed") from error

    def _execute_user(
        self,
        sandbox: Sandbox,
        test_case: JudgeTestCase,
        sql: str,
        timeout_ms: int,
        expected: ExecutionResult,
    ) -> CaseResult:
        try:
            actual = self._executor.execute(sandbox, sql, timeout_ms)
            matched = self._comparator.compare(expected.result_set, actual.result_set)
            return CaseResult(
                test_case_id=test_case.id,
                verdict=Verdict.ACCEPTED if matched else Verdict.WRONG_ANSWER,
                execution_time_ms=actual.execution_time_ms,
                actual_output=actual.result_set,
                expected_output=expected.result_set,
            )
        except (QueryRuntimeError, QueryTimeoutError) as error:
            verdict = next(
                verdict for error_type, verdict in _ERROR_VERDICTS if isinstance(error, error_type)
            )
            return CaseResult(
                test_case_id=test_case.id,
                verdict=verdict,
                execution_time_ms=0,
                expected_output=expected.result_set,
                error_message=str(error) if verdict is Verdict.RUNTIME_ERROR else None,
                error_line=(
                    error.line
                    if isinstance(error, QueryRuntimeError) and verdict is Verdict.RUNTIME_ERROR
                    else None
                ),
            )

    @staticmethod
    def _aggregate_verdict(
        case_results: list[CaseResult], passed_cases: int, total_cases: int
    ) -> Verdict:
        priority = (
            Verdict.OUTPUT_LIMIT_EXCEEDED,
            Verdict.TIME_LIMIT_EXCEEDED,
            Verdict.RUNTIME_ERROR,
        )
        for verdict in priority:
            if any(result.verdict is verdict for result in case_results):
                return verdict
        if passed_cases == total_cases:
            return Verdict.ACCEPTED
        return Verdict.WRONG_ANSWER
