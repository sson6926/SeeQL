"""Session activity tracking backed by Redis Hash (timestamps) + in-memory process counters."""
from __future__ import annotations

from dataclasses import dataclass
import logging
import time

from core.constants import ACTIVITY_HASH_TTL_BUFFER_SEC
from features.sessions.repository import SessionRepository

logger = logging.getLogger(__name__)


@dataclass
class _RuntimeCounters:
    ws_count: int = 0
    executing_count: int = 0


class SessionActivityService:
    """Coordinates process-local WS/execution counters with Redis Hash activity timestamps.

    Redis Hash key (`seeql:playground:activity:{sid}`) is deliberately separate from the
    session JSON key (`seeql:playground:user:{uid}`) so frequent activity updates never
    invalidate compare-and-swap (CAS) mutations on the session record.
    """

    def __init__(self, session_repo: SessionRepository) -> None:
        self.session_repo = session_repo
        self._runtime: dict[str, _RuntimeCounters] = {}

    def _counters(self, sid: str) -> _RuntimeCounters:
        entry = self._runtime.get(sid)
        if entry is None:
            entry = _RuntimeCounters()
            self._runtime[sid] = entry
        return entry

    def ws_count(self, sid: str) -> int:
        entry = self._runtime.get(sid)
        return entry.ws_count if entry is not None else 0

    def is_executing(self, sid: str) -> bool:
        entry = self._runtime.get(sid)
        return (entry.executing_count > 0) if entry is not None else False

    async def init_session(self, sid: str, *, now: float | None = None, ttl_sec: int) -> None:
        ts = time.time() if now is None else now
        hash_ttl = max(60, int(ttl_sec)) + ACTIVITY_HASH_TTL_BUFFER_SEC
        # Initialize lastDisconnectedAt=ts if no WS is currently connected so sessions
        # that are created and abandoned before WS connect are still reaped after grace.
        disconnected = "" if self.ws_count(sid) > 0 else f"{ts:.3f}"
        try:
            await self.session_repo.init_activity(
                sid,
                last_activity_at=ts,
                last_disconnected_at=disconnected,
                ttl_sec=hash_ttl,
            )
        except Exception as exc:
            logger.warning("Failed to init activity hash for sid=%s: %s", sid, exc)

    async def on_ws_connect(self, sid: str, *, now: float | None = None, ttl_sec: int | None = None) -> int:
        ts = time.time() if now is None else now
        counters = self._counters(sid)
        counters.ws_count += 1
        try:
            updated = await self.session_repo.update_activity_fields(
                sid,
                {"lastActivityAt": f"{ts:.3f}", "lastDisconnectedAt": ""},
                only_if_exists=True,
            )
            if not updated and ttl_sec is not None:
                await self.session_repo.init_activity(
                    sid,
                    last_activity_at=ts,
                    last_disconnected_at="",
                    ttl_sec=max(60, int(ttl_sec)) + ACTIVITY_HASH_TTL_BUFFER_SEC,
                )
        except Exception as exc:
            logger.warning("Failed to record WS connect activity for sid=%s: %s", sid, exc)
        return counters.ws_count

    async def on_ws_disconnect(self, sid: str, *, now: float | None = None) -> int:
        ts = time.time() if now is None else now
        entry = self._runtime.get(sid)
        if entry is None:
            return 0
        entry.ws_count = max(0, entry.ws_count - 1)
        remaining = entry.ws_count
        if remaining == 0:
            try:
                await self.session_repo.update_activity_fields(
                    sid,
                    {"lastDisconnectedAt": f"{ts:.3f}"},
                    only_if_exists=True,
                )
            except Exception as exc:
                logger.warning("Failed to record WS disconnect for sid=%s: %s", sid, exc)
            if entry.executing_count <= 0:
                self._runtime.pop(sid, None)
        return remaining

    async def touch_activity(self, sid: str, *, now: float | None = None) -> None:
        ts = time.time() if now is None else now
        try:
            await self.session_repo.update_activity_fields(
                sid,
                {"lastActivityAt": f"{ts:.3f}"},
                only_if_exists=True,
            )
        except Exception as exc:
            logger.warning("Failed to touch activity for sid=%s: %s", sid, exc)

    async def on_exec_start(self, sid: str, *, now: float | None = None) -> None:
        counters = self._counters(sid)
        counters.executing_count += 1
        await self.touch_activity(sid, now=now)

    async def on_exec_end(self, sid: str, *, now: float | None = None) -> None:
        entry = self._runtime.get(sid)
        if entry is not None:
            entry.executing_count = max(0, entry.executing_count - 1)
            if entry.ws_count <= 0 and entry.executing_count <= 0:
                self._runtime.pop(sid, None)
        await self.touch_activity(sid, now=now)

    async def extend_ttl(self, sid: str, *, remaining_sec: int) -> None:
        hash_ttl = max(60, int(remaining_sec)) + ACTIVITY_HASH_TTL_BUFFER_SEC
        try:
            await self.session_repo.extend_activity_ttl(sid, ttl_sec=hash_ttl)
        except Exception as exc:
            logger.warning("Failed to extend activity TTL for sid=%s: %s", sid, exc)

    async def get_snapshot(
        self,
        sid: str,
        *,
        now: float | None = None,
        remaining_ttl_sec: int = 3600,
        ensure_disconnect_on_zero_ws: bool = False,
    ) -> dict[str, float | int | bool | None]:
        ts = time.time() if now is None else now
        ws_cnt = self.ws_count(sid)
        executing = self.is_executing(sid)
        raw = await self.session_repo.get_activity(sid)

        if not raw and ensure_disconnect_on_zero_ws:
            await self.init_session(sid, now=ts, ttl_sec=remaining_ttl_sec)
            raw = await self.session_repo.get_activity(sid)

        last_activity = _parse_float(raw.get("lastActivityAt"))
        last_disconnected = _parse_float(raw.get("lastDisconnectedAt"))

        # After API process restart, active_ws_count starts at 0 while Redis may still
        # have lastDisconnectedAt="". Initialize disconnect grace from now so clients
        # get the full grace window to auto-reconnect.
        if ensure_disconnect_on_zero_ws and ws_cnt == 0 and last_disconnected is None:
            last_disconnected = ts
            try:
                await self.session_repo.update_activity_fields(
                    sid,
                    {"lastDisconnectedAt": f"{ts:.3f}"},
                    only_if_exists=True,
                )
            except Exception as exc:
                logger.warning("Failed to initialize disconnect grace for sid=%s: %s", sid, exc)

        return {
            "lastActivityAt": last_activity,
            "lastDisconnectedAt": last_disconnected,
            "wsCount": ws_cnt,
            "isExecuting": executing,
        }

    async def cleanup(self, sid: str) -> None:
        self._runtime.pop(sid, None)
        try:
            await self.session_repo.delete_activity(sid)
        except Exception as exc:
            logger.warning("Failed to delete activity hash for sid=%s: %s", sid, exc)


def _parse_float(raw: str | None) -> float | None:
    if raw is None or raw == "":
        return None
    try:
        return float(raw)
    except ValueError:
        return None
