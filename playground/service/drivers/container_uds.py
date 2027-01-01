"""Driver communicating with isolated per-session containers through broker + Unix socket."""
from __future__ import annotations

import asyncio
import json
from collections.abc import AsyncIterator
from pathlib import Path

import httpx


async def _close_writer(writer: asyncio.StreamWriter) -> None:
    try:
        writer.close()
        await writer.wait_closed()
    except OSError:
        pass


class ContainerUdsDriver:
    def __init__(self, broker: httpx.AsyncClient, ipc_root: str = "/ipc"):
        self.broker = broker
        self.ipc_root = ipc_root

    async def open_command(self, sid: str, **command):
        reader, writer = await asyncio.open_unix_connection(f"{self.ipc_root}/{sid}/db.sock", limit=5_100_000)
        try:
            writer.write(json.dumps(command, ensure_ascii=False).encode() + b"\n")
            await writer.drain()
        except Exception:
            await _close_writer(writer)
            raise
        return reader, writer

    async def provision(
        self,
        sid: str,
        engine: str,
        dataset: str,
        limits: dict,
        init_sql: str | None = None,
    ) -> None:
        body: dict = {"limits": limits}
        if init_sql is not None:
            body["initSql"] = init_sql
        response = await self.broker.post(
            "/" + sid,
            params={"engine": engine, "dataset": dataset},
            json=body,
        )
        response.raise_for_status()

    async def destroy(self, sid: str) -> None:
        (await self.broker.delete("/" + sid)).raise_for_status()

    async def single(self, sid: str, op: str, **params) -> dict:
        reader, writer = await self.open_command(sid, op=op, **params)
        try:
            line = await asyncio.wait_for(reader.readline(), 12)
            return json.loads(line) if line else {}
        finally:
            await _close_writer(writer)

    async def stream_events(self, sid: str, op: str, **params) -> AsyncIterator[dict]:
        reader, writer = await self.open_command(sid, op=op, **params)
        try:
            async for line in reader:
                yield json.loads(line)
        finally:
            await _close_writer(writer)

    async def open_export(self, sid: str) -> tuple[dict, AsyncIterator[bytes]]:
        reader, writer = await self.open_command(sid, op="export")
        try:
            raw_head = await asyncio.wait_for(reader.readline(), 12)
            head = json.loads(raw_head) if raw_head else {}
        except Exception:
            await _close_writer(writer)
            raise
        if head.get("type") != "file":
            await _close_writer(writer)
            return head, _empty_stream()

        async def chunks() -> AsyncIterator[bytes]:
            try:
                while chunk := await reader.read(65536):
                    yield chunk
            finally:
                await _close_writer(writer)

        return head, chunks()

    async def usage(self) -> dict:
        return (await self.broker.get("/usage", timeout=6)).raise_for_status().json()

    def read_startup_error(self, sid: str) -> dict | None:
        path = Path(self.ipc_root) / sid / "startup_error.json"
        if not path.is_file():
            return None
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(data, dict) and data.get("message"):
                return data
        except (OSError, ValueError):
            pass
        return None


async def _empty_stream() -> AsyncIterator[bytes]:
    if False:
        yield b""
