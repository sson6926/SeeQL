"""Application dependency container and FastAPI lifespan management."""
from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager
from dataclasses import dataclass
import logging

from fastapi import FastAPI
import httpx
from redis.asyncio import Redis

from core.config import ApiSettings
from core.constants import SESSION_RECONCILE_INTERVAL_SEC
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
from features.saved_queries.repository import (
    MemorySavedQueryRepository,
    MySQLSavedQueryRepository,
)
from features.saved_queries.service import SavedQueryService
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

    settings_store = EngineSettingsStore(redis, engine_registry, settings_repo)
    dataset_service = DatasetService(dataset_repo, engine_registry)
    session_repo = SessionRepository(redis, engine_registry.default_engine)
    session_history = BestEffortSessionHistory(history_repo)
    session_service = SessionService(
        session_repo,
        engine_registry,
        settings_store,
        dataset_service,
        drivers,
        history=session_history,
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
    )


async def _session_reconciler_loop(ctx: AppContext) -> None:
    while True:
        await asyncio.sleep(SESSION_RECONCILE_INTERVAL_SEC)
        try:
            active = await ctx.session_repo.list_all_sessions()
            active_sids = {item["id"] for item in active if item.get("id")}
            reconciled = await ctx.session_history.reconcile_stale(
                active_sids,
                ctx.session_repo.pop_query_count,
            )
            if reconciled:
                logger.info("Reconciled %d expired playground session history rows", reconciled)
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
