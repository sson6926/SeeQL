"""Public playground session endpoints (/health, /defaults, /sessions/*)."""
from __future__ import annotations

import asyncio

from fastapi import APIRouter, BackgroundTasks, Depends
from fastapi.responses import StreamingResponse

from core.auth import get_current_user, get_owner_key
from core.dependencies import get_mutation_lock, get_session_service
from features.sessions.schemas import CreateSessionRequest
from features.sessions.service import SessionService

router = APIRouter(tags=["sessions"])


@router.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@router.get("/defaults")
async def defaults(
    _: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
) -> dict:
    return await session_service.get_defaults()


@router.get("/sessions")
async def get_sessions(
    key: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
) -> list[dict]:
    return await session_service.list_user_sessions(key)


@router.post("/sessions", status_code=202)
async def create_session(
    payload: CreateSessionRequest,
    tasks: BackgroundTasks,
    key: str = Depends(get_owner_key),
    user: dict = Depends(get_current_user),
    session_service: SessionService = Depends(get_session_service),
) -> dict:
    item, init_sql = await session_service.create_session(payload, key, user)
    tasks.add_task(session_service.provision, key, item, init_sql)
    return item


@router.delete("/sessions/{sid}")
async def destroy_session(
    sid: str,
    key: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
    mutation_lock: asyncio.Lock = Depends(get_mutation_lock),
) -> dict:
    async with mutation_lock:
        return await session_service.remove_session(key, sid)


@router.post("/sessions/{sid}/ticket")
async def create_ws_ticket(
    sid: str,
    key: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
) -> str:
    return await session_service.issue_ws_ticket(key, sid)


@router.get("/sessions/{sid}/export")
async def export_session(
    sid: str,
    key: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
) -> StreamingResponse:
    filename, media_type, size, chunks = await session_service.open_export(key, sid)
    headers = {"Content-Disposition": f'attachment; filename="{filename}"'}
    if size is not None:
        headers["Content-Length"] = str(size)
    return StreamingResponse(chunks, media_type=media_type, headers=headers)
