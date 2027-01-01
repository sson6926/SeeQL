"""FastAPI dependency helpers retrieving services from app.state."""
from __future__ import annotations

import asyncio
from typing import TYPE_CHECKING

from fastapi import Request, WebSocket

if TYPE_CHECKING:
    from core.lifespan import AppContext
    from core.locks import UserLockRegistry
    from features.admin.audit import AuditRepository
    from features.admin.monitor import MonitorService
    from features.datasets.service import DatasetService
    from features.engines.registry import EngineRegistry
    from features.engines.settings_store import EngineSettingsStore
    from features.quota.service import QuotaService
    from features.saved_queries.service import SavedQueryService
    from features.sessions.activity import SessionActivityService
    from features.sessions.history import BestEffortSessionHistory
    from features.sessions.repository import SessionRepository
    from features.sessions.service import SessionService
    from infrastructure.backend_client import BackendClient


def get_ctx(request: Request) -> AppContext:
    return request.app.state.ctx


def get_ws_ctx(websocket: WebSocket) -> AppContext:
    return websocket.app.state.ctx


def get_backend_client(request: Request) -> BackendClient:
    return request.app.state.ctx.backend_client


def get_engine_registry(request: Request) -> EngineRegistry:
    return request.app.state.ctx.engine_registry


def get_settings_store(request: Request) -> EngineSettingsStore:
    return request.app.state.ctx.settings_store


def get_dataset_service(request: Request) -> DatasetService:
    return request.app.state.ctx.dataset_service


def get_session_repo(request: Request) -> SessionRepository:
    return request.app.state.ctx.session_repo


def get_session_service(request: Request) -> SessionService:
    return request.app.state.ctx.session_service


def get_session_history(request: Request) -> BestEffortSessionHistory:
    return request.app.state.ctx.session_history


def get_audit_repo(request: Request) -> AuditRepository:
    return request.app.state.ctx.audit_repo


def get_monitor_service(request: Request) -> MonitorService:
    return request.app.state.ctx.monitor_service


def get_saved_query_service(request: Request) -> SavedQueryService:
    return request.app.state.ctx.saved_query_service


def get_quota_service(request: Request) -> QuotaService:
    return request.app.state.ctx.quota_service


def get_activity_service(request: Request) -> SessionActivityService:
    return request.app.state.ctx.activity_service


def get_user_locks(request: Request) -> UserLockRegistry:
    return request.app.state.ctx.user_locks


def get_mutation_lock(request: Request) -> asyncio.Lock:
    return request.app.state.ctx.mutation_lock
