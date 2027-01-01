"""Per-user non-reentrant asyncio lock registry for single-process lifecycle safety."""
from __future__ import annotations

import asyncio
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager


class _RefCountedLock:
    __slots__ = ("lock", "waiters")

    def __init__(self) -> None:
        self.lock = asyncio.Lock()
        self.waiters = 0


class UserLockRegistry:
    """Provides isolated asyncio.Lock instances keyed by user_id with auto-cleanup.

    Note: asyncio.Lock is NOT reentrant. Only top-level session lifecycle entrypoints
    should acquire this lock; internal helpers called under the lock must never
    re-acquire it.
    """

    def __init__(self) -> None:
        self._entries: dict[int, _RefCountedLock] = {}

    @asynccontextmanager
    async def acquire(self, user_id: int) -> AsyncIterator[None]:
        uid = int(user_id)
        entry = self._entries.get(uid)
        if entry is None:
            entry = _RefCountedLock()
            self._entries[uid] = entry
        entry.waiters += 1
        try:
            async with entry.lock:
                yield
        finally:
            entry.waiters -= 1
            if entry.waiters <= 0 and self._entries.get(uid) is entry:
                del self._entries[uid]
