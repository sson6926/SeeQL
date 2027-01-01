"""Interactive SQL workspace WebSocket endpoint (/ws/{sid})."""
from __future__ import annotations

import asyncio
import time
from uuid import uuid4

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from core.constants import SESSION_EXPIRING_WARNING_SEC
from core.dependencies import get_ws_ctx
from core.exceptions import GoneError
from core.time_utils import to_iso, to_unix, utc_now_iso
from drivers import SessionDriver
from features.engines.schemas import EngineSpec
from features.sessions.schemas import SessionResponse

router = APIRouter(tags=["sessions-ws"])

_ALLOWED_COMMANDS = frozenset({"execute", "reset", "schema", "foreign_keys"})


async def _run_command(
    ws: WebSocket,
    spec: EngineSpec,
    driver: SessionDriver,
    sid: str,
    msg: dict,
    qid: str | None,
) -> None:
    try:
        async for event in driver.stream_events(sid, msg["type"], id=qid, sql=msg.get("sql", "")):
            payload = {**event, "queryId": qid}
            if "expiresAt" in payload and payload["expiresAt"] is not None:
                payload["expiresAt"] = to_iso(payload["expiresAt"])
            await asyncio.wait_for(ws.send_json(payload), 12)
            if event["type"] in ("done", "error"):
                return
        raise ConnectionError()
    except (ValueError, OSError):
        await ws.send_json({
            "type": "error",
            "message": f"Mất kết nối với {spec.displayName}. Hãy tạo lại phiên.",
        })


@router.websocket("/ws/{sid}")
async def workspace(ws: WebSocket, sid: str) -> None:
    ctx = get_ws_ctx(ws)
    session_repo = ctx.session_repo
    session_service = ctx.session_service

    await ws.accept()
    running: asyncio.Task | None = None
    qid: str | None = None
    driver: SessionDriver | None = None

    try:
        token = await asyncio.wait_for(ws.receive_text(), 5)
        key = await session_repo.consume_ticket(token, namespace="ticket")
        if not key:
            await ws.close(4401)
            return

        while True:
            item = await session_repo.get_current(key, sid)
            spec, driver = session_service.driver_for(item)
            engine_meta = spec.public_metadata(spec.validate_limits(item.get("limits")))
            session_body = SessionResponse.model_validate(item).model_dump()
            await ws.send_json({
                "type": "session",
                **session_body,
                "exampleSql": item.get("exampleSql", ""),
                "engineInfo": engine_meta,
                "serverTime": utc_now_iso(),
            })
            if item["status"] == "FAILED":
                await ws.close(4500)
                return
            if item["status"] == "READY":
                break
            await asyncio.sleep(0.4)

        await _run_command(ws, spec, driver, sid, {"type": "schema"}, None)
        warned = False

        while True:
            latest = await session_repo.get_current(key, sid)
            latest_expires = to_unix(latest.get("expiresAt"))
            current_expires = to_unix(item.get("expiresAt"))
            if latest_expires != current_expires:
                item = latest
                current_expires = latest_expires
                warned = False
                await ws.send_json({
                    "type": "extended",
                    "expiresAt": to_iso(current_expires),
                    "serverTime": utc_now_iso(),
                })

            remaining = (current_expires or 0) - time.time()
            if remaining <= 0:
                raise GoneError()
            if remaining <= SESSION_EXPIRING_WARNING_SEC and not warned:
                warned = True
                await ws.send_json({"type": "expiring"})

            try:
                msg = await asyncio.wait_for(ws.receive_json(), min(5, remaining))
            except TimeoutError:
                continue

            await session_repo.get_current(key, sid)
            if not isinstance(msg, dict):
                continue

            if running and not running.done():
                if msg.get("type") == "cancel":
                    await driver.single(sid, "cancel", id=qid)
                continue

            if msg.get("type") in _ALLOWED_COMMANDS and isinstance(msg.get("sql", ""), str):
                if msg.get("type") == "execute":
                    await session_repo.increment_query_count(sid)
                qid = uuid4().hex
                running = asyncio.create_task(_run_command(ws, spec, driver, sid, msg, qid))
    except GoneError:
        await ws.close(4410)
    except (WebSocketDisconnect, TimeoutError, ValueError, OSError):
        pass
    finally:
        if running and not running.done() and driver is not None:
            running.cancel()
            try:
                await driver.single(sid, "cancel", id=qid)
            except OSError:
                pass
