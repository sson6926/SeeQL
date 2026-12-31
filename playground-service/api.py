import asyncio
import json
import logging
import os
import time
from typing import Literal
from uuid import uuid4

import httpx
from fastapi import BackgroundTasks, Depends, FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from redis.asyncio import Redis

app = FastAPI(docs_url=None, redoc_url=None)
store = Redis.from_url(os.environ["REDIS_URL"], decode_responses=True)
prefix = "seeql:playground:"
backend = httpx.AsyncClient(base_url=os.environ["BACKEND_URL"])
broker = httpx.AsyncClient(base_url="http://broker", timeout=25,
                           transport=httpx.AsyncHTTPTransport(uds="/ipc/control.sock"))


class Template(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    dataset: Literal["empty", "shop", "school", "office"]


async def owner(authorization: str = Header("")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(401)
    try:
        res = await backend.get("/api/users/me", headers={"Authorization": authorization})
        if res.status_code in (401, 403):
            raise HTTPException(res.status_code)
        body = res.raise_for_status().json()
        uid = int(body.get("data", body)["id"])
    except (httpx.HTTPError, ValueError, TypeError, KeyError):
        raise HTTPException(503, "Không thể xác thực tài khoản.")
    return prefix + "user:" + str(uid)


async def current(key, sid=None):
    item = json.loads(await store.get(key) or "null")
    if item and item.get("expiresAt", float("inf")) <= time.time():
        item = None
    if sid and (not item or item["id"] != sid):
        raise HTTPException(410, "Phiên không còn khả dụng.")
    return item


async def open_command(sid, **command):
    reader, writer = await asyncio.open_unix_connection(f"/ipc/{sid}/db.sock", limit=5_100_000)
    writer.write(json.dumps(command, ensure_ascii=False).encode() + b"\n")
    await writer.drain()
    return reader, writer


async def single(sid, op, **params):
    reader, writer = await open_command(sid, op=op, **params)
    try:
        line = await asyncio.wait_for(reader.readline(), 12)
        return json.loads(line) if line else {}
    finally:
        writer.close()


async def replace(key, original, item, deadline):
    # A delayed provisioner must never overwrite a newer session for the same user.
    return await store.eval("""
        if redis.call('get',KEYS[1]) == ARGV[1] then
            return redis.call('set',KEYS[1],ARGV[2],'PXAT',ARGV[3])
        end
    """, 1, key, original, json.dumps(item), deadline)


async def provision(key, item):
    sid = item["id"]
    original = json.dumps(item)
    try:
        response = await broker.post("/" + sid, params={"dataset": item["dataset"]})
        response.raise_for_status()
        for _ in range(100):
            try:
                info = await single(sid, "schema")
                break
            except (FileNotFoundError, ConnectionRefusedError):
                await asyncio.sleep(.1)
        else:
            raise TimeoutError()
        item.update(status="READY", expiresAt=info["expiresAt"])
        if await replace(key, original, item, int(info["expiresAt"] * 1000)):
            return
    except Exception:
        logging.exception("Provisioning failed")
        item.update(status="FAILED")
        await replace(key, original, item, int((time.time() + 30) * 1000))
    await broker.delete("/" + sid)


@app.get("/sessions")
async def get_sessions(key=Depends(owner)):
    item = await current(key)
    return [item] if item else []


@app.post("/sessions", status_code=202)
async def create(data: Template, tasks: BackgroundTasks, key=Depends(owner)):
    item = dict(**data.model_dump(), id=uuid4().hex, status="PROVISIONING")
    if not await store.set(key, json.dumps(item), ex=60, nx=True):
        raise HTTPException(409, "Bạn đã có một phiên.")
    tasks.add_task(provision, key, item)
    return item


@app.delete("/sessions/{sid}")
async def destroy(sid: str, key=Depends(owner)):
    item = await current(key, sid)
    if item["status"] == "PROVISIONING":
        raise HTTPException(409)
    (await broker.delete("/" + sid)).raise_for_status()
    await store.eval("if redis.call('get',KEYS[1])==ARGV[1] then return redis.call('del',KEYS[1]) end",
                     1, key, json.dumps(item))
    return {"removed": True}


@app.post("/sessions/{sid}/ticket")
async def ticket(sid: str, key=Depends(owner)):
    await current(key, sid)
    token = uuid4().hex
    await store.set(prefix + "ticket:" + token, key, ex=20)
    return token


@app.get("/sessions/{sid}/export")
async def export(sid: str, key=Depends(owner)):
    await current(key, sid)
    reader, writer = await open_command(sid, op="export")
    head = json.loads(await reader.readline())
    if head["type"] != "file":
        writer.close()
        raise HTTPException(409, head["message"])

    async def chunks():
        try:
            while chunk := await reader.read(65536):
                yield chunk
        finally:
            writer.close()

    return StreamingResponse(chunks(), media_type="application/octet-stream",
                             headers={"Content-Length": str(head["size"])})


async def run(ws, sid, msg, qid):
    try:
        reader, writer = await open_command(sid, op=msg["type"], id=qid, sql=msg.get("sql", ""))
        try:
            async for line in reader:
                event = json.loads(line)
                await asyncio.wait_for(ws.send_json(dict(**event, queryId=qid)), 12)
                if event["type"] in ("done", "error"):
                    return
            raise ConnectionError()
        finally:
            writer.close()
    except (ValueError, OSError):
        await ws.send_json({"type": "error", "message": "Mất kết nối với SQLite. Hãy tạo lại phiên."})


@app.websocket("/ws/{sid}")
async def workspace(ws: WebSocket, sid: str):
    await ws.accept()
    running = None
    qid = None
    try:
        token = await asyncio.wait_for(ws.receive_text(), 5)
        key = await store.getdel(prefix + "ticket:" + token)
        if not key:
            await ws.close(4401)
            return
        while True:
            item = await current(key, sid)
            await ws.send_json({"type": "session", **item, "serverTime": time.time()})
            if item["status"] == "FAILED":
                await ws.close(4500)
                return
            if item["status"] == "READY":
                break
            await asyncio.sleep(.4)
        await run(ws, sid, {"type": "schema"}, None)
        warned = False
        while True:
            remaining = item["expiresAt"] - time.time()
            if remaining <= 0:
                raise HTTPException(410)
            if remaining <= 300 and not warned:
                warned = True
                await ws.send_json({"type": "expiring"})
            try:
                msg = await asyncio.wait_for(ws.receive_json(), min(5, remaining))
            except TimeoutError:
                await current(key, sid)
                continue
            await current(key, sid)
            if not isinstance(msg, dict):
                continue
            if running and not running.done():
                if msg.get("type") == "cancel":
                    await single(sid, "cancel", id=qid)
                continue
            if msg.get("type") in ("execute", "reset", "schema") and isinstance(msg.get("sql", ""), str):
                qid = uuid4().hex
                running = asyncio.create_task(run(ws, sid, msg, qid))
    except HTTPException:
        await ws.close(4410)
    except (WebSocketDisconnect, TimeoutError, ValueError, OSError):
        pass
    finally:
        if running and not running.done():
            running.cancel()
            try:
                await single(sid, "cancel", id=qid)
            except OSError:
                pass
