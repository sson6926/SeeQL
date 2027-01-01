"""In-memory implementation of DatasetRepository for isolated tests and local runs without MySQL."""
from __future__ import annotations

from pathlib import Path

from core.constants import DEFAULT_DATASETS_SEED_PATH
from core.exceptions import ConflictError, NotFoundError
from core.time_utils import utc_now_iso
from features.datasets.schemas import (
    DatasetCreateRequest,
    DatasetUpdateRequest,
    init_sql_object_key,
    load_seed_datasets,
)


class MemoryDatasetRepository:
    def __init__(self, *, seed_path: Path = DEFAULT_DATASETS_SEED_PATH):
        self.seed_path = seed_path
        self._items: dict[str, dict] = {}
        self._next_id = 1
        self._load_seeds(actor_id=None)

    def _alloc_id(self) -> int:
        value = self._next_id
        self._next_id += 1
        return value

    def _load_seeds(self, actor_id: int | None) -> None:
        now = utc_now_iso()
        for seed in load_seed_datasets(self.seed_path):
            key = seed["key"]
            existing = self._items.get(key)
            engines = []
            for engine_id, cfg in seed.get("engines", {}).items():
                sql_text = cfg.get("initSql") or ""
                engines.append({
                    "engineId": engine_id,
                    "active": bool(cfg.get("active", True)),
                    "initSql": sql_text,
                    "initSqlKey": init_sql_object_key(key, engine_id) if sql_text.strip() else None,
                    "exampleSql": cfg.get("exampleSql", ""),
                })
            self._items[key] = {
                "id": existing["id"] if existing else self._alloc_id(),
                "key": key,
                "name": seed["name"],
                "description": seed.get("description", ""),
                "iconKey": seed.get("iconKey", "database"),
                "colorKey": seed.get("colorKey", "primary"),
                "enabled": bool(seed.get("enabled", True)),
                "isSystem": bool(seed.get("isSystem", False)),
                "sortOrder": int(seed.get("sortOrder", 100)),
                "createdBy": existing["createdBy"] if existing else actor_id,
                "updatedBy": actor_id,
                "createdAt": existing["createdAt"] if existing else now,
                "updatedAt": now,
                "engines": engines,
            }

    def _format(self, item: dict, *, include_sql: bool) -> dict:
        out = {k: v for k, v in item.items() if k != "engines"}
        engines = []
        for eng in item["engines"]:
            entry = {
                "engineId": eng["engineId"],
                "active": eng["active"],
                "hasInitSql": bool(eng["initSqlKey"]),
                "initSqlKey": eng["initSqlKey"],
                "exampleSql": eng["exampleSql"],
            }
            if include_sql:
                entry["initSql"] = eng["initSql"]
            engines.append(entry)
        out["engines"] = engines
        return out

    async def initialize(self) -> None:
        return None

    async def close(self) -> None:
        return None

    async def list_all(self) -> list[dict]:
        ordered = sorted(self._items.values(), key=lambda x: (x["sortOrder"], x["id"]))
        return [self._format(item, include_sql=False) for item in ordered]

    async def get_by_key(self, key: str, *, include_sql: bool = False) -> dict | None:
        item = self._items.get(key)
        if not item:
            return None
        return self._format(item, include_sql=include_sql)

    async def read_engine_sql(self, key: str, engine_id: str, init_sql_key: str | None) -> str:
        item = self._items.get(key)
        if not item:
            return ""
        match = next((e for e in item["engines"] if e["engineId"] == engine_id), None)
        return match["initSql"] if match else ""

    async def create(self, payload: DatasetCreateRequest, actor_id: int) -> dict:
        if payload.key in self._items:
            raise ConflictError(f"Mã dữ liệu mẫu '{payload.key}' đã tồn tại.")
        now = utc_now_iso()
        engines = []
        for item in payload.engines:
            sql_text = item.initSql or ""
            engines.append({
                "engineId": item.engineId,
                "active": item.active,
                "initSql": sql_text,
                "initSqlKey": init_sql_object_key(payload.key, item.engineId) if sql_text.strip() else None,
                "exampleSql": item.exampleSql,
            })
        self._items[payload.key] = {
            "id": self._alloc_id(),
            "key": payload.key,
            "name": payload.name,
            "description": payload.description,
            "iconKey": payload.iconKey,
            "colorKey": payload.colorKey,
            "enabled": payload.enabled,
            "isSystem": False,
            "sortOrder": payload.sortOrder,
            "createdBy": actor_id,
            "updatedBy": actor_id,
            "createdAt": now,
            "updatedAt": now,
            "engines": engines,
        }
        return self._format(self._items[payload.key], include_sql=True)

    async def update(self, key: str, payload: DatasetUpdateRequest, actor_id: int) -> dict:
        existing = self._items.get(key)
        if not existing:
            raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
        if existing["isSystem"] and not payload.enabled:
            raise ConflictError("Không thể tắt dữ liệu mẫu hệ thống.")
        old_by_engine = {e["engineId"]: e for e in existing["engines"]}
        engines = []
        for item in payload.engines:
            old = old_by_engine.get(item.engineId)
            sql_text = (old["initSql"] if old else "") if item.initSql is None else item.initSql
            engines.append({
                "engineId": item.engineId,
                "active": item.active,
                "initSql": sql_text,
                "initSqlKey": init_sql_object_key(key, item.engineId) if sql_text.strip() else None,
                "exampleSql": item.exampleSql,
            })
        existing.update({
            "name": payload.name,
            "description": payload.description,
            "iconKey": payload.iconKey,
            "colorKey": payload.colorKey,
            "enabled": payload.enabled,
            "sortOrder": payload.sortOrder,
            "updatedBy": actor_id,
            "updatedAt": utc_now_iso(),
            "engines": engines,
        })
        return self._format(existing, include_sql=True)

    async def set_enabled(self, key: str, enabled: bool, actor_id: int) -> dict:
        existing = self._items.get(key)
        if not existing:
            raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
        if existing["isSystem"] and not enabled:
            raise ConflictError("Không thể tắt dữ liệu mẫu hệ thống.")
        existing["enabled"] = enabled
        existing["updatedBy"] = actor_id
        existing["updatedAt"] = utc_now_iso()
        return self._format(existing, include_sql=True)

    async def upsert_engine_sql(self, key: str, engine_id: str, sql_text: str, actor_id: int) -> dict:
        existing = self._items.get(key)
        if not existing:
            raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
        old = next((e for e in existing["engines"] if e["engineId"] == engine_id), None)
        obj_key = init_sql_object_key(key, engine_id) if sql_text.strip() else None
        if old:
            old["initSql"] = sql_text
            old["initSqlKey"] = obj_key
            old["active"] = True
        else:
            existing["engines"].append({
                "engineId": engine_id,
                "active": True,
                "initSql": sql_text,
                "initSqlKey": obj_key,
                "exampleSql": "",
            })
        existing["updatedBy"] = actor_id
        existing["updatedAt"] = utc_now_iso()
        return self._format(existing, include_sql=True)

    async def delete(self, key: str) -> dict:
        existing = self._items.get(key)
        if not existing:
            raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{key}'.")
        if existing["isSystem"]:
            raise ConflictError("Không thể xóa dữ liệu mẫu hệ thống.")
        removed = self._items.pop(key)
        return {"deleted": True, "key": key, "name": removed["name"]}

    async def reset_defaults(self, actor_id: int | None) -> list[dict]:
        self._load_seeds(actor_id=actor_id)
        return await self.list_all()
