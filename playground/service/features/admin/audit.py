"""Append-only admin audit log repositories (MySQL durable + Memory fallback)."""
from __future__ import annotations

import asyncio
import json
from typing import Any, Protocol

from core.time_utils import to_iso, utc_now_iso
from infrastructure.mysql import MySQLConnectionPool


class AuditRepository(Protocol):
    async def record(
        self,
        actor: dict | None,
        action: str,
        *,
        target_type: str,
        target_id: str | None = None,
        target_user_id: int | None = None,
        engine_id: str | None = None,
        result: str = "SUCCESS",
        error_code: str | None = None,
        request_id: str | None = None,
        details: dict[str, Any] | None = None,
        actor_type: str = "ADMIN",
    ) -> int: ...

    async def list_paginated(
        self,
        *,
        page: int = 1,
        size: int = 20,
        action: str | None = None,
        actor_id: int | None = None,
    ) -> dict: ...

    async def latest_id(self) -> int: ...


def _format_audit_row(row: dict) -> dict:
    raw_details = row.get("details_json")
    if isinstance(raw_details, str):
        try:
            details = json.loads(raw_details)
        except json.JSONDecodeError:
            details = None
    else:
        details = raw_details
    return {
        "id": int(row["id"]),
        "actorId": row.get("actor_id"),
        "actorName": row.get("actor_name"),
        "actorType": row.get("actor_type") or "ADMIN",
        "action": row["action"],
        "targetType": row["target_type"],
        "targetId": row.get("target_id"),
        "targetUserId": row.get("target_user_id"),
        "engineId": row.get("engine_id"),
        "result": row.get("result") or "SUCCESS",
        "errorCode": row.get("error_code"),
        "requestId": row.get("request_id"),
        "details": details,
        "createdAt": to_iso(row.get("created_at")),
    }


class MemoryAuditRepository:
    def __init__(self) -> None:
        self._items: list[dict] = []
        self._next_id = 1

    async def record(
        self,
        actor: dict | None,
        action: str,
        *,
        target_type: str,
        target_id: str | None = None,
        target_user_id: int | None = None,
        engine_id: str | None = None,
        result: str = "SUCCESS",
        error_code: str | None = None,
        request_id: str | None = None,
        details: dict[str, Any] | None = None,
        actor_type: str = "ADMIN",
    ) -> int:
        entry_id = self._next_id
        self._next_id += 1
        row = {
            "id": entry_id,
            "actor_id": actor.get("id") if actor else None,
            "actor_name": actor.get("name") if actor else None,
            "actor_type": actor_type,
            "action": action,
            "target_type": target_type,
            "target_id": target_id,
            "target_user_id": target_user_id,
            "engine_id": engine_id,
            "result": result,
            "error_code": error_code,
            "request_id": request_id,
            "details_json": details,
            "created_at": utc_now_iso(),
        }
        self._items.insert(0, row)
        return entry_id

    async def list_paginated(
        self,
        *,
        page: int = 1,
        size: int = 20,
        action: str | None = None,
        actor_id: int | None = None,
    ) -> dict:
        filtered = self._items
        if action:
            filtered = [r for r in filtered if r["action"] == action]
        if actor_id is not None:
            filtered = [r for r in filtered if r["actor_id"] == actor_id]
        total = len(filtered)
        start = max(0, (page - 1) * size)
        items = [_format_audit_row(r) for r in filtered[start : start + size]]
        return {"items": items, "total": total, "page": page, "size": size}

    async def latest_id(self) -> int:
        return self._items[0]["id"] if self._items else 0


class MySQLAuditRepository:
    def __init__(self, pool: MySQLConnectionPool):
        self.pool = pool

    def _record_sync(
        self,
        actor: dict | None,
        action: str,
        *,
        target_type: str,
        target_id: str | None,
        target_user_id: int | None,
        engine_id: str | None,
        result: str,
        error_code: str | None,
        request_id: str | None,
        details: dict[str, Any] | None,
        actor_type: str,
    ) -> int:
        details_json = json.dumps(details, ensure_ascii=False) if details is not None else None
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO playground_audit_log
                        (actor_id, actor_name, actor_type, action, target_type, target_id,
                         target_user_id, engine_id, result, error_code, request_id, details_json)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        actor.get("id") if actor else None,
                        actor.get("name") if actor else None,
                        actor_type,
                        action,
                        target_type,
                        target_id,
                        target_user_id,
                        engine_id,
                        result,
                        error_code,
                        request_id,
                        details_json,
                    ),
                )
                entry_id = int(cur.lastrowid)
            conn.commit()
        return entry_id

    def _list_paginated_sync(
        self,
        *,
        page: int,
        size: int,
        action: str | None,
        actor_id: int | None,
    ) -> dict:
        clauses: list[str] = []
        params: list[Any] = []
        if action:
            clauses.append("action = %s")
            params.append(action)
        if actor_id is not None:
            clauses.append("actor_id = %s")
            params.append(actor_id)
        where_sql = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        offset = max(0, (page - 1) * size)

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(f"SELECT COUNT(*) AS total FROM playground_audit_log {where_sql}", params)
                total = int(cur.fetchone()["total"])
                cur.execute(
                    f"""
                    SELECT id, actor_id, actor_name, actor_type, action, target_type, target_id,
                           target_user_id, engine_id, result, error_code, request_id,
                           details_json, created_at
                    FROM playground_audit_log
                    {where_sql}
                    ORDER BY created_at DESC, id DESC
                    LIMIT %s OFFSET %s
                    """,
                    [*params, size, offset],
                )
                rows = cur.fetchall()
        return {
            "items": [_format_audit_row(row) for row in rows],
            "total": total,
            "page": page,
            "size": size,
        }

    def _latest_id_sync(self) -> int:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT COALESCE(MAX(id), 0) AS latest_id FROM playground_audit_log")
                row = cur.fetchone()
        return int(row["latest_id"]) if row else 0

    async def record(
        self,
        actor: dict | None,
        action: str,
        *,
        target_type: str,
        target_id: str | None = None,
        target_user_id: int | None = None,
        engine_id: str | None = None,
        result: str = "SUCCESS",
        error_code: str | None = None,
        request_id: str | None = None,
        details: dict[str, Any] | None = None,
        actor_type: str = "ADMIN",
    ) -> int:
        return await asyncio.to_thread(
            self._record_sync,
            actor,
            action,
            target_type=target_type,
            target_id=target_id,
            target_user_id=target_user_id,
            engine_id=engine_id,
            result=result,
            error_code=error_code,
            request_id=request_id,
            details=details,
            actor_type=actor_type,
        )

    async def list_paginated(
        self,
        *,
        page: int = 1,
        size: int = 20,
        action: str | None = None,
        actor_id: int | None = None,
    ) -> dict:
        return await asyncio.to_thread(
            self._list_paginated_sync,
            page=page,
            size=size,
            action=action,
            actor_id=actor_id,
        )

    async def latest_id(self) -> int:
        return await asyncio.to_thread(self._latest_id_sync)
