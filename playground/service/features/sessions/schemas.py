"""Session request and response schemas."""
from __future__ import annotations

from typing import Any, Literal

from pydantic import BaseModel, Field, field_validator

from core.constants import DATASET_KEY_RE
from core.time_utils import to_iso
from features.datasets.schemas import PublicDatasetResponse
from features.engines.schemas import Limits, PublicEngineResponse
from features.quota.schemas import UserQuotaResponse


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


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"


class TicketResponse(BaseModel):
    ticket: str
    expiresIn: int


class SessionUsageResponse(BaseModel):
    cpu: float
    memory: float


class SessionResponse(BaseModel):
    id: str
    name: str
    engine: str
    dataset: str
    datasetName: str | None = None
    status: Literal["PROVISIONING", "READY", "FAILED"]
    createdAt: str
    readyAt: str | None = None
    expiresAt: str | None = None
    limits: Limits

    @field_validator("createdAt", "readyAt", "expiresAt", mode="before")
    @classmethod
    def normalize_timestamps(cls, value: Any) -> str | None:
        return to_iso(value)


class SessionListResponse(BaseModel):
    items: list[SessionResponse]


class AdminSessionResponse(SessionResponse):
    userId: int
    userName: str | None = None
    usage: SessionUsageResponse | None = None


class PlaygroundDefaultsResponse(BaseModel):
    defaultEngine: str
    engines: list[PublicEngineResponse]
    datasets: list[PublicDatasetResponse]
    quota: UserQuotaResponse | None = None
