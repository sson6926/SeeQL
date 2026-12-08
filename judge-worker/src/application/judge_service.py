import logging
from typing import Protocol

from prometheus_client import Counter

from domain.comparator import ResultComparator
from domain.enums import JobKind, JudgeStatus, Verdict
from domain.errors import (
    QueryRuntimeError,
    QuerySyntaxError,
    QueryTimeoutError,
    ResultLimitError,
    SandboxError,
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

JUDGE_OUTCOMES = Counter(
    "seeql_worker_judge_outcomes", "Outcomes per judge attempt", ("kind", "dialect", "outcome")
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
        labels = (job.kind.value.lower(), job.dialect.value.lower())
        try:
            result = self._judge(job, job.test_cases)
        except Exception as error:
            outcome = "sandbox_error" if isinstance(error, SandboxError) else "system_error"
            JUDGE_OUTCOMES.labels(*labels, outcome).inc()
            logger.exception(
                "Judge job failed submissionId=%s", job.submission_id
            )
            return self._error_result(job, len(job.test_cases))
        JUDGE_OUTCOMES.labels(*labels, result.verdict.value.lower() if result.verdict else "none").inc()
        return result

    def _judge(self, job: JudgeJob, test_cases: list[JudgeTestCase]) -> JudgeResult:
        user_sql = self._storage.get_text(job.sql_query_key)
        solution_sql = self._storage.get_text(job.solution_query_key)
        schema_sql = self._storage.get_text(job.schema_key)

        sandbox = self._sandbox_manager.create(job.submission_id)
        try:
            self._sandbox_manager.apply_schema(sandbox, schema_sql)
            return self._judge_cases(job, test_cases, sandbox, solution_sql, user_sql)
        finally:
            self._sandbox_manager.drop(sandbox)

    def _judge_cases(
        self,
        job: JudgeJob,
        test_cases: list[JudgeTestCase],
        sandbox: Sandbox,
        solution_sql: str,
        user_sql: str,
    ) -> JudgeResult:
        case_results: list[CaseResult] = []
        passed_cases = 0
        execution_time_ms = 0

        for test_case in test_cases:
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

        verdict = self._aggregate_verdict(case_results, passed_cases, len(test_cases))
        error_message = next(
            (case.error_message for case in case_results if case.error_message is not None),
            None,
        )
        result = JudgeResult(
            submission_id=job.submission_id,
            status=JudgeStatus.COMPLETED,
            verdict=verdict,
            passed_count=passed_cases,
            total_count=len(test_cases),
            execution_time_ms=execution_time_ms,
            error_message=error_message,
            cases=case_results if job.kind is JobKind.RUN else None,
        )
        result_size = len(result.model_dump_json(by_alias=True).encode())
        if job.kind is JobKind.RUN and result_size > self._max_run_result_bytes:
            return JudgeResult(
                submission_id=job.submission_id,
                status=JudgeStatus.COMPLETED,
                verdict=Verdict.OUTPUT_LIMIT_EXCEEDED,
                passed_count=passed_cases,
                total_count=len(test_cases),
                execution_time_ms=execution_time_ms,
                cases=[],
            )
        return result

    def _execute_solution(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ExecutionResult:
        try:
            return self._executor.execute(sandbox, sql, timeout_ms)
        except (QuerySyntaxError, QueryTimeoutError, QueryRuntimeError) as error:
            raise RuntimeError("Reference solution execution failed") from error

    def _execute_user(
        self,
        sandbox: Sandbox,
        test_case: JudgeTestCase,
        sql: str,
        timeout_ms: int,
        expected: ExecutionResult,
    ) -> CaseResult:
        mappings: list[tuple[type[Exception], Verdict]] = [
            (ResultLimitError, Verdict.OUTPUT_LIMIT_EXCEEDED),
            (QuerySyntaxError, Verdict.RUNTIME_ERROR),
            (QueryTimeoutError, Verdict.TIME_LIMIT_EXCEEDED),
            (QueryRuntimeError, Verdict.RUNTIME_ERROR),
        ]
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
        except tuple(error for error, _ in mappings) as error:
            verdict = next(
                verdict for error_type, verdict in mappings if isinstance(error, error_type)
            )
            return CaseResult(
                test_case_id=test_case.id,
                verdict=verdict,
                execution_time_ms=0,
                expected_output=expected.result_set,
                error_message=str(error) if verdict is Verdict.RUNTIME_ERROR else None,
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

    @staticmethod
    def _error_result(job: JudgeJob, total_cases: int) -> JudgeResult:
        return JudgeResult(
            submission_id=job.submission_id,
            status=JudgeStatus.FAILED,
            verdict=None,
            passed_count=0,
            total_count=total_cases,
            execution_time_ms=0,
            error_message=None,
        )
