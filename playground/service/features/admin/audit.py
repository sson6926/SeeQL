"""Redis-backed admin audit log repository."""
from __future__ import annotations

import json

from redis.asyncio import Redis

from core.constants import AUDIT_LIMIT, REDIS_PREFIX
from core.time_utils import to_iso, utc_now_iso


class AuditRepository:
    def __init__(self, redis: Redis):
        self.redis = redis
        self._key = f"{REDIS_PREFIX}audit"

    async def record(self, actor: dict, action: str, **details) -> None:
        entry = {
            "actor": actor.get("name"),
            "actorId": actor["id"],
            "action": action,
            "createdAt": utc_now_iso(),
            **details,
        }
        async with self.redis.pipeline() as pipe:
            await pipe.lpush(self._key, json.dumps(entry)).ltrim(self._key, 0, AUDIT_LIMIT - 1).execute()

    async def list_recent(self) -> list[dict]:
        rows = await self.redis.lrange(self._key, 0, AUDIT_LIMIT - 1)
        result: list[dict] = []
        for raw in rows:
            entry = json.loads(raw)
            # Normalize legacy audit entries written with unix float "at".
            if "createdAt" not in entry and "at" in entry:
                entry["createdAt"] = to_iso(entry.pop("at"))
            elif "createdAt" in entry:
                entry["createdAt"] = to_iso(entry["createdAt"])
                entry.pop("at", None)
            result.append(entry)
        return result
