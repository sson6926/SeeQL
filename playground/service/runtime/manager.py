"""Docker sandbox lifecycle manager (provision, destroy, usage, and periodic sweep)."""
from __future__ import annotations

import asyncio
import logging
import os
import re
import shutil
import time
from uuid import UUID

from core.config import BrokerSettings
from core.constants import (
    DATASET_KEY_RE,
    ENGINE_LABEL,
    MAX_INIT_SQL_BYTES,
    SANDBOX_LABEL,
    SANDBOX_PREFIX,
)
from core.exceptions import BadRequestError, TooManyRequestsError, ValidationError
from features.engines.registry import EngineRegistry
from runtime.docker_client import DockerClient

logger = logging.getLogger(__name__)
_SID_DIR_RE = re.compile(r"^[a-f0-9]{32}$")


def _parse_uid_gid(user_spec: str) -> tuple[int, int]:
    parts = user_spec.split(":")
    uid = int(parts[0])
    gid = int(parts[1]) if len(parts) > 1 else uid
    return uid, gid


class SandboxManager:
    def __init__(self, docker: DockerClient, registry: EngineRegistry, settings: BrokerSettings):
        self.docker = docker
        self.registry = registry
        self.settings = settings
        self._mutex = asyncio.Lock()

    def enabled_engines(self) -> list[str]:
        return [spec.id for spec in self.registry.enabled()]

    async def provision(
        self,
        sid: UUID,
        dataset: str,
        engine: str | None,
        payload: dict,
    ) -> dict:
        try:
            spec = self.registry.get(engine, require_enabled=True)
        except (KeyError, ValueError) as exc:
            raise BadRequestError(str(exc)) from exc

        if not DATASET_KEY_RE.fullmatch(dataset):
            raise ValidationError(f"Dataset '{dataset}' không hợp lệ.")

        if "limits" in payload or "initSql" in payload:
            limits_raw = payload.get("limits") or {}
            init_sql = payload.get("initSql")
        else:
            limits_raw = payload
            init_sql = None

        if init_sql is None:
            if dataset not in spec.datasets:
                raise ValidationError(f"Dataset '{dataset}' không hợp lệ cho {spec.displayName}.")
        else:
            if not isinstance(init_sql, str):
                raise ValidationError("initSql phải là chuỗi văn bản.")
            if len(init_sql.encode("utf-8")) > MAX_INIT_SQL_BYTES:
                raise ValidationError("initSql vượt quá giới hạn 5 MB.")

        try:
            parsed = spec.validate_limits(limits_raw)
        except ValueError as exc:
            raise ValidationError(str(exc)) from exc

        if spec.mode != "container":
            raise BadRequestError(f"Engine '{spec.id}' không dùng chế độ container.")

        runtime = spec.runtime
        async with self._mutex:
            all_items = await self.docker.list_containers()
            if (
                self.settings.max_total_sandboxes is not None
                and len(all_items) >= self.settings.max_total_sandboxes
            ):
                raise TooManyRequestsError("Host đã hết chỗ cho phiên mới.")

            engine_items = [
                item
                for item in all_items
                if item.get("Labels", {}).get(ENGINE_LABEL, self.registry.default_engine) == spec.id
            ]
            if len(engine_items) >= parsed.capacity:
                raise TooManyRequestsError("Hết chỗ cho phiên mới.")

            uid, gid = _parse_uid_gid(runtime.user)
            directory = self.settings.ipc_root / sid.hex
            directory.mkdir(mode=0o700)
            os.chown(directory, uid, gid)
            if init_sql is not None:
                init_file = directory / "init.sql"
                init_file.write_text(init_sql, encoding="utf-8")
                os.chmod(init_file, 0o444)

            host_config = {
                "AutoRemove": True,
                "NetworkMode": runtime.networkMode,
                "ReadonlyRootfs": runtime.readonlyRootfs,
                "CapDrop": ["ALL"],
                "SecurityOpt": ["no-new-privileges:true"],
                "Memory": parsed.memory << 20,
                "MemorySwap": parsed.memory << 20,
                "NanoCpus": parsed.cpu * 10_000_000,
                "PidsLimit": runtime.pidsLimit,
                "LogConfig": {"Type": "none"},
                "Tmpfs": dict(runtime.tmpfs),
                "Mounts": [{
                    "Type": "volume",
                    "Source": self.settings.ipc_volume,
                    "Target": "/ipc",
                    "VolumeOptions": {"Subpath": sid.hex, "NoCopy": True},
                }],
            }
            config = {
                "Image": runtime.image,
                "Cmd": spec.render_cmd(dataset, parsed),
                "User": runtime.user,
                "Env": [f"{k}={v}" for k, v in runtime.env.items()],
                "Labels": {SANDBOX_LABEL: self.settings.ipc_volume, ENGINE_LABEL: spec.id},
                "HostConfig": host_config,
            }
            try:
                cid = await self.docker.create_container(SANDBOX_PREFIX + sid.hex, config)
                try:
                    await self.docker.start_container(cid)
                except Exception:
                    await self.docker.remove_container(cid)
                    raise
            except Exception:
                shutil.rmtree(directory, ignore_errors=True)
                raise

        return {"started": True, "engine": spec.id}

    async def destroy(self, sid: UUID) -> dict:
        target_name = "/" + SANDBOX_PREFIX + sid.hex
        async with self._mutex:
            for item in await self.docker.list_containers():
                if target_name in item["Names"]:
                    await self.docker.remove_container(item["Id"])
        return {"removed": True}

    async def collect_usage(self) -> dict:
        live = [item for item in await self.docker.list_containers() if item["State"] == "running"]
        values = await asyncio.gather(*(self.docker.container_stats(item["Id"]) for item in live))
        return {
            item["Names"][0].removeprefix("/" + SANDBOX_PREFIX): value
            for item, value in zip(live, values)
        }

    async def sweep_once(self) -> None:
        async with self._mutex:
            live: set[str] = set()
            for item in await self.docker.list_containers():
                if item["State"] != "running" or time.time() > item["Created"] + 86460:
                    await self.docker.remove_container(item["Id"])
                else:
                    live.add(item["Names"][0].removeprefix("/" + SANDBOX_PREFIX))
            for directory in self.settings.ipc_root.iterdir():
                if (
                    _SID_DIR_RE.fullmatch(directory.name)
                    and directory.name not in live
                    and not directory.is_symlink()
                    and directory.is_dir()
                ):
                    shutil.rmtree(directory)

    async def sweep_loop(self) -> None:
        while True:
            try:
                await self.sweep_once()
            except Exception as exc:
                logger.warning("Sandbox cleanup sweep failed: %s", exc)
            await asyncio.sleep(self.settings.sweep_interval_sec)
