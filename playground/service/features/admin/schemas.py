"""Admin request and monitor/audit/history response schemas."""
from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict, field_validator

from core.time_utils import to_iso
from features.engines.schemas import EngineSummaryResponse, PublicEngineResponse
from features.sessions.schemas import AdminSessionResponse


class AdminSettingsPayload(BaseModel):
    model_config = ConfigDict(extra="ignore")

    engine: str | None = None
    ttl: Any = None
    capacity: Any = None
    memory: Any = None
    cpu: Any = None
    acceptingSessions: Any = None

    def to_settings_dict(self) -> dict:
        return {
            field: value
            for field in ("ttl", "capacity", "memory", "cpu", "acceptingSessions")
            if (value := getattr(self, field)) is not None
        }


class AuditEntryResponse(BaseModel):
    id: int
    actorId: int | None = None
    actorName: str | None = None
    actorType: str = "ADMIN"
    action: str
    targetType: str
    targetId: str | None = None
    targetUserId: int | None = None
    engineId: str | None = None
    result: str = "SUCCESS"
    errorCode: str | None = None
    requestId: str | None = None
    details: dict[str, Any] | None = None
    createdAt: str

    @field_validator("createdAt", mode="before")
    @classmethod
    def normalize_timestamp(cls, value: Any) -> str:
        return to_iso(value) or ""


class AuditLogPageResponse(BaseModel):
    items: list[AuditEntryResponse]
    total: int
    page: int
    size: int


class SessionHistoryEntryResponse(BaseModel):
    id: str
    userId: int
    userName: str | None = None
    sessionName: str
    engineId: str
    datasetKey: str
    status: str
    endReason: str | None = None
    limits: dict[str, Any]
    extendedCount: int = 0
    queryCount: int = 0
    failureCode: str | None = None
    failureMessage: str | None = None
    createdAt: str
    readyAt: str | None = None
    expiresAt: str | None = None
    endedAt: str | None = None
    billedSec: int | None = None
    updatedAt: str

    @field_validator("createdAt", "readyAt", "expiresAt", "endedAt", "updatedAt", mode="before")
    @classmethod
    def normalize_timestamps(cls, value: Any) -> str | None:
        return to_iso(value)


class SessionHistoryPageResponse(BaseModel):
    items: list[SessionHistoryEntryResponse]
    total: int
    page: int
    size: int


class AdminMonitorSnapshot(BaseModel):
    sessions: list[AdminSessionResponse]
    engines: list[PublicEngineResponse]
    allEngines: list[EngineSummaryResponse]
    defaultEngine: str
    serverTime: str
    latestAuditId: int
