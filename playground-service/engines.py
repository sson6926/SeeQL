"""Engine registry loaded from engines.json with optional env overrides."""
from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, Field, ValidationError, model_validator

from limits import Limits

CONFIG_PATH = Path(os.environ.get("PLAYGROUND_ENGINES_FILE", Path(__file__).with_name("engines.json")))


class LimitsBounds(BaseModel):
    ttl: tuple[int, int] = (5, 240)
    capacity: tuple[int, int] = (1, 50)
    memory: tuple[int, int] = (128, 512)
    cpu: tuple[int, int] = (10, 100)

    def validate_limits(self, data: dict) -> Limits:
        """Validate a limits payload against this engine's min/max bounds."""
        raw = {
            "ttl": data.get("ttl"),
            "capacity": data.get("capacity"),
            "memory": data.get("memory"),
            "cpu": data.get("cpu"),
        }
        filtered = {k: v for k, v in raw.items() if v is not None}
        # First validate types using unconstrained bounds, then enforce engine bounds.
        parsed = {
            field: value
            for field, value in filtered.items()
        }
        for field, value in parsed.items():
            if not isinstance(value, int) or isinstance(value, bool):
                raise ValueError(f"{field} phải là số nguyên.")
            low, high = getattr(self, field)
            if not (low <= value <= high):
                raise ValueError(f"{field} phải nằm trong khoảng {low}–{high}.")
        return Limits.model_construct(**{**Limits().model_dump(), **parsed})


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
        return Limits.model_construct(**self.limits)

    def validate_limits(self, payload: dict | str | None) -> Limits:
        if payload is None or payload == "":
            return self.default_limits()
        data = json.loads(payload) if isinstance(payload, str) else dict(payload)
        merged = {**self.limits, **{k: v for k, v in data.items() if v is not None}}
        return self.limitsBounds.validate_limits(merged)

    def render_cmd(self, dataset: str, limits: Limits) -> list[str]:
        context = {
            "dataset": dataset,
            "ttl": limits.ttl,
            "diskMb": self.runtime.diskMb,
            "memory": limits.memory,
            "cpu": limits.cpu,
        }
        return [part.format(**context) for part in self.runtime.cmd]

    def public_metadata(self, limits: Limits | None = None) -> dict:
        active_limits = (limits or self.default_limits()).model_dump()
        return {
            "id": self.id,
            "displayName": self.displayName,
            "enabled": self.enabled,
            "mode": self.mode,
            "quoteChar": self.quoteChar,
            "exportFormat": self.exportFormat,
            "exportFilename": self.exportFilename,
            "diskMb": self.runtime.diskMb,
            "datasets": self.datasets,
            "examples": self.examples,
            "capabilities": self.capabilities.model_dump(),
            "limits": active_limits,
            "limitsBounds": self.limitsBounds.model_dump(),
        }


class EngineRegistry:
    def __init__(self, default_engine: str, engines: dict[str, EngineSpec]):
        if default_engine not in engines:
            raise ValueError(f"Default engine '{default_engine}' is not defined.")
        if not engines[default_engine].enabled:
            raise ValueError(f"Default engine '{default_engine}' must be enabled.")
        self.default_engine = default_engine
        self.engines = engines

    def get(self, engine_id: str | None = None, *, require_enabled: bool = True) -> EngineSpec:
        key = engine_id or self.default_engine
        spec = self.engines.get(key)
        if not spec:
            raise KeyError(f"Engine không được hỗ trợ: {key}")
        if require_enabled and not spec.enabled:
            raise ValueError(f"Engine hiện chưa được bật: {key}")
        return spec

    def enabled(self) -> list[EngineSpec]:
        return [spec for spec in self.engines.values() if spec.enabled]


def load_registry(path: Path = CONFIG_PATH) -> EngineRegistry:
    raw = json.loads(path.read_text(encoding="utf-8"))
    enabled_override = os.environ.get("PLAYGROUND_ENABLED_ENGINES", "").strip()
    enabled_set = {item.strip() for item in enabled_override.split(",") if item.strip()} if enabled_override else None
    default_engine = os.environ.get("PLAYGROUND_DEFAULT_ENGINE", raw["defaultEngine"]).strip()
    specs: dict[str, EngineSpec] = {}
    for engine_id, entry in raw["engines"].items():
        data = {**entry, "id": engine_id}
        if enabled_set is not None:
            data["enabled"] = engine_id in enabled_set
        try:
            specs[engine_id] = EngineSpec.model_validate(data)
        except ValidationError as exc:
            raise ValueError(f"Invalid engine config for '{engine_id}': {exc}") from exc
    return EngineRegistry(default_engine, specs)


registry = load_registry()
