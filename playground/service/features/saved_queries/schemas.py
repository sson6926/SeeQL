"""Saved query request/response DTOs."""
from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field, field_validator

from core.constants import DATASET_KEY_RE, MAX_SAVED_QUERY_SQL_BYTES
from core.time_utils import to_iso


def _validate_optional_slug(value: str | None, label: str) -> str | None:
    if value is None:
        return None
    cleaned = value.strip().lower()
    if not cleaned:
        return None
    if not DATASET_KEY_RE.fullmatch(cleaned):
        raise ValueError(f"{label} '{value}' không hợp lệ.")
    return cleaned


class SavedQueryUpsertBase(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str = Field(default="", max_length=255)
    engineId: str | None = Field(default=None, max_length=32)
    datasetKey: str | None = Field(default=None, max_length=64)
    sqlContent: str = Field(min_length=1)
    isPinned: bool = False

    @field_validator("title")
    @classmethod
    def check_title(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Tiêu đề truy vấn không được để trống.")
        return cleaned

    @field_validator("description")
    @classmethod
    def strip_description(cls, value: str) -> str:
        return value.strip()

    @field_validator("engineId")
    @classmethod
    def check_engine_id(cls, value: str | None) -> str | None:
        return _validate_optional_slug(value, "Hệ quản trị")

    @field_validator("datasetKey")
    @classmethod
    def check_dataset_key(cls, value: str | None) -> str | None:
        return _validate_optional_slug(value, "Dữ liệu mẫu")

    @field_validator("sqlContent")
    @classmethod
    def check_sql_content(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Nội dung SQL không được để trống.")
        if len(value.encode("utf-8")) > MAX_SAVED_QUERY_SQL_BYTES:
            raise ValueError("Nội dung SQL vượt quá giới hạn 128 KB.")
        return value


class SavedQueryCreateRequest(SavedQueryUpsertBase):
    pass


class SavedQueryUpdateRequest(SavedQueryUpsertBase):
    pass


class SavedQueryResponse(BaseModel):
    id: int
    title: str
    description: str
    engineId: str | None = None
    datasetKey: str | None = None
    sqlContent: str
    isPinned: bool
    createdAt: str
    updatedAt: str

    @field_validator("createdAt", "updatedAt", mode="before")
    @classmethod
    def normalize_timestamps(cls, value: Any) -> str:
        return to_iso(value) or ""


class SavedQueryListResponse(BaseModel):
    items: list[SavedQueryResponse]
    total: int
    limit: int
