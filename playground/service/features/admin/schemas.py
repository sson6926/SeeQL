"""Admin schemas."""
from __future__ import annotations

from typing import Any

from pydantic import BaseModel, ConfigDict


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
