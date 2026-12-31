"""Session lifecycle service: defaults, provisioning, export, removal, and extension."""
from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
import json
import logging
import time
from uuid import uuid4

import httpx

from core.constants import (
    SESSION_EXTEND_STEP_SEC,
    SESSION_FAILED_TTL_SEC,
    SESSION_PROVISION_TTL_SEC,
)
from core.exceptions import (
    ConflictError,
    GoneError,
    ServiceUnavailableError,
    ValidationError,
)
from drivers import SessionDriver, get_driver
from features.datasets.service import DatasetService
from features.engines.registry import EngineRegistry
from features.engines.schemas import EngineSpec
from features.engines.settings_store import EngineSettingsStore
from features.sessions.repository import SessionRepository
from features.sessions.schemas import CreateSessionRequest

logger = logging.getLogger(__name__)


class SessionService:
    def __init__(
        self,
        repo: SessionRepository,
        registry: EngineRegistry,
        settings_store: EngineSettingsStore,
        dataset_service: DatasetService,
        drivers: dict[str, SessionDriver],
    ):
        self.repo = repo
        self.registry = registry
        self.settings_store = settings_store
        self.dataset_service = dataset_service
        self.drivers = drivers

    def session_engine(self, item: dict | None, *, require_enabled: bool = False) -> EngineSpec:
        engine_id = (item or {}).get("engine") or self.registry.default_engine
        return self.registry.get(engine_id, require_enabled=require_enabled)

    def driver_for(self, item: dict | None, *, require_enabled: bool = False) -> tuple[EngineSpec, SessionDriver]:
        spec = self.session_engine(item, require_enabled=require_enabled)
        return spec, get_driver(self.drivers, spec)

    async def get_defaults(self) -> dict:
        default_limits = await self.settings_store.get_default_limits()
        public_datasets = await self.dataset_service.list_public(self.registry.enabled_ids())
        engines = await self.settings_store.build_public_engines(public_datasets)
        return {
            "ttl": default_limits.ttl,
            "defaultEngine": self.registry.default_engine,
            "engines": engines,
            "datasets": [
                {
                    "key": d["key"],
                    "name": d["name"],
                    "description": d["description"],
                    "iconKey": d["iconKey"],
                    "colorKey": d["colorKey"],
                    "isSystem": d["isSystem"],
                    "sortOrder": d["sortOrder"],
                    "engines": d["engines"],
                }
                for d in public_datasets
            ],
        }

    async def list_user_sessions(self, key: str) -> list[dict]:
        item = await self.repo.get_current(key)
        return [item] if item else []

    async def create_session(
        self,
        payload: CreateSessionRequest,
        key: str,
        user: dict,
    ) -> tuple[dict, str]:
        try:
            spec = self.registry.get(payload.engine, require_enabled=True)
        except (KeyError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc

        resolved = await self.dataset_service.resolve_for_session(payload.dataset, spec.id)
        limits = await self.settings_store.get_limits(spec.id)
        item = {
            "name": payload.name,
            "dataset": payload.dataset,
            "engine": spec.id,
            "id": uuid4().hex,
            "status": "PROVISIONING",
            "createdAt": time.time(),
            "userName": user.get("name"),
            "datasetName": resolved["name"],
            "exampleSql": resolved["exampleSql"],
            "limits": limits.model_dump(),
        }
        created = await self.repo.create_if_absent(key, item, ttl_sec=SESSION_PROVISION_TTL_SEC)
        if not created:
            raise ConflictError("Bạn đã có một phiên.")
        return item, resolved["initSql"]

    async def provision(self, key: str, item: dict, init_sql: str | None = None) -> None:
        sid = item["id"]
        spec, driver = self.driver_for(item, require_enabled=True)
        original = json.dumps(item)
        try:
            await driver.provision(sid, spec.id, item["dataset"], item["limits"], init_sql=init_sql)
            attempts = max(1, int(spec.runtime.startupTimeoutSec * 10))
            for _ in range(attempts):
                try:
                    info = await driver.single(sid, "schema")
                    break
                except (FileNotFoundError, ConnectionRefusedError):
                    await asyncio.sleep(0.1)
            else:
                raise TimeoutError(f"Sandbox startup timed out for engine={spec.id}")
            item.update(status="READY", expiresAt=info["expiresAt"])
            if await self.repo.replace_if_match(key, original, item, int(info["expiresAt"] * 1000)):
                return
        except Exception:
            logger.exception("Provisioning failed for engine=%s sid=%s", spec.id, sid)
            item.update(status="FAILED")
            await self.repo.replace_if_match(
                key,
                original,
                item,
                int((time.time() + SESSION_FAILED_TTL_SEC) * 1000),
            )
        try:
            await driver.destroy(sid)
        except Exception:
            logger.warning("Cleanup destroy failed for sid=%s", sid, exc_info=True)

    async def remove_session(self, key: str, sid: str) -> dict:
        item = await self.repo.get_current(key, sid)
        if item["status"] == "PROVISIONING":
            raise ConflictError()
        _, driver = self.driver_for(item)
        try:
            await driver.destroy(sid)
        except httpx.HTTPError as exc:
            logger.warning("Broker destroy failed for sid=%s: %s", sid, exc)
            raise ServiceUnavailableError("Không thể dừng sandbox vào lúc này.") from exc
        await self.repo.delete_if_match(key, item)
        return {"removed": True}

    async def issue_ws_ticket(self, key: str, sid: str) -> str:
        await self.repo.get_current(key, sid)
        return await self.repo.issue_ticket(key, namespace="ticket")

    async def open_export(self, key: str, sid: str) -> tuple[str, str, int | None, AsyncIterator[bytes]]:
        item = await self.repo.get_current(key, sid)
        if item["status"] != "READY":
            raise ConflictError("Phiên chưa sẵn sàng để xuất dữ liệu.")
        spec, driver = self.driver_for(item)
        try:
            head, chunks = await driver.open_export(sid)
        except (OSError, ValueError) as exc:
            raise GoneError("Sandbox không còn khả dụng.") from exc
        if head.get("type") != "file":
            raise ConflictError(head.get("message", "Không thể xuất dữ liệu."))
        filename = str(head.get("filename") or spec.exportFilename).replace('"', "").replace("\r", "").replace("\n", "")
        media_type = head.get("contentType") or "application/octet-stream"
        size = head.get("size")
        return filename, media_type, size, chunks

    async def extend_session(self, uid: int, sid: str) -> dict:
        key = self.repo.user_key(uid)
        item = await self.repo.get_current(key, sid)
        if item["status"] != "READY" or "limits" not in item:
            raise ConflictError("Phiên này chưa hỗ trợ gia hạn.")
        _, driver = self.driver_for(item)
        original = json.dumps(item)
        target = item["expiresAt"] + SESSION_EXTEND_STEP_SEC
        try:
            result = await driver.single(sid, "extend", until=target)
        except OSError as exc:
            raise GoneError("Sandbox không còn khả dụng.") from exc
        if result.get("expiresAt") != target:
            raise ConflictError("Không thể gia hạn quá 24 giờ kể từ lúc tạo.")
        item["expiresAt"] = target
        if not await self.repo.replace_if_match(key, original, item, int(target * 1000)):
            try:
                await driver.destroy(sid)
            except Exception:
                logger.warning("Failed to destroy expired sandbox sid=%s after CAS miss", sid, exc_info=True)
            raise GoneError("Phiên đã hết hạn.")
        return item
