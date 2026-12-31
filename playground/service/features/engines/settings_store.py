"""Redis-backed per-engine limit settings store."""
from __future__ import annotations

from redis.asyncio import Redis

from core.constants import REDIS_PREFIX
from core.exceptions import ValidationError
from features.engines.registry import EngineRegistry
from features.engines.schemas import EngineSpec, Limits


class EngineSettingsStore:
    def __init__(self, redis: Redis, registry: EngineRegistry):
        self.redis = redis
        self.registry = registry

    def limits_key(self, engine_id: str) -> str:
        # Keep default engine key unchanged for backward compatibility with existing Redis state.
        if engine_id == self.registry.default_engine:
            return f"{REDIS_PREFIX}limits"
        return f"{REDIS_PREFIX}limits:{engine_id}"

    async def get_limits(self, engine_id: str) -> Limits:
        spec = self.registry.get(engine_id, require_enabled=False)
        raw = await self.redis.get(self.limits_key(spec.id))
        return spec.validate_limits(raw)

    async def get_default_limits(self) -> Limits:
        return await self.get_limits(self.registry.default_engine)

    async def get_limits_for_specs(self, specs: list[EngineSpec]) -> dict[str, Limits]:
        if not specs:
            return {}
        keys = [self.limits_key(spec.id) for spec in specs]
        raw_values = await self.redis.mget(keys)
        return {
            spec.id: spec.validate_limits(raw)
            for spec, raw in zip(specs, raw_values)
        }

    async def save_limits(self, engine_id: str, payload: dict) -> tuple[EngineSpec, Limits]:
        try:
            spec = self.registry.get(engine_id, require_enabled=True)
            clean = {k: v for k, v in payload.items() if k != "engine"}
            data = spec.default_limits() if not clean else spec.validate_limits(clean)
        except (KeyError, ValueError) as exc:
            raise ValidationError(str(exc)) from exc
        await self.redis.set(self.limits_key(spec.id), data.model_dump_json())
        return spec, data

    async def build_public_engines(self, public_datasets: list[dict]) -> list[dict]:
        enabled_specs = self.registry.enabled()
        limits_by_engine = await self.get_limits_for_specs(enabled_specs)
        items = []
        for spec in enabled_specs:
            meta = spec.public_metadata(limits_by_engine[spec.id])
            meta["datasets"] = [d["key"] for d in public_datasets if spec.id in d["engines"]]
            meta["examples"] = {
                d["key"]: d["examples"][spec.id]
                for d in public_datasets
                if spec.id in d["engines"] and d.get("examples", {}).get(spec.id)
            }
            items.append(meta)
        return items
