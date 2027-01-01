"""Admin endpoints for settings, session controls, audit/history pagination, and monitor WS."""
from __future__ import annotations

import asyncio
import time

from fastapi import APIRouter, Body, Depends, Query, Request, Response, WebSocket, WebSocketDisconnect

from core.auth import require_admin
from core.constants import ADMIN_WS_POLL_SEC, ADMIN_WS_REAUTH_SEC, TICKET_TTL_SEC
from core.dependencies import (
    get_audit_repo,
    get_engine_registry,
    get_mutation_lock,
    get_quota_service,
    get_session_history,
    get_session_repo,
    get_session_service,
    get_settings_store,
    get_ws_ctx,
)
from features.admin.audit import AuditRepository
from features.admin.schemas import (
    AdminSettingsPayload,
    AuditLogPageResponse,
    SessionHistoryPageResponse,
)
from features.engines.registry import EngineRegistry
from features.engines.schemas import EngineSettingState
from features.engines.settings_store import EngineSettingsStore
from features.quota.schemas import QuotaPolicyState, QuotaPolicyUpdateRequest
from features.quota.service import QuotaService
from features.sessions.history import BestEffortSessionHistory
from features.sessions.repository import SessionRepository
from features.sessions.schemas import AdminSessionResponse, TicketResponse
from features.sessions.service import SessionService

router = APIRouter(prefix="/admin", tags=["admin"])


def _request_id(request: Request) -> str | None:
    return getattr(request.state, "request_id", None)


async def _save_settings(
    request: Request,
    engine_id: str,
    payload: AdminSettingsPayload,
    actor: dict,
    settings_store: EngineSettingsStore,
    audit_repo: AuditRepository,
    mutation_lock: asyncio.Lock,
) -> dict:
    async with mutation_lock:
        spec, before, after = await settings_store.save_settings(
            engine_id,
            payload.to_settings_dict(),
            actor_id=actor["id"],
        )
        await audit_repo.record(
            actor,
            "settings",
            target_type="engine",
            target_id=spec.id,
            engine_id=spec.id,
            request_id=_request_id(request),
            details={
                "before": before.model_dump(),
                "after": after.model_dump(),
            },
        )
    return after.model_dump()


@router.put("/settings", response_model=EngineSettingState)
async def configure_default_engine(
    request: Request,
    payload: AdminSettingsPayload = Body(default_factory=AdminSettingsPayload),
    actor: dict = Depends(require_admin),
    registry: EngineRegistry = Depends(get_engine_registry),
    settings_store: EngineSettingsStore = Depends(get_settings_store),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    engine_id = payload.engine or registry.default_engine
    return await _save_settings(
        request, engine_id, payload, actor, settings_store, audit_repo, mutation_lock
    )


@router.put("/settings/{engine_id}", response_model=EngineSettingState)
async def configure_engine(
    engine_id: str,
    request: Request,
    payload: AdminSettingsPayload = Body(default_factory=AdminSettingsPayload),
    actor: dict = Depends(require_admin),
    settings_store: EngineSettingsStore = Depends(get_settings_store),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    return await _save_settings(
        request, engine_id, payload, actor, settings_store, audit_repo, mutation_lock
    )


@router.get("/quota/policy", response_model=QuotaPolicyState)
async def get_quota_policy(
    _: dict = Depends(require_admin),
    quota_service: QuotaService = Depends(get_quota_service),
) -> QuotaPolicyState:
    return await quota_service.get_policy()


@router.put("/quota/policy", response_model=QuotaPolicyState)
async def update_quota_policy(
    request: Request,
    payload: QuotaPolicyUpdateRequest = Body(default_factory=QuotaPolicyUpdateRequest),
    actor: dict = Depends(require_admin),
    quota_service: QuotaService = Depends(get_quota_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> QuotaPolicyState:
    async with mutation_lock:
        before, after = await quota_service.update_policy(payload, actor_id=actor["id"])
        await audit_repo.record(
            actor,
            "quota_policy",
            target_type="quota",
            target_id="policy",
            request_id=_request_id(request),
            details={
                "before": before.model_dump(),
                "after": after.model_dump(),
            },
        )
    return after


@router.get("/audit", response_model=AuditLogPageResponse)
async def list_audit_logs(
    page: int = Query(default=1, ge=1),
    size: int = Query(default=20, ge=1, le=100),
    action: str | None = Query(default=None),
    actor_id: int | None = Query(default=None, alias="actorId"),
    _: dict = Depends(require_admin),
    audit_repo: AuditRepository = Depends(get_audit_repo),
) -> dict:
    return await audit_repo.list_paginated(
        page=page,
        size=size,
        action=action.strip() if action else None,
        actor_id=actor_id,
    )


@router.get("/history", response_model=SessionHistoryPageResponse)
async def list_session_history(
    page: int = Query(default=1, ge=1),
    size: int = Query(default=20, ge=1, le=100),
    engine: str | None = Query(default=None),
    dataset: str | None = Query(default=None),
    status: str | None = Query(default=None),
    _: dict = Depends(require_admin),
    history: BestEffortSessionHistory = Depends(get_session_history),
) -> dict:
    return await history.list_paginated(
        page=page,
        size=size,
        engine=engine.strip().lower() if engine else None,
        dataset=dataset.strip().lower() if dataset else None,
        status=status.strip().upper() if status else None,
    )


@router.post("/sessions/{uid}/{sid}/extend", response_model=AdminSessionResponse)
async def extend_session(
    uid: int,
    sid: str,
    request: Request,
    actor: dict = Depends(require_admin),
    session_service: SessionService = Depends(get_session_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    async with mutation_lock:
        item = await session_service.extend_session(uid, sid)
        await audit_repo.record(
            actor,
            "extend",
            target_type="session",
            target_id=sid,
            target_user_id=uid,
            engine_id=item.get("engine"),
            request_id=_request_id(request),
            details={"name": item["name"]},
        )
        return item


@router.delete("/sessions/{uid}/{sid}", status_code=204, response_class=Response)
async def stop_session(
    uid: int,
    sid: str,
    request: Request,
    actor: dict = Depends(require_admin),
    session_repo: SessionRepository = Depends(get_session_repo),
    session_service: SessionService = Depends(get_session_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> Response:
    key = session_repo.user_key(uid)
    async with mutation_lock:
        item = await session_repo.get_current(key, sid)
        await session_service.remove_session(key, sid, end_reason="ADMIN_STOPPED", user_id=uid)
        await audit_repo.record(
            actor,
            "stop",
            target_type="session",
            target_id=sid,
            target_user_id=uid,
            engine_id=item.get("engine"),
            request_id=_request_id(request),
            details={"name": item["name"]},
        )
    return Response(status_code=204)


@router.post("/ticket", response_model=TicketResponse)
async def create_admin_ticket(
    actor: dict = Depends(require_admin),
    session_repo: SessionRepository = Depends(get_session_repo),
) -> dict:
    token = await session_repo.issue_ticket(actor["id"], namespace="admin-ticket")
    return {"ticket": token, "expiresIn": TICKET_TTL_SEC}


@router.websocket("/ws")
async def monitor_ws(ws: WebSocket) -> None:
    ctx = get_ws_ctx(ws)
    await ws.accept()
    try:
        token = await asyncio.wait_for(ws.receive_text(), 5)
        if not await ctx.session_repo.consume_ticket(token, namespace="admin-ticket"):
            await ws.close(4401)
            return
        # Require a fresh authorization check every minute.
        until = time.monotonic() + ADMIN_WS_REAUTH_SEC
        while time.monotonic() < until:
            await ws.send_json(await ctx.monitor_service.snapshot())
            try:
                await asyncio.wait_for(ws.receive_text(), ADMIN_WS_POLL_SEC)
                break
            except TimeoutError:
                pass
        await ws.close(1000)
    except (WebSocketDisconnect, TimeoutError, OSError):
        pass
