"""Business service for user saved SQL queries."""
from __future__ import annotations

from core.constants import MAX_SAVED_QUERIES_PER_USER
from core.exceptions import ValidationError
from features.engines.registry import EngineRegistry
from features.saved_queries.repository import SavedQueryRepository
from features.saved_queries.schemas import SavedQueryCreateRequest, SavedQueryUpdateRequest


class SavedQueryService:
    def __init__(self, repo: SavedQueryRepository, registry: EngineRegistry):
        self.repo = repo
        self.registry = registry

    def _validate_engine(self, engine_id: str | None) -> None:
        if engine_id is not None and engine_id not in self.registry.engines:
            raise ValidationError(f"Hệ quản trị '{engine_id}' không tồn tại.")

    async def list_user_queries(
        self,
        user_id: int,
        *,
        dataset_key: str | None = None,
        engine_id: str | None = None,
    ) -> dict:
        items = await self.repo.list_by_user(
            user_id,
            dataset_key=dataset_key.strip().lower() if dataset_key else None,
            engine_id=engine_id.strip().lower() if engine_id else None,
        )
        return {
            "items": items,
            "total": len(items),
            "limit": MAX_SAVED_QUERIES_PER_USER,
        }

    async def create(self, user_id: int, payload: SavedQueryCreateRequest) -> dict:
        self._validate_engine(payload.engineId)
        return await self.repo.create(user_id, payload)

    async def update(self, user_id: int, query_id: int, payload: SavedQueryUpdateRequest) -> dict:
        self._validate_engine(payload.engineId)
        return await self.repo.update(user_id, query_id, payload)

    async def delete(self, user_id: int, query_id: int) -> None:
        await self.repo.delete(user_id, query_id)
