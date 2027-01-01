"""Run against a disposable account with an empty Playground dashboard."""
from datetime import datetime
import json
import os
import time
import httpx
from websockets.sync.client import connect

base = os.getenv("PLAYGROUND_URL", "http://localhost:8000")
client = httpx.Client(base_url=base, headers={"Authorization": "Bearer " + os.environ["TEST_TOKEN"]}, timeout=30)
assert client.get("/sessions").raise_for_status().json() == {"items": []}
payload = {"dataset": "shop", "name": "Test"}
sid = client.post("/sessions", json=payload).raise_for_status().json()["id"]
path = "/sessions/" + sid
try:
    assert client.post("/sessions", json=payload).status_code == 409
    token = client.post(path + "/ticket").raise_for_status().json()["ticket"]
    if other := os.getenv("OTHER_TOKEN"):
        assert client.post(path + "/ticket", headers={"Authorization": "Bearer " + other}).status_code == 410
    with connect(base.replace("http", "ws", 1) + "/ws/" + sid) as ws:
        ws.send(token)

        def receive():
            events = []
            while True:
                event = json.loads(ws.recv(timeout=20))
                events.append(event)
                if event["type"] in ("done", "error"):
                    return events

        def query(sql):
            ws.send(json.dumps({"type": "execute", "sql": sql}))
            return receive()

        ready = receive()[-1]
        print(ready)
        expires_unix = datetime.fromisoformat(ready["expiresAt"].replace("Z", "+00:00")).timestamp()
        assert len(ready["tables"]) == 3 and 3590 < expires_unix - time.time() <= 3600
        assert query("BEGIN; CREATE TABLE x(id TEXT); INSERT INTO x VALUES('a;b')")[-1]["type"] == "done"
        assert query("SELECT * FROM x")[1]["rows"] == [["a;b"]]
        assert query("ROLLBACK")[-1]["type"] == "done"
        assert query("SELECT * FROM x")[-1]["type"] == "error"
        ws.send(json.dumps({"type": "execute", "sql": "WITH RECURSIVE t(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM t) SELECT sum(i) FROM t"}))
        time.sleep(.2)
        ws.send('{"type":"cancel"}')
        assert "dừng" in receive()[-1]["message"]
        assert query("DELETE FROM orders")[-1]["type"] == "done"
        ws.send('{"type":"reset"}')
        assert receive()[-1]["type"] == "done"
        assert query("SELECT count(*) FROM orders")[1]["rows"] == [[7]]
        assert client.get(path + "/export").content.startswith(b"SQLite format 3")
finally:
    print("destroy", client.delete(path).status_code)
