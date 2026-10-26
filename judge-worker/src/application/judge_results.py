from domain.enums import JobKind, JudgeStatus, Verdict
from domain.models import CaseResult, JudgeJob, JudgeResult


def completed_result(
    job: JudgeJob,
    cases: list[CaseResult],
    verdict: Verdict,
    passed_count: int,
    execution_time_ms: int,
    max_run_result_bytes: int,
) -> JudgeResult:
    error_message = next(
        (case.error_message for case in cases if case.error_message is not None),
        None,
    )
    result = JudgeResult(
        submission_id=job.submission_id,
        status=JudgeStatus.COMPLETED,
        verdict=verdict,
        passed_count=passed_count,
        total_count=len(job.test_cases),
        execution_time_ms=execution_time_ms,
        error_message=error_message,
        cases=cases if job.kind is JobKind.RUN else None,
    )
    if job.kind is JobKind.RUN and (
        len(result.model_dump_json(by_alias=True).encode()) > max_run_result_bytes
    ):
        return JudgeResult(
            submission_id=job.submission_id,
            status=JudgeStatus.COMPLETED,
            verdict=Verdict.OUTPUT_LIMIT_EXCEEDED,
            passed_count=passed_count,
            total_count=len(job.test_cases),
            execution_time_ms=execution_time_ms,
            cases=[],
        )
    return result


def failed_result(job: JudgeJob) -> JudgeResult:
    return JudgeResult(
        submission_id=job.submission_id,
        status=JudgeStatus.FAILED,
        verdict=None,
        passed_count=0,
        total_count=len(job.test_cases),
        execution_time_ms=0,
    )
