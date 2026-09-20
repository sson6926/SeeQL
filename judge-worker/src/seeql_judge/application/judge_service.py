import logging
from collections.abc import Awaitable
from typing import Protocol

from seeql_judge.domain.comparator import ResultComparator
from seeql_judge.domain.enums import JobKind, JudgeStatus, Verdict
from seeql_judge.domain.errors import (
    QueryRuntimeError,
    QuerySyntaxError,
    QueryTimeoutError,
)
from seeql_judge.domain.models import (
    CaseResult,
    ExecutionResult,
    JudgeJob,
    JudgeResult,
    RunPreview,
    TestCaseInput,
)
from seeql_judge.infrastructure.database.mysql_sandbox import Sandbox

logger = logging.getLogger(__name__)


class TextStore(Protocol):
    def get_text(self, key: str) -> Awaitable[str]: ...


class SandboxManager(Protocol):
    def create(self, submission_id: int) -> Awaitable[Sandbox]: ...

    def apply_schema(self, sandbox: Sandbox, sql: str) -> Awaitable[None]: ...

    def truncate(self, sandbox: Sandbox) -> Awaitable[None]: ...

    def apply_seed(self, sandbox: Sandbox, sql: str) -> Awaitable[None]: ...

    def drop(self, sandbox: Sandbox) -> Awaitable[None]: ...


class QueryExecutor(Protocol):
    def execute(
        self, sandbox: Sandbox, sql: str, timeout_ms: int
    ) -> Awaitable[ExecutionResult]: ...


class JudgeService:
    def __init__(
        self,
        storage: TextStore,
        sandbox_manager: SandboxManager,
        executor: QueryExecutor,
        comparator: ResultComparator,
    ) -> None:
        self._storage = storage
        self._sandbox_manager = sandbox_manager
        self._executor = executor
        self._comparator = comparator

    async def judge(self, job: JudgeJob) -> JudgeResult:
        test_cases = self._select_test_cases(job)
        try:
            return await self._judge(job, test_cases)
        except Exception as error:
            logger.exception(
                "Judge job failed jobId=%s submissionId=%s", job.job_id, job.submission_id
            )
            return self._error_result(job, len(test_cases), str(error) or type(error).__name__)

    def _select_test_cases(self, job: JudgeJob) -> list[TestCaseInput]:
        if job.kind is JobKind.RUN:
            return [case for case in job.test_cases if case.sample]
        return job.test_cases

    async def _judge(self, job: JudgeJob, test_cases: list[TestCaseInput]) -> JudgeResult:
        user_sql = await self._storage.get_text(job.query_key)
        solution_sql = await self._storage.get_text(job.solution_key)
        schema_sql = await self._storage.get_text(job.schema_key)

        sandbox = await self._sandbox_manager.create(job.submission_id)
        try:
            await self._sandbox_manager.apply_schema(sandbox, schema_sql)
            return await self._judge_cases(job, test_cases, sandbox, solution_sql, user_sql)
        finally:
            await self._sandbox_manager.drop(sandbox)

    async def _judge_cases(
        self,
        job: JudgeJob,
        test_cases: list[TestCaseInput],
        sandbox: Sandbox,
        solution_sql: str,
        user_sql: str,
    ) -> JudgeResult:
        case_results: list[CaseResult] = []
        passed_cases = 0
        execution_time_ms = 0

        for test_case in test_cases:
            await self._sandbox_manager.truncate(sandbox)
            seed_sql = await self._storage.get_text(test_case.seed_key)
            await self._sandbox_manager.apply_seed(sandbox, seed_sql)

            expected = await self._execute_solution(sandbox, solution_sql, job.time_limit_ms)
            case_result = await self._execute_user(
                sandbox, test_case, user_sql, job.time_limit_ms, expected
            )
            case_results.append(case_result)
            execution_time_ms += case_result.execution_time_ms

            if case_result.verdict is Verdict.ACCEPTED:
                passed_cases += 1
            elif case_result.verdict is not Verdict.WRONG_ANSWER:
                break

        verdict = self._aggregate_verdict(case_results, passed_cases, len(test_cases))
        preview = RunPreview(cases=case_results) if job.kind is JobKind.RUN else None
        return JudgeResult(
            job_id=job.job_id,
            submission_id=job.submission_id,
            kind=job.kind,
            status=JudgeStatus.DONE,
            verdict=verdict,
            passed_cases=passed_cases,
            total_cases=len(test_cases),
            execution_time_ms=execution_time_ms,
            preview=preview,
        )

    async def _execute_solution(
        self, sandbox: Sandbox, sql: str, timeout_ms: int
    ) -> ExecutionResult:
        try:
            return await self._executor.execute(sandbox, sql, timeout_ms)
        except (QuerySyntaxError, QueryTimeoutError, QueryRuntimeError) as error:
            raise RuntimeError("Reference solution execution failed") from error

    async def _execute_user(
        self,
        sandbox: Sandbox,
        test_case: TestCaseInput,
        sql: str,
        timeout_ms: int,
        expected: ExecutionResult,
    ) -> CaseResult:
        mappings: list[tuple[type[Exception], Verdict]] = [
            (QuerySyntaxError, Verdict.COMPILE_ERROR),
            (QueryTimeoutError, Verdict.TIME_LIMIT),
            (QueryRuntimeError, Verdict.RUNTIME_ERROR),
        ]
        try:
            actual = await self._executor.execute(sandbox, sql, timeout_ms)
            matched = self._comparator.compare(expected.result_set, actual.result_set)
            return CaseResult(
                test_case_id=test_case.id,
                name=test_case.name,
                verdict=Verdict.ACCEPTED if matched else Verdict.WRONG_ANSWER,
                execution_time_ms=actual.execution_time_ms,
                user_output=actual.result_set,
                expected_output=expected.result_set,
            )
        except tuple(error for error, _ in mappings) as error:
            verdict = next(
                verdict for error_type, verdict in mappings if isinstance(error, error_type)
            )
            return CaseResult(
                test_case_id=test_case.id,
                name=test_case.name,
                verdict=verdict,
                execution_time_ms=0,
                expected_output=expected.result_set,
                error_message=str(error),
            )

    @staticmethod
    def _aggregate_verdict(
        case_results: list[CaseResult], passed_cases: int, total_cases: int
    ) -> Verdict:
        priority = (Verdict.COMPILE_ERROR, Verdict.TIME_LIMIT, Verdict.RUNTIME_ERROR)
        for verdict in priority:
            if any(result.verdict is verdict for result in case_results):
                return verdict
        if passed_cases == total_cases:
            return Verdict.ACCEPTED
        return Verdict.WRONG_ANSWER

    @staticmethod
    def _error_result(job: JudgeJob, total_cases: int, message: str) -> JudgeResult:
        return JudgeResult(
            job_id=job.job_id,
            submission_id=job.submission_id,
            kind=job.kind,
            status=JudgeStatus.ERROR,
            verdict=None,
            passed_cases=0,
            total_cases=total_cases,
            execution_time_ms=0,
            error_message=message,
        )
