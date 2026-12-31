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
from drivers import SessionDriver, create_drivers
from features.admin.audit import AuditRepository
from features.admin.monitor import MonitorService
from features.datasets.memory import MemoryDatasetRepository
from features.datasets.mysql import MySQLMinioDatasetRepository
from features.datasets.repository import DatasetRepository
from features.datasets.service import DatasetService
from features.engines.registry import EngineRegistry, load_registry
from features.engines.settings_store import EngineSettingsStore
from features.sessions.repository import SessionRepository
from features.sessions.service import SessionService
from infrastructure.backend_client import BackendClient
from infrastructure.broker_client import create_broker_client
from infrastructure.minio import MinioSqlStorage
from infrastructure.mysql import MySQLConnectionPool
from infrastructure.redis import create_redis_client

logger = logging.getLogger(__name__)


@dataclass
class AppContext:
    settings: ApiSettings | None
    redis: Redis
    backend_client: BackendClient
    broker_client: httpx.AsyncClient
    drivers: dict[str, SessionDriver]
    engine_registry: EngineRegistry
    settings_store: EngineSettingsStore
    dataset_repo: DatasetRepository
    dataset_service: DatasetService
    session_repo: SessionRepository
    session_service: SessionService
    audit_repo: AuditRepository
    monitor_service: MonitorService
    mutation_lock: asyncio.Lock

    async def aclose(self) -> None:
        for name, closer in (
            ("dataset_repo", self.dataset_repo.close),
            ("backend_client", self.backend_client.aclose),
            ("broker_client", self.broker_client.aclose),
            ("redis", self.redis.aclose),
        ):
            try:
                await closer()
            except Exception as exc:
                logger.warning("Error closing %s during shutdown: %s", name, exc)


def create_dataset_repository(settings: ApiSettings) -> DatasetRepository:
    if not settings.mysql_host:
        logger.info(
            "MYSQL_HOST not set; using in-memory dataset store seeded from %s",
            settings.datasets_file,
        )
        return MemoryDatasetRepository(seed_path=settings.datasets_file)

    pool = MySQLConnectionPool(
        host=settings.mysql_host,
        port=settings.mysql_port,
        user=settings.mysql_user,
        password=settings.mysql_password,
        database=settings.mysql_database,
        max_size=settings.mysql_pool_size,
    )
    storage = MinioSqlStorage(
        settings.minio_endpoint,
        settings.minio_access_key,
        settings.minio_secret_key,
        settings.minio_bucket,
        secure=settings.minio_secure,
    )
    return MySQLMinioDatasetRepository(pool, storage, seed_path=settings.datasets_file)


def build_context(settings: ApiSettings) -> AppContext:
    redis = create_redis_client(settings.redis_url)
    backend_client = BackendClient(settings.backend_url)
    broker_client = create_broker_client(settings.broker_socket)
    drivers = create_drivers(broker_client, ipc_root=settings.ipc_root)
    engine_registry = load_registry(settings.engines_file)
    settings_store = EngineSettingsStore(redis, engine_registry)
    dataset_repo = create_dataset_repository(settings)
    dataset_service = DatasetService(dataset_repo, engine_registry)
    session_repo = SessionRepository(redis, engine_registry.default_engine)
    session_service = SessionService(
        session_repo,
        engine_registry,
        settings_store,
        dataset_service,
        drivers,
    )
    audit_repo = AuditRepository(redis)
    monitor_service = MonitorService(
        session_repo,
        engine_registry,
        settings_store,
        dataset_service,
        audit_repo,
        drivers,
    )
    return AppContext(
        settings=settings,
        redis=redis,
        backend_client=backend_client,
        broker_client=broker_client,
        drivers=drivers,
        engine_registry=engine_registry,
        settings_store=settings_store,
        dataset_repo=dataset_repo,
        dataset_service=dataset_service,
        session_repo=session_repo,
        session_service=session_service,
        audit_repo=audit_repo,
        monitor_service=monitor_service,
        mutation_lock=asyncio.Lock(),
    )


@asynccontextmanager
async def app_lifespan(app: FastAPI):
    injected = getattr(app.state, "ctx", None) is not None
    if not injected:
        app.state.ctx = build_context(ApiSettings.from_env())
    ctx: AppContext = app.state.ctx
    await ctx.dataset_service.initialize()
    try:
        yield
    finally:
        if not injected:
            await ctx.aclose()
