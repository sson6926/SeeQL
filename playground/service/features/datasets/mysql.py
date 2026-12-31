"""MySQL (seeql_playground) + MinIO implementation of DatasetRepository."""
from __future__ import annotations

import asyncio
from datetime import datetime, timezone
import logging
from pathlib import Path
import time
from typing import Any

from core.constants import DEFAULT_DATASETS_SEED_PATH
from core.exceptions import ConflictError, NotFoundError
from features.datasets.schemas import (
    DatasetCreateRequest,
    DatasetUpdateRequest,
    init_sql_object_key,
    load_seed_datasets,
)
from infrastructure.minio import MinioSqlStorage
from infrastructure.mysql import MySQLConnectionPool

logger = logging.getLogger(__name__)

CREATE_DATASETS_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS playground_dataset (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dataset_key VARCHAR(64) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL DEFAULT '',
    icon_key VARCHAR(40) NOT NULL DEFAULT 'database',
    color_key VARCHAR(30) NOT NULL DEFAULT 'primary',
    is_enabled TINYINT(1) NOT NULL DEFAULT 1,
    is_system TINYINT(1) NOT NULL DEFAULT 0,
    sort_order INT NOT NULL DEFAULT 100,
    created_by BIGINT NULL,
    updated_by BIGINT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_playground_dataset_key (dataset_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
"""

CREATE_DATASET_ENGINES_TABLE_SQL = """
CREATE TABLE IF NOT EXISTS playground_dataset_engine (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    dataset_id BIGINT NOT NULL,
    engine_id VARCHAR(32) NOT NULL,
    init_sql_key VARCHAR(512) NULL,
    example_sql TEXT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_playground_dataset_engine (dataset_id, engine_id),
    CONSTRAINT fk_playground_dataset_engine_dataset
        FOREIGN KEY (dataset_id) REFERENCES playground_dataset(id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
"""


def _to_unix(value: Any) -> float | None:
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, datetime):
        if value.tzinfo is None:
            return value.replace(tzinfo=timezone.utc).timestamp()
        return value.timestamp()
    return None


class MySQLMinioDatasetRepository:
    """Durable store: metadata in MySQL (pooled) + SQL scripts in MinIO."""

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
            "createdAt": _to_unix(row["created_at"]),
            "updatedAt": _to_unix(row["updated_at"]),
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

    def _rollback_minio(self, backups: dict[str, str | None]) -> None:
        for obj_key, previous_content in backups.items():
            try:
                if previous_content is None:
                    self.storage.delete_object(obj_key)
                else:
                    self.storage.save_text(obj_key, previous_content)
            except Exception as exc:  # pragma: no cover - best-effort restore
                logger.warning("Failed to rollback MinIO object %s: %s", obj_key, exc)

    def _initialize_sync(self) -> None:
        last_exc: Exception | None = None
        for attempt in range(15):
            try:
                with self.pool.server_connection() as conn:
                    with conn.cursor() as cur:
                        cur.execute(
                            f"CREATE DATABASE IF NOT EXISTS `{self.pool.database}` "
                            "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
                        )
                    conn.commit()

                with self.pool.connection() as conn:
                    with conn.cursor() as cur:
                        cur.execute(CREATE_DATASETS_TABLE_SQL)
                        cur.execute(CREATE_DATASET_ENGINES_TABLE_SQL)
                        cur.execute("SELECT COUNT(*) AS total FROM playground_dataset")
                        total = int(cur.fetchone()["total"])
                    conn.commit()

                self.storage.ensure_bucket()
                if total == 0:
                    self._seed_defaults_sync(actor_id=None)
                logger.info("Playground dataset store initialized (db=%s)", self.pool.database)
                return
            except Exception as exc:
                last_exc = exc
                logger.warning("Waiting for MySQL/MinIO (%d/15): %s", attempt + 1, exc)
                time.sleep(2)
        raise RuntimeError(f"Unable to initialize dataset store: {last_exc}") from last_exc

    def _seed_defaults_sync(self, actor_id: int | None) -> list[dict]:
        seeds = load_seed_datasets(self.seed_path)
        stale_keys: list[str] = []
        pending_uploads: list[tuple[str, str]] = []
        backups: dict[str, str | None] = {}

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
                            "SELECT engine_id, init_sql_key FROM playground_dataset_engine WHERE dataset_id = %s",
                            (dataset_id,),
                        )
                        old_keys = {row["engine_id"]: row["init_sql_key"] for row in cur.fetchall()}
                        cur.execute(
                            "DELETE FROM playground_dataset_engine WHERE dataset_id = %s",
                            (dataset_id,),
                        )
                    else:
                        old_keys = {}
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

                    new_keys: set[str] = set()
                    for engine_id, cfg in engines_map.items():
                        sql_text = cfg.get("initSql") or ""
                        obj_key: str | None = None
                        if sql_text.strip():
                            obj_key = init_sql_object_key(key, engine_id)
                            pending_uploads.append((obj_key, sql_text))
                            new_keys.add(obj_key)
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

                    for stale_key in old_keys.values():
                        if stale_key and stale_key not in new_keys:
                            stale_keys.append(stale_key)

            try:
                for obj_key, sql_text in pending_uploads:
                    backups[obj_key] = self.storage.read_text_optional(obj_key)
                    self.storage.save_text(obj_key, sql_text)
                conn.commit()
            except Exception:
                self._rollback_minio(backups)
                raise

        for stale_key in stale_keys:
            self.storage.delete_object(stale_key)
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
        uploaded_keys: list[str] = []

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

                try:
                    for obj_key, sql_text in pending_uploads:
                        self.storage.save_text(obj_key, sql_text)
                        uploaded_keys.append(obj_key)
                    conn.commit()
                except Exception:
                    for obj_key in uploaded_keys:
                        self.storage.delete_object(obj_key)
                    raise

                created = self._fetch_row_on_cursor(cur, payload.key)
        return self._format_row(created, include_sql=True)

    def _update_sync(self, key: str, payload: DatasetUpdateRequest, actor_id: int) -> dict:
        stale_keys: list[str] = []
        pending_uploads: list[tuple[str, str]] = []
        backups: dict[str, str | None] = {}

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

                try:
                    for obj_key, sql_text in pending_uploads:
                        backups[obj_key] = self.storage.read_text_optional(obj_key)
                        self.storage.save_text(obj_key, sql_text)
                    conn.commit()
                except Exception:
                    self._rollback_minio(backups)
                    raise

                updated = self._fetch_row_on_cursor(cur, key)

        for stale in stale_keys:
            self.storage.delete_object(stale)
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
        stale_key: str | None = None
        backups: dict[str, str | None] = {}

        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                existing = self._fetch_row_on_cursor(cur, key)
                if not existing:
                    raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
                old_row = next((e for e in existing["_engines"] if e["engine_id"] == engine_id), None)

                obj_key: str | None = None
                if sql_text.strip():
                    obj_key = init_sql_object_key(key, engine_id)
                elif old_row and old_row["init_sql_key"]:
                    stale_key = old_row["init_sql_key"]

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

                try:
                    if obj_key:
                        backups[obj_key] = self.storage.read_text_optional(obj_key)
                        self.storage.save_text(obj_key, sql_text)
                    conn.commit()
                except Exception:
                    self._rollback_minio(backups)
                    raise

                updated = self._fetch_row_on_cursor(cur, key)

        if stale_key:
            self.storage.delete_object(stale_key)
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

        for obj_key in keys_to_delete:
            self.storage.delete_object(obj_key)
        return {"deleted": True, "key": key, "name": existing["name"]}

    # Async repository interface delegating blocking I/O to worker threads
    async def initialize(self) -> None:
        await asyncio.to_thread(self._initialize_sync)

    async def close(self) -> None:
        await asyncio.to_thread(self.pool.close_all)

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
