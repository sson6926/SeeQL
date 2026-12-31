import asyncio
import json
import logging
import os
import time
from uuid import uuid4

import httpx
from fastapi import BackgroundTasks, Body, Depends, FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field, model_validator
from redis.asyncio import Redis

from drivers import create_drivers, get_driver
from engines import EngineSpec, registry

app = FastAPI(docs_url=None, redoc_url=None)
store = Redis.from_url(os.environ["REDIS_URL"], decode_responses=True)
prefix = "seeql:playground:"
backend = httpx.AsyncClient(base_url=os.environ["BACKEND_URL"])
broker = httpx.AsyncClient(
    base_url="http://broker",
    timeout=25,
    transport=httpx.AsyncHTTPTransport(uds="/ipc/control.sock"),
)
drivers = create_drivers(broker)


class Template(BaseModel):
    name: str = Field(min_length=1, max_length=64)
    dataset: str
    engine: str | None = None

    @model_validator(mode="after")
    def check_engine_and_dataset(self):
        try:
            spec = registry.get(self.engine, require_enabled=True)
        except KeyError as exc:
            raise ValueError(str(exc)) from exc
        if self.dataset not in spec.datasets:
            raise ValueError(f"Dataset '{self.dataset}' không hợp lệ cho {spec.displayName}.")
        self.engine = spec.id
        return self


def session_engine(item: dict | None, *, require_enabled: bool = False) -> EngineSpec:
    engine_id = (item or {}).get("engine") or registry.default_engine
    return registry.get(engine_id, require_enabled=require_enabled)


def limits_key(engine_id: str) -> str:
    # Keep default engine key unchanged for backward compatibility with existing Redis state.
    if engine_id == registry.default_engine:
        return prefix + "limits"
    return prefix + "limits:" + engine_id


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


async def engine_limits(engine_id: str):
    spec = registry.get(engine_id, require_enabled=False)
    raw = await store.get(limits_key(spec.id))
    return spec.validate_limits(raw)


async def settings():
    return await engine_limits(registry.default_engine)


async def public_engines():
    items = []
    for spec in registry.enabled():
        items.append(spec.public_metadata(await engine_limits(spec.id)))
    return items


@app.get("/defaults")
async def defaults(key=Depends(owner)):
    default_limits = await settings()
    return {
        "ttl": default_limits.ttl,
        "defaultEngine": registry.default_engine,
        "engines": await public_engines(),
    }


async def current(key, sid=None):
    item = json.loads(await store.get(key) or "null")
    if item and item.get("expiresAt", float("inf")) <= time.time():
        item = None
    if sid and (not item or item["id"] != sid):
        raise HTTPException(410, "Phiên không còn khả dụng.")
    if item:
        item.setdefault("engine", registry.default_engine)
    return item


async def replace(key, original, item, deadline):
    # A delayed provisioner must never overwrite a newer session for the same user.
    return await store.eval("""
        if redis.call('get',KEYS[1]) == ARGV[1] then
            return redis.call('set',KEYS[1],ARGV[2],'PXAT',ARGV[3])
        end
    """, 1, key, original, json.dumps(item), deadline)


async def provision(key, item):
    sid = item["id"]
    spec = session_engine(item, require_enabled=True)
    driver = get_driver(drivers, spec)
    original = json.dumps(item)
    try:
        await driver.provision(sid, spec.id, item["dataset"], item["limits"])
        attempts = max(1, int(spec.runtime.startupTimeoutSec * 10))
        for _ in range(attempts):
            try:
                info = await driver.single(sid, "schema")
                break
            except (FileNotFoundError, ConnectionRefusedError):
                await asyncio.sleep(.1)
        else:
            raise TimeoutError()
        item.update(status="READY", expiresAt=info["expiresAt"])
        if await replace(key, original, item, int(info["expiresAt"] * 1000)):
            return
    except Exception:
        logging.exception("Provisioning failed for engine=%s", spec.id)
        item.update(status="FAILED")
        await replace(key, original, item, int((time.time() + 30) * 1000))
    await driver.destroy(sid)


@app.get("/sessions")
async def get_sessions(key=Depends(owner)):
    item = await current(key)
    return [item] if item else []


@app.post("/sessions", status_code=202)
async def create(data: Template, tasks: BackgroundTasks, key=Depends(owner), user=Depends(identity)):
    spec = registry.get(data.engine, require_enabled=True)
    limits = await engine_limits(spec.id)
    item = dict(
        **data.model_dump(),
        id=uuid4().hex,
        status="PROVISIONING",
        createdAt=time.time(),
        userName=user.get("name"),
        limits=limits.model_dump(),
    )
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
    driver = get_driver(drivers, session_engine(item))
    await driver.destroy(sid)
    await store.eval(
        "if redis.call('get',KEYS[1])==ARGV[1] then return redis.call('del',KEYS[1]) end",
        1, key, json.dumps(item),
    )
    return {"removed": True}


@app.post("/sessions/{sid}/ticket")
async def ticket(sid: str, key=Depends(owner)):
    await current(key, sid)
    token = uuid4().hex
    await store.set(prefix + "ticket:" + token, key, ex=20)
    return token


@app.get("/sessions/{sid}/export")
async def export(sid: str, key=Depends(owner)):
    item = await current(key, sid)
    spec = session_engine(item)
    driver = get_driver(drivers, spec)
    head, chunks = await driver.open_export(sid)
    if head.get("type") != "file":
        raise HTTPException(409, head.get("message", "Không thể xuất dữ liệu."))
    filename = head.get("filename") or spec.exportFilename
    media_type = head.get("contentType") or "application/octet-stream"
    headers = {"Content-Disposition": f'attachment; filename="{filename}"'}
    if head.get("size") is not None:
        headers["Content-Length"] = str(head["size"])
    return StreamingResponse(chunks, media_type=media_type, headers=headers)


async def run(ws, spec: EngineSpec, driver, sid, msg, qid):
    try:
        async for event in driver.stream_events(sid, msg["type"], id=qid, sql=msg.get("sql", "")):
            await asyncio.wait_for(ws.send_json(dict(**event, queryId=qid)), 12)
            if event["type"] in ("done", "error"):
                return
        raise ConnectionError()
    except (ValueError, OSError):
        await ws.send_json({"type": "error", "message": f"Mất kết nối với {spec.displayName}. Hãy tạo lại phiên."})


@app.websocket("/ws/{sid}")
async def workspace(ws: WebSocket, sid: str):
    await ws.accept()
    running = None
    qid = None
    driver = None
    try:
        token = await asyncio.wait_for(ws.receive_text(), 5)
        key = await store.getdel(prefix + "ticket:" + token)
        if not key:
            await ws.close(4401)
            return
        while True:
            item = await current(key, sid)
            spec = session_engine(item)
            driver = get_driver(drivers, spec)
            await ws.send_json({
                "type": "session",
                **item,
                "engineInfo": spec.public_metadata(spec.validate_limits(item.get("limits"))),
                "serverTime": time.time(),
            })
            if item["status"] == "FAILED":
                await ws.close(4500)
                return
            if item["status"] == "READY":
                break
            await asyncio.sleep(.4)
        await run(ws, spec, driver, sid, {"type": "schema"}, None)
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
                    await driver.single(sid, "cancel", id=qid)
                continue
            if msg.get("type") in ("execute", "reset", "schema", "foreign_keys") and isinstance(msg.get("sql", ""), str):
                qid = uuid4().hex
                running = asyncio.create_task(run(ws, spec, driver, sid, msg, qid))
    except HTTPException:
        await ws.close(4410)
    except (WebSocketDisconnect, TimeoutError, ValueError, OSError):
        pass
    finally:
        if running and not running.done() and driver is not None:
            running.cancel()
            try:
                await driver.single(sid, "cancel", id=qid)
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


async def _save_settings(engine_id: str, payload: dict, actor):
    try:
        spec = registry.get(engine_id, require_enabled=True)
        # Validate against engine-specific defaults when empty payload is sent (reset to defaults).
        clean = {k: v for k, v in payload.items() if k != "engine"}
        data = spec.default_limits() if not clean else spec.validate_limits(clean)
    except (KeyError, ValueError) as exc:
        raise HTTPException(422, str(exc))
    async with changes:
        await store.set(limits_key(spec.id), data.model_dump_json())
        details = {"limits": data.model_dump()}
        if spec.id != registry.default_engine:
            details["engine"] = spec.id
        await audit(actor, "settings", **details)
    return data


@app.put("/admin/settings")
async def configure(payload: dict = Body(default_factory=dict), actor=Depends(admin)):
    engine_id = payload.get("engine") or registry.default_engine
    return await _save_settings(engine_id, payload, actor)


@app.put("/admin/settings/{engine_id}")
async def configure_engine(engine_id: str, payload: dict = Body(default_factory=dict), actor=Depends(admin)):
    return await _save_settings(engine_id, payload, actor)


@app.post("/admin/sessions/{uid}/{sid}/extend")
async def extend(uid: int, sid: str, actor=Depends(admin)):
    key = prefix + "user:" + str(uid)
    async with changes:
        item = await current(key, sid)
        if item["status"] != "READY" or "limits" not in item:
            raise HTTPException(409, "Phiên này chưa hỗ trợ gia hạn.")
        driver = get_driver(drivers, session_engine(item))
        original = json.dumps(item)
        target = item["expiresAt"] + 1800
        try:
            result = await driver.single(sid, "extend", until=target)
        except OSError:
            raise HTTPException(410, "Sandbox không còn khả dụng.")
        if result.get("expiresAt") != target:
            raise HTTPException(409, "Không thể gia hạn quá 24 giờ kể từ lúc tạo.")
        item["expiresAt"] = target
        if not await replace(key, original, item, int(target * 1000)):
            await driver.destroy(sid)
            raise HTTPException(410, "Phiên đã hết hạn.")
        await audit(actor, "extend", userId=uid, sid=sid, name=item["name"], engine=item.get("engine"))
        return item


@app.delete("/admin/sessions/{uid}/{sid}")
async def stop(uid: int, sid: str, actor=Depends(admin)):
    key = prefix + "user:" + str(uid)
    async with changes:
        item = await current(key, sid)
        result = await remove_session(key, sid)
        await audit(actor, "stop", userId=uid, sid=sid, name=item["name"], engine=item.get("engine"))
        return result


async def _collect_usage():
    merged = {}
    for driver in drivers.values():
        try:
            merged.update(await driver.usage())
        except httpx.HTTPError:
            pass
    return merged


async def snapshot():
    global usage_at, usage_cache
    async with usage_lock:
        if time.monotonic() - usage_at >= 5 or not usage_at:
            usage_cache = await _collect_usage()
            usage_at = time.monotonic()
    keys = set([key async for key in store.scan_iter(match=prefix + "user:*", count=500)])
    sessions = []
    if keys:
        for key, raw in zip(keys, await store.mget(list(keys))):
            if raw:
                item = json.loads(raw)
                item.setdefault("engine", registry.default_engine)
                sessions.append(dict(**item, userId=int(key.split(":")[-1]), usage=usage_cache.get(item["id"])))
    engines = await public_engines()
    engine_settings = {entry["id"]: entry["limits"] for entry in engines}
    return dict(
        sessions=sorted(sessions, key=lambda row: -row.get("createdAt", 0)),
        settings=(await settings()).model_dump(),
        engineSettings=engine_settings,
        engines=engines,
        defaultEngine=registry.default_engine,
        serverTime=time.time(),
        audit=[json.loads(row) for row in await store.lrange(prefix + "audit", 0, 499)],
    )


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
