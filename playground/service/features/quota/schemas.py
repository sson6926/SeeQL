"""Pydantic schemas for Playground monthly usage quota and policy configuration."""
from __future__ import annotations

from typing import Any, Literal
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from pydantic import BaseModel, ConfigDict, Field, field_validator

from core.constants import (
    DEFAULT_DISCONNECT_GRACE_SEC,
    DEFAULT_EXEMPT_ROLES,
    DEFAULT_IDLE_TIMEOUT_SEC,
    DEFAULT_MIN_SESSION_SEC,
    DEFAULT_MONTHLY_LIMIT_SEC,
    DEFAULT_QUOTA_TIMEZONE,
)
from core.time_utils import to_iso

EnforcementMode = Literal["soft", "hard"]


class QuotaPolicyState(BaseModel):
    enabled: bool = True
    enforcementMode: EnforcementMode = "soft"
    defaultMonthlyLimitSec: int = DEFAULT_MONTHLY_LIMIT_SEC
    minSessionSec: int = DEFAULT_MIN_SESSION_SEC
    idleTimeoutSec: int = DEFAULT_IDLE_TIMEOUT_SEC
    disconnectGraceSec: int = DEFAULT_DISCONNECT_GRACE_SEC
    exemptRoles: list[str] = Field(default_factory=lambda: list(DEFAULT_EXEMPT_ROLES))
    timezone: str = DEFAULT_QUOTA_TIMEZONE
    updatedBy: int | None = None
    updatedAt: str | None = None

    @field_validator("updatedAt", mode="before")
    @classmethod
    def normalize_updated_at(cls, value: Any) -> str | None:
        return to_iso(value)

    @field_validator("exemptRoles", mode="before")
    @classmethod
    def normalize_roles(cls, value: Any) -> list[str]:
        if value is None:
            return list(DEFAULT_EXEMPT_ROLES)
        if not isinstance(value, (list, tuple, set)):
            raise ValueError("exemptRoles phải là danh sách chuỗi.")
        cleaned: list[str] = []
        seen: set[str] = set()
        for item in value:
            role = str(item).strip().lower()
            if role and role not in seen:
                seen.add(role)
                cleaned.append(role)
        return cleaned


class QuotaPolicyUpdateRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    enabled: bool | None = None
    enforcementMode: EnforcementMode | None = None
    defaultMonthlyLimitSec: int | None = None
    minSessionSec: int | None = None
    idleTimeoutSec: int | None = None
    disconnectGraceSec: int | None = None
    exemptRoles: list[str] | None = None
    timezone: str | None = None

    @field_validator("defaultMonthlyLimitSec")
    @classmethod
    def validate_monthly_limit(cls, value: int | None) -> int | None:
        if value is None:
            return None
        if isinstance(value, bool) or value < 300 or value > 744 * 3600:
            raise ValueError("Hạn mức tháng phải nằm trong khoảng 5 phút đến 744 giờ.")
        return value

    @field_validator("minSessionSec")
    @classmethod
    def validate_min_session(cls, value: int | None) -> int | None:
        if value is None:
            return None
        if isinstance(value, bool) or value < 300 or value > 3600:
            raise ValueError("Thời lượng phiên tối thiểu phải từ 5 phút đến 60 phút.")
        return value

    @field_validator("idleTimeoutSec")
    @classmethod
    def validate_idle_timeout(cls, value: int | None) -> int | None:
        if value is None:
            return None
        if isinstance(value, bool) or value < 0 or (0 < value < 180) or value > 14400:
            raise ValueError("Idle timeout phải là 0 (tắt) hoặc từ 3 phút đến 4 giờ.")
        return value

    @field_validator("disconnectGraceSec")
    @classmethod
    def validate_disconnect_grace(cls, value: int | None) -> int | None:
        if value is None:
            return None
        if isinstance(value, bool) or value < 0 or (0 < value < 60) or value > 3600:
            raise ValueError("Disconnect grace phải là 0 (tắt) hoặc từ 1 phút đến 60 phút.")
        return value

    @field_validator("exemptRoles")
    @classmethod
    def validate_exempt_roles(cls, value: list[str] | None) -> list[str] | None:
        if value is None:
            return None
        cleaned: list[str] = []
        seen: set[str] = set()
        for item in value:
            role = str(item).strip().lower()
            if role and len(role) <= 32 and role not in seen:
                seen.add(role)
                cleaned.append(role)
        return cleaned

    @field_validator("timezone")
    @classmethod
    def validate_timezone(cls, value: str | None) -> str | None:
        if value is None:
            return None
        tz_name = value.strip()
        if not tz_name:
            raise ValueError("Timezone không được để trống.")
        try:
            ZoneInfo(tz_name)
        except ZoneInfoNotFoundError as exc:
            raise ValueError(f"Timezone '{tz_name}' không hợp lệ.") from exc
        return tz_name

    def to_updates(self) -> dict[str, Any]:
        return {
            field: value
            for field in (
                "enabled",
                "enforcementMode",
                "defaultMonthlyLimitSec",
                "minSessionSec",
                "idleTimeoutSec",
                "disconnectGraceSec",
                "exemptRoles",
                "timezone",
            )
            if (value := getattr(self, field)) is not None
        }


class UserQuotaResponse(BaseModel):
    enabled: bool
    enforcementMode: EnforcementMode
    periodYm: str
    resetAt: str
    limitSec: int
    bonusSec: int
    usedSec: int
    remainingSec: int | None = None
    unlimited: bool
    exemptReason: str | None = None
    activeSessionSec: int = 0
    minSessionSec: int
    idleTimeoutSec: int
    disconnectGraceSec: int
    degraded: bool = False


class UsageTotals(BaseModel):
    sessionCount: int = 0
    queryCount: int = 0
    billedSec: int = 0
    avgSessionSec: int = 0


class UsagePeriodSummary(BaseModel):
    periodYm: str
    sessionCount: int = 0
    queryCount: int = 0
    billedSec: int = 0
    limitSec: int = 0
    bonusSec: int = 0


class EngineUsageItem(BaseModel):
    engineId: str
    sessionCount: int = 0
    queryCount: int = 0
    billedSec: int = 0


class UserUsageSummaryResponse(BaseModel):
    quota: UserQuotaResponse
    currentMonth: UsageTotals
    allTime: UsageTotals
    monthlyTrend: list[UsagePeriodSummary]
    engineBreakdown: list[EngineUsageItem]
    allTimeEngineBreakdown: list[EngineUsageItem]
