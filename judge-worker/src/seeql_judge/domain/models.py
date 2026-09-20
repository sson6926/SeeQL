from typing import Any
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, PositiveInt, model_validator

from seeql_judge.domain.enums import JobKind, JudgeStatus, QuestionType, Verdict


class DomainModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=lambda name: _to_camel(name),
        populate_by_name=True,
        serialize_by_alias=True,
        extra="forbid",
    )


def _to_camel(value: str) -> str:
    first, *rest = value.split("_")
    return first + "".join(part.capitalize() for part in rest)


class TestCaseInput(DomainModel):
    id: PositiveInt
    name: str = Field(min_length=1)
    seed_key: str = Field(min_length=1)
    sample: bool = False


class JudgeJob(DomainModel):
    job_id: UUID
    submission_id: PositiveInt
    kind: JobKind
    question_type: QuestionType
    query_key: str = Field(min_length=1)
    solution_key: str = Field(min_length=1)
    schema_key: str = Field(min_length=1)
    test_cases: list[TestCaseInput] = Field(min_length=1)
    time_limit_ms: PositiveInt

    @model_validator(mode="after")
    def validate_test_cases(self) -> "JudgeJob":
        ids = [case.id for case in self.test_cases]
        if len(ids) != len(set(ids)):
            raise ValueError("test case ids must be unique")
        if self.kind is JobKind.RUN and not any(case.sample for case in self.test_cases):
            raise ValueError("RUN requires at least one sample test case")
        return self


class ResultSet(DomainModel):
    columns: list[str]
    rows: list[list[Any]]

    @model_validator(mode="after")
    def validate_row_width(self) -> "ResultSet":
        width = len(self.columns)
        if any(len(row) != width for row in self.rows):
            raise ValueError("each result row must match the column count")
        return self


class ExecutionResult(DomainModel):
    result_set: ResultSet
    execution_time_ms: int = Field(ge=0)


class CaseResult(DomainModel):
    test_case_id: PositiveInt
    name: str
    verdict: Verdict
    execution_time_ms: int = Field(ge=0)
    user_output: ResultSet | None = None
    expected_output: ResultSet | None = None
    error_message: str | None = None


class RunPreview(DomainModel):
    cases: list[CaseResult]


class JudgeResult(DomainModel):
    job_id: UUID
    submission_id: PositiveInt
    kind: JobKind
    status: JudgeStatus
    verdict: Verdict | None
    passed_cases: int = Field(ge=0)
    total_cases: int = Field(ge=0)
    execution_time_ms: int = Field(ge=0)
    error_message: str | None = None
    preview: RunPreview | None = None

    @model_validator(mode="after")
    def validate_status_and_verdict(self) -> "JudgeResult":
        if self.status is JudgeStatus.ERROR and self.verdict is not None:
            raise ValueError("ERROR results cannot have a verdict")
        if self.status is JudgeStatus.DONE and self.verdict is None:
            raise ValueError("DONE results require a verdict")
        if self.passed_cases > self.total_cases:
            raise ValueError("passed cases cannot exceed total cases")
        if self.kind is JobKind.SUBMIT and self.preview is not None:
            raise ValueError("SUBMIT results cannot expose a preview")
        return self
