"""Driver factory keyed by engine execution mode."""
from __future__ import annotations

import httpx

from drivers.base import SessionDriver
from drivers.container_uds import ContainerUdsDriver
from engines import EngineSpec


def create_drivers(broker: httpx.AsyncClient) -> dict[str, SessionDriver]:
    return {
        "container": ContainerUdsDriver(broker),
    }


def get_driver(drivers: dict[str, SessionDriver], spec: EngineSpec) -> SessionDriver:
    driver = drivers.get(spec.mode)
    if not driver:
        raise ValueError(f"Chế độ chạy '{spec.mode}' cho {spec.displayName} chưa được hỗ trợ.")
    return driver
