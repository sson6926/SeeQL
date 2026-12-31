"""Driver communicating with isolated per-session containers through broker + Unix socket."""
from __future__ import annotations

import asyncio
import json
from collections.abc import AsyncIterator

import httpx


class ContainerUdsDriver:
    def __init__(self, broker: httpx.AsyncClient, ipc_root: str = "/ipc"):
        self.broker = broker
        self.ipc_root = ipc_root

    async def open_command(self, sid: str, **command):
        reader, writer = await asyncio.open_unix_connection(f"{self.ipc_root}/{sid}/db.sock", limit=5_100_000)
        writer.write(json.dumps(command, ensure_ascii=False).encode() + b"\n")
        await writer.drain()
        return reader, writer

    async def provision(self, sid: str, engine: str, dataset: str, limits: dict) -> None:
        response = await self.broker.post(
            "/" + sid,
            params={"engine": engine, "dataset": dataset},
            json=limits,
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
            writer.close()

    async def stream_events(self, sid: str, op: str, **params) -> AsyncIterator[dict]:
        reader, writer = await self.open_command(sid, op=op, **params)
        try:
            async for line in reader:
                yield json.loads(line)
        finally:
            writer.close()

    async def open_export(self, sid: str) -> tuple[dict, AsyncIterator[bytes]]:
        reader, writer = await self.open_command(sid, op="export")
        head = json.loads(await reader.readline())
        if head.get("type") != "file":
            writer.close()
            return head, _empty_stream()

        async def chunks() -> AsyncIterator[bytes]:
            try:
                while chunk := await reader.read(65536):
                    yield chunk
            finally:
                writer.close()

        return head, chunks()

    async def usage(self) -> dict:
        return (await self.broker.get("/usage", timeout=6)).raise_for_status().json()


async def _empty_stream() -> AsyncIterator[bytes]:
    if False:
        yield b""
