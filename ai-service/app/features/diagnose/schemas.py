from typing import Literal

from pydantic import Field, field_validator

from app.core.schemas import StrictModel


class DiagnoseRequest(StrictModel):
    problem_id: str = Field(min_length=1, max_length=60)
    sql: str = Field(min_length=1, max_length=10000)
    execution_error: str | None = Field(default=None, max_length=2000)
    model_id: str | None = Field(default=None, min_length=1, max_length=120)

    @field_validator("sql")
    @classmethod
    def check_sql(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("SQL không được để trống")
        return value


class DiagnoseMarker(StrictModel):
    line: int = Field(ge=1)
    start_col: int = Field(ge=1)
    end_col: int = Field(ge=1)
    severity: Literal["error", "warning", "info"] = "error"
    message: str = Field(min_length=1, max_length=500)


class DiagnoseResponse(StrictModel):
    has_error: bool
    summary: str = Field(min_length=1, max_length=500)
    markers: list[DiagnoseMarker] = Field(default_factory=list)
    hint: str = Field(default="", max_length=1000)
