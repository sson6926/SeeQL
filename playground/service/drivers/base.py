"""Session driver interface abstracting container-per-session vs shared-server engines."""
from __future__ import annotations

from collections.abc import AsyncIterator
from typing import Protocol


class SessionDriver(Protocol):
    async def provision(
        self,
        sid: str,
        engine: str,
        dataset: str,
        limits: dict,
        init_sql: str | None = None,
    ) -> None: ...

    async def destroy(self, sid: str) -> None: ...

    async def single(self, sid: str, op: str, **params) -> dict: ...

    async def stream_events(self, sid: str, op: str, **params) -> AsyncIterator[dict]: ...

    async def open_export(self, sid: str) -> tuple[dict, AsyncIterator[bytes]]: ...

    async def usage(self) -> dict: ...
