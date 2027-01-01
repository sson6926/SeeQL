"""Best-effort session lifecycle history (MySQL durable + Memory fallback + reconciler)."""
from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
from datetime import datetime, timezone
import json
import logging
from typing import Any, Protocol

from core.time_utils import to_iso, to_unix, utc_now_iso
from infrastructure.mysql import MySQLConnectionPool

logger = logging.getLogger(__name__)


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


def _format_history_row(row: dict) -> dict:
    raw_limits = row.get("limits_json")
    if isinstance(raw_limits, str):
        try:
            limits = json.loads(raw_limits)
        except json.JSONDecodeError:
            limits = {}
    else:
        limits = raw_limits or {}
    return {
        "id": row["id"],
        "userId": int(row["user_id"]),
        "userName": row.get("user_name"),
        "sessionName": row["session_name"],
        "engineId": row["engine_id"],
        "datasetKey": row["dataset_key"],
        "status": row["status"],
        "endReason": row.get("end_reason"),
        "limits": limits,
        "extendedCount": int(row.get("extended_count") or 0),
        "queryCount": int(row.get("query_count") or 0),
        "failureCode": row.get("failure_code"),
        "failureMessage": row.get("failure_message"),
        "createdAt": to_iso(row.get("created_at")),
        "readyAt": to_iso(row.get("ready_at")),
        "expiresAt": to_iso(row.get("expires_at")),
        "endedAt": to_iso(row.get("ended_at")),
        "billedSec": int(row["billed_sec"]) if row.get("billed_sec") is not None else None,
        "updatedAt": to_iso(row.get("updated_at")),
    }


class SessionHistoryRepository(Protocol):
    async def insert_created(
        self,
        *,
        sid: str,
        user_id: int,
        user_name: str | None,
        session_name: str,
        engine_id: str,
        dataset_key: str,
        limits: dict[str, Any],
    ) -> None: ...

    async def mark_ready(self, sid: str, *, expires_at: float) -> None: ...

    async def mark_failed(
        self,
        sid: str,
        *,
        failure_code: str,
        failure_message: str,
    ) -> None: ...

    async def mark_extended(self, sid: str, *, expires_at: float) -> None: ...

    async def mark_ended(self, sid: str, *, end_reason: str, query_count: int = 0) -> None: ...

    async def list_open_session_ids(self) -> list[str]: ...

    async def list_open_sessions(self) -> list[dict[str, Any]]: ...

    async def list_paginated(
        self,
        *,
        page: int = 1,
        size: int = 20,
        user_id: int | None = None,
        engine: str | None = None,
        dataset: str | None = None,
        status: str | None = None,
    ) -> dict: ...

    async def get_user_usage_aggregates(
        self,
        user_id: int,
        *,
        period_ym: str,
        recent_periods: list[str],
        oldest_start_ts: float,
    ) -> dict[str, Any]: ...


class MemorySessionHistoryRepository:
    def __init__(self) -> None:
        self._items: dict[str, dict] = {}

    async def insert_created(
        self,
        *,
        sid: str,
        user_id: int,
        user_name: str | None,
        session_name: str,
        engine_id: str,
        dataset_key: str,
        limits: dict[str, Any],
    ) -> None:
        now = utc_now_iso()
        self._items[sid] = {
            "id": sid,
            "user_id": user_id,
            "user_name": user_name,
            "session_name": session_name,
            "engine_id": engine_id,
            "dataset_key": dataset_key,
            "status": "PROVISIONING",
            "end_reason": None,
            "limits_json": limits,
            "extended_count": 0,
            "query_count": 0,
            "failure_code": None,
            "failure_message": None,
            "created_at": now,
            "ready_at": None,
            "expires_at": None,
            "ended_at": None,
            "period_ym": None,
            "billed_sec": None,
            "billed_at": None,
            "updated_at": now,
        }

    async def mark_ready(self, sid: str, *, expires_at: float) -> None:
        row = self._items.get(sid)
        if not row:
            return
        now = utc_now_iso()
        row["status"] = "READY"
        row["ready_at"] = now
        row["expires_at"] = to_iso(expires_at)
        row["updated_at"] = now

    async def mark_failed(self, sid: str, *, failure_code: str, failure_message: str) -> None:
        row = self._items.get(sid)
        if not row:
            return
        now = utc_now_iso()
        row["status"] = "FAILED"
        row["end_reason"] = "PROVISION_FAILED"
        row["failure_code"] = failure_code[:64]
        row["failure_message"] = failure_message[:512]
        row["ended_at"] = now
        row["updated_at"] = now

    async def mark_extended(self, sid: str, *, expires_at: float) -> None:
        row = self._items.get(sid)
        if not row:
            return
        row["extended_count"] = int(row.get("extended_count") or 0) + 1
        row["expires_at"] = to_iso(expires_at)
        row["updated_at"] = utc_now_iso()

    async def mark_ended(self, sid: str, *, end_reason: str, query_count: int = 0) -> None:
        row = self._items.get(sid)
        if not row:
            return
        now = utc_now_iso()
        row["status"] = "ENDED"
        row["end_reason"] = end_reason
        row["query_count"] = int(row.get("query_count") or 0) + max(0, int(query_count))
        row["ended_at"] = now
        row["updated_at"] = now

    async def list_open_session_ids(self) -> list[str]:
        return [
            sid
            for sid, row in self._items.items()
            if row["status"] in ("PROVISIONING", "READY")
        ]

    async def list_open_sessions(self) -> list[dict[str, Any]]:
        return [
            {
                "id": row["id"],
                "userId": int(row["user_id"]),
                "status": row["status"],
                "endReason": row.get("end_reason"),
                "readyAt": to_unix(row.get("ready_at")),
                "expiresAt": to_unix(row.get("expires_at")),
                "endedAt": to_unix(row.get("ended_at")),
            }
            for row in self._items.values()
            if row["status"] in ("PROVISIONING", "READY")
        ]

    async def list_paginated(
        self,
        *,
        page: int = 1,
        size: int = 20,
        user_id: int | None = None,
        engine: str | None = None,
        dataset: str | None = None,
        status: str | None = None,
    ) -> dict:
        rows = list(self._items.values())
        if user_id is not None:
            uid = int(user_id)
            rows = [r for r in rows if int(r["user_id"]) == uid]
        if engine:
            rows = [r for r in rows if r["engine_id"] == engine]
        if dataset:
            rows = [r for r in rows if r["dataset_key"] == dataset]
        if status:
            rows = [r for r in rows if r["status"] == status]
        rows.sort(key=lambda r: r["created_at"], reverse=True)
        total = len(rows)
        start = max(0, (page - 1) * size)
        return {
            "items": [_format_history_row(r) for r in rows[start : start + size]],
            "total": total,
            "page": page,
            "size": size,
        }

    async def get_user_usage_aggregates(
        self,
        user_id: int,
        *,
        period_ym: str,
        recent_periods: list[str],
        oldest_start_ts: float,
    ) -> dict[str, Any]:
        uid = int(user_id)
        period_set = set(recent_periods)
        all_time = {"sessionCount": 0, "queryCount": 0, "billedSec": 0}
        settled_by_period: dict[str, dict[str, int]] = {}
        engine_all_time: dict[str, dict[str, int]] = {}
        settled_engine_current: dict[str, dict[str, int]] = {}
        unsettled_recent: list[dict[str, Any]] = []

        for row in self._items.values():
            if int(row["user_id"]) != uid:
                continue
            qcount = int(row.get("query_count") or 0)
            billed = int(row.get("billed_sec") or 0)
            eng = str(row["engine_id"])
            row_period = row.get("period_ym")

            all_time["sessionCount"] += 1
            all_time["queryCount"] += qcount
            all_time["billedSec"] += billed

            e_all = engine_all_time.setdefault(eng, {"sessionCount": 0, "queryCount": 0, "billedSec": 0})
            e_all["sessionCount"] += 1
            e_all["queryCount"] += qcount
            e_all["billedSec"] += billed

            if row_period is not None:
                if row_period in period_set:
                    p_agg = settled_by_period.setdefault(
                        row_period, {"sessionCount": 0, "queryCount": 0, "billedSec": 0}
                    )
                    p_agg["sessionCount"] += 1
                    p_agg["queryCount"] += qcount
                    p_agg["billedSec"] += billed
                if row_period == period_ym:
                    e_cur = settled_engine_current.setdefault(
                        eng, {"sessionCount": 0, "queryCount": 0, "billedSec": 0}
                    )
                    e_cur["sessionCount"] += 1
                    e_cur["queryCount"] += qcount
                    e_cur["billedSec"] += billed
            else:
                created_ts = to_unix(row.get("created_at"))
                if created_ts is not None and created_ts >= oldest_start_ts:
                    unsettled_recent.append(
                        {
                            "id": row["id"],
                            "engineId": eng,
                            "status": row["status"],
                            "queryCount": qcount,
                            "createdAt": created_ts,
                            "readyAt": to_unix(row.get("ready_at")),
                            "expiresAt": to_unix(row.get("expires_at")),
                            "endedAt": to_unix(row.get("ended_at")),
                        }
                    )

        return {
            "allTime": all_time,
            "settledByPeriod": settled_by_period,
            "engineAllTime": engine_all_time,
            "settledEngineCurrent": settled_engine_current,
            "unsettledRecent": unsettled_recent,
        }


class MySQLSessionHistoryRepository:
    def __init__(self, pool: MySQLConnectionPool):
        self.pool = pool

    def _insert_created_sync(
        self,
        *,
        sid: str,
        user_id: int,
        user_name: str | None,
        session_name: str,
        engine_id: str,
        dataset_key: str,
        limits: dict[str, Any],
    ) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO playground_session_history
                        (id, user_id, user_name, session_name, engine_id, dataset_key, status, limits_json)
                    VALUES (%s, %s, %s, %s, %s, %s, 'PROVISIONING', %s)
                    """,
                    (
                        sid,
                        user_id,
                        user_name,
                        session_name,
                        engine_id,
                        dataset_key,
                        json.dumps(limits, ensure_ascii=False),
                    ),
                )
            conn.commit()

    def _mark_ready_sync(self, sid: str, *, expires_at: float) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE playground_session_history
                    SET status = 'READY',
                        ready_at = CURRENT_TIMESTAMP(3),
                        expires_at = %s
                    WHERE id = %s AND status = 'PROVISIONING'
                    """,
                    (_to_mysql_utc(expires_at), sid),
                )
            conn.commit()

    def _mark_failed_sync(self, sid: str, *, failure_code: str, failure_message: str) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE playground_session_history
                    SET status = 'FAILED',
                        end_reason = 'PROVISION_FAILED',
                        failure_code = %s,
                        failure_message = %s,
                        ended_at = CURRENT_TIMESTAMP(3)
                    WHERE id = %s AND status IN ('PROVISIONING', 'READY')
                    """,
                    (failure_code[:64], failure_message[:512], sid),
                )
            conn.commit()

    def _mark_extended_sync(self, sid: str, *, expires_at: float) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE playground_session_history
                    SET extended_count = extended_count + 1,
                        expires_at = %s
                    WHERE id = %s AND status = 'READY'
                    """,
                    (_to_mysql_utc(expires_at), sid),
                )
            conn.commit()

    def _mark_ended_sync(self, sid: str, *, end_reason: str, query_count: int) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE playground_session_history
                    SET status = 'ENDED',
                        end_reason = %s,
                        query_count = query_count + %s,
                        ended_at = CURRENT_TIMESTAMP(3)
                    WHERE id = %s AND status IN ('PROVISIONING', 'READY')
                    """,
                    (end_reason, max(0, int(query_count)), sid),
                )
            conn.commit()

    def _list_open_session_ids_sync(self) -> list[str]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id
                    FROM playground_session_history
                    WHERE status IN ('PROVISIONING', 'READY')
                    LIMIT 500
                    """
                )
                return [row["id"] for row in cur.fetchall()]

    def _list_open_sessions_sync(self) -> list[dict[str, Any]]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, user_id, status, end_reason, ready_at, expires_at, ended_at
                    FROM playground_session_history
                    WHERE status IN ('PROVISIONING', 'READY')
                    LIMIT 500
                    """
                )
                rows = cur.fetchall()
        return [
            {
                "id": row["id"],
                "userId": int(row["user_id"]),
                "status": row["status"],
                "endReason": row.get("end_reason"),
                "readyAt": to_unix(row.get("ready_at")),
                "expiresAt": to_unix(row.get("expires_at")),
                "endedAt": to_unix(row.get("ended_at")),
            }
            for row in rows
        ]

    def _list_paginated_sync(
        self,
        *,
        page: int,
        size: int,
        user_id: int | None,
        engine: str | None,
        dataset: str | None,
        status: str | None,
    ) -> dict:
        clauses: list[str] = []
        params: list[Any] = []
        if user_id is not None:
            clauses.append("user_id = %s")
            params.append(int(user_id))
        if engine:
            clauses.append("engine_id = %s")
            params.append(engine)
        if dataset:
            clauses.append("dataset_key = %s")
            params.append(dataset)
        if status:
            clauses.append("status = %s")
            params.append(status)
        where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        offset = max(0, (page - 1) * size)

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(f"SELECT COUNT(*) AS total FROM playground_session_history {where_sql}", params)
                total = int(cur.fetchone()["total"])
                cur.execute(
                    f"""
                    SELECT id, user_id, user_name, session_name, engine_id, dataset_key,
                           status, end_reason, limits_json, extended_count, query_count,
                           failure_code, failure_message, created_at, ready_at,
                           expires_at, ended_at, billed_sec, updated_at
                    FROM playground_session_history
                    {where_sql}
                    ORDER BY created_at DESC
                    LIMIT %s OFFSET %s
                    """,
                    [*params, size, offset],
                )
                rows = cur.fetchall()
        return {
            "items": [_format_history_row(row) for row in rows],
            "total": total,
            "page": page,
            "size": size,
        }

    def _get_user_usage_aggregates_sync(
        self,
        user_id: int,
        *,
        period_ym: str,
        recent_periods: list[str],
        oldest_start_ts: float,
    ) -> dict[str, Any]:
        uid = int(user_id)
        oldest_utc = _to_mysql_utc(oldest_start_ts)
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT COUNT(*) AS session_count,
                           COALESCE(SUM(query_count), 0) AS query_count,
                           COALESCE(SUM(COALESCE(billed_sec, 0)), 0) AS billed_sec
                    FROM playground_session_history
                    WHERE user_id = %s
                    """,
                    (uid,),
                )
                tot = cur.fetchone() or {}
                all_time = {
                    "sessionCount": int(tot.get("session_count") or 0),
                    "queryCount": int(tot.get("query_count") or 0),
                    "billedSec": int(tot.get("billed_sec") or 0),
                }

                settled_by_period: dict[str, dict[str, int]] = {}
                if recent_periods:
                    placeholders = ", ".join(["%s"] * len(recent_periods))
                    cur.execute(
                        f"""
                        SELECT period_ym,
                               COUNT(*) AS session_count,
                               COALESCE(SUM(query_count), 0) AS query_count,
                               COALESCE(SUM(COALESCE(billed_sec, 0)), 0) AS billed_sec
                        FROM playground_session_history
                        WHERE user_id = %s AND period_ym IN ({placeholders})
                        GROUP BY period_ym
                        """,
                        [uid, *recent_periods],
                    )
                    for row in cur.fetchall():
                        settled_by_period[str(row["period_ym"])] = {
                            "sessionCount": int(row["session_count"] or 0),
                            "queryCount": int(row["query_count"] or 0),
                            "billedSec": int(row["billed_sec"] or 0),
                        }

                cur.execute(
                    """
                    SELECT engine_id,
                           COUNT(*) AS session_count,
                           COALESCE(SUM(query_count), 0) AS query_count,
                           COALESCE(SUM(COALESCE(billed_sec, 0)), 0) AS billed_sec
                    FROM playground_session_history
                    WHERE user_id = %s
                    GROUP BY engine_id
                    """,
                    (uid,),
                )
                engine_all_time = {
                    str(row["engine_id"]): {
                        "sessionCount": int(row["session_count"] or 0),
                        "queryCount": int(row["query_count"] or 0),
                        "billedSec": int(row["billed_sec"] or 0),
                    }
                    for row in cur.fetchall()
                }

                cur.execute(
                    """
                    SELECT engine_id,
                           COUNT(*) AS session_count,
                           COALESCE(SUM(query_count), 0) AS query_count,
                           COALESCE(SUM(COALESCE(billed_sec, 0)), 0) AS billed_sec
                    FROM playground_session_history
                    WHERE user_id = %s AND period_ym = %s
                    GROUP BY engine_id
                    """,
                    (uid, period_ym),
                )
                settled_engine_current = {
                    str(row["engine_id"]): {
                        "sessionCount": int(row["session_count"] or 0),
                        "queryCount": int(row["query_count"] or 0),
                        "billedSec": int(row["billed_sec"] or 0),
                    }
                    for row in cur.fetchall()
                }

                cur.execute(
                    """
                    SELECT id, engine_id, status, query_count,
                           created_at, ready_at, expires_at, ended_at
                    FROM playground_session_history
                    WHERE user_id = %s
                      AND period_ym IS NULL
                      AND created_at >= %s
                    ORDER BY created_at DESC
                    LIMIT 200
                    """,
                    (uid, oldest_utc),
                )
                unsettled_recent = [
                    {
                        "id": row["id"],
                        "engineId": str(row["engine_id"]),
                        "status": row["status"],
                        "queryCount": int(row.get("query_count") or 0),
                        "createdAt": to_unix(row.get("created_at")),
                        "readyAt": to_unix(row.get("ready_at")),
                        "expiresAt": to_unix(row.get("expires_at")),
                        "endedAt": to_unix(row.get("ended_at")),
                    }
                    for row in cur.fetchall()
                ]

        return {
            "allTime": all_time,
            "settledByPeriod": settled_by_period,
            "engineAllTime": engine_all_time,
            "settledEngineCurrent": settled_engine_current,
            "unsettledRecent": unsettled_recent,
        }

    async def insert_created(self, **kwargs) -> None:
        await asyncio.to_thread(self._insert_created_sync, **kwargs)

    async def mark_ready(self, sid: str, *, expires_at: float) -> None:
        await asyncio.to_thread(self._mark_ready_sync, sid, expires_at=expires_at)

    async def mark_failed(self, sid: str, *, failure_code: str, failure_message: str) -> None:
        await asyncio.to_thread(
            self._mark_failed_sync,
            sid,
            failure_code=failure_code,
            failure_message=failure_message,
        )

    async def mark_extended(self, sid: str, *, expires_at: float) -> None:
        await asyncio.to_thread(self._mark_extended_sync, sid, expires_at=expires_at)

    async def mark_ended(self, sid: str, *, end_reason: str, query_count: int = 0) -> None:
        await asyncio.to_thread(
            self._mark_ended_sync,
            sid,
            end_reason=end_reason,
            query_count=query_count,
        )

    async def list_open_session_ids(self) -> list[str]:
        return await asyncio.to_thread(self._list_open_session_ids_sync)

    async def list_open_sessions(self) -> list[dict[str, Any]]:
        return await asyncio.to_thread(self._list_open_sessions_sync)

    async def list_paginated(self, **kwargs) -> dict:
        return await asyncio.to_thread(self._list_paginated_sync, **kwargs)

    async def get_user_usage_aggregates(
        self,
        user_id: int,
        *,
        period_ym: str,
        recent_periods: list[str],
        oldest_start_ts: float,
    ) -> dict[str, Any]:
        return await asyncio.to_thread(
            self._get_user_usage_aggregates_sync,
            user_id,
            period_ym=period_ym,
            recent_periods=recent_periods,
            oldest_start_ts=oldest_start_ts,
        )


class BestEffortSessionHistory:
    """Wraps SessionHistoryRepository so persistence errors never fail user session flows."""

    def __init__(self, repo: SessionHistoryRepository):
        self.repo = repo

    async def record_created(
        self,
        *,
        sid: str,
        user_id: int,
        user_name: str | None,
        session_name: str,
        engine_id: str,
        dataset_key: str,
        limits: dict[str, Any],
        strict: bool = False,
    ) -> None:
        per_session_limits = {
            k: limits[k] for k in ("ttl", "memory", "cpu") if k in limits
        }
        try:
            await self.repo.insert_created(
                sid=sid,
                user_id=user_id,
                user_name=user_name,
                session_name=session_name,
                engine_id=engine_id,
                dataset_key=dataset_key,
                limits=per_session_limits,
            )
        except Exception as exc:
            if strict:
                raise
            logger.warning("Best-effort history insert_created failed for sid=%s: %s", sid, exc)

    async def record_ready(self, sid: str, *, expires_at: float) -> None:
        try:
            await self.repo.mark_ready(sid, expires_at=expires_at)
        except Exception as exc:
            logger.warning("Best-effort history mark_ready failed for sid=%s: %s", sid, exc)

    async def record_failed(self, sid: str, *, failure_code: str, failure_message: str) -> None:
        try:
            await self.repo.mark_failed(
                sid,
                failure_code=failure_code,
                failure_message=failure_message,
            )
        except Exception as exc:
            logger.warning("Best-effort history mark_failed failed for sid=%s: %s", sid, exc)

    async def record_extended(self, sid: str, *, expires_at: float) -> None:
        try:
            await self.repo.mark_extended(sid, expires_at=expires_at)
        except Exception as exc:
            logger.warning("Best-effort history mark_extended failed for sid=%s: %s", sid, exc)

    async def record_ended(self, sid: str, *, end_reason: str, query_count: int = 0) -> None:
        try:
            await self.repo.mark_ended(sid, end_reason=end_reason, query_count=query_count)
        except Exception as exc:
            logger.warning("Best-effort history mark_ended failed for sid=%s: %s", sid, exc)

    async def list_open_sessions(self) -> list[dict[str, Any]]:
        try:
            return await self.repo.list_open_sessions()
        except Exception as exc:
            logger.warning("Session history list_open_sessions failed: %s", exc)
            return []

    async def reconcile_stale(
        self,
        active_sids: set[str],
        pop_query_count: Callable[[str], Awaitable[int]],
    ) -> int:
        """Mark history rows stuck in PROVISIONING/READY that no longer exist in Redis as EXPIRED."""
        reconciled = 0
        try:
            open_sids = await self.repo.list_open_session_ids()
        except Exception as exc:
            logger.warning("Session history reconciler query failed: %s", exc)
            return 0
        for sid in open_sids:
            if sid in active_sids:
                continue
            try:
                count = await pop_query_count(sid)
                await self.repo.mark_ended(sid, end_reason="EXPIRED", query_count=count)
                reconciled += 1
            except Exception as exc:
                logger.warning("Session history reconcile failed for sid=%s: %s", sid, exc)
        return reconciled

    async def list_paginated(
        self,
        *,
        page: int = 1,
        size: int = 20,
        user_id: int | None = None,
        engine: str | None = None,
        dataset: str | None = None,
        status: str | None = None,
    ) -> dict:
        return await self.repo.list_paginated(
            page=page,
            size=size,
            user_id=user_id,
            engine=engine,
            dataset=dataset,
            status=status,
        )

    async def get_user_usage_aggregates(
        self,
        user_id: int,
        *,
        period_ym: str,
        recent_periods: list[str],
        oldest_start_ts: float,
    ) -> dict[str, Any]:
        try:
            return await self.repo.get_user_usage_aggregates(
                user_id,
                period_ym=period_ym,
                recent_periods=recent_periods,
                oldest_start_ts=oldest_start_ts,
            )
        except Exception as exc:
            logger.warning("Session history get_user_usage_aggregates failed for user=%s: %s", user_id, exc)
            return {
                "allTime": {"sessionCount": 0, "queryCount": 0, "billedSec": 0},
                "settledByPeriod": {},
                "engineAllTime": {},
                "settledEngineCurrent": {},
                "unsettledRecent": [],
            }
