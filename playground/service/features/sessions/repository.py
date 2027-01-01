"""Redis persistence for playground sessions and one-time WebSocket tickets."""
from __future__ import annotations

import json
import time
from uuid import uuid4

from redis.asyncio import Redis

from core.constants import REDIS_PREFIX, TICKET_TTL_SEC
from core.exceptions import GoneError
from core.time_utils import to_unix

_CAS_REPLACE_LUA = """
if redis.call('get', KEYS[1]) == ARGV[1] then
    return redis.call('set', KEYS[1], ARGV[2], 'PXAT', ARGV[3])
end
"""

_CAS_DELETE_LUA = """
if redis.call('get', KEYS[1]) == ARGV[1] then
    return redis.call('del', KEYS[1])
end
"""


class SessionRepository:
    def __init__(self, redis: Redis, default_engine: str):
        self.redis = redis
        self.default_engine = default_engine

    @staticmethod
    def user_key(uid: int) -> str:
        return f"{REDIS_PREFIX}user:{uid}"

    async def get_current(self, key: str, sid: str | None = None) -> dict | None:
        raw = await self.redis.get(key)
        item = json.loads(raw) if raw else None
        if item:
            expires_at = to_unix(item.get("expiresAt"))
            if expires_at is not None and expires_at <= time.time():
                item = None
        if sid and (not item or item["id"] != sid):
            raise GoneError("Phiên không còn khả dụng.")
        if item:
            item.setdefault("engine", self.default_engine)
        return item

    async def create_if_absent(self, key: str, item: dict, *, ttl_sec: int) -> bool:
        return bool(await self.redis.set(key, json.dumps(item), ex=ttl_sec, nx=True))

    async def replace_if_match(self, key: str, original_raw: str, item: dict, deadline_ms: int):
        # A delayed provisioner must never overwrite a newer session for the same user.
        return await self.redis.eval(
            _CAS_REPLACE_LUA,
            1,
            key,
            original_raw,
            json.dumps(item),
            deadline_ms,
        )

    async def delete_if_match(self, key: str, item: dict):
        return await self.redis.eval(_CAS_DELETE_LUA, 1, key, json.dumps(item))

    async def list_all_sessions(self) -> list[dict]:
        seen = {key async for key in self.redis.scan_iter(match=f"{REDIS_PREFIX}user:*", count=500)}
        if not seen:
            return []
        key_list = list(seen)
        raw_values = await self.redis.mget(key_list)
        sessions: list[dict] = []
        for key, raw in zip(key_list, raw_values):
            if not raw:
                continue
            item = json.loads(raw)
            item.setdefault("engine", self.default_engine)
            item["userId"] = int(key.split(":")[-1])
            sessions.append(item)
        return sessions

    async def issue_ticket(self, value: str | int, *, namespace: str = "ticket") -> str:
        token = uuid4().hex
        await self.redis.set(f"{REDIS_PREFIX}{namespace}:{token}", str(value), ex=TICKET_TTL_SEC)
        return token

    async def consume_ticket(self, token: str, *, namespace: str = "ticket") -> str | None:
        return await self.redis.getdel(f"{REDIS_PREFIX}{namespace}:{token}")

    async def increment_query_count(self, sid: str, *, ttl_sec: int = 86400) -> None:
        key = f"{REDIS_PREFIX}qcount:{sid}"
        try:
            await self.redis.incr(key)
            await self.redis.expire(key, ttl_sec)
        except Exception:
            pass

    async def get_query_count(self, sid: str) -> int:
        key = f"{REDIS_PREFIX}qcount:{sid}"
        try:
            raw = await self.redis.get(key)
            return int(raw) if raw else 0
        except Exception:
            return 0

    async def pop_query_count(self, sid: str) -> int:
        key = f"{REDIS_PREFIX}qcount:{sid}"
        try:
            raw = await self.redis.getdel(key)
            return int(raw) if raw else 0
        except Exception:
            return 0

    @staticmethod
    def activity_key(sid: str) -> str:
        return f"{REDIS_PREFIX}activity:{sid}"

    async def init_activity(
        self,
        sid: str,
        *,
        last_activity_at: float,
        last_disconnected_at: str,
        ttl_sec: int,
    ) -> None:
        key = self.activity_key(sid)
        await self.redis.hset(
            key,
            mapping={
                "lastActivityAt": f"{last_activity_at:.3f}",
                "lastDisconnectedAt": last_disconnected_at,
            },
        )
        await self.redis.expire(key, max(60, int(ttl_sec)))

    async def update_activity_fields(
        self,
        sid: str,
        fields: dict[str, str],
        *,
        only_if_exists: bool = False,
    ) -> bool:
        key = self.activity_key(sid)
        if only_if_exists and not await self.redis.exists(key):
            return False
        await self.redis.hset(key, mapping=fields)
        return True

    async def extend_activity_ttl(self, sid: str, *, ttl_sec: int) -> None:
        key = self.activity_key(sid)
        if await self.redis.exists(key):
            await self.redis.expire(key, max(60, int(ttl_sec)))

    async def get_activity(self, sid: str) -> dict[str, str]:
        raw = await self.redis.hgetall(self.activity_key(sid))
        return dict(raw) if raw else {}

    async def delete_activity(self, sid: str) -> None:
        await self.redis.delete(self.activity_key(sid))
