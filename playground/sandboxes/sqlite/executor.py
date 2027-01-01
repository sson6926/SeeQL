"""One private Unix socket and one persistent SQLite connection per sandbox."""
import json
import math
import os
import socketserver

os.environ.setdefault("SQLITE_TMPDIR", "/workspace")
os.environ.setdefault("TMPDIR", "/workspace")

import sqlite3
import sys
import threading
import time
from pathlib import Path

if sys.argv[1:] == ["check"]:
    sys.exit(0)

ENGINE = "sqlite"
EXPORT_FILENAME = "playground.db"
EXPORT_CONTENT_TYPE = "application/octet-stream"
FOREIGN_KEYS_SQL = """
    SELECT t.name, fk."from", fk."table", fk."to", fk.seq
    FROM sqlite_schema AS t
    JOIN pragma_foreign_key_list(t.name) AS fk
    WHERE t.type = 'table'
    ORDER BY t.name, fk.id, fk.seq
    LIMIT 1001
"""


def _authorize(action, first, second, *_):
    if action in (sqlite3.SQLITE_ATTACH, sqlite3.SQLITE_DETACH,
                  sqlite3.SQLITE_CREATE_VTABLE, sqlite3.SQLITE_DROP_VTABLE):
        return sqlite3.SQLITE_DENY
    if action == sqlite3.SQLITE_PRAGMA and first.lower() not in (
            "table_info", "table_xinfo", "foreign_key_list", "index_list", "index_info"):
        return sqlite3.SQLITE_DENY
    if action == sqlite3.SQLITE_FUNCTION and second.lower() == "load_extension":
        return sqlite3.SQLITE_DENY
    return sqlite3.SQLITE_OK


def _value(v):
    if isinstance(v, bytes):
        return f"[BLOB {len(v)} bytes]"
    if isinstance(v, float) and not math.isfinite(v) or isinstance(v, int) and abs(v) >= 2**53:
        return str(v)
    return v


def _statements(sql):
    # SQLite recognizes quoted semicolons, comments and complete trigger bodies.
    start = 0
    for i, char in enumerate(sql):
        if char == ";" and sqlite3.complete_statement(sql[start:i + 1]):
            yield sql[start:i + 1]
            start = i + 1
    if sql[start:].strip():
        yield sql[start:]


class SQLiteAdapter:
    """Engine adapter encapsulating all SQLite-specific operations."""

    engine = ENGINE

    def __init__(self, dataset: str, path: Path):
        self.dataset = dataset
        self.path = path
        self.db = self.initialize()

    def initialize(self):
        con = sqlite3.connect(self.path, isolation_level=None, check_same_thread=False)
        con.executescript("PRAGMA foreign_keys=ON; PRAGMA max_page_count=12800; PRAGMA trusted_schema=OFF;")
        init_script_path = Path("/ipc/init.sql")
        if init_script_path.is_file():
            script = init_script_path.read_text(encoding="utf-8")
            if script.strip():
                con.executescript(script)
        elif self.dataset != "empty":
            con.executescript(Path(self.dataset + ".sql").read_text(encoding="utf-8"))
        con.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, 1_000_000)
        con.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, 200)
        con.setlimit(sqlite3.SQLITE_LIMIT_VARIABLE_NUMBER, 1000)
        con.setlimit(sqlite3.SQLITE_LIMIT_EXPR_DEPTH, 100)
        con.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)
        con.set_authorizer(_authorize)
        return con

    def reset(self):
        self.db.close()
        self.path.unlink(missing_ok=True)
        self.db = self.initialize()

    def size(self) -> int:
        return self.path.stat().st_size

    def schema(self):
        tables = []
        for name, kind in self.db.execute("""SELECT name,type FROM sqlite_schema
                WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name LIMIT 100"""):
            columns = self.db.execute("SELECT name,type,pk FROM pragma_table_info(?)", (name,)).fetchall()
            tables.append(dict(name=name, kind=kind, columns=columns))
        return tables

    def foreign_keys(self, send):
        cur = self.db.execute(FOREIGN_KEYS_SQL)
        rows = cur.fetchmany(1001)
        cur.close()
        truncated = len(rows) > 1000
        rows = [[_value(v) for v in row] for row in rows[:1000]]
        send("columns", columns=["name", "from", "table", "to", "seq"])
        if rows:
            send("rows", rows=rows)
        send("summary", changed=0, truncated=truncated)

    def interrupt(self):
        self.db.interrupt()

    def set_deadline_guard(self, cancel_event: threading.Event, deadline: float):
        self.db.set_progress_handler(lambda: cancel_event.is_set() or time.monotonic() >= deadline, 1000)

    def clear_deadline_guard(self):
        self.db.set_progress_handler(None, 0)

    def prepare_export(self):
        if self.db.in_transaction:
            raise ValueError("Hãy COMMIT hoặc ROLLBACK trước khi tải.")
        return {
            "size": self.size(),
            "filename": EXPORT_FILENAME,
            "contentType": EXPORT_CONTENT_TYPE,
        }

    def iter_export_chunks(self):
        with self.path.open("rb") as file:
            while chunk := file.read(65536):
                yield chunk

    def execute(self, sql: str, deadline: float, cancel_event: threading.Event, send):
        for index, statement in enumerate(_statements(sql)):
            if index >= 100:
                raise ValueError("Tối đa 100 câu lệnh mỗi lần chạy.")
            if cancel_event.is_set() or time.monotonic() >= deadline:
                raise ValueError("interrupted")
            cur = self.db.execute(statement)
            send("columns", columns=[c[0] for c in cur.description or ()])
            count = 0
            batch = []
            truncated = False
            for row in cur:
                if count >= 1000:
                    truncated = True
                    break
                batch.append([_value(v) for v in row])
                count += 1
                if len(batch) >= 100 or any(isinstance(v, str) and len(v) > 4096 for v in row):
                    send("rows", rows=batch)
                    batch = []
            if batch:
                send("rows", rows=batch)
            send("summary", changed=max(cur.rowcount, 0), truncated=truncated)
            cur.close()


dataset = sys.argv[1]
path = Path("/workspace/database.db")
lock = threading.Lock()
cancel = threading.Event()
active = None


class Handler(socketserver.StreamRequestHandler):
    def send(self, event, **data):
        line = json.dumps(dict(type=event, **data), ensure_ascii=False).encode() + b"\n"
        self.budget -= len(line)
        if self.budget < 0:
            raise ValueError("Kết quả vượt quá 5 MB.")
        self.wfile.write(line)

    def handle(self):
        global active, expires
        self.connection.settimeout(12)
        command = json.loads(self.rfile.readline(1_100_000))
        op = command.get("op")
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
            if active and active == command.get("id"):
                cancel.set()
                adapter.interrupt()
            return
        if op not in ("schema", "foreign_keys", "reset", "export", "execute"):
            self.send("error", message=f"Thao tác không được hỗ trợ: {op}")
            return
        if not lock.acquire(False):
            self.send("error", message="Database đang bận.")
            return
        cancel.clear()
        deadline = time.monotonic() + 10
        try:
            if op == "reset":
                adapter.reset()
            elif op == "export":
                meta = adapter.prepare_export()
                self.send("file", **meta)
                for chunk in adapter.iter_export_chunks():
                    self.wfile.write(chunk)
                return
            elif op == "foreign_keys":
                adapter.set_deadline_guard(cancel, deadline)
                adapter.foreign_keys(self.send)
            elif op == "execute":
                active = command["id"]
                adapter.set_deadline_guard(cancel, deadline)
                adapter.execute(command["sql"], deadline, cancel, self.send)
            # op == "schema" falls directly through to emitting the latest metadata snapshot.
            adapter.clear_deadline_guard()
            self.send(
                "done",
                engine=adapter.engine,
                expiresAt=expires,
                tables=adapter.schema(),
                size=adapter.size(),
                ms=round((time.monotonic() - deadline + 10) * 1000, 2),
            )
        except (sqlite3.Error, ValueError, OSError) as exc:
            self.budget = 8192
            message = "Đã dừng truy vấn." if cancel.is_set() else (
                "Quá thời gian 10 giây." if time.monotonic() >= deadline else str(exc))
            self.send("error", message=message[:1000])
        finally:
            active = None
            adapter.clear_deadline_guard()
            lock.release()


def _write_startup_error(exc: BaseException) -> None:
    try:
        message = str(exc) or type(exc).__name__
        payload = {"code": type(exc).__name__, "message": message[:500]}
        tmp = Path("/ipc/.startup_error.tmp")
        tmp.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, Path("/ipc/startup_error.json"))
    except OSError:
        pass


# Explicit exit also works as container PID 1, even during a blocked socket write.
startup_timer = threading.Timer(30, os._exit, args=(1,))
startup_timer.daemon = True
startup_timer.start()
try:
    adapter = SQLiteAdapter(dataset, path)
except Exception as exc:
    _write_startup_error(exc)
    os._exit(1)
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
