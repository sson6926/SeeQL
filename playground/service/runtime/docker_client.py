"""Minimal Docker Engine HTTP client over Unix domain socket (broker-only)."""
from __future__ import annotations

import json

import httpx

from core.constants import ENGINE_LABEL, SANDBOX_LABEL


class DockerClient:
    def __init__(
        self,
        *,
        ipc_volume: str,
        socket_path: str = "/var/run/docker.sock",
        api_version: str = "v1.48",
        timeout: float = 15.0,
    ):
        self.ipc_volume = ipc_volume
        self._client = httpx.AsyncClient(
            transport=httpx.AsyncHTTPTransport(uds=socket_path),
            base_url=f"http://docker/{api_version}",
            timeout=timeout,
        )

    async def list_containers(self, engine: str | None = None) -> list[dict]:
        labels = [f"{SANDBOX_LABEL}={self.ipc_volume}"]
        if engine:
            labels.append(f"{ENGINE_LABEL}={engine}")
        response = await self._client.get(
            "/containers/json",
            params={"all": 1, "filters": json.dumps({"label": labels})},
        )
        return response.raise_for_status().json()

    async def create_container(self, name: str, config: dict) -> str:
        response = await self._client.post(
            "/containers/create",
            params={"name": name},
            json=config,
        )
        return response.raise_for_status().json()["Id"]

    async def start_container(self, cid: str) -> None:
        (await self._client.post(f"/containers/{cid}/start")).raise_for_status()

    async def remove_container(self, cid: str) -> None:
        result = await self._client.delete(f"/containers/{cid}", params={"force": 1, "v": 1})
        if result.status_code != 404:
            result.raise_for_status()

    async def container_stats(self, cid: str) -> dict | None:
        try:
            result = await self._client.get(
                f"/containers/{cid}/stats",
                params={"stream": "false"},
                timeout=4,
            )
            stats = result.raise_for_status().json()
            cpu, previous = stats["cpu_stats"], stats["precpu_stats"]
            elapsed = cpu["system_cpu_usage"] - previous["system_cpu_usage"]
            consumed = cpu["cpu_usage"]["total_usage"] - previous["cpu_usage"]["total_usage"]
            return {
                "cpu": round(100 * consumed * cpu["online_cpus"] / elapsed, 2),
                "memory": round(stats["memory_stats"]["usage"] / 1048576, 1),
            }
        except (httpx.HTTPError, KeyError, ZeroDivisionError):
            return None

    async def aclose(self) -> None:
        await self._client.aclose()
