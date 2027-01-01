"""Engine settings store: MySQL source-of-truth + Redis TTL cache (with Memory fallback)."""
from __future__ import annotations

import asyncio
import logging
from typing import Protocol

from redis.asyncio import Redis

from core.constants import REDIS_PREFIX, SETTINGS_CACHE_TTL_SEC
from core.exceptions import ValidationError
from features.engines.registry import EngineRegistry
from features.engines.schemas import EngineSettingState, EngineSpec, Limits
from infrastructure.mysql import MySQLConnectionPool

logger = logging.getLogger(__name__)


class EngineSettingsRepository(Protocol):
    async def get(self, engine_id: str) -> dict | None: ...
    async def list_all(self) -> dict[str, dict]: ...
    async def upsert(self, engine_id: str, state: EngineSettingState, actor_id: int | None) -> None: ...


class MemoryEngineSettingsRepository:
    def __init__(self) -> None:
        self._items: dict[str, dict] = {}

    async def get(self, engine_id: str) -> dict | None:
        return self._items.get(engine_id)

    async def list_all(self) -> dict[str, dict]:
        return dict(self._items)

    async def upsert(self, engine_id: str, state: EngineSettingState, actor_id: int | None) -> None:
        self._items[engine_id] = state.model_dump()


class MySQLEngineSettingsRepository:
    def __init__(self, pool: MySQLConnectionPool):
        self.pool = pool

    @staticmethod
    def _row_to_dict(row: dict) -> dict:
        return {
            "ttl": int(row["ttl_minutes"]),
            "capacity": int(row["capacity"]),
            "memory": int(row["memory_mb"]),
            "cpu": int(row["cpu_percent"]),
            "acceptingSessions": bool(row["accepting_sessions"]),
        }

    def _get_sync(self, engine_id: str) -> dict | None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT engine_id, ttl_minutes, capacity, memory_mb, cpu_percent, accepting_sessions
                    FROM playground_engine_setting
                    WHERE engine_id = %s
                    """,
                    (engine_id,),
                )
                row = cur.fetchone()
        return self._row_to_dict(row) if row else None

    def _list_all_sync(self) -> dict[str, dict]:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    SELECT engine_id, ttl_minutes, capacity, memory_mb, cpu_percent, accepting_sessions
                    FROM playground_engine_setting
                    """
                )
                rows = cur.fetchall()
        return {row["engine_id"]: self._row_to_dict(row) for row in rows}

    def _upsert_sync(self, engine_id: str, state: EngineSettingState, actor_id: int | None) -> None:
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    """
                    INSERT INTO playground_engine_setting
                        (engine_id, ttl_minutes, capacity, memory_mb, cpu_percent, accepting_sessions, updated_by)
                    VALUES (%s, %s, %s, %s, %s, %s, %s)
                    ON DUPLICATE KEY UPDATE
                        ttl_minutes = VALUES(ttl_minutes),
                        capacity = VALUES(capacity),
                        memory_mb = VALUES(memory_mb),
                        cpu_percent = VALUES(cpu_percent),
                        accepting_sessions = VALUES(accepting_sessions),
                        updated_by = VALUES(updated_by)
                    """,
                    (
                        engine_id,
                        state.ttl,
                        state.capacity,
                        state.memory,
                        state.cpu,
                        1 if state.acceptingSessions else 0,
                        actor_id,
                    ),
                )
            conn.commit()

    async def get(self, engine_id: str) -> dict | None:
        return await asyncio.to_thread(self._get_sync, engine_id)

    async def list_all(self) -> dict[str, dict]:
        return await asyncio.to_thread(self._list_all_sync)

    async def upsert(self, engine_id: str, state: EngineSettingState, actor_id: int | None) -> None:
        await asyncio.to_thread(self._upsert_sync, engine_id, state, actor_id)


class EngineSettingsStore:
    """Durable engine settings in MySQL (or Memory) with Redis 60s TTL cache."""

    def __init__(
        self,
        redis: Redis,
        registry: EngineRegistry,
        repo: EngineSettingsRepository | None = None,
    ):
        self.redis = redis
        self.registry = registry
        self.repo: EngineSettingsRepository = repo or MemoryEngineSettingsRepository()

    def cache_key(self, engine_id: str) -> str:
        return f"{REDIS_PREFIX}settings_cache:{engine_id}"

    async def _cache_set(self, engine_id: str, state: EngineSettingState) -> None:
        try:
            await self.redis.set(
                self.cache_key(engine_id),
                state.model_dump_json(),
                ex=SETTINGS_CACHE_TTL_SEC,
            )
        except Exception as exc:
            logger.debug("Ignoring Redis cache set failure for engine=%s: %s", engine_id, exc)

    async def _cache_invalidate(self, engine_id: str) -> None:
        try:
            await self.redis.delete(self.cache_key(engine_id))
        except Exception as exc:
            logger.warning("Failed to invalidate settings cache for engine=%s: %s", engine_id, exc)

    async def get_state(self, engine_id: str) -> EngineSettingState:
        spec = self.registry.get(engine_id, require_enabled=False)
        try:
            cached = await self.redis.get(self.cache_key(spec.id))
            if cached:
                return spec.validate_setting_state(cached)
        except Exception as exc:
            logger.debug("Settings cache miss/error for engine=%s: %s", spec.id, exc)

        stored = await self.repo.get(spec.id)
        state = spec.validate_setting_state(stored)
        await self._cache_set(spec.id, state)
        return state

    async def get_limits(self, engine_id: str) -> Limits:
        return (await self.get_state(engine_id)).to_limits()

    async def get_default_limits(self) -> Limits:
        return await self.get_limits(self.registry.default_engine)

    async def get_states_for_specs(self, specs: list[EngineSpec]) -> dict[str, EngineSettingState]:
        if not specs:
            return {}
        keys = [self.cache_key(spec.id) for spec in specs]
        cached_values: list[str | None]
        try:
            cached_values = await self.redis.mget(keys)
        except Exception:
            cached_values = [None] * len(specs)

        result: dict[str, EngineSettingState] = {}
        missing: list[EngineSpec] = []
        for spec, raw in zip(specs, cached_values):
            if raw:
                try:
                    result[spec.id] = spec.validate_setting_state(raw)
                    continue
                except Exception:
                    pass
            missing.append(spec)

        if missing:
            stored_map = await self.repo.list_all()
            for spec in missing:
                state = spec.validate_setting_state(stored_map.get(spec.id))
                result[spec.id] = state
                await self._cache_set(spec.id, state)
        return result

    async def save_settings(
        self,
        engine_id: str,
        payload: dict,
        *,
        actor_id: int | None = None,
    ) -> tuple[EngineSpec, EngineSettingState, EngineSettingState]:
        try:
            spec = self.registry.get(engine_id, require_enabled=True)
            before = await self.get_state(spec.id)
            clean = {k: v for k, v in payload.items() if k != "engine"}
            if not clean:
                after = spec.default_setting_state()
            else:
                merged = {**before.model_dump(), **clean}
                after = spec.validate_setting_state(merged)
        except (KeyError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc

        await self.repo.upsert(spec.id, after, actor_id)
        await self._cache_invalidate(spec.id)
        await self._cache_set(spec.id, after)
        return spec, before, after

    async def build_public_engines(self) -> list[dict]:
        enabled_specs = self.registry.enabled()
        states = await self.get_states_for_specs(enabled_specs)
        return [spec.public_metadata(states[spec.id]) for spec in enabled_specs]
