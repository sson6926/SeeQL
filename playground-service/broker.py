"""Private Docker provisioner. Exposes engine-aware sandbox lifecycle operations over a Unix socket."""
import asyncio
import json
import os
import re
import shutil
import time
from contextlib import asynccontextmanager
from pathlib import Path
from uuid import UUID

import httpx
from fastapi import Body, FastAPI, HTTPException

from engines import registry

ROOT = Path("/ipc")
VOLUME = os.environ["IPC_VOLUME"]
LABEL = "seeql.playground"
ENGINE_LABEL = "seeql.playground.engine"
PREFIX = "seeql-pg-"
MAX_TOTAL_SANDBOXES = int(os.environ["MAX_TOTAL_SANDBOXES"]) if os.environ.get("MAX_TOTAL_SANDBOXES") else None
docker = httpx.AsyncClient(
    transport=httpx.AsyncHTTPTransport(uds="/var/run/docker.sock"),
    base_url="http://docker/v1.48",
    timeout=15,
)
mutex = asyncio.Lock()


async def containers(engine: str | None = None):
    labels = [f"{LABEL}={VOLUME}"]
    if engine:
        labels.append(f"{ENGINE_LABEL}={engine}")
    filters = {"label": labels}
    response = await docker.get("/containers/json", params={"all": 1, "filters": json.dumps(filters)})
    return response.raise_for_status().json()


async def remove(cid):
    result = await docker.delete(f"/containers/{cid}", params={"force": 1, "v": 1})
    if result.status_code != 404:
        result.raise_for_status()


async def sweep():
    while True:
        try:
            async with mutex:
                live = set()
                for item in await containers():
                    if item["State"] != "running" or time.time() > item["Created"] + 86460:
                        await remove(item["Id"])
                    else:
                        live.add(item["Names"][0].removeprefix("/" + PREFIX))
                for directory in ROOT.iterdir():
                    if (
                        re.fullmatch("[a-f0-9]{32}", directory.name)
                        and directory.name not in live
                        and not directory.is_symlink()
                        and directory.is_dir()
                    ):
                        shutil.rmtree(directory)
        except Exception as exc:
            print("cleanup:", exc)
        await asyncio.sleep(30)


@asynccontextmanager
async def lifespan(_):
    task = asyncio.create_task(sweep())
    yield
    task.cancel()
    await docker.aclose()


app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None)


def _parse_uid_gid(user_spec: str) -> tuple[int, int]:
    parts = user_spec.split(":")
    uid = int(parts[0])
    gid = int(parts[1]) if len(parts) > 1 else uid
    return uid, gid


@app.get("/engines")
async def list_engines():
    return [spec.id for spec in registry.enabled()]


@app.post("/{sid}")
async def provision(sid: UUID, dataset: str, engine: str | None = None, limits: dict = Body(default_factory=dict)):
    try:
        spec = registry.get(engine, require_enabled=True)
    except (KeyError, ValueError) as exc:
        raise HTTPException(400, str(exc))
    if dataset not in spec.datasets:
        raise HTTPException(422, f"Dataset '{dataset}' không hợp lệ cho {spec.displayName}.")
    try:
        parsed = spec.validate_limits(limits)
    except ValueError as exc:
        raise HTTPException(422, str(exc))
    runtime = spec.runtime
    if spec.mode != "container":
        raise HTTPException(400, f"Engine '{spec.id}' không dùng chế độ container.")

    async with mutex:
        all_items = await containers()
        if MAX_TOTAL_SANDBOXES is not None and len(all_items) >= MAX_TOTAL_SANDBOXES:
            raise HTTPException(429, "Host đã hết chỗ cho phiên mới.")
        engine_items = [
            item for item in all_items
            if item.get("Labels", {}).get(ENGINE_LABEL, registry.default_engine) == spec.id
        ]
        if len(engine_items) >= parsed.capacity:
            raise HTTPException(429, "Hết chỗ cho phiên mới.")

        uid, gid = _parse_uid_gid(runtime.user)
        directory = ROOT / sid.hex
        directory.mkdir(mode=0o700)
        os.chown(directory, uid, gid)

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
                "Source": VOLUME,
                "Target": "/ipc",
                "VolumeOptions": {"Subpath": sid.hex, "NoCopy": True},
            }],
        }
        config = {
            "Image": runtime.image,
            "Cmd": spec.render_cmd(dataset, parsed),
            "User": runtime.user,
            "Env": [f"{k}={v}" for k, v in runtime.env.items()],
            "Labels": {LABEL: VOLUME, ENGINE_LABEL: spec.id},
            "HostConfig": host_config,
        }
        result = await docker.post("/containers/create", params={"name": PREFIX + sid.hex}, json=config)
        cid = result.raise_for_status().json()["Id"]
        try:
            (await docker.post(f"/containers/{cid}/start")).raise_for_status()
        except Exception:
            await remove(cid)
            raise
    return {"started": True, "engine": spec.id}


@app.delete("/{sid}")
async def destroy(sid: UUID):
    async with mutex:
        for item in await containers():
            if "/" + PREFIX + sid.hex in item["Names"]:
                await remove(item["Id"])
    return {"removed": True}


async def usage(item):
    try:
        result = await docker.get(f"/containers/{item['Id']}/stats", params={"stream": "false"}, timeout=4)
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


@app.get("/usage")
async def metrics():
    live = [item for item in await containers() if item["State"] == "running"]
    values = await asyncio.gather(*(usage(item) for item in live))
    return {item["Names"][0].removeprefix("/" + PREFIX): value for item, value in zip(live, values)}
