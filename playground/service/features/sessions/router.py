"""Public playground session endpoints (/health, /defaults, /quota, /sessions/*)."""
from __future__ import annotations

from fastapi import APIRouter, BackgroundTasks, Depends, Response
from fastapi.responses import StreamingResponse

from core.auth import get_current_user, get_owner_key
from core.dependencies import get_session_service
from features.quota.schemas import UserQuotaResponse
from features.sessions.schemas import (
    CreateSessionRequest,
    HealthResponse,
    PlaygroundDefaultsResponse,
    SessionListResponse,
    SessionResponse,
    TicketResponse,
)
from features.sessions.service import SessionService

router = APIRouter(tags=["sessions"])


@router.get("/health", response_model=HealthResponse)
async def health() -> dict:
    return {"status": "ok"}


@router.get("/defaults", response_model=PlaygroundDefaultsResponse)
async def defaults(
    key: str = Depends(get_owner_key),
    user: dict = Depends(get_current_user),
    session_service: SessionService = Depends(get_session_service),
) -> dict:
    return await session_service.get_defaults(key=key, user=user)


@router.get("/quota", response_model=UserQuotaResponse)
async def get_quota(
    key: str = Depends(get_owner_key),
    user: dict = Depends(get_current_user),
    session_service: SessionService = Depends(get_session_service),
) -> UserQuotaResponse:
    return await session_service.get_user_quota(key, user)


@router.get("/sessions", response_model=SessionListResponse)
async def get_sessions(
    key: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
) -> dict:
    return await session_service.list_user_sessions(key)


@router.post("/sessions", status_code=202, response_model=SessionResponse)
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


@router.delete("/sessions/{sid}", status_code=204, response_class=Response)
async def destroy_session(
    sid: str,
    key: str = Depends(get_owner_key),
    user: dict = Depends(get_current_user),
    session_service: SessionService = Depends(get_session_service),
) -> Response:
    await session_service.remove_session(key, sid, user_id=int(user["id"]))
    return Response(status_code=204)


@router.post("/sessions/{sid}/ticket", response_model=TicketResponse)
async def create_ws_ticket(
    sid: str,
    key: str = Depends(get_owner_key),
    session_service: SessionService = Depends(get_session_service),
) -> dict:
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
