"""Session request schemas."""
from __future__ import annotations

from pydantic import BaseModel, Field, field_validator

from core.constants import DATASET_KEY_RE


class CreateSessionRequest(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    dataset: str
    engine: str | None = None

    @field_validator("dataset")
    @classmethod
    def check_dataset_key(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if not DATASET_KEY_RE.fullmatch(cleaned):
            raise ValueError(f"Dataset '{value}' không hợp lệ.")
        return cleaned
