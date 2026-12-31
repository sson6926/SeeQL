"""Admin real-time monitor snapshot service with cached container usage."""
from __future__ import annotations

import asyncio
import time

import httpx

from core.constants import USAGE_CACHE_TTL_SEC
from core.time_utils import to_unix, utc_now_iso
from drivers import SessionDriver
from features.admin.audit import AuditRepository
from features.admin.schemas import AdminMonitorSnapshot
from features.datasets.service import DatasetService
from features.engines.registry import EngineRegistry
from features.engines.settings_store import EngineSettingsStore
from features.sessions.repository import SessionRepository


class MonitorService:
    def __init__(
        self,
        session_repo: SessionRepository,
        registry: EngineRegistry,
        settings_store: EngineSettingsStore,
        dataset_service: DatasetService,
        audit_repo: AuditRepository,
        drivers: dict[str, SessionDriver],
    ):
        self.session_repo = session_repo
        self.registry = registry
        self.settings_store = settings_store
        self.dataset_service = dataset_service
        self.audit_repo = audit_repo
        self.drivers = drivers
        self._usage_lock = asyncio.Lock()
        self._usage_at = 0.0
        self._usage_cache: dict = {}

    async def _collect_usage(self) -> dict:
        merged: dict = {}
        for driver in self.drivers.values():
            try:
                merged.update(await driver.usage())
            except httpx.HTTPError:
                pass
        return merged

    async def _get_usage(self) -> dict:
        async with self._usage_lock:
            now = time.monotonic()
            if not self._usage_at or (now - self._usage_at) >= USAGE_CACHE_TTL_SEC:
                self._usage_cache = await self._collect_usage()
                self._usage_at = now
            return self._usage_cache

    async def snapshot(self) -> dict:
        usage = await self._get_usage()
        raw_sessions = await self.session_repo.list_all_sessions()
        sessions = [
            {
                **item,
                "usage": usage.get(item["id"]),
            }
            for item in raw_sessions
        ]
        sessions.sort(key=lambda row: -(to_unix(row.get("createdAt")) or 0.0))

        engines = await self.settings_store.build_public_engines()
        datasets = await self.dataset_service.list_admin(use_cache=True)
        audit = await self.audit_repo.list_recent()

        payload = AdminMonitorSnapshot.model_validate({
            "sessions": sessions,
            "engines": engines,
            "allEngines": self.registry.all_configured_summary(),
            "datasets": datasets,
            "defaultEngine": self.registry.default_engine,
            "serverTime": utc_now_iso(),
            "audit": audit,
        })
        return payload.model_dump(exclude_none=False)
