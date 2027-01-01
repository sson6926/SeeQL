"""Dataset Pydantic request/response DTOs and seed loader."""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any
from uuid import uuid4

from pydantic import BaseModel, Field, field_validator, model_validator

from core.constants import (
    ALLOWED_COLORS,
    ALLOWED_ICONS,
    DATASET_KEY_RE,
    DEFAULT_DATASETS_SEED_PATH,
    MAX_EXAMPLE_SQL_BYTES,
    MAX_INIT_SQL_BYTES,
    MINIO_DATASET_PREFIX,
)
from core.time_utils import to_iso
from features.engines.schemas import EngineSummaryResponse


def init_sql_object_key(dataset_key: str, engine_id: str) -> str:
    return f"{MINIO_DATASET_PREFIX}/{dataset_key}/{engine_id}/{uuid4().hex}.sql"


def validate_sql_bytes(sql: str | None, limit: int, label: str) -> str | None:
    if sql is None:
        return None
    if len(sql.encode("utf-8")) > limit:
        raise ValueError(f"{label} vượt quá giới hạn dung lượng cho phép.")
    return sql


def load_seed_datasets(path: Path = DEFAULT_DATASETS_SEED_PATH) -> list[dict]:
    return json.loads(path.read_text(encoding="utf-8"))


class DatasetEngineInput(BaseModel):
    engineId: str = Field(min_length=1, max_length=32)
    active: bool = True
    initSql: str | None = None
    exampleSql: str = ""

    @field_validator("engineId")
    @classmethod
    def normalize_engine_id(cls, value: str) -> str:
        return value.strip().lower()

    @field_validator("initSql")
    @classmethod
    def check_init_sql(cls, value: str | None) -> str | None:
        return validate_sql_bytes(value, MAX_INIT_SQL_BYTES, "SQL khởi tạo")

    @field_validator("exampleSql")
    @classmethod
    def check_example_sql(cls, value: str) -> str:
        validate_sql_bytes(value, MAX_EXAMPLE_SQL_BYTES, "Truy vấn mẫu")
        return value


class DatasetUpsertBase(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    description: str = Field(default="", max_length=200)
    iconKey: str = Field(default="database")
    colorKey: str = Field(default="primary")
    enabled: bool = True
    sortOrder: int = Field(default=100, ge=0, le=9999)
    engines: list[DatasetEngineInput] = Field(min_length=1)

    @field_validator("name")
    @classmethod
    def strip_name(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Tên dữ liệu mẫu không được để trống.")
        return cleaned

    @field_validator("description")
    @classmethod
    def strip_description(cls, value: str) -> str:
        return value.strip()

    @field_validator("iconKey")
    @classmethod
    def check_icon(cls, value: str) -> str:
        if value not in ALLOWED_ICONS:
            raise ValueError(f"Biểu tượng '{value}' không được hỗ trợ.")
        return value

    @field_validator("colorKey")
    @classmethod
    def check_color(cls, value: str) -> str:
        if value not in ALLOWED_COLORS:
            raise ValueError(f"Màu '{value}' không được hỗ trợ.")
        return value

    @model_validator(mode="after")
    def check_engines(self):
        seen: set[str] = set()
        active_count = 0
        for item in self.engines:
            if item.engineId in seen:
                raise ValueError(f"Trùng cấu hình hệ quản trị '{item.engineId}'.")
            seen.add(item.engineId)
            if item.active:
                active_count += 1
        if active_count == 0:
            raise ValueError("Cần chọn ít nhất một hệ quản trị hỗ trợ.")
        return self


class DatasetCreateRequest(DatasetUpsertBase):
    key: str = Field(min_length=1, max_length=32)

    @field_validator("key")
    @classmethod
    def check_key(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if not DATASET_KEY_RE.fullmatch(cleaned):
            raise ValueError(
                "Mã dữ liệu mẫu chỉ gồm chữ thường, số, '-' hoặc '_' (bắt đầu bằng chữ/số, tối đa 32 ký tự)."
            )
        return cleaned


class DatasetUpdateRequest(DatasetUpsertBase):
    pass


class DatasetStatusRequest(BaseModel):
    enabled: bool


# --- Response schemas (explicit public/admin contracts; internal initSqlKey omitted) ---


class PublicDatasetResponse(BaseModel):
    key: str
    name: str
    description: str
    iconKey: str
    colorKey: str
    isSystem: bool
    sortOrder: int
    engineIds: list[str]


class AdminDatasetEngineResponse(BaseModel):
    engineId: str
    active: bool
    hasInitSql: bool
    exampleSql: str = ""


class AdminDatasetEngineDetailResponse(AdminDatasetEngineResponse):
    initSql: str = ""


class AdminDatasetSummaryResponse(BaseModel):
    id: int
    key: str
    name: str
    description: str
    iconKey: str
    colorKey: str
    enabled: bool
    isSystem: bool
    sortOrder: int
    createdBy: int | None = None
    updatedBy: int | None = None
    createdAt: str | None = None
    updatedAt: str | None = None
    engines: list[AdminDatasetEngineResponse]

    @field_validator("createdAt", "updatedAt", mode="before")
    @classmethod
    def normalize_timestamps(cls, value: Any) -> str | None:
        return to_iso(value)


class AdminDatasetDetailResponse(AdminDatasetSummaryResponse):
    engines: list[AdminDatasetEngineDetailResponse]


class AdminDatasetListResponse(BaseModel):
    datasets: list[AdminDatasetSummaryResponse]
    engines: list[EngineSummaryResponse]
