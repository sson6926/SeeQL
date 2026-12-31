"""Driver registry keyed by engine execution mode."""
from __future__ import annotations

from typing import TYPE_CHECKING

import httpx

from drivers.base import SessionDriver
from drivers.container_uds import ContainerUdsDriver

if TYPE_CHECKING:
    from features.engines.schemas import EngineSpec


def create_drivers(broker: httpx.AsyncClient, *, ipc_root: str = "/ipc") -> dict[str, SessionDriver]:
    return {
        "container": ContainerUdsDriver(broker, ipc_root=ipc_root),
    }


def get_driver(drivers: dict[str, SessionDriver], spec: EngineSpec) -> SessionDriver:
    driver = drivers.get(spec.mode)
    if not driver:
        raise ValueError(f"Chế độ chạy '{spec.mode}' cho {spec.displayName} chưa được hỗ trợ.")
    return driver
