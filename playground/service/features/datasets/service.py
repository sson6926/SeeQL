"""Dataset business service: shared validation, formatting, and lightweight read caching."""
from __future__ import annotations

import time

from core.constants import DATASET_CACHE_TTL_SEC, MAX_INIT_SQL_BYTES
from core.exceptions import NotFoundError, ValidationError
from features.datasets.repository import DatasetRepository
from features.datasets.schemas import (
    DatasetCreateRequest,
    DatasetEngineInput,
    DatasetUpdateRequest,
    validate_sql_bytes,
)
from features.engines.registry import EngineRegistry


class DatasetService:
    def __init__(self, repository: DatasetRepository, registry: EngineRegistry):
        self.repository = repository
        self.registry = registry
        self._list_cache: list[dict] | None = None
        self._list_cached_at: float = 0.0

    @staticmethod
    def _normalize_key(key: str) -> str:
        return key.strip().lower()

    def _invalidate_cache(self) -> None:
        self._list_cache = None
        self._list_cached_at = 0.0

    def _validate_known_engines(self, engines: list[DatasetEngineInput]) -> None:
        for item in engines:
            if item.engineId not in self.registry.engines:
                raise ValidationError(f"Hệ quản trị '{item.engineId}' không tồn tại.")

    async def initialize(self) -> None:
        await self.repository.initialize()
        self._invalidate_cache()

    async def list_admin(self, *, use_cache: bool = True) -> list[dict]:
        now = time.monotonic()
        if use_cache and self._list_cache is not None and (now - self._list_cached_at) < DATASET_CACHE_TTL_SEC:
            return self._list_cache
        items = await self.repository.list_all()
        self._list_cache = items
        self._list_cached_at = now
        return items

    async def list_public(self, enabled_engine_ids: set[str]) -> list[dict]:
        rows = await self.list_admin(use_cache=True)
        result = []
        for row in rows:
            if not row["enabled"]:
                continue
            engines: list[str] = []
            examples: dict[str, str] = {}
            for erow in row["engines"]:
                eid = erow["engineId"]
                if erow["active"] and eid in enabled_engine_ids:
                    engines.append(eid)
                    if erow["exampleSql"]:
                        examples[eid] = erow["exampleSql"]
            if not engines:
                continue
            result.append({
                "key": row["key"],
                "name": row["name"],
                "description": row["description"],
                "iconKey": row["iconKey"],
                "colorKey": row["colorKey"],
                "isSystem": row["isSystem"],
                "sortOrder": row["sortOrder"],
                "engines": engines,
                "examples": examples,
            })
        return result

    async def get_admin(self, key: str) -> dict:
        normalized = self._normalize_key(key)
        item = await self.repository.get_by_key(normalized, include_sql=True)
        if not item:
            raise NotFoundError(f"Không tìm thấy dữ liệu mẫu '{normalized}'.")
        return item

    async def resolve_for_session(self, key: str, engine_id: str) -> dict:
        normalized = self._normalize_key(key)
        item = await self.repository.get_by_key(normalized, include_sql=False)
        if not item or not item["enabled"]:
            raise ValidationError(f"Dữ liệu mẫu '{normalized}' không tồn tại hoặc đang bị tắt.")
        match = next(
            (e for e in item["engines"] if e["engineId"] == engine_id and e["active"]),
            None,
        )
        if not match:
            raise ValidationError(
                f"Dữ liệu mẫu '{item['name']}' không hỗ trợ hệ quản trị '{engine_id}'."
            )
        init_sql = await self.repository.read_engine_sql(
            item["key"],
            engine_id,
            match["initSqlKey"],
        )
        return {
            "key": item["key"],
            "name": item["name"],
            "engineId": engine_id,
            "initSql": init_sql,
            "exampleSql": match["exampleSql"] or "",
        }

    async def create(self, payload: DatasetCreateRequest, actor_id: int) -> dict:
        self._validate_known_engines(payload.engines)
        created = await self.repository.create(payload, actor_id)
        self._invalidate_cache()
        return created

    async def update(self, key: str, payload: DatasetUpdateRequest, actor_id: int) -> dict:
        self._validate_known_engines(payload.engines)
        updated = await self.repository.update(self._normalize_key(key), payload, actor_id)
        self._invalidate_cache()
        return updated

    async def set_enabled(self, key: str, enabled: bool, actor_id: int) -> dict:
        updated = await self.repository.set_enabled(self._normalize_key(key), enabled, actor_id)
        self._invalidate_cache()
        return updated

    async def upload_engine_sql(self, key: str, engine_id: str, sql_text: str, actor_id: int) -> dict:
        normalized_engine = self._normalize_key(engine_id)
        if normalized_engine not in self.registry.engines:
            raise ValidationError(f"Hệ quản trị '{normalized_engine}' không tồn tại.")
        try:
            validate_sql_bytes(sql_text, MAX_INIT_SQL_BYTES, "SQL khởi tạo")
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc
        updated = await self.repository.upsert_engine_sql(
            self._normalize_key(key),
            normalized_engine,
            sql_text,
            actor_id,
        )
        self._invalidate_cache()
        return updated

    async def delete(self, key: str) -> dict:
        deleted = await self.repository.delete(self._normalize_key(key))
        self._invalidate_cache()
        return deleted

    async def reset_defaults(self, actor_id: int | None) -> list[dict]:
        items = await self.repository.reset_defaults(actor_id)
        self._invalidate_cache()
        return items
