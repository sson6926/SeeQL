"""Admin endpoints for settings, session controls, and live monitoring WS."""
from __future__ import annotations

import asyncio
import time

from fastapi import APIRouter, Body, Depends, Response, WebSocket, WebSocketDisconnect

from core.auth import require_admin
from core.constants import ADMIN_WS_POLL_SEC, ADMIN_WS_REAUTH_SEC, TICKET_TTL_SEC
from core.dependencies import (
    get_audit_repo,
    get_engine_registry,
    get_mutation_lock,
    get_session_repo,
    get_session_service,
    get_settings_store,
    get_ws_ctx,
)
from features.admin.audit import AuditRepository
from features.admin.schemas import AdminSettingsPayload
from features.engines.registry import EngineRegistry
from features.engines.schemas import Limits
from features.engines.settings_store import EngineSettingsStore
from features.sessions.repository import SessionRepository
from features.sessions.schemas import AdminSessionResponse, TicketResponse
from features.sessions.service import SessionService

router = APIRouter(prefix="/admin", tags=["admin"])


async def _save_settings(
    engine_id: str,
    payload: AdminSettingsPayload,
    actor: dict,
    registry: EngineRegistry,
    settings_store: EngineSettingsStore,
    audit_repo: AuditRepository,
    mutation_lock: asyncio.Lock,
) -> dict:
    async with mutation_lock:
        spec, data = await settings_store.save_limits(engine_id, payload.to_limits_dict())
        details: dict = {"limits": data.model_dump()}
        if spec.id != registry.default_engine:
            details["engine"] = spec.id
        await audit_repo.record(actor, "settings", **details)
    return data.model_dump()


@router.put("/settings", response_model=Limits)
async def configure_default_engine(
    payload: AdminSettingsPayload = Body(default_factory=AdminSettingsPayload),
    actor: dict = Depends(require_admin),
    registry: EngineRegistry = Depends(get_engine_registry),
    settings_store: EngineSettingsStore = Depends(get_settings_store),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    engine_id = payload.engine or registry.default_engine
    return await _save_settings(
        engine_id, payload, actor, registry, settings_store, audit_repo, mutation_lock
    )


@router.put("/settings/{engine_id}", response_model=Limits)
async def configure_engine(
    engine_id: str,
    payload: AdminSettingsPayload = Body(default_factory=AdminSettingsPayload),
    actor: dict = Depends(require_admin),
    registry: EngineRegistry = Depends(get_engine_registry),
    settings_store: EngineSettingsStore = Depends(get_settings_store),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    return await _save_settings(
        engine_id, payload, actor, registry, settings_store, audit_repo, mutation_lock
    )


@router.post("/sessions/{uid}/{sid}/extend", response_model=AdminSessionResponse)
async def extend_session(
    uid: int,
    sid: str,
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
            userId=uid,
            sid=sid,
            name=item["name"],
            engine=item.get("engine"),
        )
        return item


@router.delete("/sessions/{uid}/{sid}", status_code=204, response_class=Response)
async def stop_session(
    uid: int,
    sid: str,
    actor: dict = Depends(require_admin),
    session_repo: SessionRepository = Depends(get_session_repo),
    session_service: SessionService = Depends(get_session_service),
    audit_repo: AuditRepository = Depends(get_audit_repo),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> Response:
    key = session_repo.user_key(uid)
    async with mutation_lock:
        item = await session_repo.get_current(key, sid)
        await session_service.remove_session(key, sid)
        await audit_repo.record(
            actor,
            "stop",
            userId=uid,
            sid=sid,
            name=item["name"],
            engine=item.get("engine"),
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
