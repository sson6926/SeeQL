"""Admin request and monitor response schemas."""
from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, field_validator

from core.time_utils import to_iso
from features.datasets.schemas import AdminDatasetSummaryResponse
from features.engines.schemas import EngineSummaryResponse, Limits, PublicEngineResponse
from features.sessions.schemas import AdminSessionResponse


class AdminSettingsPayload(BaseModel):
    model_config = ConfigDict(extra="ignore")

    engine: str | None = None
    ttl: Any = None
    capacity: Any = None
    memory: Any = None
    cpu: Any = None

    def to_limits_dict(self) -> dict:
        return {
            field: value
            for field in ("ttl", "capacity", "memory", "cpu")
            if (value := getattr(self, field)) is not None
        }


class AuditEntryResponse(BaseModel):
    model_config = ConfigDict(extra="allow")

    actor: str | None = None
    actorId: int | None = None
    action: str
    createdAt: str
    userId: int | None = None
    sid: str | None = None
    name: str | None = None
    engine: str | None = None
    datasetKey: str | None = None
    enabled: bool | None = None
    limits: Limits | None = None

    @field_validator("createdAt", mode="before")
    @classmethod
    def normalize_timestamp(cls, value: Any) -> str:
        return to_iso(value) or ""


class AdminMonitorSnapshot(BaseModel):
    sessions: list[AdminSessionResponse]
    engines: list[PublicEngineResponse]
    allEngines: list[EngineSummaryResponse]
    datasets: list[AdminDatasetSummaryResponse]
    defaultEngine: str
    serverTime: str
    audit: list[AuditEntryResponse]
