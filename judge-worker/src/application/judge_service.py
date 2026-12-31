import logging
from time import monotonic
from typing import Protocol
from uuid import uuid4

from domain.comparator import ResultComparator
from domain.enums import JobKind, JudgeStatus, Verdict
from domain.errors import (
    QueryRuntimeError,
    QuerySyntaxError,
    QueryTimeoutError,
    ResultLimitError,
)
from domain.models import (
    CaseResult,
    ExecutionResult,
    JudgeJob,
    JudgeResult,
    JudgeTestCase,
    PreparationJob,
    PreparationResult,
    PreparedCase,
    ResultSet,
    Sandbox,
    SeededTestCase,
)

logger = logging.getLogger(__name__)


class TextStore(Protocol):
    def get_text(self, key: str) -> str: ...

    def put_text(self, key: str, text: str) -> None: ...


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
            return self._judge(job, job.test_cases)
        except Exception:
            logger.exception(
                "Judge job failed submissionId=%s", job.submission_id
            )
            return self._error_result(job, len(job.test_cases))

    def prepare(self, job: PreparationJob) -> PreparationResult:
        case_id = None
        try:
            deadline = monotonic() + job.budget_ms / 1000
            # A redelivered request must not overwrite an already published sample output.
            attempt_prefix = f"{job.output_prefix}{uuid4()}/"
            schema_sql = self._storage.get_text(job.schema_key)
            solution_sql = self._storage.get_text(job.solution_query_key)

            sandbox = self._sandbox_manager.create(job.submission_id)
            try:
                self._sandbox_manager.apply_schema(sandbox, schema_sql)
                cases = []
                for test_case in job.test_cases:
                    case_id = test_case.id
                    self._load_case(sandbox, test_case)
                    remaining_ms = int((deadline - monotonic()) * 1000)
                    if remaining_ms <= 0:
                        raise QueryTimeoutError("Expected output generation timed out")
                    expected = self._execute_solution(
                        sandbox, solution_sql, min(job.time_limit_ms, remaining_ms)
                    )
                    output_key = None
                    if test_case.save_output:
                        output_key = f"{attempt_prefix}{case_id}.json"
                        self._storage.put_text(output_key, expected.model_dump_json())
                    cases.append(PreparedCase(
                        id=case_id,
                        expected_hash=self._comparator.fingerprint(expected),
                        expected_output_key=output_key,
                    ))
                return PreparationResult(cases=cases)
            finally:
                self._sandbox_manager.drop(sandbox)
        except Exception:
            logger.exception(
                "Reference execution failed job=%s case=%s", job.submission_id, case_id
            )
            return PreparationResult(failed_case_id=case_id)

    def _load_case(self, sandbox: Sandbox, test_case: SeededTestCase) -> None:
        self._sandbox_manager.truncate(sandbox)
        if test_case.seed_data_key is not None:
            seed_sql = self._storage.get_text(test_case.seed_data_key)
            self._sandbox_manager.apply_seed(sandbox, seed_sql)

    def _judge(self, job: JudgeJob, test_cases: list[JudgeTestCase]) -> JudgeResult:
        user_sql = self._storage.get_text(job.sql_query_key)
        solution_sql = (
            self._storage.get_text(job.solution_query_key) if job.solution_query_key else None
        )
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
        solution_sql: str | None,
        user_sql: str,
    ) -> JudgeResult:
        case_results: list[CaseResult] = []
        passed_cases = 0

        for test_case in test_cases:
            self._load_case(sandbox, test_case)
            expected = None
            if solution_sql is not None:
                expected = self._execute_solution(sandbox, solution_sql, job.time_limit_ms)
            elif job.kind is JobKind.RUN and test_case.expected_output_key is not None:
                expected = ResultSet.model_validate_json(
                    self._storage.get_text(test_case.expected_output_key)
                )
            case_result = self._execute_user(
                sandbox, test_case, user_sql, job.time_limit_ms, expected
            )
            case_results.append(case_result)

            if case_result.verdict is Verdict.ACCEPTED:
                passed_cases += 1
            elif case_result.verdict is not Verdict.WRONG_ANSWER:
                break

        timed_ms = [
            case.execution_time_ms
            for case in case_results
            if case.verdict in (Verdict.ACCEPTED, Verdict.WRONG_ANSWER)
        ]
        execution_time_ms = round(sum(timed_ms) / len(timed_ms)) if timed_ms else 0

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

    def _execute_solution(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ResultSet:
        try:
            return self._executor.execute(sandbox, sql, timeout_ms).result_set
        except (QuerySyntaxError, QueryTimeoutError, QueryRuntimeError) as error:
            raise RuntimeError("Reference solution execution failed") from error

    def _execute_user(
        self,
        sandbox: Sandbox,
        test_case: JudgeTestCase,
        sql: str,
        timeout_ms: int,
        expected: ResultSet | None,
    ) -> CaseResult:
        mappings: list[tuple[type[Exception], Verdict]] = [
            (ResultLimitError, Verdict.OUTPUT_LIMIT_EXCEEDED),
            (QuerySyntaxError, Verdict.RUNTIME_ERROR),
            (QueryTimeoutError, Verdict.TIME_LIMIT_EXCEEDED),
            (QueryRuntimeError, Verdict.RUNTIME_ERROR),
        ]
        try:
            actual = self._executor.execute(sandbox, sql, timeout_ms)
            if test_case.expected_hash is not None:
                matched = self._comparator.fingerprint(actual.result_set) == test_case.expected_hash
            elif expected is not None:
                matched = self._comparator.compare(expected, actual.result_set)
            else:
                raise RuntimeError("Missing reference result")
            return CaseResult(
                test_case_id=test_case.id,
                verdict=Verdict.ACCEPTED if matched else Verdict.WRONG_ANSWER,
                execution_time_ms=actual.execution_time_ms,
                actual_output=actual.result_set,
                expected_output=expected,
            )
        except tuple(error for error, _ in mappings) as error:
            verdict = next(
                verdict for error_type, verdict in mappings if isinstance(error, error_type)
            )
            return CaseResult(
                test_case_id=test_case.id,
                verdict=verdict,
                execution_time_ms=0,
                expected_output=expected,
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
