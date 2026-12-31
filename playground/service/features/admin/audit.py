"""Redis-backed admin audit log repository."""
from __future__ import annotations

import json
import time

from redis.asyncio import Redis

from core.constants import AUDIT_LIMIT, REDIS_PREFIX


class AuditRepository:
    def __init__(self, redis: Redis):
        self.redis = redis
        self._key = f"{REDIS_PREFIX}audit"

    async def record(self, actor: dict, action: str, **details) -> None:
        entry = {
            "actor": actor.get("name"),
            "actorId": actor["id"],
            "action": action,
            "at": time.time(),
            **details,
        }
        async with self.redis.pipeline() as pipe:
            await pipe.lpush(self._key, json.dumps(entry)).ltrim(self._key, 0, AUDIT_LIMIT - 1).execute()

    async def list_recent(self) -> list[dict]:
        rows = await self.redis.lrange(self._key, 0, AUDIT_LIMIT - 1)
        return [json.loads(row) for row in rows]
