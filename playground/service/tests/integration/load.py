import asyncio
import json
import math
import time
from pathlib import Path

import httpx
from websockets.asyncio.client import connect

base = "ws://127.0.0.1:8000"
clock = time.perf_counter
recursive = "WITH RECURSIVE t(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM t) SELECT sum(i) FROM t"


def headers(uid):
    return {"Authorization": f"Bearer {uid}"}


def stats(label, samples):
    data = sorted(samples)
    print(label, "ms", len(data), "samples", {
        f"p{p}": round(data[math.ceil(len(data) * p / 100) - 1] * 1000, 2) for p in (50, 95, 99, 100)
    })


async def receive(ws):
    events = []
    async with asyncio.timeout(18):
        while True:
            event = json.loads(await ws.recv())
            events.append(event)
            if event["type"] in ("done", "error"):
                return events


async def execute(ws, sql, expect="done"):
    await ws.send(json.dumps({"type": "execute", "sql": sql}))
    events = await receive(ws)
    assert events[-1]["type"] == expect, events[-1]
    return events


async def open_ws(client, uid, path):
    token = (await client.post(path + "/ticket", headers=headers(uid))).raise_for_status().json()["ticket"]
    ws = await connect(base + path.replace("/sessions/", "/ws/"))
    await ws.send(token)
    return ws


async def create(client, uid):
    start = clock()
    response = await client.post("/sessions", headers=headers(uid), json={"dataset": "shop", "name": "load"})
    if response.status_code == 409:
        return uid, None, "duplicate", clock() - start
    assert response.status_code == 202, response.text
    path = "/sessions/" + response.json()["id"]
    ws = await open_ws(client, uid, path)
    async with asyncio.timeout(50):
        while True:
            event = json.loads(await ws.recv())
            if event["type"] == "done":
                return uid, path, ws, clock() - start
            if event.get("status") == "FAILED":
                await ws.close()
                return uid, path, "failed", clock() - start
            assert event["type"] == "session", event


async def bench(rows, sql, repeat):
    async def worker(uid, path, ws, latency):
        samples = []
        for i in range(repeat):
            start = clock()
            events = await execute(ws, sql)
            assert events[1]["rows"] == [[7]]
            samples.append(clock() - start)
        return samples

    start = clock()
    results = await asyncio.gather(*(worker(*row) for row in rows))
    samples = sum(results, [])
    print(len(rows), "clients", round(len(samples) / (clock() - start), 1), "queries/s")
    stats("SQL", samples)


async def delete(client, row):
    uid, path, ws, _ = row
    if not isinstance(ws, str):
        await ws.close()
    if path:
        (await client.delete(path, headers=headers(uid))).raise_for_status()


async def run(client):
    for _ in range(100):
        try:
            if (await client.get("/sessions", headers=headers(1))).status_code == 200:
                break
        except httpx.HTTPError:
            pass
        await asyncio.sleep(.2)
    else:
        raise TimeoutError("API unavailable")

    duplicates = await asyncio.gather(*(create(client, 99) for _ in range(12)))
    assert sum(r[2] == "duplicate" for r in duplicates) == 11
    print("One account: 1 accepted, 11 conflicts")
    await asyncio.gather(*(delete(client, r) for r in duplicates))
    burst = await asyncio.gather(*(create(client, uid) for uid in range(1, 16)))
    ready = [row for row in burst if not isinstance(row[2], str)]
    failed = [row for row in burst if row[2] == "failed"]
    print("Burst:", len(ready), "ready,", len(failed), "failed")
    stats("Provision to usable WS", [r[3] for r in ready])
    assert len(ready) == 10 and len(failed) == 5
    await asyncio.gather(*(delete(client, r) for r in failed))
    for n in (1, 5, 10):
        await bench(ready[:n], "SELECT count(*) FROM orders", 100)
    await bench(ready, "WITH RECURSIVE t(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM t WHERE i<10000) SELECT max(i)-9993 FROM t", 20)
    await edges(client, ready)
    await admin_edges(client, ready)
    await asyncio.gather(*(delete(client, r) for r in ready))
    replacement = await create(client, 99)
    assert not isinstance(replacement[2], str)
    await delete(client, replacement)
    print("Reused capacity OK")
    for _ in range(36):
        if not any(p.is_dir() for p in Path("/ipc").iterdir()):
            print("IPC cleanup OK")
            return
        await asyncio.sleep(1)
    raise AssertionError("Stale IPC directories")


async def monitor(client, expected):
    ticket = (await client.post("/admin/ticket", headers=headers(0))).raise_for_status().json()["ticket"]
    async with connect(base + "/admin/ws") as feed:
        await feed.send(ticket)
        for _ in range(3):
            snapshot = json.loads(await asyncio.wait_for(feed.recv(), 12))
            assert {r["id"] for r in snapshot["sessions"]} == expected
        usage = [r["usage"] for r in snapshot["sessions"] if r.get("usage")]
        return len(usage), sum(r["cpu"] for r in usage), sum(r["memory"] for r in usage)


async def admin_edges(client, ready):
    uid, path, ws, _ = ready.pop()
    target = f"/admin/sessions/{uid}/" + path.split("/")[-1]
    await ws.send(json.dumps({"type": "execute", "sql": recursive}))
    await asyncio.sleep(.4)
    (await client.post(target + "/extend", headers=headers(0))).raise_for_status()
    async with asyncio.timeout(8):
        while json.loads(await ws.recv())["type"] != "extended":
            pass
    result = await asyncio.gather(*(client.delete(target, headers=headers(0)) for _ in range(2)))
    assert sorted(r.status_code for r in result) == [204, 410]
    await asyncio.wait_for(ws.wait_closed(), 10)
    assert ws.close_code == 4410, ws.close_code
    assert (await client.get("/sessions", headers=headers(uid))).json() == {"items": []}
    print("Extend while busy, concurrent stop, WS closed and Redis released OK")


async def edges(client, ready):
    uid, path, ws, _ = ready[0]
    assert (await client.post(path + "/ticket", headers=headers(99))).status_code == 410
    events = await execute(ws, "SELECT 1;" * 101, "error")
    assert "100" in events[-1]["message"]
    events = await execute(ws, "WITH RECURSIVE t(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM t WHERE i<1100) SELECT i FROM t")
    assert sum(len(e.get("rows", [])) for e in events) == 1000 and events[-2]["truncated"]
    events = await execute(ws, "SELECT hex(zeroblob(400000)) FROM orders", "error")
    assert "5 MB" in events[-1]["message"]
    print("Cross-account, 101 statements, 1000 rows and 5 MB limits OK")
    other = await open_ws(client, uid, path)
    await receive(other)
    await other.send(json.dumps({"type": "execute", "sql": recursive}))
    await asyncio.sleep(.4)
    assert "bận" in (await execute(ws, "SELECT 1", "error"))[-1]["message"]
    await other.close()
    for i in range(30):
        await asyncio.sleep(.1)
        await ws.send('{"type":"execute","sql":"SELECT 1"}')
        if (await receive(ws))[-1]["type"] == "done":
            break
    else:
        raise AssertionError("Still busy after disconnect")
    print("Busy and disconnect recovery OK")
    start = clock()
    expected = {row[1].split("/")[-1] for row in ready}
    monitors = [asyncio.create_task(monitor(client, expected)) for _ in range(3)]
    errors = await asyncio.gather(*(execute(r[2], recursive, "error") for r in ready))
    assert all("10 giây" in result[-1]["message"] for result in errors)
    print("10 concurrent query timeouts", round(clock() - start, 2), "s")
    samples = await asyncio.gather(*monitors)
    print("Admin monitors (reporting containers, CPU %, MiB)", samples)
    assert all(count == len(ready) for count, _, _ in samples)
    await bench(ready, "SELECT count(*) FROM orders", 10)


async def main():
    async with httpx.AsyncClient(base_url="http://127.0.0.1:8000", timeout=45) as client:
        await run(client)


if __name__ == "__main__":
    asyncio.run(main())
