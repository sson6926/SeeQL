"""Durable MySQL and in-memory repositories for Playground usage quota."""
from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, timezone
import json
from typing import Any, Protocol
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from core.constants import (
    DEFAULT_DISCONNECT_GRACE_SEC,
    DEFAULT_EXEMPT_ROLES,
    DEFAULT_IDLE_TIMEOUT_SEC,
    DEFAULT_MIN_SESSION_SEC,
    DEFAULT_MONTHLY_LIMIT_SEC,
    DEFAULT_QUOTA_TIMEZONE,
)
from core.time_utils import format_iso, to_iso, to_unix, utc_now_iso
from features.sessions.history import MemorySessionHistoryRepository
from infrastructure.mysql import MySQLConnectionPool


def _resolve_tz(tz_name: str):
    try:
        return ZoneInfo(tz_name)
    except ZoneInfoNotFoundError:
        if tz_name == DEFAULT_QUOTA_TIMEZONE:
            return timezone(timedelta(hours=7))
        return timezone.utc


def period_and_reset_for(ts: float, tz_name: str = DEFAULT_QUOTA_TIMEZONE) -> tuple[str, str]:
    """Return (YYYY-MM, next_reset_iso_utc) for a unix timestamp in the policy timezone."""
    tz = _resolve_tz(tz_name)
    local_dt = datetime.fromtimestamp(ts, tz=tz)
    period_ym = f"{local_dt.year:04d}-{local_dt.month:02d}"
    if local_dt.month == 12:
        next_month = datetime(local_dt.year + 1, 1, 1, 0, 0, 0, tzinfo=tz)
    else:
        next_month = datetime(local_dt.year, local_dt.month + 1, 1, 0, 0, 0, tzinfo=tz)
    return period_ym, format_iso(next_month)


def recent_periods_for(
    ts: float,
    count: int = 6,
    tz_name: str = DEFAULT_QUOTA_TIMEZONE,
) -> tuple[list[str], float]:
    """Return chronological list of the last `count` YYYY-MM periods and the oldest period's start unix ts."""
    tz = _resolve_tz(tz_name)
    local_dt = datetime.fromtimestamp(ts, tz=tz)
    safe_count = max(1, min(12, int(count)))
    year = local_dt.year
    month = local_dt.month
    periods: list[str] = []
    for _ in range(safe_count):
        periods.append(f"{year:04d}-{month:02d}")
        if month == 1:
            year -= 1
            month = 12
        else:
            month -= 1
    periods.reverse()
    first_year, first_month = map(int, periods[0].split("-"))
    oldest_start = datetime(first_year, first_month, 1, 0, 0, 0, tzinfo=tz).timestamp()
    return periods, oldest_start


def compute_entitled_sec(
    ready_at: float | None,
    end_at: float,
    expires_at: float | None,
) -> int:
    """Compute billed seconds based on entitled sandbox duration (never charging cleanup lag)."""
    if ready_at is None:
        return 0
    effective_end = min(end_at, expires_at) if expires_at is not None else end_at
    return max(0, int(effective_end - ready_at))


def _to_mysql_utc(value: float | int | datetime | str | None) -> datetime | None:
    if value is None:
        return None
    if isinstance(value, datetime):
        dt = value.astimezone(timezone.utc) if value.tzinfo else value.replace(tzinfo=timezone.utc)
        return dt.replace(tzinfo=None)
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return datetime.fromtimestamp(float(value), tz=timezone.utc).replace(tzinfo=None)
    if isinstance(value, str):
        dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
        dt = dt.astimezone(timezone.utc) if dt.tzinfo else dt.replace(tzinfo=timezone.utc)
        return dt.replace(tzinfo=None)
    return None


def _default_policy_row() -> dict[str, Any]:
    return {
        "enabled": True,
        "enforcementMode": "soft",
        "defaultMonthlyLimitSec": DEFAULT_MONTHLY_LIMIT_SEC,
        "minSessionSec": DEFAULT_MIN_SESSION_SEC,
        "idleTimeoutSec": DEFAULT_IDLE_TIMEOUT_SEC,
        "disconnectGraceSec": DEFAULT_DISCONNECT_GRACE_SEC,
        "exemptRoles": list(DEFAULT_EXEMPT_ROLES),
        "timezone": DEFAULT_QUOTA_TIMEZONE,
        "updatedBy": None,
        "updatedAt": None,
    }


def _format_policy_row(row: dict[str, Any]) -> dict[str, Any]:
    raw_roles = row.get("exempt_roles_json")
    if isinstance(raw_roles, str):
        try:
            roles = json.loads(raw_roles)
        except json.JSONDecodeError:
            roles = list(DEFAULT_EXEMPT_ROLES)
    elif isinstance(raw_roles, list):
        roles = raw_roles
    else:
        roles = list(DEFAULT_EXEMPT_ROLES)
    return {
        "enabled": bool(row.get("enabled", 1)),
        "enforcementMode": str(row.get("enforcement_mode") or "soft"),
        "defaultMonthlyLimitSec": int(row.get("default_monthly_limit_sec") or DEFAULT_MONTHLY_LIMIT_SEC),
        "minSessionSec": int(row.get("min_session_sec") or DEFAULT_MIN_SESSION_SEC),
        "idleTimeoutSec": int(
            row.get("idle_timeout_sec")
            if row.get("idle_timeout_sec") is not None
            else DEFAULT_IDLE_TIMEOUT_SEC
        ),
        "disconnectGraceSec": int(
            row.get("disconnect_grace_sec")
            if row.get("disconnect_grace_sec") is not None
            else DEFAULT_DISCONNECT_GRACE_SEC
        ),
        "exemptRoles": [str(r).strip().lower() for r in roles if str(r).strip()],
        "timezone": str(row.get("timezone") or DEFAULT_QUOTA_TIMEZONE),
        "updatedBy": int(row["updated_by"]) if row.get("updated_by") is not None else None,
        "updatedAt": to_iso(row.get("updated_at")),
    }


def _format_unsettled_row(row: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": row["id"],
        "userId": int(row["user_id"]),
        "status": row["status"],
        "endReason": row.get("end_reason"),
        "readyAt": to_unix(row.get("ready_at")),
        "expiresAt": to_unix(row.get("expires_at")),
        "endedAt": to_unix(row.get("ended_at")),
        "billedAt": to_unix(row.get("billed_at")),
    }


class QuotaRepository(Protocol):
    async def get_policy(self) -> dict[str, Any]: ...

    async def save_policy(self, updates: dict[str, Any], *, actor_id: int | None) -> dict[str, Any]: ...

    async def get_user_monthly(self, user_id: int, period_ym: str) -> dict[str, Any]: ...

    async def list_user_monthly_periods(
        self, user_id: int, periods: list[str]
    ) -> dict[str, dict[str, Any]]: ...

    async def list_unsettled_for_user(self, user_id: int) -> list[dict[str, Any]]: ...

    async def list_unsettled_ended(self, *, limit: int = 100) -> list[dict[str, Any]]: ...

    async def mark_ended_and_settle(
        self,
        *,
        sid: str,
        user_id: int,
        end_reason: str,
        query_count: int,
        ended_at: float,
        ready_at: float | None,
        expires_at: float | None,
        tz_name: str,
    ) -> bool: ...


class MemoryQuotaRepository:
    def __init__(self, history_repo: MemorySessionHistoryRepository | None = None) -> None:
        self._policy = _default_policy_row()
        self._monthly: dict[tuple[int, str], dict[str, Any]] = {}
        self._history_repo = history_repo

    async def get_policy(self) -> dict[str, Any]:
        return {**self._policy, "exemptRoles": list(self._policy["exemptRoles"])}

    async def save_policy(self, updates: dict[str, Any], *, actor_id: int | None) -> dict[str, Any]:
        self._policy.update(updates)
        self._policy["updatedBy"] = actor_id
        self._policy["updatedAt"] = utc_now_iso()
        return await self.get_policy()

    async def get_user_monthly(self, user_id: int, period_ym: str) -> dict[str, Any]:
        row = self._monthly.get((int(user_id), period_ym))
        if row is None:
            return {"usedSec": 0, "bonusSec": 0, "overrideLimitSec": None}
        return dict(row)

    async def list_user_monthly_periods(
        self, user_id: int, periods: list[str]
    ) -> dict[str, dict[str, Any]]:
        uid = int(user_id)
        result: dict[str, dict[str, Any]] = {}
        for period_ym in periods:
            row = self._monthly.get((uid, period_ym))
            if row is not None:
                result[period_ym] = dict(row)
        return result

    async def set_user_monthly_for_test(
        self,
        user_id: int,
        period_ym: str,
        *,
        used_sec: int = 0,
        bonus_sec: int = 0,
        override_limit_sec: int | None = None,
    ) -> None:
        self._monthly[(int(user_id), period_ym)] = {
            "usedSec": int(used_sec),
            "bonusSec": int(bonus_sec),
            "overrideLimitSec": override_limit_sec,
        }

    async def list_unsettled_for_user(self, user_id: int) -> list[dict[str, Any]]:
        if self._history_repo is None:
            return []
        uid = int(user_id)
        rows = []
        for item in self._history_repo._items.values():
            if int(item["user_id"]) != uid:
                continue
            if item.get("billed_at") is not None:
                continue
            if item.get("ready_at") is not None or item["status"] in ("PROVISIONING", "READY"):
                rows.append(_format_unsettled_row(item))
        return rows

    async def list_unsettled_ended(self, *, limit: int = 100) -> list[dict[str, Any]]:
        if self._history_repo is None:
            return []
        rows = []
        for item in self._history_repo._items.values():
            if item.get("billed_at") is not None:
                continue
            if item.get("ended_at") is not None and item.get("ready_at") is not None:
                rows.append(_format_unsettled_row(item))
                if len(rows) >= limit:
                    break
        return rows

    async def mark_ended_and_settle(
        self,
        *,
        sid: str,
        user_id: int,
        end_reason: str,
        query_count: int,
        ended_at: float,
        ready_at: float | None,
        expires_at: float | None,
        tz_name: str,
    ) -> bool:
        if self._history_repo is None:
            return False
        row = self._history_repo._items.get(sid)
        if row is None or row.get("billed_at") is not None:
            return False

        eff_ready = to_unix(row.get("ready_at"))
        if eff_ready is None:
            eff_ready = ready_at
        eff_expires = to_unix(row.get("expires_at"))
        if eff_expires is None:
            eff_expires = expires_at
        eff_ended = to_unix(row.get("ended_at"))
        if eff_ended is None:
            eff_ended = ended_at

        if eff_ready is not None:
            period_ym, _ = period_and_reset_for(eff_ready, tz_name)
            billed_sec = compute_entitled_sec(eff_ready, eff_ended, eff_expires)
        else:
            period_ym = None
            billed_sec = 0

        now_iso = utc_now_iso()
        row["status"] = "ENDED"
        if not row.get("end_reason"):
            row["end_reason"] = end_reason
        row["query_count"] = int(row.get("query_count") or 0) + max(0, int(query_count))
        if row.get("ready_at") is None and eff_ready is not None:
            row["ready_at"] = to_iso(eff_ready)
        if row.get("expires_at") is None and eff_expires is not None:
            row["expires_at"] = to_iso(eff_expires)
        if row.get("ended_at") is None:
            row["ended_at"] = to_iso(eff_ended)
        row["period_ym"] = period_ym
        row["billed_sec"] = billed_sec
        row["billed_at"] = now_iso
        row["updated_at"] = now_iso

        if period_ym and billed_sec > 0:
            key = (int(user_id), period_ym)
            monthly = self._monthly.setdefault(
                key,
                {"usedSec": 0, "bonusSec": 0, "overrideLimitSec": None},
            )
            monthly["usedSec"] = int(monthly["usedSec"]) + billed_sec
        return True


class MySQLQuotaRepository:
    def __init__(self, pool: MySQLConnectionPool) -> None:
        self.pool = pool

    def _get_policy_sync(self) -> dict[str, Any]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT enabled, enforcement_mode, default_monthly_limit_sec,
                           min_session_sec, idle_timeout_sec, disconnect_grace_sec,
                           exempt_roles_json, timezone, updated_by, updated_at
                    FROM playground_quota_policy
                    WHERE id = 1
                    """
                )
                row = cur.fetchone()
        if not row:
            return _default_policy_row()
        return _format_policy_row(row)

    def _save_policy_sync(self, updates: dict[str, Any], *, actor_id: int | None) -> dict[str, Any]:
        current = self._get_policy_sync()
        merged = {**current, **updates}
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO playground_quota_policy
                        (id, enabled, enforcement_mode, default_monthly_limit_sec,
                         min_session_sec, idle_timeout_sec, disconnect_grace_sec,
                         exempt_roles_json, timezone, updated_by)
                    VALUES (1, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    ON DUPLICATE KEY UPDATE
                        enabled = VALUES(enabled),
                        enforcement_mode = VALUES(enforcement_mode),
                        default_monthly_limit_sec = VALUES(default_monthly_limit_sec),
                        min_session_sec = VALUES(min_session_sec),
                        idle_timeout_sec = VALUES(idle_timeout_sec),
                        disconnect_grace_sec = VALUES(disconnect_grace_sec),
                        exempt_roles_json = VALUES(exempt_roles_json),
                        timezone = VALUES(timezone),
                        updated_by = VALUES(updated_by)
                    """,
                    (
                        1 if merged["enabled"] else 0,
                        merged["enforcementMode"],
                        int(merged["defaultMonthlyLimitSec"]),
                        int(merged["minSessionSec"]),
                        int(merged["idleTimeoutSec"]),
                        int(merged["disconnectGraceSec"]),
                        json.dumps(merged["exemptRoles"], ensure_ascii=False),
                        merged["timezone"],
                        actor_id,
                    ),
                )
            conn.commit()
        return self._get_policy_sync()

    def _get_user_monthly_sync(self, user_id: int, period_ym: str) -> dict[str, Any]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT used_sec, bonus_sec, override_limit_sec
                    FROM playground_user_quota_monthly
                    WHERE user_id = %s AND period_ym = %s
                    """,
                    (int(user_id), period_ym),
                )
                row = cur.fetchone()
        if not row:
            return {"usedSec": 0, "bonusSec": 0, "overrideLimitSec": None}
        return {
            "usedSec": int(row["used_sec"] or 0),
            "bonusSec": int(row["bonus_sec"] or 0),
            "overrideLimitSec": (
                int(row["override_limit_sec"])
                if row.get("override_limit_sec") is not None
                else None
            ),
        }

    def _list_user_monthly_periods_sync(
        self, user_id: int, periods: list[str]
    ) -> dict[str, dict[str, Any]]:
        if not periods:
            return {}
        placeholders = ", ".join(["%s"] * len(periods))
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    f"""
                    SELECT period_ym, used_sec, bonus_sec, override_limit_sec
                    FROM playground_user_quota_monthly
                    WHERE user_id = %s AND period_ym IN ({placeholders})
                    """,
                    [int(user_id), *periods],
                )
                rows = cur.fetchall()
        result: dict[str, dict[str, Any]] = {}
        for row in rows:
            result[str(row["period_ym"])] = {
                "usedSec": int(row["used_sec"] or 0),
                "bonusSec": int(row["bonus_sec"] or 0),
                "overrideLimitSec": (
                    int(row["override_limit_sec"])
                    if row.get("override_limit_sec") is not None
                    else None
                ),
            }
        return result

    def _list_unsettled_for_user_sync(self, user_id: int) -> list[dict[str, Any]]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, user_id, status, end_reason, ready_at, expires_at, ended_at, billed_at
                    FROM playground_session_history
                    WHERE user_id = %s
                      AND billed_at IS NULL
                      AND (ready_at IS NOT NULL OR status IN ('PROVISIONING', 'READY'))
                    ORDER BY created_at ASC
                    LIMIT 200
                    """,
                    (int(user_id),),
                )
                rows = cur.fetchall()
        return [_format_unsettled_row(r) for r in rows]

    def _list_unsettled_ended_sync(self, *, limit: int) -> list[dict[str, Any]]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, user_id, status, end_reason, ready_at, expires_at, ended_at, billed_at
                    FROM playground_session_history
                    WHERE billed_at IS NULL
                      AND ended_at IS NOT NULL
                      AND ready_at IS NOT NULL
                    ORDER BY ended_at ASC
                    LIMIT %s
                    """,
                    (int(limit),),
                )
                rows = cur.fetchall()
        return [_format_unsettled_row(r) for r in rows]

    def _mark_ended_and_settle_sync(
        self,
        *,
        sid: str,
        user_id: int,
        end_reason: str,
        query_count: int,
        ended_at: float,
        ready_at: float | None,
        expires_at: float | None,
        tz_name: str,
    ) -> bool:
        safe_qcount = max(0, int(query_count))
        with self.pool.connection() as conn:
            try:
                with conn.cursor() as cur:
                    cur.execute(
                        """
                        SELECT ready_at, expires_at, ended_at, billed_at
                        FROM playground_session_history
                        WHERE id = %s
                        FOR UPDATE
                        """,
                        (sid,),
                    )
                    existing = cur.fetchone()
                    if not existing or existing.get("billed_at") is not None:
                        conn.rollback()
                        return False

                    eff_ready = to_unix(existing.get("ready_at"))
                    if eff_ready is None:
                        eff_ready = ready_at
                    eff_expires = to_unix(existing.get("expires_at"))
                    if eff_expires is None:
                        eff_expires = expires_at
                    eff_ended = to_unix(existing.get("ended_at"))
                    if eff_ended is None:
                        eff_ended = ended_at

                    if eff_ready is not None:
                        period_ym, _ = period_and_reset_for(eff_ready, tz_name)
                        billed_sec = compute_entitled_sec(eff_ready, eff_ended, eff_expires)
                    else:
                        period_ym = None
                        billed_sec = 0

                    cur.execute(
                        """
                        UPDATE playground_session_history
                        SET status = 'ENDED',
                            end_reason = COALESCE(end_reason, %s),
                            query_count = query_count + %s,
                            ready_at = COALESCE(ready_at, %s),
                            expires_at = COALESCE(expires_at, %s),
                            ended_at = COALESCE(ended_at, %s),
                            period_ym = %s,
                            billed_sec = %s,
                            billed_at = CURRENT_TIMESTAMP(3)
                        WHERE id = %s AND billed_at IS NULL
                        """,
                        (
                            end_reason,
                            safe_qcount,
                            _to_mysql_utc(eff_ready),
                            _to_mysql_utc(eff_expires),
                            _to_mysql_utc(eff_ended),
                            period_ym,
                            billed_sec,
                            sid,
                        ),
                    )
                    if cur.rowcount != 1:
                        conn.rollback()
                        return False
                    if period_ym and billed_sec > 0:
                        cur.execute(
                            """
                            INSERT INTO playground_user_quota_monthly
                                (user_id, period_ym, used_sec)
                            VALUES (%s, %s, %s)
                            ON DUPLICATE KEY UPDATE
                                used_sec = used_sec + VALUES(used_sec)
                            """,
                            (int(user_id), period_ym, billed_sec),
                        )
                conn.commit()
                return True
            except Exception:
                conn.rollback()
                raise

    async def get_policy(self) -> dict[str, Any]:
        return await asyncio.to_thread(self._get_policy_sync)

    async def save_policy(self, updates: dict[str, Any], *, actor_id: int | None) -> dict[str, Any]:
        return await asyncio.to_thread(self._save_policy_sync, updates, actor_id=actor_id)

    async def get_user_monthly(self, user_id: int, period_ym: str) -> dict[str, Any]:
        return await asyncio.to_thread(self._get_user_monthly_sync, user_id, period_ym)

    async def list_user_monthly_periods(
        self, user_id: int, periods: list[str]
    ) -> dict[str, dict[str, Any]]:
        return await asyncio.to_thread(self._list_user_monthly_periods_sync, user_id, periods)

    async def list_unsettled_for_user(self, user_id: int) -> list[dict[str, Any]]:
        return await asyncio.to_thread(self._list_unsettled_for_user_sync, user_id)

    async def list_unsettled_ended(self, *, limit: int = 100) -> list[dict[str, Any]]:
        return await asyncio.to_thread(self._list_unsettled_ended_sync, limit=limit)

    async def mark_ended_and_settle(
        self,
        *,
        sid: str,
        user_id: int,
        end_reason: str,
        query_count: int,
        ended_at: float,
        ready_at: float | None,
        expires_at: float | None,
        tz_name: str,
    ) -> bool:
        return await asyncio.to_thread(
            self._mark_ended_and_settle_sync,
            sid=sid,
            user_id=user_id,
            end_reason=end_reason,
            query_count=query_count,
            ended_at=ended_at,
            ready_at=ready_at,
            expires_at=expires_at,
            tz_name=tz_name,
        )
