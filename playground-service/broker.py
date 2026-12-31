"""Private Docker provisioner. Only exposes fixed sandbox operations on a Unix socket."""
import asyncio
import json
import os
import re
import time
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Literal
from uuid import UUID

import httpx
from fastapi import FastAPI, HTTPException

ROOT = Path("/ipc")
VOLUME = os.environ["IPC_VOLUME"]
IMAGE = "seeql-playground-sandbox:local"
LABEL = "seeql.playground"
PREFIX = "seeql-pg-"
docker = httpx.AsyncClient(transport=httpx.AsyncHTTPTransport(uds="/var/run/docker.sock"),
                           base_url="http://docker/v1.48", timeout=15)
mutex = asyncio.Lock()


async def containers():
    filters = {"label": [f"{LABEL}={VOLUME}"]}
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
                    if item["State"] != "running" or time.time() > item["Created"] + 3630:
                        await remove(item["Id"])
                    else:
                        live.add(item["Names"][0].removeprefix("/" + PREFIX))
                for directory in ROOT.iterdir():
                    if re.fullmatch("[a-f0-9]{32}", directory.name) and directory.name not in live:
                        (directory / "db.sock").unlink(missing_ok=True)
                        directory.rmdir()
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


@app.post("/{sid}")
async def provision(sid: UUID, dataset: Literal["empty", "shop", "school", "office"]):
    async with mutex:
        if len(await containers()) >= int(os.getenv("MAX_SANDBOXES", "10")):
            raise HTTPException(429, "Hết chỗ cho phiên mới.")
        directory = ROOT / sid.hex
        directory.mkdir(mode=0o700)
        os.chown(directory, 10001, 10001)
        config = {
            "Image": IMAGE, "Cmd": [dataset], "User": "10001:10001",
            "Labels": {LABEL: VOLUME},
            "HostConfig": {
                "AutoRemove": True, "NetworkMode": "none", "ReadonlyRootfs": True,
                "CapDrop": ["ALL"], "SecurityOpt": ["no-new-privileges:true"],
                "Memory": 128 << 20, "MemorySwap": 128 << 20, "NanoCpus": 250000000,
                "PidsLimit": 16, "LogConfig": {"Type": "none"},
                "Tmpfs": {"/workspace": "size=64m,uid=10001,gid=10001,mode=0700,noexec,nosuid,nodev"},
                "Mounts": [{"Type": "volume", "Source": VOLUME, "Target": "/ipc",
                            "VolumeOptions": {"Subpath": sid.hex, "NoCopy": True}}],
            },
        }
        result = await docker.post("/containers/create", params={"name": PREFIX + sid.hex}, json=config)
        cid = result.raise_for_status().json()["Id"]
        try:
            (await docker.post(f"/containers/{cid}/start")).raise_for_status()
        except Exception:
            await remove(cid)
            raise
    return {"started": True}


@app.delete("/{sid}")
async def destroy(sid: UUID):
    async with mutex:
        for item in await containers():
            if "/" + PREFIX + sid.hex in item["Names"]:
                await remove(item["Id"])
    return {"removed": True}
