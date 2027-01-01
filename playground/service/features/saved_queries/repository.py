"""Saved query repositories (MySQL durable with per-user lock quota + Memory fallback)."""
from __future__ import annotations

import asyncio
from typing import Any, Protocol

from core.constants import MAX_SAVED_QUERIES_PER_USER
from core.exceptions import ConflictError, NotFoundError
from core.time_utils import to_iso, utc_now_iso
from features.saved_queries.schemas import SavedQueryCreateRequest, SavedQueryUpdateRequest
from infrastructure.mysql import MySQLConnectionPool


def _format_row(row: dict) -> dict:
    return {
        "id": int(row["id"]),
        "title": row["title"],
        "description": row.get("description") or "",
        "engineId": row.get("engine_id"),
        "datasetKey": row.get("dataset_key"),
        "sqlContent": row["sql_content"],
        "isPinned": bool(row.get("is_pinned")),
        "createdAt": to_iso(row.get("created_at")),
        "updatedAt": to_iso(row.get("updated_at")),
    }


class SavedQueryRepository(Protocol):
    async def list_by_user(
        self,
        user_id: int,
        *,
        dataset_key: str | None = None,
        engine_id: str | None = None,
    ) -> list[dict]: ...

    async def create(self, user_id: int, payload: SavedQueryCreateRequest) -> dict: ...

    async def update(self, user_id: int, query_id: int, payload: SavedQueryUpdateRequest) -> dict: ...

    async def delete(self, user_id: int, query_id: int) -> None: ...


class MemorySavedQueryRepository:
    def __init__(self) -> None:
        self._items: dict[int, dict] = {}
        self._next_id = 1

    async def list_by_user(
        self,
        user_id: int,
        *,
        dataset_key: str | None = None,
        engine_id: str | None = None,
    ) -> list[dict]:
        rows = [row for row in self._items.values() if row["user_id"] == user_id]
        if dataset_key:
            rows = [row for row in rows if row.get("dataset_key") == dataset_key]
        if engine_id:
            rows = [row for row in rows if row.get("engine_id") == engine_id]
        rows.sort(key=lambda r: (1 if r["is_pinned"] else 0, r["updated_at"], r["id"]), reverse=True)
        return [_format_row(row) for row in rows]

    async def create(self, user_id: int, payload: SavedQueryCreateRequest) -> dict:
        count = sum(1 for row in self._items.values() if row["user_id"] == user_id)
        if count >= MAX_SAVED_QUERIES_PER_USER:
            raise ConflictError(
                f"Bạn đã đạt giới hạn tối đa {MAX_SAVED_QUERIES_PER_USER} truy vấn đã lưu."
            )
        qid = self._next_id
        self._next_id += 1
        now = utc_now_iso()
        row = {
            "id": qid,
            "user_id": user_id,
            "title": payload.title,
            "description": payload.description,
            "engine_id": payload.engineId,
            "dataset_key": payload.datasetKey,
            "sql_content": payload.sqlContent,
            "is_pinned": payload.isPinned,
            "created_at": now,
            "updated_at": now,
        }
        self._items[qid] = row
        return _format_row(row)

    async def update(self, user_id: int, query_id: int, payload: SavedQueryUpdateRequest) -> dict:
        row = self._items.get(query_id)
        if not row or row["user_id"] != user_id:
            raise NotFoundError("Không tìm thấy truy vấn đã lưu.")
        row.update({
            "title": payload.title,
            "description": payload.description,
            "engine_id": payload.engineId,
            "dataset_key": payload.datasetKey,
            "sql_content": payload.sqlContent,
            "is_pinned": payload.isPinned,
            "updated_at": utc_now_iso(),
        })
        return _format_row(row)

    async def delete(self, user_id: int, query_id: int) -> None:
        row = self._items.get(query_id)
        if not row or row["user_id"] != user_id:
            raise NotFoundError("Không tìm thấy truy vấn đã lưu.")
        self._items.pop(query_id, None)


class MySQLSavedQueryRepository:
    def __init__(self, pool: MySQLConnectionPool):
        self.pool = pool

    def _list_by_user_sync(
        self,
        user_id: int,
        *,
        dataset_key: str | None,
        engine_id: str | None,
    ) -> list[dict]:
        clauses = ["user_id = %s"]
        params: list[Any] = [user_id]
        if dataset_key:
            clauses.append("dataset_key = %s")
            params.append(dataset_key)
        if engine_id:
            clauses.append("engine_id = %s")
            params.append(engine_id)
        where_sql = " AND ".join(clauses)
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    f"""
                    SELECT id, user_id, title, description, engine_id, dataset_key,
                           sql_content, is_pinned, created_at, updated_at
                    FROM playground_saved_query
                    WHERE {where_sql}
                    ORDER BY is_pinned DESC, updated_at DESC, id DESC
                    """,
                    params,
                )
                rows = cur.fetchall()
        return [_format_row(row) for row in rows]

    def _create_sync(self, user_id: int, payload: SavedQueryCreateRequest) -> dict:
        lock_name = f"pg_sq:{user_id}"
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT GET_LOCK(%s, 5) AS acquired", (lock_name,))
                lock_row = cur.fetchone()
                if not lock_row or not lock_row.get("acquired"):
                    raise ConflictError("Không thể lưu truy vấn ngay lúc này. Hãy thử lại.")
                try:
                    cur.execute(
                        "SELECT COUNT(*) AS total FROM playground_saved_query WHERE user_id = %s",
                        (user_id,),
                    )
                    total = int(cur.fetchone()["total"])
                    if total >= MAX_SAVED_QUERIES_PER_USER:
                        raise ConflictError(
                            f"Bạn đã đạt giới hạn tối đa {MAX_SAVED_QUERIES_PER_USER} truy vấn đã lưu."
                        )
                    cur.execute(
                        """
                        INSERT INTO playground_saved_query
                            (user_id, title, description, engine_id, dataset_key, sql_content, is_pinned)
                        VALUES (%s, %s, %s, %s, %s, %s, %s)
                        """,
                        (
                            user_id,
                            payload.title,
                            payload.description,
                            payload.engineId,
                            payload.datasetKey,
                            payload.sqlContent,
                            1 if payload.isPinned else 0,
                        ),
                    )
                    qid = int(cur.lastrowid)
                    conn.commit()
                    cur.execute(
                        """
                        SELECT id, user_id, title, description, engine_id, dataset_key,
                               sql_content, is_pinned, created_at, updated_at
                        FROM playground_saved_query
                        WHERE id = %s
                        """,
                        (qid,),
                    )
                    row = cur.fetchone()
                finally:
                    try:
                        cur.execute("SELECT RELEASE_LOCK(%s)", (lock_name,))
                    except Exception:
                        pass
        return _format_row(row)

    def _update_sync(self, user_id: int, query_id: int, payload: SavedQueryUpdateRequest) -> dict:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    UPDATE playground_saved_query
                    SET title = %s, description = %s, engine_id = %s,
                        dataset_key = %s, sql_content = %s, is_pinned = %s
                    WHERE id = %s AND user_id = %s
                    """,
                    (
                        payload.title,
                        payload.description,
                        payload.engineId,
                        payload.datasetKey,
                        payload.sqlContent,
                        1 if payload.isPinned else 0,
                        query_id,
                        user_id,
                    ),
                )
                if cur.rowcount == 0:
                    cur.execute(
                        "SELECT 1 FROM playground_saved_query WHERE id = %s AND user_id = %s",
                        (query_id, user_id),
                    )
                    if not cur.fetchone():
                        raise NotFoundError("Không tìm thấy truy vấn đã lưu.")
                conn.commit()
                cur.execute(
                    """
                    SELECT id, user_id, title, description, engine_id, dataset_key,
                           sql_content, is_pinned, created_at, updated_at
                    FROM playground_saved_query
                    WHERE id = %s AND user_id = %s
                    """,
                    (query_id, user_id),
                )
                row = cur.fetchone()
        return _format_row(row)

    def _delete_sync(self, user_id: int, query_id: int) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    "DELETE FROM playground_saved_query WHERE id = %s AND user_id = %s",
                    (query_id, user_id),
                )
                if cur.rowcount == 0:
                    raise NotFoundError("Không tìm thấy truy vấn đã lưu.")
                conn.commit()

    async def list_by_user(
        self,
        user_id: int,
        *,
        dataset_key: str | None = None,
        engine_id: str | None = None,
    ) -> list[dict]:
        return await asyncio.to_thread(
            self._list_by_user_sync,
            user_id,
            dataset_key=dataset_key,
            engine_id=engine_id,
        )

    async def create(self, user_id: int, payload: SavedQueryCreateRequest) -> dict:
        return await asyncio.to_thread(self._create_sync, user_id, payload)

    async def update(self, user_id: int, query_id: int, payload: SavedQueryUpdateRequest) -> dict:
        return await asyncio.to_thread(self._update_sync, user_id, query_id, payload)

    async def delete(self, user_id: int, query_id: int) -> None:
        await asyncio.to_thread(self._delete_sync, user_id, query_id)
