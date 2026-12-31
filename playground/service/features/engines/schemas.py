"""Engine configuration, resource limits, and public response schemas."""
from __future__ import annotations

import json
from typing import Literal

from pydantic import BaseModel, Field, model_validator


class Limits(BaseModel):
    """Per-session resource limits. Engine-specific bounds are enforced by LimitsBounds."""

    ttl: int = Field(default=60, ge=1)
    capacity: int = Field(default=10, ge=1)
    memory: int = Field(default=128, ge=1)
    cpu: int = Field(default=25, ge=1)


class EngineSettingState(Limits):
    """Persisted engine runtime settings including maintenance pause toggle."""

    acceptingSessions: bool = True

    def to_limits(self) -> Limits:
        return Limits(
            ttl=self.ttl,
            capacity=self.capacity,
            memory=self.memory,
            cpu=self.cpu,
        )


class LimitsBounds(BaseModel):
    ttl: tuple[int, int] = (5, 240)
    capacity: tuple[int, int] = (1, 50)
    memory: tuple[int, int] = (128, 512)
    cpu: tuple[int, int] = (10, 100)

    def validate_limits(self, data: dict) -> Limits:
        """Validate a limits dict against this engine's min/max bounds."""
        defaults = Limits().model_dump()
        merged: dict[str, int] = {}
        for field in ("ttl", "capacity", "memory", "cpu"):
            value = data.get(field)
            if value is None:
                merged[field] = defaults[field]
                continue
            if not isinstance(value, int) or isinstance(value, bool):
                raise ValueError(f"{field} phải là số nguyên.")
            low, high = getattr(self, field)
            if not (low <= value <= high):
                raise ValueError(f"{field} phải nằm trong khoảng {low}–{high}.")
            merged[field] = value
        return Limits.model_validate(merged)


class RuntimeSpec(BaseModel):
    image: str
    cmd: list[str] = Field(default_factory=lambda: ["{dataset}", "{ttl}"])
    user: str = "10001:10001"
    diskMb: int = Field(default=50, ge=10)
    pidsLimit: int = Field(default=16, ge=8, le=1024)
    startupTimeoutSec: int = Field(default=10, ge=5, le=120)
    queryTimeoutSec: int = Field(default=10, ge=1, le=60)
    networkMode: str = "none"
    readonlyRootfs: bool = True
    tmpfs: dict[str, str] = Field(default_factory=dict)
    env: dict[str, str] = Field(default_factory=dict)


class Capabilities(BaseModel):
    export: bool = True
    diagram: bool = True
    reset: bool = True
    cancel: bool = True


class EngineSummaryResponse(BaseModel):
    id: str
    displayName: str
    enabled: bool


class PublicEngineResponse(BaseModel):
    id: str
    displayName: str
    enabled: bool
    acceptingSessions: bool = True
    mode: Literal["container", "shared_server"]
    quoteChar: Literal['"', "`"]
    exportFormat: Literal["db", "sql"]
    exportFilename: str
    diskMb: int
    capabilities: Capabilities
    limits: Limits
    limitsBounds: LimitsBounds


class EngineSpec(BaseModel):
    id: str = ""
    displayName: str
    enabled: bool = False
    mode: Literal["container", "shared_server"] = "container"
    quoteChar: Literal['"', "`"] = '"'
    exportFormat: Literal["db", "sql"] = "db"
    exportFilename: str = "playground.db"
    datasets: list[str] = Field(default_factory=lambda: ["empty"])
    examples: dict[str, str] = Field(default_factory=dict)
    limits: dict[str, int] = Field(default_factory=lambda: Limits().model_dump())
    limitsBounds: LimitsBounds = Field(default_factory=LimitsBounds)
    runtime: RuntimeSpec
    capabilities: Capabilities = Field(default_factory=Capabilities)

    @model_validator(mode="after")
    def validate_default_limits(self):
        self.limits = self.validate_limits(self.limits).model_dump()
        return self

    def default_limits(self) -> Limits:
        return Limits.model_validate(self.limits)

    def default_setting_state(self) -> EngineSettingState:
        return EngineSettingState(**self.limits, acceptingSessions=True)

    def validate_limits(self, payload: dict | str | None) -> Limits:
        if payload is None or payload == "":
            return self.default_limits()
        data = json.loads(payload) if isinstance(payload, str) else dict(payload)
        merged = {**self.limits, **{k: v for k, v in data.items() if v is not None}}
        return self.limitsBounds.validate_limits(merged)

    def validate_setting_state(self, payload: dict | str | None) -> EngineSettingState:
        if payload is None or payload == "":
            return self.default_setting_state()
        data = json.loads(payload) if isinstance(payload, str) else dict(payload)
        limits = self.validate_limits(data)
        accepting = data.get("acceptingSessions")
        if accepting is None:
            accepting = True
        elif not isinstance(accepting, bool):
            raise ValueError("acceptingSessions phải là kiểu boolean.")
        return EngineSettingState(**limits.model_dump(), acceptingSessions=accepting)

    def render_cmd(self, dataset: str, limits: Limits) -> list[str]:
        context = {
            "dataset": dataset,
            "ttl": limits.ttl,
            "diskMb": self.runtime.diskMb,
            "memory": limits.memory,
            "cpu": limits.cpu,
        }
        return [part.format(**context) for part in self.runtime.cmd]

    def public_metadata(
        self,
        limits: Limits | EngineSettingState | None = None,
        *,
        accepting_sessions: bool | None = None,
    ) -> dict:
        if isinstance(limits, EngineSettingState):
            active_limits = limits.to_limits()
            accepting = limits.acceptingSessions if accepting_sessions is None else accepting_sessions
        else:
            active_limits = limits or self.default_limits()
            accepting = True if accepting_sessions is None else accepting_sessions
        return PublicEngineResponse(
            id=self.id,
            displayName=self.displayName,
            enabled=self.enabled,
            acceptingSessions=accepting,
            mode=self.mode,
            quoteChar=self.quoteChar,
            exportFormat=self.exportFormat,
            exportFilename=self.exportFilename,
            diskMb=self.runtime.diskMb,
            capabilities=self.capabilities,
            limits=active_limits,
            limitsBounds=self.limitsBounds,
        ).model_dump()
