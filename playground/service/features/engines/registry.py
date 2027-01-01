"""Engine registry loaded from config/engines.json with optional env overrides."""
from __future__ import annotations

import json
import os
from pathlib import Path

from pydantic import ValidationError as PydanticValidationError

from core.constants import DEFAULT_ENGINES_CONFIG_PATH
from features.engines.schemas import EngineSpec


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

    def enabled_ids(self) -> set[str]:
        return {spec.id for spec in self.engines.values() if spec.enabled}

    def all_configured_summary(self) -> list[dict]:
        return [
            {
                "id": spec.id,
                "displayName": spec.displayName,
                "enabled": spec.enabled,
            }
            for spec in self.engines.values()
        ]


def load_registry(path: Path | None = None) -> EngineRegistry:
    config_path = path or Path(os.environ.get("PLAYGROUND_ENGINES_FILE", DEFAULT_ENGINES_CONFIG_PATH))
    raw = json.loads(config_path.read_text(encoding="utf-8"))
    enabled_override = os.environ.get("PLAYGROUND_ENABLED_ENGINES", "").strip()
    enabled_set = (
        {item.strip() for item in enabled_override.split(",") if item.strip()}
        if enabled_override
        else None
    )
    default_engine = os.environ.get("PLAYGROUND_DEFAULT_ENGINE", raw["defaultEngine"]).strip()
    specs: dict[str, EngineSpec] = {}
    for engine_id, entry in raw["engines"].items():
        data = {**entry, "id": engine_id}
        if enabled_set is not None:
            data["enabled"] = engine_id in enabled_set
        try:
            specs[engine_id] = EngineSpec.model_validate(data)
        except PydanticValidationError as exc:
            raise ValueError(f"Invalid engine config for '{engine_id}': {exc}") from exc
    return EngineRegistry(default_engine, specs)
