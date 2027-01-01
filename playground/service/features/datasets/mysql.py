"""MySQL (seeql_playground) + MinIO implementation of DatasetRepository (immutable UUID keys)."""
from __future__ import annotations

import asyncio
import logging
from pathlib import Path
import time
from typing import Any

from core.constants import DEFAULT_DATASETS_SEED_PATH
from core.exceptions import ConflictError, NotFoundError
from core.time_utils import to_iso
from features.datasets.schemas import (
    DatasetCreateRequest,
    DatasetUpdateRequest,
    init_sql_object_key,
    load_seed_datasets,
)
from infrastructure.minio import MinioSqlStorage
from infrastructure.mysql import MySQLConnectionPool

logger = logging.getLogger(__name__)


class MySQLMinioDatasetRepository:
    """Durable store: metadata in MySQL (pooled) + immutable UUID SQL scripts in MinIO."""

    def __init__(
        self,
        pool: MySQLConnectionPool,
        storage: MinioSqlStorage,
        *,
        seed_path: Path = DEFAULT_DATASETS_SEED_PATH,
    ):
        self.pool = pool
        self.storage = storage
        self.seed_path = seed_path

    def _format_row(self, row: dict, *, include_sql: bool = False) -> dict:
        engine_items = []
        for erow in row["_engines"]:
            item: dict[str, Any] = {
                "engineId": erow["engine_id"],
                "active": bool(erow["is_active"]),
                "hasInitSql": bool(erow["init_sql_key"]),
                "initSqlKey": erow["init_sql_key"],
                "exampleSql": erow["example_sql"] or "",
            }
            if include_sql:
                item["initSql"] = (
                    self.storage.read_text(erow["init_sql_key"]) if erow["init_sql_key"] else ""
                )
            engine_items.append(item)
        return {
            "id": row["id"],
            "key": row["dataset_key"],
            "name": row["name"],
            "description": row["description"] or "",
            "iconKey": row["icon_key"],
            "colorKey": row["color_key"],
            "enabled": bool(row["is_enabled"]),
            "isSystem": bool(row["is_system"]),
            "sortOrder": int(row["sort_order"]),
            "createdBy": row["created_by"],
            "updatedBy": row["updated_by"],
            "createdAt": to_iso(row["created_at"]),
            "updatedAt": to_iso(row["updated_at"]),
            "engines": engine_items,
        }

    def _fetch_row_on_cursor(self, cur: Any, key: str) -> dict | None:
        cur.execute(
            """
            SELECT id, dataset_key, name, description, icon_key, color_key,
                   is_enabled, is_system, sort_order, created_by, updated_by,
                   created_at, updated_at
            FROM playground_dataset
            WHERE dataset_key = %s
            """,
            (key,),
        )
        row = cur.fetchone()
        if not row:
            return None
        cur.execute(
            """
            SELECT dataset_id, engine_id, init_sql_key, example_sql, is_active
            FROM playground_dataset_engine
            WHERE dataset_id = %s
            ORDER BY id ASC
            """,
            (row["id"],),
        )
        row["_engines"] = list(cur.fetchall())
        return row

    def _upload_and_commit(self, conn: Any, pending_uploads: list[tuple[str, str]]) -> None:
        """Upload new immutable objects first, then commit MySQL; cleanup only new objects on failure."""
        uploaded_keys: list[str] = []
        try:
            for obj_key, sql_text in pending_uploads:
                self.storage.save_text(obj_key, sql_text)
                uploaded_keys.append(obj_key)
            conn.commit()
        except Exception:
            for obj_key in uploaded_keys:
                self.storage.delete_object(obj_key)
            raise

    def _delete_stale_objects(self, stale_keys: list[str]) -> None:
        for stale_key in stale_keys:
            if stale_key:
                self.storage.delete_object(stale_key)

    def _initialize_sync(self) -> None:
        last_exc: Exception | None = None
        for attempt in range(15):
            try:
                self.storage.ensure_bucket()
                with self.pool.connection() as conn:
                    with conn.cursor() as cur:
                        cur.execute("SELECT COUNT(*) AS total FROM playground_dataset")
                        total = int(cur.fetchone()["total"])
                    conn.commit()
                if total == 0:
                    self._seed_defaults_sync(actor_id=None)
                logger.info("Playground dataset store initialized (db=%s)", self.pool.database)
                return
            except Exception as exc:
                last_exc = exc
                logger.warning("Waiting for MinIO/datasets (%d/15): %s", attempt + 1, exc)
                time.sleep(1.5)
        raise RuntimeError(f"Unable to initialize dataset store: {last_exc}") from last_exc

    def _seed_defaults_sync(self, actor_id: int | None) -> list[dict]:
        seeds = load_seed_datasets(self.seed_path)
        stale_keys: list[str] = []
        pending_uploads: list[tuple[str, str]] = []

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                for seed in seeds:
                    key = seed["key"]
                    engines_map: dict[str, dict] = seed.get("engines", {})
                    cur.execute("SELECT id FROM playground_dataset WHERE dataset_key = %s", (key,))
                    existing = cur.fetchone()
                    if existing:
                        dataset_id = existing["id"]
                        cur.execute(
                            """
                            UPDATE playground_dataset
                            SET name = %s, description = %s, icon_key = %s, color_key = %s,
                                is_enabled = %s, is_system = %s, sort_order = %s, updated_by = %s
                            WHERE id = %s
                            """,
                            (
                                seed["name"],
                                seed.get("description", ""),
                                seed.get("iconKey", "database"),
                                seed.get("colorKey", "primary"),
                                1 if seed.get("enabled", True) else 0,
                                1 if seed.get("isSystem", False) else 0,
                                int(seed.get("sortOrder", 100)),
                                actor_id,
                                dataset_id,
                            ),
                        )
                        cur.execute(
                            "SELECT init_sql_key FROM playground_dataset_engine WHERE dataset_id = %s",
                            (dataset_id,),
                        )
                        for row in cur.fetchall():
                            if row["init_sql_key"]:
                                stale_keys.append(row["init_sql_key"])
                        cur.execute(
                            "DELETE FROM playground_dataset_engine WHERE dataset_id = %s",
                            (dataset_id,),
                        )
                    else:
                        cur.execute(
                            """
                            INSERT INTO playground_dataset
                                (dataset_key, name, description, icon_key, color_key,
                                 is_enabled, is_system, sort_order, created_by, updated_by)
                            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                            """,
                            (
                                key,
                                seed["name"],
                                seed.get("description", ""),
                                seed.get("iconKey", "database"),
                                seed.get("colorKey", "primary"),
                                1 if seed.get("enabled", True) else 0,
                                1 if seed.get("isSystem", False) else 0,
                                int(seed.get("sortOrder", 100)),
                                actor_id,
                                actor_id,
                            ),
                        )
                        dataset_id = cur.lastrowid

                    for engine_id, cfg in engines_map.items():
                        sql_text = cfg.get("initSql") or ""
                        obj_key: str | None = None
                        if sql_text.strip():
                            obj_key = init_sql_object_key(key, engine_id)
                            pending_uploads.append((obj_key, sql_text))
                        cur.execute(
                            """
                            INSERT INTO playground_dataset_engine
                                (dataset_id, engine_id, init_sql_key, example_sql, is_active)
                            VALUES (%s, %s, %s, %s, %s)
                            """,
                            (
                                dataset_id,
                                engine_id,
                                obj_key,
                                cfg.get("exampleSql", ""),
                                1 if cfg.get("active", True) else 0,
                            ),
                        )

            self._upload_and_commit(conn, pending_uploads)

        self._delete_stale_objects(stale_keys)
        return self._list_all_sync()

    def _list_all_sync(self) -> list[dict]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT id, dataset_key, name, description, icon_key, color_key,
                           is_enabled, is_system, sort_order, created_by, updated_by,
                           created_at, updated_at
                    FROM playground_dataset
                    ORDER BY sort_order ASC, id ASC
                    """
                )
                datasets = list(cur.fetchall())
                if not datasets:
                    return []
                ids = [row["id"] for row in datasets]
                placeholders = ",".join(["%s"] * len(ids))
                cur.execute(
                    f"""
                    SELECT dataset_id, engine_id, init_sql_key, example_sql, is_active
                    FROM playground_dataset_engine
                    WHERE dataset_id IN ({placeholders})
                    ORDER BY id ASC
                    """,
                    ids,
                )
                engines_by_dataset: dict[int, list[dict]] = {row["id"]: [] for row in datasets}
                for erow in cur.fetchall():
                    engines_by_dataset[erow["dataset_id"]].append(erow)
            for row in datasets:
                row["_engines"] = engines_by_dataset.get(row["id"], [])
            return [self._format_row(row, include_sql=False) for row in datasets]

    def _get_by_key_sync(self, key: str, include_sql: bool) -> dict | None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                row = self._fetch_row_on_cursor(cur, key)
        if not row:
            return None
        return self._format_row(row, include_sql=include_sql)

    def _read_engine_sql_sync(self, init_sql_key: str | None) -> str:
        return self.storage.read_text(init_sql_key) if init_sql_key else ""

    def _create_sync(self, payload: DatasetCreateRequest, actor_id: int) -> dict:
        pending_uploads: list[tuple[str, str]] = []

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1 FROM playground_dataset WHERE dataset_key = %s", (payload.key,))
                if cur.fetchone():
                    raise ConflictError(f"Mã dữ liệu mẫu '{payload.key}' đã tồn tại.")

                cur.execute(
                    """
                    INSERT INTO playground_dataset
                        (dataset_key, name, description, icon_key, color_key,
                         is_enabled, is_system, sort_order, created_by, updated_by)
                    VALUES (%s, %s, %s, %s, %s, %s, 0, %s, %s, %s)
                    """,
                    (
                        payload.key,
                        payload.name,
                        payload.description,
                        payload.iconKey,
                        payload.colorKey,
                        1 if payload.enabled else 0,
                        payload.sortOrder,
                        actor_id,
                        actor_id,
                    ),
                )
                dataset_id = cur.lastrowid

                for item in payload.engines:
                    obj_key: str | None = None
                    if item.initSql and item.initSql.strip():
                        obj_key = init_sql_object_key(payload.key, item.engineId)
                        pending_uploads.append((obj_key, item.initSql))
                    cur.execute(
                        """
                        INSERT INTO playground_dataset_engine
                            (dataset_id, engine_id, init_sql_key, example_sql, is_active)
                        VALUES (%s, %s, %s, %s, %s)
                        """,
                        (
                            dataset_id,
                            item.engineId,
                            obj_key,
                            item.exampleSql,
                            1 if item.active else 0,
                        ),
                    )

                self._upload_and_commit(conn, pending_uploads)
                created = self._fetch_row_on_cursor(cur, payload.key)
        return self._format_row(created, include_sql=True)

    def _update_sync(self, key: str, payload: DatasetUpdateRequest, actor_id: int) -> dict:
        stale_keys: list[str] = []
        pending_uploads: list[tuple[str, str]] = []

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                existing = self._fetch_row_on_cursor(cur, key)
                if not existing:
                    raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
                if existing["is_system"] and not payload.enabled:
                    raise ConflictError("Không thể tắt dữ liệu mẫu hệ thống.")

                old_by_engine = {e["engine_id"]: e for e in existing["_engines"]}
                incoming_engine_ids = {item.engineId for item in payload.engines}

                cur.execute(
                    """
                    UPDATE playground_dataset
                    SET name = %s, description = %s, icon_key = %s, color_key = %s,
                        is_enabled = %s, sort_order = %s, updated_by = %s
                    WHERE id = %s
                    """,
                    (
                        payload.name,
                        payload.description,
                        payload.iconKey,
                        payload.colorKey,
                        1 if payload.enabled else 0,
                        payload.sortOrder,
                        actor_id,
                        existing["id"],
                    ),
                )

                for engine_id, old_row in old_by_engine.items():
                    if engine_id not in incoming_engine_ids:
                        cur.execute(
                            "DELETE FROM playground_dataset_engine WHERE dataset_id = %s AND engine_id = %s",
                            (existing["id"], engine_id),
                        )
                        if old_row["init_sql_key"]:
                            stale_keys.append(old_row["init_sql_key"])

                for item in payload.engines:
                    old_row = old_by_engine.get(item.engineId)
                    old_key = old_row["init_sql_key"] if old_row else None
                    if item.initSql is None:
                        obj_key = old_key
                    elif item.initSql.strip():
                        obj_key = init_sql_object_key(key, item.engineId)
                        pending_uploads.append((obj_key, item.initSql))
                        if old_key:
                            stale_keys.append(old_key)
                    else:
                        obj_key = None
                        if old_key:
                            stale_keys.append(old_key)

                    if old_row:
                        cur.execute(
                            """
                            UPDATE playground_dataset_engine
                            SET init_sql_key = %s, example_sql = %s, is_active = %s
                            WHERE dataset_id = %s AND engine_id = %s
                            """,
                            (
                                obj_key,
                                item.exampleSql,
                                1 if item.active else 0,
                                existing["id"],
                                item.engineId,
                            ),
                        )
                    else:
                        cur.execute(
                            """
                            INSERT INTO playground_dataset_engine
                                (dataset_id, engine_id, init_sql_key, example_sql, is_active)
                            VALUES (%s, %s, %s, %s, %s)
                            """,
                            (
                                existing["id"],
                                item.engineId,
                                obj_key,
                                item.exampleSql,
                                1 if item.active else 0,
                            ),
                        )

                self._upload_and_commit(conn, pending_uploads)
                updated = self._fetch_row_on_cursor(cur, key)

        self._delete_stale_objects(stale_keys)
        return self._format_row(updated, include_sql=True)

    def _set_enabled_sync(self, key: str, enabled: bool, actor_id: int) -> dict:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                existing = self._fetch_row_on_cursor(cur, key)
                if not existing:
                    raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
                if existing["is_system"] and not enabled:
                    raise ConflictError("Không thể tắt dữ liệu mẫu hệ thống.")
                cur.execute(
                    "UPDATE playground_dataset SET is_enabled = %s, updated_by = %s WHERE id = %s",
                    (1 if enabled else 0, actor_id, existing["id"]),
                )
                conn.commit()
                updated = self._fetch_row_on_cursor(cur, key)
        return self._format_row(updated, include_sql=True)

    def _upsert_engine_sql_sync(self, key: str, engine_id: str, sql_text: str, actor_id: int) -> dict:
        stale_keys: list[str] = []
        pending_uploads: list[tuple[str, str]] = []

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                existing = self._fetch_row_on_cursor(cur, key)
                if not existing:
                    raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
                old_row = next((e for e in existing["_engines"] if e["engine_id"] == engine_id), None)
                old_key = old_row["init_sql_key"] if old_row else None

                obj_key: str | None = None
                if sql_text.strip():
                    obj_key = init_sql_object_key(key, engine_id)
                    pending_uploads.append((obj_key, sql_text))
                if old_key:
                    stale_keys.append(old_key)

                if old_row:
                    cur.execute(
                        """
                        UPDATE playground_dataset_engine
                        SET init_sql_key = %s, is_active = 1
                        WHERE dataset_id = %s AND engine_id = %s
                        """,
                        (obj_key, existing["id"], engine_id),
                    )
                else:
                    cur.execute(
                        """
                        INSERT INTO playground_dataset_engine
                            (dataset_id, engine_id, init_sql_key, example_sql, is_active)
                        VALUES (%s, %s, %s, '', 1)
                        """,
                        (existing["id"], engine_id, obj_key),
                    )
                cur.execute(
                    "UPDATE playground_dataset SET updated_by = %s WHERE id = %s",
                    (actor_id, existing["id"]),
                )

                self._upload_and_commit(conn, pending_uploads)
                updated = self._fetch_row_on_cursor(cur, key)

        self._delete_stale_objects(stale_keys)
        return self._format_row(updated, include_sql=True)

    def _delete_sync(self, key: str) -> dict:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                existing = self._fetch_row_on_cursor(cur, key)
                if not existing:
                    raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
                if existing["is_system"]:
                    raise ConflictError("Không thể xóa dữ liệu mẫu hệ thống.")
                keys_to_delete = [e["init_sql_key"] for e in existing["_engines"] if e["init_sql_key"]]
                cur.execute("DELETE FROM playground_dataset WHERE id = %s", (existing["id"],))
                conn.commit()

        self._delete_stale_objects(keys_to_delete)
        return {"deleted": True, "key": key, "name": existing["name"]}

    # Async repository interface delegating blocking I/O to worker threads
    async def initialize(self) -> None:
        await asyncio.to_thread(self._initialize_sync)

    async def close(self) -> None:
        # Pool lifecycle is owned by AppContext when shared across repositories.
        return None

    async def list_all(self) -> list[dict]:
        return await asyncio.to_thread(self._list_all_sync)

    async def get_by_key(self, key: str, *, include_sql: bool = False) -> dict | None:
        return await asyncio.to_thread(self._get_by_key_sync, key, include_sql)

    async def read_engine_sql(self, key: str, engine_id: str, init_sql_key: str | None) -> str:
        return await asyncio.to_thread(self._read_engine_sql_sync, init_sql_key)

    async def create(self, payload: DatasetCreateRequest, actor_id: int) -> dict:
        return await asyncio.to_thread(self._create_sync, payload, actor_id)

    async def update(self, key: str, payload: DatasetUpdateRequest, actor_id: int) -> dict:
        return await asyncio.to_thread(self._update_sync, key, payload, actor_id)

    async def set_enabled(self, key: str, enabled: bool, actor_id: int) -> dict:
        return await asyncio.to_thread(self._set_enabled_sync, key, enabled, actor_id)

    async def upsert_engine_sql(self, key: str, engine_id: str, sql_text: str, actor_id: int) -> dict:
        return await asyncio.to_thread(self._upsert_engine_sql_sync, key, engine_id, sql_text, actor_id)

    async def delete(self, key: str) -> dict:
        return await asyncio.to_thread(self._delete_sync, key)

    async def reset_defaults(self, actor_id: int | None) -> list[dict]:
        return await asyncio.to_thread(self._seed_defaults_sync, actor_id)
