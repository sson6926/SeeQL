"""One private Unix socket and one persistent SQLite connection per sandbox."""
import json
import math
import os
import socketserver
import sqlite3
import sys
import threading
import time
from pathlib import Path

if sys.argv[1:] == ["check"]:
    sys.exit(0)

dataset = sys.argv[1]
path = Path("/workspace/database.db")
lock = threading.Lock()
cancel = threading.Event()
active = None


def authorize(action, first, second, *_):
    if action in (sqlite3.SQLITE_ATTACH, sqlite3.SQLITE_DETACH,
                  sqlite3.SQLITE_CREATE_VTABLE, sqlite3.SQLITE_DROP_VTABLE):
        return sqlite3.SQLITE_DENY
    if action == sqlite3.SQLITE_PRAGMA and first.lower() not in (
            "table_info", "table_xinfo", "foreign_key_list", "index_list", "index_info"):
        return sqlite3.SQLITE_DENY
    if action == sqlite3.SQLITE_FUNCTION and second.lower() == "load_extension":
        return sqlite3.SQLITE_DENY
    return sqlite3.SQLITE_OK


def initialize():
    con = sqlite3.connect(path, isolation_level=None, check_same_thread=False)
    con.executescript("PRAGMA foreign_keys=ON; PRAGMA max_page_count=12800; PRAGMA trusted_schema=OFF;")
    if dataset != "empty":
        con.executescript(Path(dataset + ".sql").read_text())
    con.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, 1_000_000)
    con.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, 200)
    con.setlimit(sqlite3.SQLITE_LIMIT_VARIABLE_NUMBER, 1000)
    con.setlimit(sqlite3.SQLITE_LIMIT_EXPR_DEPTH, 100)
    con.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)
    con.set_authorizer(authorize)
    return con


def schema():
    tables = []
    for name, kind in db.execute("""SELECT name,type FROM sqlite_schema
            WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name LIMIT 100"""):
        columns = db.execute("SELECT name,type,pk FROM pragma_table_info(?)", (name,)).fetchall()
        tables.append(dict(name=name, kind=kind, columns=columns))
    return tables


def statements(sql):
    # SQLite recognizes quoted semicolons, comments and complete trigger bodies.
    start = 0
    for i, char in enumerate(sql):
        if char == ";" and sqlite3.complete_statement(sql[start:i+1]):
            yield sql[start:i+1]
            start = i + 1
    if sql[start:].strip():
        yield sql[start:]


def value(v):
    if isinstance(v, bytes):
        return f"[BLOB {len(v)} bytes]"
    if isinstance(v, float) and not math.isfinite(v) or isinstance(v, int) and abs(v) >= 2**53:
        return str(v)
    return v


class Handler(socketserver.StreamRequestHandler):
    def send(self, event, **data):
        line = json.dumps(dict(type=event, **data), ensure_ascii=False).encode() + b"\n"
        self.budget -= len(line)
        if self.budget < 0:
            raise ValueError("Kết quả vượt quá 5 MB.")
        self.wfile.write(line)

    def handle(self):
        global db, active, expires
        self.connection.settimeout(12)
        command = json.loads(self.rfile.readline(1_100_000))
        op = command["op"]
        self.budget = 5_000_000
        if op == "extend":
            with expiry_changed:
                target = command["until"]
                if time.time() < expires < target <= started + 86400:
                    expires = target
                    expiry_changed.notify()
            self.send("deadline", expiresAt=expires)
            return
        if op == "cancel":
            if active and active == command["id"]:
                cancel.set()
                db.interrupt()
            return
        if not lock.acquire(False):
            self.send("error", message="Database đang bận.")
            return
        cancel.clear()
        deadline = time.monotonic() + 10
        try:
            if op == "reset":
                db.close()
                path.unlink(missing_ok=True)
                db = initialize()
            if op == "export":
                if db.in_transaction:
                    raise ValueError("Hãy COMMIT hoặc ROLLBACK trước khi tải.")
                self.send("file", size=path.stat().st_size)
                with path.open("rb") as file:
                    while chunk := file.read(65536):
                        self.wfile.write(chunk)
                return
            if op == "execute":
                active = command["id"]
                db.set_progress_handler(lambda: cancel.is_set() or time.monotonic() >= deadline, 1000)
                self.execute(command["sql"], deadline)
            db.set_progress_handler(None, 0)
            self.send("done", expiresAt=expires, tables=schema(), size=path.stat().st_size,
                      ms=round((time.monotonic() - deadline + 10) * 1000, 2))
        except (sqlite3.Error, ValueError, OSError) as exc:
            self.budget = 8192
            message = "Đã dừng truy vấn." if cancel.is_set() else (
                "Quá thời gian 10 giây." if time.monotonic() >= deadline else str(exc))
            self.send("error", message=message[:1000])
        finally:
            active = None
            db.set_progress_handler(None, 0)
            lock.release()

    def execute(self, sql, deadline):
        for index, statement in enumerate(statements(sql)):
            if index >= 100:
                raise ValueError("Tối đa 100 câu lệnh mỗi lần chạy.")
            if cancel.is_set() or time.monotonic() >= deadline:
                raise ValueError("interrupted")
            cur = db.execute(statement)
            self.send("columns", columns=[c[0] for c in cur.description or ()])
            count = 0
            batch = []
            truncated = False
            for row in cur:
                if count >= 1000:
                    truncated = True
                    break
                batch.append([value(v) for v in row])
                count += 1
                if len(batch) >= 100 or any(isinstance(v, str) and len(v) > 4096 for v in row):
                    self.send("rows", rows=batch)
                    batch = []
            if batch:
                self.send("rows", rows=batch)
            self.send("summary", changed=max(cur.rowcount, 0), truncated=truncated)
            cur.close()


# Explicit exit also works as container PID 1, even during a blocked socket write.
startup_timer = threading.Timer(30, os._exit, args=(1,))
startup_timer.start()
db = initialize()
with socketserver.ThreadingUnixStreamServer("/ipc/db.sock", Handler) as server:
    started = time.time()
    expires = started + (int(sys.argv[2]) if len(sys.argv) > 2 else 60) * 60
    expiry_changed = threading.Condition()

    def expire():
        with expiry_changed:
            while (remaining := expires - time.time()) > 0:
                expiry_changed.wait(remaining)
            os._exit(0)

    threading.Thread(target=expire, daemon=True).start()
    startup_timer.cancel()
    server.serve_forever()
