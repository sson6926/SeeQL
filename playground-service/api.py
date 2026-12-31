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
from limits import Limits

app = FastAPI(docs_url=None, redoc_url=None)
store = Redis.from_url(os.environ["REDIS_URL"], decode_responses=True)
prefix = "seeql:playground:"
backend = httpx.AsyncClient(base_url=os.environ["BACKEND_URL"])
broker = httpx.AsyncClient(base_url="http://broker", timeout=25,
                           transport=httpx.AsyncHTTPTransport(uds="/ipc/control.sock"))


class Template(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    dataset: Literal["empty", "shop", "school", "office"]


async def identity(authorization: str = Header("")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(401)
    try:
        res = await backend.get("/api/users/me", headers={"Authorization": authorization})
        if res.status_code in (401, 403):
            raise HTTPException(res.status_code)
        body = res.raise_for_status().json()
        user = body.get("data", body)
        user["id"] = int(user["id"])
    except (httpx.HTTPError, ValueError, TypeError, KeyError):
        raise HTTPException(503, "Không thể xác thực tài khoản.")
    return user


def owner(user=Depends(identity)):
    return prefix + "user:" + str(user["id"])


def admin(user=Depends(identity)):
    if "admin" not in [role.lower() for role in user.get("roles", [])]:
        raise HTTPException(403, "Cần quyền quản trị.")
    return user


async def settings():
    return Limits.model_validate_json(await store.get(prefix + "limits") or "{}")


@app.get("/defaults")
async def defaults(key=Depends(owner)):
    return {"ttl": (await settings()).ttl}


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
        response = await broker.post("/" + sid, params={"dataset": item["dataset"]}, json=item["limits"])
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
async def create(data: Template, tasks: BackgroundTasks, key=Depends(owner), user=Depends(identity)):
    item = dict(**data.model_dump(), id=uuid4().hex, status="PROVISIONING",
                createdAt=time.time(), userName=user.get("name"), limits=(await settings()).model_dump())
    if not await store.set(key, json.dumps(item), ex=60, nx=True):
        raise HTTPException(409, "Bạn đã có một phiên.")
    tasks.add_task(provision, key, item)
    return item


@app.delete("/sessions/{sid}")
async def destroy(sid: str, key=Depends(owner)):
    async with changes:
        return await remove_session(key, sid)


async def remove_session(key, sid):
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
            latest = await current(key, sid)
            if latest["expiresAt"] != item["expiresAt"]:
                item = latest
                warned = False
                await ws.send_json({"type": "extended", "expiresAt": item["expiresAt"], "serverTime": time.time()})
            remaining = item["expiresAt"] - time.time()
            if remaining <= 0:
                raise HTTPException(410)
            if remaining <= 300 and not warned:
                warned = True
                await ws.send_json({"type": "expiring"})
            try:
                msg = await asyncio.wait_for(ws.receive_json(), min(5, remaining))
            except TimeoutError:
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


# One API process owns lifecycle mutations. Provisioning has its own Redis CAS.
changes = asyncio.Lock()
usage_lock = asyncio.Lock()
usage_at = 0
usage_cache = {}


async def audit(actor, action, **details):
    record = dict(actor=actor.get("name"), actorId=actor["id"], action=action, at=time.time(), **details)
    async with store.pipeline() as pipe:
        await pipe.lpush(prefix + "audit", json.dumps(record)).ltrim(prefix + "audit", 0, 499).execute()


@app.put("/admin/settings")
async def configure(data: Limits, actor=Depends(admin)):
    async with changes:
        await store.set(prefix + "limits", data.model_dump_json())
        await audit(actor, "settings", limits=data.model_dump())
    return data


@app.post("/admin/sessions/{uid}/{sid}/extend")
async def extend(uid: int, sid: str, actor=Depends(admin)):
    key = prefix + "user:" + str(uid)
    async with changes:
        item = await current(key, sid)
        if item["status"] != "READY" or "limits" not in item:
            raise HTTPException(409, "Phiên này chưa hỗ trợ gia hạn.")
        original = json.dumps(item)
        target = item["expiresAt"] + 1800
        try:
            result = await single(sid, "extend", until=target)
        except OSError:
            raise HTTPException(410, "Sandbox không còn khả dụng.")
        if result.get("expiresAt") != target:
            raise HTTPException(409, "Không thể gia hạn quá 24 giờ kể từ lúc tạo.")
        item["expiresAt"] = target
        if not await replace(key, original, item, int(target * 1000)):
            await broker.delete("/" + sid)
            raise HTTPException(410, "Phiên đã hết hạn.")
        await audit(actor, "extend", userId=uid, sid=sid, name=item["name"])
        return item


@app.delete("/admin/sessions/{uid}/{sid}")
async def stop(uid: int, sid: str, actor=Depends(admin)):
    key = prefix + "user:" + str(uid)
    async with changes:
        item = await current(key, sid)
        result = await remove_session(key, sid)
        await audit(actor, "stop", userId=uid, sid=sid, name=item["name"])
        return result


async def snapshot():
    global usage_at, usage_cache
    async with usage_lock:
        if time.monotonic() - usage_at >= 5 or not usage_at:
            try:
                usage_cache = (await broker.get("/usage", timeout=6)).raise_for_status().json()
            except httpx.HTTPError:
                usage_cache = {}
            usage_at = time.monotonic()
    keys = set([key async for key in store.scan_iter(match=prefix + "user:*", count=500)])
    sessions = []
    if keys:
        for key, raw in zip(keys, await store.mget(list(keys))):
            if raw:
                item = json.loads(raw)
                sessions.append(dict(**item, userId=int(key.split(":")[-1]), usage=usage_cache.get(item["id"])))
    return dict(sessions=sorted(sessions, key=lambda row: -row.get("createdAt", 0)),
                settings=(await settings()).model_dump(), serverTime=time.time(),
                audit=[json.loads(row) for row in await store.lrange(prefix + "audit", 0, 499)])


@app.post("/admin/ticket")
async def admin_ticket(actor=Depends(admin)):
    token = uuid4().hex
    await store.set(prefix + "admin-ticket:" + token, actor["id"], ex=20)
    return token


@app.websocket("/admin/ws")
async def monitor(ws: WebSocket):
    await ws.accept()
    try:
        token = await asyncio.wait_for(ws.receive_text(), 5)
        if not await store.getdel(prefix + "admin-ticket:" + token):
            await ws.close(4401)
            return
        # Require a fresh authorization check every minute.
        until = time.monotonic() + 60
        while time.monotonic() < until:
            await ws.send_json(await snapshot())
            try:
                await asyncio.wait_for(ws.receive_text(), 3)
                break
            except TimeoutError:
                pass
        await ws.close(1000)
    except (WebSocketDisconnect, TimeoutError, OSError):
        pass
