"""Session lifecycle service: defaults, provisioning, export, removal, extension, and quota."""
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
    TICKET_TTL_SEC,
)
from core.exceptions import (
    ConflictError,
    GoneError,
    ServiceUnavailableError,
    ValidationError,
)
from core.locks import UserLockRegistry
from core.time_utils import to_unix
from drivers import SessionDriver, get_driver
from features.datasets.service import DatasetService
from features.engines.registry import EngineRegistry
from features.engines.schemas import EngineSpec
from features.engines.settings_store import EngineSettingsStore
from features.quota.schemas import UserQuotaResponse, UserUsageSummaryResponse
from features.quota.service import QuotaService
from features.sessions.activity import SessionActivityService
from features.sessions.history import BestEffortSessionHistory
from features.sessions.repository import SessionRepository
from features.sessions.schemas import CreateSessionRequest

logger = logging.getLogger(__name__)


class SandboxStartupError(RuntimeError):
    def __init__(self, message: str, *, code: str = "SandboxStartupError") -> None:
        super().__init__(message)
        self.error_code = code


def _uid_from_key(key: str, user_id: int | None = None) -> int:
    if user_id is not None:
        return int(user_id)
    return int(key.split(":")[-1])


class SessionService:
    def __init__(
        self,
        repo: SessionRepository,
        registry: EngineRegistry,
        settings_store: EngineSettingsStore,
        dataset_service: DatasetService,
        drivers: dict[str, SessionDriver],
        history: BestEffortSessionHistory | None = None,
        quota_service: QuotaService | None = None,
        activity: SessionActivityService | None = None,
        user_locks: UserLockRegistry | None = None,
    ):
        self.repo = repo
        self.registry = registry
        self.settings_store = settings_store
        self.dataset_service = dataset_service
        self.drivers = drivers
        self.history = history
        self.quota_service = quota_service
        self.activity = activity
        self.user_locks = user_locks or UserLockRegistry()

    def session_engine(self, item: dict | None, *, require_enabled: bool = False) -> EngineSpec:
        engine_id = (item or {}).get("engine") or self.registry.default_engine
        return self.registry.get(engine_id, require_enabled=require_enabled)

    def driver_for(self, item: dict | None, *, require_enabled: bool = False) -> tuple[EngineSpec, SessionDriver]:
        spec = self.session_engine(item, require_enabled=require_enabled)
        return spec, get_driver(self.drivers, spec)

    async def get_defaults(self, *, key: str | None = None, user: dict | None = None) -> dict:
        public_datasets = await self.dataset_service.list_public(self.registry.enabled_ids())
        engines = await self.settings_store.build_public_engines()
        payload: dict = {
            "defaultEngine": self.registry.default_engine,
            "engines": engines,
            "datasets": public_datasets,
        }
        if self.quota_service is not None and key is not None and user is not None:
            quota = await self.get_user_quota(key, user)
            payload["quota"] = quota.model_dump()
        return payload

    async def get_user_quota(self, key: str, user: dict) -> UserQuotaResponse:
        if self.quota_service is None:
            raise ServiceUnavailableError("Dịch vụ hạn mức chưa sẵn sàng.")
        active = await self.repo.get_current(key)
        return await self.quota_service.get_user_quota(user, active_session=active)

    async def get_user_usage(self, key: str, user: dict, *, months: int = 6) -> UserUsageSummaryResponse:
        if self.quota_service is None:
            raise ServiceUnavailableError("Dịch vụ hạn mức chưa sẵn sàng.")
        active = await self.repo.get_current(key)
        active_qcount = await self.repo.get_query_count(active["id"]) if active else 0
        agg_fn = self.history.get_user_usage_aggregates if self.history is not None else None
        return await self.quota_service.get_user_usage_summary(
            user,
            history_aggregates_fn=agg_fn,
            active_session=active,
            active_query_count=active_qcount,
            months=months,
        )

    async def list_user_history(
        self,
        key: str,
        user: dict,
        *,
        page: int = 1,
        size: int = 10,
        engine: str | None = None,
        status: str | None = None,
    ) -> dict:
        if self.history is None:
            return {"items": [], "total": 0, "page": page, "size": size}
        uid = int(user["id"])
        result = await self.history.list_paginated(
            page=page,
            size=size,
            user_id=uid,
            engine=engine,
            status=status,
        )
        active = await self.repo.get_current(key)
        if active and result["items"]:
            active_sid = active["id"]
            for row in result["items"]:
                if row["id"] == active_sid and row["status"] == "READY":
                    live_q = await self.repo.get_query_count(active_sid)
                    row["queryCount"] = int(row.get("queryCount") or 0) + live_q
                    break
        return result

    async def list_user_sessions(self, key: str) -> dict:
        item = await self.repo.get_current(key)
        return {"items": [item] if item else []}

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

        setting_state = await self.settings_store.get_state(spec.id)
        if not setting_state.acceptingSessions:
            raise ServiceUnavailableError(
                f"{spec.displayName} hiện đang tạm ngưng tạo phiên mới để bảo trì."
            )

        resolved = await self.dataset_service.resolve_for_session(payload.dataset, spec.id)
        uid = int(user["id"])

        async with self.user_locks.acquire(uid):
            existing = await self.repo.get_current(key)
            if existing is not None:
                raise ConflictError("Bạn đã có một phiên.")

            limits = setting_state.to_limits()
            strict_history = False
            if self.quota_service is not None:
                capped_ttl, policy = await self.quota_service.check_and_cap_ttl_unlocked(
                    user,
                    requested_ttl_min=limits.ttl,
                    min_engine_ttl_min=spec.limitsBounds.ttl[0],
                    active_sid=None,
                    pop_query_count=self.repo.pop_query_count,
                )
                limits = limits.model_copy(update={"ttl": capped_ttl})
                strict_history = bool(policy.enabled and policy.enforcementMode == "hard")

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
            if self.history is not None:
                try:
                    await self.history.record_created(
                        sid=item["id"],
                        user_id=uid,
                        user_name=user.get("name"),
                        session_name=payload.name,
                        engine_id=spec.id,
                        dataset_key=payload.dataset,
                        limits=item["limits"],
                        strict=strict_history,
                    )
                except Exception as exc:
                    await self.repo.delete_if_match(key, item)
                    logger.error(
                        "Hard-mode history insert_created failed for uid=%s sid=%s: %s",
                        uid,
                        item["id"],
                        exc,
                    )
                    raise ServiceUnavailableError(
                        "Không thể ghi nhận phiên Playground lúc này. Vui lòng thử lại sau."
                    ) from exc
            return item, resolved["initSql"]

    async def provision(self, key: str, item: dict, init_sql: str | None = None) -> None:
        """Provision Docker sandbox outside the per-user lock; commits READY state via CAS."""
        sid = item["id"]
        spec, driver = self.driver_for(item, require_enabled=True)
        original = json.dumps(item)
        try:
            await driver.provision(sid, spec.id, item["dataset"], item["limits"], init_sql=init_sql)
            attempts = max(1, int(spec.runtime.startupTimeoutSec * 10))
            read_startup_error = getattr(driver, "read_startup_error", None)
            for _ in range(attempts):
                try:
                    info = await driver.single(sid, "schema")
                    break
                except (FileNotFoundError, ConnectionRefusedError):
                    if callable(read_startup_error):
                        err_info = read_startup_error(sid)
                        if err_info:
                            raise SandboxStartupError(
                                str(err_info.get("message") or f"Sandbox startup failed for engine={spec.id}"),
                                code=str(err_info.get("code") or "SandboxStartupError"),
                            )
                    await asyncio.sleep(0.1)
            else:
                raise TimeoutError(f"Sandbox startup timed out for engine={spec.id}")
            now = time.time()
            expires_at = float(info["expiresAt"])
            item.update(status="READY", readyAt=now, expiresAt=expires_at)
            if await self.repo.replace_if_match(key, original, item, int(expires_at * 1000)):
                if self.history is not None:
                    await self.history.record_ready(sid, expires_at=expires_at)
                if self.activity is not None:
                    await self.activity.init_session(
                        sid,
                        now=now,
                        ttl_sec=max(60, int(expires_at - now)),
                    )
                return
        except Exception as exc:
            logger.exception("Provisioning failed for engine=%s sid=%s", spec.id, sid)
            failure_code = getattr(exc, "error_code", type(exc).__name__)
            failure_message = str(exc) or "Provisioning failed"
            item.update(status="FAILED", failureMessage=failure_message[:500])
            await self.repo.replace_if_match(
                key,
                original,
                item,
                int((time.time() + SESSION_FAILED_TTL_SEC) * 1000),
            )
            if self.history is not None:
                await self.history.record_failed(
                    sid,
                    failure_code=failure_code,
                    failure_message=failure_message,
                )
        try:
            await driver.destroy(sid)
        except Exception:
            logger.warning("Cleanup destroy failed for sid=%s", sid, exc_info=True)

    async def remove_session(
        self,
        key: str,
        sid: str,
        *,
        end_reason: str = "USER_DELETED",
        user_id: int | None = None,
    ) -> None:
        uid = _uid_from_key(key, user_id)
        async with self.user_locks.acquire(uid):
            await self._remove_session_unlocked(key, sid, uid=uid, end_reason=end_reason)

    async def _remove_session_unlocked(
        self,
        key: str,
        sid: str,
        *,
        uid: int,
        end_reason: str,
    ) -> None:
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
        if self.activity is not None:
            await self.activity.cleanup(sid)
        qcount = await self.repo.pop_query_count(sid)
        now = time.time()
        ready_at = to_unix(item.get("readyAt"))
        expires_at = to_unix(item.get("expiresAt"))

        settled = False
        if self.quota_service is not None:
            try:
                settled = await self.quota_service.settle_session(
                    sid=sid,
                    user_id=uid,
                    end_reason=end_reason,
                    query_count=qcount,
                    ended_at=now,
                    ready_at=ready_at,
                    expires_at=expires_at,
                )
            except Exception as exc:
                logger.warning(
                    "Atomic settlement failed for sid=%s (will retry in reconciler): %s",
                    sid,
                    exc,
                )
        if not settled and self.history is not None:
            await self.history.record_ended(sid, end_reason=end_reason, query_count=qcount)

    async def issue_ws_ticket(self, key: str, sid: str) -> dict:
        await self.repo.get_current(key, sid)
        token = await self.repo.issue_ticket(key, namespace="ticket")
        return {"ticket": token, "expiresIn": TICKET_TTL_SEC}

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
        async with self.user_locks.acquire(uid):
            item = await self.repo.get_current(key, sid)
            if item["status"] != "READY" or "limits" not in item:
                raise ConflictError("Phiên này chưa hỗ trợ gia hạn.")
            current_expires = to_unix(item.get("expiresAt"))
            if current_expires is None:
                raise ConflictError("Phiên này chưa hỗ trợ gia hạn.")
            _, driver = self.driver_for(item)
            original = json.dumps(item)
            target = current_expires + SESSION_EXTEND_STEP_SEC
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
            if self.activity is not None:
                await self.activity.extend_ttl(sid, remaining_sec=max(60, int(target - time.time())))
            if self.history is not None:
                await self.history.record_extended(sid, expires_at=target)
            return {**item, "userId": uid}
