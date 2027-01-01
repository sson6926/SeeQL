from dataclasses import dataclass, field
from typing import Any

from pydantic import BaseModel, ConfigDict, Field, PositiveInt, field_serializer, model_validator

from domain.enums import JobKind, JudgeStatus, QuestionType, SqlDialect, Verdict


@dataclass(frozen=True, slots=True)
class Sandbox:
    database_name: str
    runner_username: str
    runner_password: str = field(repr=False)
    loader_username: str
    loader_password: str = field(repr=False)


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


class SeededTestCase(DomainModel):
    id: PositiveInt
    seed_data_key: str | None = Field(default=None, min_length=1)


class JudgeTestCase(SeededTestCase):
    expected_hash: str | None = Field(default=None, pattern=r"^[0-9a-f]{64}$")
    expected_output_key: str | None = Field(default=None, min_length=1)


class JudgeJob(DomainModel):
    submission_id: PositiveInt
    kind: JobKind
    dialect: SqlDialect
    question_type: QuestionType
    sql_query_key: str = Field(min_length=1)
    solution_query_key: str | None = Field(default=None, min_length=1)
    schema_key: str = Field(min_length=1)
    test_cases: list[JudgeTestCase] = Field(min_length=1)
    time_limit_ms: PositiveInt

    @model_validator(mode="after")
    def validate_test_cases(self) -> "JudgeJob":
        ids = [case.id for case in self.test_cases]
        if len(ids) != len(set(ids)):
            raise ValueError("test case ids must be unique")
        by_hash = self.solution_query_key is None
        if any((case.expected_hash is not None) != by_hash for case in self.test_cases):
            raise ValueError("jobs require either a solution key or a hash for every case")
        if by_hash and self.kind is JobKind.RUN:
            if any(case.expected_output_key is None for case in self.test_cases):
                raise ValueError("hash-based run jobs require sample output keys")
        return self


class PreparationCase(SeededTestCase):
    save_output: bool = False


class PreparationJob(DomainModel):
    submission_id: PositiveInt
    schema_key: str = Field(min_length=1)
    solution_query_key: str = Field(min_length=1)
    test_cases: list[PreparationCase] = Field(min_length=1)
    time_limit_ms: PositiveInt
    budget_ms: PositiveInt
    output_prefix: str = Field(min_length=1)


class PreparedCase(DomainModel):
    id: PositiveInt
    expected_hash: str = Field(pattern=r"^[0-9a-f]{64}$")
    expected_output_key: str | None = None


class PreparationResult(DomainModel):
    cases: list[PreparedCase] | None = None
    failed_case_id: PositiveInt | None = None


class ResultSet(DomainModel):
    columns: list[str]
    rows: list[list[Any]]

    @field_serializer("rows", when_used="json")
    def serialize_rows(self, rows: list[list[Any]]) -> list[list[Any]]:
        return [[self._display_cell(value) for value in row] for row in rows]

    @staticmethod
    def _display_cell(value: Any) -> Any:
        if not isinstance(value, (bytes, bytearray, memoryview)):
            return value
        data = bytes(value)
        try:
            return data.decode("utf-8")
        except UnicodeDecodeError:
            return "0x" + data.hex()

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
    verdict: Verdict
    execution_time_ms: int = Field(ge=0)
    actual_output: ResultSet | None = None
    expected_output: ResultSet | None = None
    error_message: str | None = None


class JudgeResult(DomainModel):
    submission_id: PositiveInt
    status: JudgeStatus
    verdict: Verdict | None
    passed_count: int = Field(ge=0)
    total_count: int = Field(ge=0)
    execution_time_ms: int = Field(ge=0)
    error_message: str | None = None
    cases: list[CaseResult] | None = None

    @model_validator(mode="after")
    def validate_status_and_verdict(self) -> "JudgeResult":
        if self.status is JudgeStatus.FAILED and self.verdict is not None:
            raise ValueError("FAILED results cannot have a verdict")
        if self.status is JudgeStatus.COMPLETED and self.verdict is None:
            raise ValueError("COMPLETED results require a verdict")
        if self.passed_count > self.total_count:
            raise ValueError("passed cases cannot exceed total cases")
        exposes_details = self.error_message is not None or self.cases is not None
        if self.status is JudgeStatus.FAILED and exposes_details:
            raise ValueError("FAILED results cannot expose error details or cases")
        return self
