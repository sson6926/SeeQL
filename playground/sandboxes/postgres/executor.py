"""One private Unix socket and one persistent isolated PostgreSQL 16 instance per sandbox."""
import datetime
import decimal
import json
import math
import os
import re
import shutil
import socketserver
import subprocess
import sys
import threading
import time
import uuid
from pathlib import Path

if sys.argv[1:] == ["check"]:
    sys.exit(0)

import psycopg
from psycopg.pq import TransactionStatus

ENGINE = "postgres"
EXPORT_FILENAME = "playground.sql"
EXPORT_CONTENT_TYPE = "application/sql; charset=utf-8"
MAX_EXPORT_BYTES = 50_000_000
QUERY_TIMEOUT_SEC = 10

PGDATA = Path("/workspace/pgdata")
PGRUN = Path("/workspace/run")
PGLOG = Path("/workspace/postgres.log")
ADMIN_USER = "pgadmin"
USER_ROLE = "playground"
USER_DB = "playground"

PG_CONFIG = "\n".join([
    "listen_addresses = ''",
    f"unix_socket_directories = '{PGRUN}'",
    "unix_socket_permissions = 0700",
    "shared_buffers = '16MB'",
    "work_mem = '4MB'",
    "maintenance_work_mem = '16MB'",
    "temp_buffers = '4MB'",
    "temp_file_limit = '32MB'",
    "max_connections = 10",
    "max_worker_processes = 2",
    "max_parallel_workers = 0",
    "max_parallel_workers_per_gather = 0",
    "max_locks_per_transaction = 64",
    "wal_level = 'minimal'",
    "max_wal_senders = 0",
    "fsync = off",
    "synchronous_commit = off",
    "full_page_writes = off",
    "dynamic_shared_memory_type = mmap",
    "logging_collector = off",
    f"statement_timeout = '{QUERY_TIMEOUT_SEC * 1000}'",
    "idle_in_transaction_session_timeout = '5min'",
    "",
])

SCHEMA_SQL = """
    SELECT c.relname,
           CASE WHEN c.relkind IN ('v', 'm') THEN 'view' ELSE 'table' END AS kind,
           c.oid
    FROM pg_class AS c
    JOIN pg_namespace AS n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public'
      AND c.relkind IN ('r', 'p', 'v', 'm')
    ORDER BY c.relname
    LIMIT 100
"""

COLUMNS_SQL = """
    SELECT a.attname,
           pg_catalog.format_type(a.atttypid, a.atttypmod) AS data_type,
           COALESCE(array_position(pk.conkey, a.attnum), 0) AS pk_pos
    FROM pg_attribute AS a
    LEFT JOIN pg_constraint AS pk
      ON pk.conrelid = a.attrelid AND pk.contype = 'p'
    WHERE a.attrelid = %s
      AND a.attnum > 0
      AND NOT a.attisdropped
    ORDER BY a.attnum
"""

FOREIGN_KEYS_SQL = """
    SELECT src.relname AS table_name,
           sa.attname AS from_col,
           dst.relname AS target_table,
           da.attname AS to_col,
           u.ord - 1 AS seq
    FROM pg_constraint AS c
    JOIN pg_class AS src ON src.oid = c.conrelid
    JOIN pg_namespace AS sn ON sn.oid = src.relnamespace
    JOIN pg_class AS dst ON dst.oid = c.confrelid
    JOIN pg_namespace AS dn ON dn.oid = dst.relnamespace
    CROSS JOIN LATERAL unnest(c.conkey, c.confkey) WITH ORDINALITY AS u(src_att, dst_att, ord)
    JOIN pg_attribute AS sa ON sa.attrelid = c.conrelid AND sa.attnum = u.src_att
    JOIN pg_attribute AS da ON da.attrelid = c.confrelid AND da.attnum = u.dst_att
    WHERE c.contype = 'f'
      AND sn.nspname = 'public'
      AND dn.nspname = 'public'
    ORDER BY src.relname, c.conname, u.ord
    LIMIT 1001
"""

_DOLLAR_TAG = re.compile(r"\$[A-Za-z_][A-Za-z0-9_]*\$|\$\$")


def _value(v):
    if v is None or isinstance(v, (bool, str)):
        return v
    if isinstance(v, (bytes, bytearray, memoryview)):
        return f"[BYTEA {len(v)} bytes]"
    if isinstance(v, int):
        return str(v) if abs(v) >= 2**53 else v
    if isinstance(v, float):
        return str(v) if not math.isfinite(v) else v
    if isinstance(v, decimal.Decimal):
        return str(v)
    if isinstance(v, (datetime.datetime, datetime.date, datetime.time)):
        return v.isoformat()
    if isinstance(v, (datetime.timedelta, uuid.UUID)):
        return str(v)
    if isinstance(v, dict):
        return {str(k): _value(val) for k, val in v.items()}
    if isinstance(v, (list, tuple)):
        return [_value(item) for item in v]
    return str(v)


def _statements(sql: str):
    """Split PostgreSQL script handling quotes, comments (nested), and $tag$ blocks."""
    n = len(sql)
    i = 0
    start = 0
    in_single = False
    in_double = False
    in_line_comment = False
    block_comment_depth = 0
    dollar_tag = None

    while i < n:
        ch = sql[i]
        nxt = sql[i + 1] if i + 1 < n else ""

        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            i += 1
            continue
        if block_comment_depth > 0:
            if ch == "/" and nxt == "*":
                block_comment_depth += 1
                i += 2
            elif ch == "*" and nxt == "/":
                block_comment_depth -= 1
                i += 2
            else:
                i += 1
            continue
        if dollar_tag is not None:
            if sql.startswith(dollar_tag, i):
                i += len(dollar_tag)
                dollar_tag = None
            else:
                i += 1
            continue
        if in_single:
            if ch == "'" and nxt == "'":
                i += 2
            elif ch == "'":
                in_single = False
                i += 1
            else:
                i += 1
            continue
        if in_double:
            if ch == '"' and nxt == '"':
                i += 2
            elif ch == '"':
                in_double = False
                i += 1
            else:
                i += 1
            continue

        if ch == "-" and nxt == "-":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            block_comment_depth = 1
            i += 2
            continue
        if ch == "'":
            in_single = True
            i += 1
            continue
        if ch == '"':
            in_double = True
            i += 1
            continue
        if ch == "$":
            match = _DOLLAR_TAG.match(sql, i)
            if match:
                dollar_tag = match.group(0)
                i = match.end()
                continue
        if ch == ";":
            stmt = sql[start:i + 1]
            if stmt.strip():
                yield stmt
            start = i + 1
        i += 1

    tail = sql[start:]
    if tail.strip():
        yield tail


def _start_cluster():
    if PGDATA.exists():
        shutil.rmtree(PGDATA)
    PGRUN.mkdir(parents=True, exist_ok=True)
    os.chmod(PGRUN, 0o700)
    subprocess.run(
        [
            "initdb",
            "-D", str(PGDATA),
            "-U", ADMIN_USER,
            "--auth=trust",
            "--encoding=UTF8",
            "--locale=C.UTF-8",
            "--no-instructions",
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )
    with (PGDATA / "postgresql.conf").open("a", encoding="utf-8") as conf:
        conf.write("\n" + PG_CONFIG)
    subprocess.run(
        ["pg_ctl", "-D", str(PGDATA), "-l", str(PGLOG), "-w", "start"],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )


def _stop_cluster():
    if PGDATA.exists():
        subprocess.run(
            ["pg_ctl", "-D", str(PGDATA), "-m", "immediate", "stop"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )


class PostgresAdapter:
    """Engine adapter encapsulating an isolated PostgreSQL 16 instance."""

    engine = ENGINE

    def __init__(self, dataset: str):
        self.dataset = dataset
        self._cached_schema = []
        self._cached_size = 0
        self.admin_conn = self._connect(ADMIN_USER, "postgres")
        self._ensure_role_and_db()
        self.db = self._connect(USER_ROLE, USER_DB)
        self._seed_dataset()
        self._cached_schema = self.schema()
        self._cached_size = self.size()

    def _connect(self, user: str, dbname: str):
        conn = psycopg.connect(
            host=str(PGRUN),
            user=user,
            dbname=dbname,
            autocommit=True,
            options=f"-c statement_timeout={QUERY_TIMEOUT_SEC * 1000}",
        )
        return conn

    def _ensure_role_and_db(self):
        with self.admin_conn.cursor() as cur:
            cur.execute(f"DROP DATABASE IF EXISTS {USER_DB}")
            cur.execute("SELECT 1 FROM pg_roles WHERE rolname = %s", (USER_ROLE,))
            if not cur.fetchone():
                cur.execute(
                    f"CREATE ROLE {USER_ROLE} LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS"
                )
            cur.execute(f"CREATE DATABASE {USER_DB} OWNER {USER_ROLE}")
            cur.execute(f"REVOKE ALL ON DATABASE postgres FROM {USER_ROLE}")
            cur.execute(f"REVOKE ALL ON DATABASE template1 FROM {USER_ROLE}")

    def _seed_dataset(self):
        init_script_path = Path("/ipc/init.sql")
        if init_script_path.is_file():
            script = init_script_path.read_text(encoding="utf-8")
            if not script.strip():
                return
        elif self.dataset == "empty":
            return
        else:
            script = Path(self.dataset + ".sql").read_text(encoding="utf-8")
        with self.db.cursor() as cur:
            for statement in _statements(script):
                cur.execute(statement)

    def reset(self):
        try:
            self.db.close()
        except psycopg.Error:
            pass
        with self.admin_conn.cursor() as cur:
            cur.execute(
                "SELECT pg_terminate_backend(pid) FROM pg_stat_activity "
                "WHERE datname = %s AND pid <> pg_backend_pid()",
                (USER_DB,),
            )
            cur.execute(f"DROP DATABASE IF EXISTS {USER_DB}")
            cur.execute(f"CREATE DATABASE {USER_DB} OWNER {USER_ROLE}")
        self.db = self._connect(USER_ROLE, USER_DB)
        self._seed_dataset()
        self._cached_schema = self.schema()
        self._cached_size = self.size()

    def size(self) -> int:
        try:
            with self.admin_conn.cursor() as cur:
                cur.execute("SELECT pg_database_size(%s)", (USER_DB,))
                self._cached_size = int(cur.fetchone()[0])
        except psycopg.Error:
            pass
        return self._cached_size

    def schema(self):
        if self.db.info.transaction_status == TransactionStatus.INERROR:
            return self._cached_schema
        tables = []
        with self.db.cursor() as cur:
            cur.execute(SCHEMA_SQL)
            rows = cur.fetchall()
            for name, kind, oid in rows:
                cur.execute(COLUMNS_SQL, (oid,))
                columns = [[col_name, col_type, int(pk_pos)] for col_name, col_type, pk_pos in cur.fetchall()]
                tables.append(dict(name=name, kind=kind, columns=columns))
        self._cached_schema = tables
        return tables

    def foreign_keys(self, send):
        if self.db.info.transaction_status == TransactionStatus.INERROR:
            raise ValueError("Giao dịch đang ở trạng thái lỗi. Hãy chạy ROLLBACK trước khi xem sơ đồ.")
        with self.db.cursor() as cur:
            cur.execute(FOREIGN_KEYS_SQL)
            rows = cur.fetchmany(1001)
        truncated = len(rows) > 1000
        rows = [[_value(v) for v in row] for row in rows[:1000]]
        send("columns", columns=["name", "from", "table", "to", "seq"])
        if rows:
            send("rows", rows=rows)
        send("summary", changed=0, truncated=truncated)

    def interrupt(self):
        target_pid = self.db.info.backend_pid
        if not target_pid:
            return
        try:
            with psycopg.connect(host=str(PGRUN), user=ADMIN_USER, dbname="postgres", autocommit=True) as ctrl:
                ctrl.execute("SELECT pg_cancel_backend(%s)", (target_pid,))
        except psycopg.Error:
            pass

    def prepare_export(self):
        if self.db.info.transaction_status in (TransactionStatus.INTRANS, TransactionStatus.INERROR):
            raise ValueError("Hãy COMMIT hoặc ROLLBACK trước khi tải.")
        return {
            "size": None,
            "filename": EXPORT_FILENAME,
            "contentType": EXPORT_CONTENT_TYPE,
        }

    def iter_export_chunks(self):
        proc = subprocess.Popen(
            [
                "pg_dump",
                "-h", str(PGRUN),
                "-U", ADMIN_USER,
                "-d", USER_DB,
                "--no-owner",
                "--no-privileges",
                "--clean",
                "--if-exists",
            ],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )
        total = 0
        try:
            while chunk := proc.stdout.read(65536):
                total += len(chunk)
                if total > MAX_EXPORT_BYTES:
                    proc.kill()
                    raise ValueError("Bản xuất vượt quá 50 MB.")
                yield chunk
            proc.wait(timeout=15)
        finally:
            if proc.poll() is None:
                proc.kill()
                proc.wait(timeout=5)
            proc.stdout.close()
            proc.stderr.close()

    def execute(self, sql: str, deadline: float, cancel_event: threading.Event, send):
        for index, statement in enumerate(_statements(sql)):
            if index >= 100:
                raise ValueError("Tối đa 100 câu lệnh mỗi lần chạy.")
            if cancel_event.is_set() or time.monotonic() >= deadline:
                raise ValueError("interrupted")
            with self.db.cursor() as cur:
                cur.execute(statement)
                columns = [c.name for c in (cur.description or ())]
                send("columns", columns=columns)
                count = 0
                batch = []
                truncated = False
                if cur.description:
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
                send("summary", changed=max(cur.rowcount or 0, 0), truncated=truncated)


dataset = sys.argv[1]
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
        deadline = time.monotonic() + QUERY_TIMEOUT_SEC
        timer = threading.Timer(QUERY_TIMEOUT_SEC, adapter.interrupt)
        timer.daemon = True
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
                timer.start()
                adapter.foreign_keys(self.send)
            elif op == "execute":
                active = command["id"]
                timer.start()
                adapter.execute(command["sql"], deadline, cancel, self.send)
            timer.cancel()
            self.send(
                "done",
                engine=adapter.engine,
                expiresAt=expires,
                tables=adapter.schema(),
                size=adapter.size(),
                ms=round((time.monotonic() - deadline + QUERY_TIMEOUT_SEC) * 1000, 2),
            )
        except (psycopg.Error, ValueError, OSError, subprocess.SubprocessError) as exc:
            timer.cancel()
            self.budget = 8192
            if cancel.is_set():
                message = "Đã dừng truy vấn."
            elif time.monotonic() >= deadline or isinstance(exc, psycopg.errors.QueryCanceled):
                message = "Quá thời gian 10 giây."
            else:
                message = str(exc)
            self.send("error", message=message[:1000])
        finally:
            active = None
            timer.cancel()
            lock.release()


def shutdown(code=0):
    _stop_cluster()
    os._exit(code)


def _write_startup_error(exc: BaseException) -> None:
    try:
        message = str(exc) or type(exc).__name__
        payload = {"code": type(exc).__name__, "message": message[:500]}
        tmp = Path("/ipc/.startup_error.tmp")
        tmp.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, Path("/ipc/startup_error.json"))
    except OSError:
        pass


startup_timer = threading.Timer(30, shutdown, args=(1,))
startup_timer.daemon = True
startup_timer.start()
try:
    _start_cluster()
    adapter = PostgresAdapter(dataset)
except Exception as exc:
    _write_startup_error(exc)
    shutdown(1)
with socketserver.ThreadingUnixStreamServer("/ipc/db.sock", Handler) as server:
    started = time.time()
    expires = started + (int(sys.argv[2]) if len(sys.argv) > 2 else 60) * 60
    expiry_changed = threading.Condition()

    def expire():
        with expiry_changed:
            while (remaining := expires - time.time()) > 0:
                expiry_changed.wait(remaining)
            shutdown(0)

    threading.Thread(target=expire, daemon=True).start()
    startup_timer.cancel()
    server.serve_forever()
