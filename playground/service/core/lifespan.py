"""Application dependency container and FastAPI lifespan management."""
from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager
from dataclasses import dataclass
import logging
import time

from fastapi import FastAPI
import httpx
from redis.asyncio import Redis

from core.config import ApiSettings
from core.constants import SESSION_RECONCILE_INTERVAL_SEC
from core.exceptions import ConflictError, GoneError
from core.locks import UserLockRegistry
from core.time_utils import to_unix
from drivers import SessionDriver, create_drivers
from features.admin.audit import AuditRepository, MemoryAuditRepository, MySQLAuditRepository
from features.admin.monitor import MonitorService
from features.datasets.memory import MemoryDatasetRepository
from features.datasets.mysql import MySQLMinioDatasetRepository
from features.datasets.repository import DatasetRepository
from features.datasets.service import DatasetService
from features.engines.registry import EngineRegistry, load_registry
from features.engines.settings_store import (
    EngineSettingsStore,
    MemoryEngineSettingsRepository,
    MySQLEngineSettingsRepository,
)
from features.quota.repository import MemoryQuotaRepository, MySQLQuotaRepository, QuotaRepository
from features.quota.service import QuotaService
from features.saved_queries.repository import (
    MemorySavedQueryRepository,
    MySQLSavedQueryRepository,
)
from features.saved_queries.service import SavedQueryService
from features.sessions.activity import SessionActivityService
from features.sessions.history import (
    BestEffortSessionHistory,
    MemorySessionHistoryRepository,
    MySQLSessionHistoryRepository,
)
from features.sessions.repository import SessionRepository
from features.sessions.service import SessionService
from infrastructure.backend_client import BackendClient
from infrastructure.broker_client import create_broker_client
from infrastructure.migrations import MigrationRunner
from infrastructure.minio import MinioSqlStorage
from infrastructure.mysql import MySQLConnectionPool
from infrastructure.redis import create_redis_client

logger = logging.getLogger(__name__)


@dataclass
class AppContext:
    settings: ApiSettings | None
    mysql_pool: MySQLConnectionPool | None
    migration_runner: MigrationRunner | None
    redis: Redis
    backend_client: BackendClient
    broker_client: httpx.AsyncClient
    drivers: dict[str, SessionDriver]
    engine_registry: EngineRegistry
    settings_store: EngineSettingsStore
    dataset_repo: DatasetRepository
    dataset_service: DatasetService
    session_repo: SessionRepository
    session_history: BestEffortSessionHistory
    session_service: SessionService
    audit_repo: AuditRepository
    monitor_service: MonitorService
    saved_query_service: SavedQueryService
    mutation_lock: asyncio.Lock
    quota_repo: QuotaRepository | None = None
    quota_service: QuotaService | None = None
    activity_service: SessionActivityService | None = None
    user_locks: UserLockRegistry | None = None

    async def aclose(self) -> None:
        closers: list[tuple[str, object]] = [
            ("dataset_repo", self.dataset_repo.close),
            ("backend_client", self.backend_client.aclose),
            ("broker_client", self.broker_client.aclose),
            ("redis", self.redis.aclose),
        ]
        for name, closer in closers:
            try:
                await closer()
            except Exception as exc:
                logger.warning("Error closing %s during shutdown: %s", name, exc)
        if self.mysql_pool is not None:
            try:
                await asyncio.to_thread(self.mysql_pool.close_all)
            except Exception as exc:
                logger.warning("Error closing mysql_pool during shutdown: %s", exc)


def build_context(settings: ApiSettings) -> AppContext:
    redis = create_redis_client(settings.redis_url)
    backend_client = BackendClient(settings.backend_url)
    broker_client = create_broker_client(settings.broker_socket)
    drivers = create_drivers(broker_client, ipc_root=settings.ipc_root)
    engine_registry = load_registry(settings.engines_file)
    user_locks = UserLockRegistry()

    mysql_pool: MySQLConnectionPool | None = None
    migration_runner: MigrationRunner | None = None

    if settings.mysql_host:
        mysql_pool = MySQLConnectionPool(
            host=settings.mysql_host,
            port=settings.mysql_port,
            user=settings.mysql_user,
            password=settings.mysql_password,
            database=settings.mysql_database,
            max_size=settings.mysql_pool_size,
        )
        migration_runner = MigrationRunner(mysql_pool)
        storage = MinioSqlStorage(
            settings.minio_endpoint,
            settings.minio_access_key,
            settings.minio_secret_key,
            settings.minio_bucket,
            secure=settings.minio_secure,
        )
        dataset_repo: DatasetRepository = MySQLMinioDatasetRepository(
            mysql_pool,
            storage,
            seed_path=settings.datasets_file,
        )
        settings_repo = MySQLEngineSettingsRepository(mysql_pool)
        audit_repo: AuditRepository = MySQLAuditRepository(mysql_pool)
        history_repo = MySQLSessionHistoryRepository(mysql_pool)
        saved_query_repo = MySQLSavedQueryRepository(mysql_pool)
        quota_repo: QuotaRepository = MySQLQuotaRepository(mysql_pool)
    else:
        logger.info(
            "MYSQL_HOST not set; using in-memory repositories seeded from %s",
            settings.datasets_file,
        )
        dataset_repo = MemoryDatasetRepository(seed_path=settings.datasets_file)
        settings_repo = MemoryEngineSettingsRepository()
        audit_repo = MemoryAuditRepository()
        history_repo = MemorySessionHistoryRepository()
        saved_query_repo = MemorySavedQueryRepository()
        quota_repo = MemoryQuotaRepository(history_repo)

    settings_store = EngineSettingsStore(redis, engine_registry, settings_repo)
    dataset_service = DatasetService(dataset_repo, engine_registry)
    session_repo = SessionRepository(redis, engine_registry.default_engine)
    session_history = BestEffortSessionHistory(history_repo)
    quota_service = QuotaService(quota_repo, engine_registry)
    activity_service = SessionActivityService(session_repo)
    session_service = SessionService(
        session_repo,
        engine_registry,
        settings_store,
        dataset_service,
        drivers,
        history=session_history,
        quota_service=quota_service,
        activity=activity_service,
        user_locks=user_locks,
    )
    monitor_service = MonitorService(
        session_repo,
        engine_registry,
        settings_store,
        audit_repo,
        drivers,
    )
    saved_query_service = SavedQueryService(saved_query_repo, engine_registry)

    return AppContext(
        settings=settings,
        mysql_pool=mysql_pool,
        migration_runner=migration_runner,
        redis=redis,
        backend_client=backend_client,
        broker_client=broker_client,
        drivers=drivers,
        engine_registry=engine_registry,
        settings_store=settings_store,
        dataset_repo=dataset_repo,
        dataset_service=dataset_service,
        session_repo=session_repo,
        session_history=session_history,
        session_service=session_service,
        audit_repo=audit_repo,
        monitor_service=monitor_service,
        saved_query_service=saved_query_service,
        mutation_lock=asyncio.Lock(),
        quota_repo=quota_repo,
        quota_service=quota_service,
        activity_service=activity_service,
        user_locks=user_locks,
    )


async def run_reconciler_tick(ctx: AppContext, *, now: float | None = None) -> dict[str, int]:
    """Single reconciliation tick: enforce idle/disconnect timeouts, settle expired rows, retry unsettled."""
    ts = time.time() if now is None else now
    stats = {"disconnected": 0, "idle": 0, "expired": 0, "recovered": 0}
    policy = await ctx.quota_service.get_policy_best_effort() if ctx.quota_service is not None else None

    active = await ctx.session_repo.list_all_sessions()
    active_by_sid: dict[str, dict] = {
        item["id"]: item for item in active if item.get("id")
    }

    # 1. Reap READY sessions exceeding disconnect grace or idle timeout.
    if policy is not None and policy.enabled and ctx.activity_service is not None:
        for sid, item in list(active_by_sid.items()):
            if item.get("status") != "READY":
                continue
            uid = int(item["userId"])
            key = ctx.session_repo.user_key(uid)
            expires_at = to_unix(item.get("expiresAt"))
            remaining_ttl = max(60, int(expires_at - ts)) if expires_at else 3600
            snap = await ctx.activity_service.get_snapshot(
                sid,
                now=ts,
                remaining_ttl_sec=remaining_ttl,
                ensure_disconnect_on_zero_ws=True,
            )

            end_reason: str | None = None
            last_disc = snap["lastDisconnectedAt"]
            last_act = snap["lastActivityAt"]
            if (
                policy.disconnectGraceSec > 0
                and snap["wsCount"] == 0
                and isinstance(last_disc, (int, float))
                and (ts - last_disc) >= policy.disconnectGraceSec
            ):
                end_reason = "DISCONNECTED_TIMEOUT"
            elif (
                policy.idleTimeoutSec > 0
                and not snap["isExecuting"]
                and isinstance(last_act, (int, float))
                and (ts - last_act) >= policy.idleTimeoutSec
            ):
                end_reason = "IDLE_TIMEOUT"

            if end_reason is not None:
                try:
                    await ctx.session_service.remove_session(
                        key,
                        sid,
                        end_reason=end_reason,
                        user_id=uid,
                    )
                    active_by_sid.pop(sid, None)
                    if end_reason == "DISCONNECTED_TIMEOUT":
                        stats["disconnected"] += 1
                    else:
                        stats["idle"] += 1
                except (GoneError, ConflictError):
                    pass
                except Exception as exc:
                    logger.warning(
                        "Auto-stop (%s) failed for sid=%s: %s",
                        end_reason,
                        sid,
                        exc,
                    )

    # 2. Settle stale open history rows whose Redis keys have expired.
    active_sids = set(active_by_sid.keys())
    if ctx.quota_service is not None:
        open_rows = await ctx.session_history.list_open_sessions()
        locks = ctx.user_locks or UserLockRegistry()
        for row in open_rows:
            sid = row["id"]
            if sid in active_sids:
                continue
            uid = int(row["userId"])
            key = ctx.session_repo.user_key(uid)
            try:
                async with locks.acquire(uid):
                    current = await ctx.session_repo.get_current(key)
                    if current and current.get("id") == sid:
                        continue
                    qcount = await ctx.session_repo.pop_query_count(sid)
                    if ctx.activity_service is not None:
                        await ctx.activity_service.cleanup(sid)
                    settled = await ctx.quota_service.settle_session(
                        sid=sid,
                        user_id=uid,
                        end_reason="EXPIRED",
                        query_count=qcount,
                        ended_at=row.get("expiresAt") or ts,
                        ready_at=row.get("readyAt"),
                        expires_at=row.get("expiresAt"),
                        tz_name=policy.timezone if policy else None,
                    )
                    if settled:
                        stats["expired"] += 1
            except Exception as exc:
                logger.warning("Reconcile+settle failed for stale sid=%s: %s", sid, exc)

        # 3. Retry recovery for ended sessions whose settlement previously failed.
        try:
            stats["recovered"] = await ctx.quota_service.recover_unsettled_ended()
        except Exception as exc:
            logger.warning("Unsettled recovery sweep failed: %s", exc)
    else:
        stats["expired"] = await ctx.session_history.reconcile_stale(
            active_sids,
            ctx.session_repo.pop_query_count,
        )

    return stats


async def _session_reconciler_loop(ctx: AppContext) -> None:
    while True:
        await asyncio.sleep(SESSION_RECONCILE_INTERVAL_SEC)
        try:
            stats = await run_reconciler_tick(ctx)
            if any(stats.values()):
                logger.info("Playground reconciler tick: %s", stats)
        except asyncio.CancelledError:
            raise
        except Exception as exc:
            logger.warning("Session reconciler tick failed: %s", exc)


@asynccontextmanager
async def app_lifespan(app: FastAPI):
    injected = getattr(app.state, "ctx", None) is not None
    if not injected:
        app.state.ctx = build_context(ApiSettings.from_env())
    ctx: AppContext = app.state.ctx
    if ctx.migration_runner is not None:
        await ctx.migration_runner.run()
    await ctx.dataset_service.initialize()

    reconciler_task: asyncio.Task | None = None
    if not injected:
        reconciler_task = asyncio.create_task(_session_reconciler_loop(ctx))
    try:
        yield
    finally:
        if reconciler_task is not None:
            reconciler_task.cancel()
            try:
                await reconciler_task
            except asyncio.CancelledError:
                pass
        if not injected:
            await ctx.aclose()
