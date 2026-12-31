"""Integration check on a disposable stack with default settings and no sessions."""
import json
import os
import time

import httpx
from websockets.sync.client import connect

base = os.getenv("PLAYGROUND_URL", "http://localhost:8000")
wsbase = base.replace("http", "ws", 1)


def client(token):
    return httpx.Client(base_url=base, headers={"Authorization": "Bearer " + os.environ[token]}, timeout=30)


user, admin = client("TEST_TOKEN"), client("ADMIN_TOKEN")
assert user.post("/admin/ticket").status_code == 403
assert user.put("/admin/settings", json={}).status_code == 403
assert admin.put("/admin/settings", json={"memory": 1}).status_code == 422
assert user.get("/sessions").json() == []
config = dict(ttl=15, memory=160, cpu=30, capacity=1)
admin.put("/admin/settings", json=config).raise_for_status()
try:
    assert user.get("/defaults").json()["ttl"] == 15
    sid = user.post("/sessions", json={"dataset": "shop", "name": "Test"}).raise_for_status().json()["id"]
    path = "/sessions/" + sid
    with connect(wsbase + "/ws/" + sid) as ws, connect(wsbase + "/admin/ws") as feed:
        ws.send(user.post(path + "/ticket").raise_for_status().json())
        while (event := json.loads(ws.recv(timeout=15)))["type"] != "done":
            assert event.get("status") != "FAILED"
        assert 890 < event["expiresAt"] - time.time() <= 900
        feed.send(admin.post("/admin/ticket").raise_for_status().json())
        for _ in range(5):
            state = json.loads(feed.recv(timeout=15))
            row, = state["sessions"]
            if row["usage"]:
                break
        assert row["usage"]["memory"] > 0 and row["limits"] == config
        target = f"/admin/sessions/{row['userId']}/{sid}"
        assert user.delete(target).status_code == user.post(target + "/extend").status_code == 403
        admin.post(target + "/extend").raise_for_status()
        update = json.loads(ws.recv(timeout=10))
        assert update["type"] == "extended" and update["expiresAt"] == event["expiresAt"] + 1800
        ws.send(json.dumps({"type": "schema"}))
        assert json.loads(ws.recv(timeout=10))["expiresAt"] == update["expiresAt"]
        admin.delete(target).raise_for_status()
        assert user.get("/sessions").json() == []
        for _ in range(5):
            state = json.loads(feed.recv(timeout=15))
            if not state["sessions"]:
                break
        assert [r["action"] for r in state["audit"][:3]] == ["stop", "extend", "settings"]
finally:
    admin.put("/admin/settings", json={}).raise_for_status()
    for row in user.get("/sessions").json():
        user.delete("/sessions/" + row["id"])
print("Admin checks passed")
