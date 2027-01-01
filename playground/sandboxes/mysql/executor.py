"""One private Unix socket and one persistent isolated MySQL 8.4 instance per sandbox."""
from __future__ import annotations

import datetime
import decimal
import json
import math
import os
import re
import secrets
import shutil
import socketserver
import subprocess
import sys
import threading
import time
from pathlib import Path

if sys.argv[1:] == ["check"]:
    sys.exit(0)

import pymysql
from pymysql.constants import SERVER_STATUS

ENGINE = "mysql"
EXPORT_FILENAME = "playground.sql"
EXPORT_CONTENT_TYPE = "application/sql; charset=utf-8"
MAX_EXPORT_BYTES = 50_000_000
QUERY_TIMEOUT_SEC = 10

TEMPLATE_DIR = Path("/opt/mysql-template")
MYDATA = Path("/workspace/data")
MYRUN = Path("/workspace/run")
MYTMP = Path("/workspace/tmp")
MYLOG = Path("/workspace/mysqld.log")
MYSOCK = MYRUN / "mysqld.sock"
MYPID = MYRUN / "mysqld.pid"

ADMIN_USER = "root"
USER_ROLE = "playground"
USER_DB = "playground"

SCHEMA_SQL = """
    SELECT TABLE_NAME AS name,
           CASE WHEN TABLE_TYPE = 'VIEW' THEN 'view' ELSE 'table' END AS kind
    FROM information_schema.TABLES
    WHERE TABLE_SCHEMA = %s
      AND TABLE_TYPE IN ('BASE TABLE', 'VIEW')
    ORDER BY TABLE_NAME
    LIMIT 100
"""

COLUMNS_SQL = """
    SELECT c.COLUMN_NAME AS col_name,
           c.COLUMN_TYPE AS data_type,
           COALESCE(k.ORDINAL_POSITION, 0) AS pk_pos
    FROM information_schema.COLUMNS AS c
    LEFT JOIN information_schema.KEY_COLUMN_USAGE AS k
      ON k.TABLE_SCHEMA = c.TABLE_SCHEMA
     AND k.TABLE_NAME = c.TABLE_NAME
     AND k.COLUMN_NAME = c.COLUMN_NAME
     AND k.CONSTRAINT_NAME = 'PRIMARY'
    WHERE c.TABLE_SCHEMA = %s
      AND c.TABLE_NAME = %s
    ORDER BY c.ORDINAL_POSITION
"""

FOREIGN_KEYS_SQL = """
    SELECT TABLE_NAME AS table_name,
           COLUMN_NAME AS from_col,
           REFERENCED_TABLE_NAME AS target_table,
           REFERENCED_COLUMN_NAME AS to_col,
           ORDINAL_POSITION - 1 AS seq
    FROM information_schema.KEY_COLUMN_USAGE
    WHERE TABLE_SCHEMA = %s
      AND REFERENCED_TABLE_NAME IS NOT NULL
    ORDER BY TABLE_NAME, CONSTRAINT_NAME, ORDINAL_POSITION
    LIMIT 1001
"""

SIZE_SQL = """
    SELECT COALESCE(SUM(DATA_LENGTH + INDEX_LENGTH), 0)
    FROM information_schema.TABLES
    WHERE TABLE_SCHEMA = %s
"""

_DELIMITER_RE = re.compile(r"^[ \t]*DELIMITER[ \t]+(\S+)[ \t]*$", re.IGNORECASE)
_mysqld_proc: subprocess.Popen | None = None


def _value(v):
    if v is None or isinstance(v, (bool, str)):
        return v
    if isinstance(v, (bytes, bytearray, memoryview)):
        return f"[BLOB {len(v)} bytes]"
    if isinstance(v, int):
        return str(v) if abs(v) >= 2**53 else v
    if isinstance(v, float):
        return str(v) if not math.isfinite(v) else v
    if isinstance(v, decimal.Decimal):
        return str(v)
    if isinstance(v, (datetime.datetime, datetime.date, datetime.time)):
        return v.isoformat()
    if isinstance(v, datetime.timedelta):
        return str(v)
    if isinstance(v, dict):
        return {str(k): _value(val) for k, val in v.items()}
    if isinstance(v, (list, tuple)):
        return [_value(item) for item in v]
    return str(v)


def _statements(sql: str):
    """Split MySQL script handling quotes, backslash escapes, comments (#, -- , /* */), and DELIMITER."""
    delimiter = ";"
    buf: list[str] = []
    n = len(sql)
    i = 0
    in_single = False
    in_double = False
    in_backtick = False
    in_line_comment = False
    in_block_comment = False
    at_line_start = True

    while i < n:
        ch = sql[i]
        nxt = sql[i + 1] if i + 1 < n else ""

        if at_line_start and not (in_single or in_double or in_backtick or in_line_comment or in_block_comment):
            line_end = sql.find("\n", i)
            line = sql[i:] if line_end == -1 else sql[i:line_end]
            match = _DELIMITER_RE.match(line)
            if match:
                pending = "".join(buf).strip()
                if pending:
                    yield pending
                buf = []
                delimiter = match.group(1)
                i = n if line_end == -1 else line_end + 1
                at_line_start = True
                continue

        if in_line_comment:
            buf.append(ch)
            if ch == "\n":
                in_line_comment = False
                at_line_start = True
            else:
                at_line_start = False
            i += 1
            continue

        if in_block_comment:
            if ch == "*" and nxt == "/":
                buf.append("*/")
                in_block_comment = False
                i += 2
                at_line_start = False
                continue
            buf.append(ch)
            at_line_start = ch == "\n"
            i += 1
            continue

        if in_single:
            if ch == "\\" and i + 1 < n:
                buf.append(sql[i : i + 2])
                i += 2
                at_line_start = False
                continue
            if ch == "'" and nxt == "'":
                buf.append("''")
                i += 2
                at_line_start = False
                continue
            buf.append(ch)
            if ch == "'":
                in_single = False
            at_line_start = ch == "\n"
            i += 1
            continue

        if in_double:
            if ch == "\\" and i + 1 < n:
                buf.append(sql[i : i + 2])
                i += 2
                at_line_start = False
                continue
            if ch == '"' and nxt == '"':
                buf.append('""')
                i += 2
                at_line_start = False
                continue
            buf.append(ch)
            if ch == '"':
                in_double = False
            at_line_start = ch == "\n"
            i += 1
            continue

        if in_backtick:
            if ch == "`" and nxt == "`":
                buf.append("``")
                i += 2
                at_line_start = False
                continue
            buf.append(ch)
            if ch == "`":
                in_backtick = False
            at_line_start = ch == "\n"
            i += 1
            continue

        if ch == "#":
            in_line_comment = True
            buf.append(ch)
            i += 1
            at_line_start = False
            continue

        if ch == "-" and nxt == "-" and (i + 2 >= n or sql[i + 2] in (" ", "\t", "\r", "\n")):
            in_line_comment = True
            buf.append("--")
            i += 2
            at_line_start = False
            continue

        if ch == "/" and nxt == "*":
            in_block_comment = True
            buf.append("/*")
            i += 2
            at_line_start = False
            continue

        if ch == "'":
            in_single = True
            buf.append(ch)
            i += 1
            at_line_start = False
            continue

        if ch == '"':
            in_double = True
            buf.append(ch)
            i += 1
            at_line_start = False
            continue

        if ch == "`":
            in_backtick = True
            buf.append(ch)
            i += 1
            at_line_start = False
            continue

        if delimiter and sql.startswith(delimiter, i):
            stmt = "".join(buf).strip()
            if stmt:
                yield stmt
            buf = []
            i += len(delimiter)
            at_line_start = False
            continue

        buf.append(ch)
        at_line_start = ch == "\n"
        i += 1

    tail = "".join(buf).strip()
    if tail:
        yield tail


def _start_server():
    global _mysqld_proc
    if MYDATA.exists():
        shutil.rmtree(MYDATA)
    MYRUN.mkdir(parents=True, exist_ok=True)
    MYTMP.mkdir(parents=True, exist_ok=True)
    os.chmod(MYRUN, 0o700)
    os.chmod(MYTMP, 0o700)
    shutil.copytree(TEMPLATE_DIR, MYDATA)

    cmd = [
        "mysqld",
        "--no-defaults",
        f"--datadir={MYDATA}",
        f"--tmpdir={MYTMP}",
        f"--socket={MYSOCK}",
        f"--pid-file={MYPID}",
        f"--log-error={MYLOG}",
        "--skip-networking",
        "--mysqlx=OFF",
        "--skip-log-bin",
        "--performance_schema=OFF",
        "--local-infile=0",
        "--secure-file-priv=NULL",
        "--innodb_buffer_pool_size=32M",
        "--innodb_redo_log_capacity=8388608",
        "--innodb_doublewrite=OFF",
        "--innodb_flush_log_at_trx_commit=0",
        "--max_connections=16",
        "--tmp_table_size=16M",
        "--max_heap_table_size=16M",
        "--character-set-server=utf8mb4",
        "--collation-server=utf8mb4_unicode_ci",
        f"--max_execution_time={QUERY_TIMEOUT_SEC * 1000}",
    ]
    _mysqld_proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    deadline = time.monotonic() + 35
    while time.monotonic() < deadline:
        if _mysqld_proc.poll() is not None:
            log_tail = MYLOG.read_text(encoding="utf-8", errors="replace")[-1000:] if MYLOG.exists() else ""
            raise RuntimeError(f"mysqld exited early ({_mysqld_proc.returncode}): {log_tail}")
        if MYSOCK.exists():
            try:
                conn = pymysql.connect(
                    unix_socket=str(MYSOCK),
                    user=ADMIN_USER,
                    password="",
                    charset="utf8mb4",
                    autocommit=True,
                )
                conn.close()
                return
            except pymysql.Error:
                pass
        time.sleep(0.15)
    raise TimeoutError("Timed out waiting for mysqld to accept connections")


def _stop_server():
    global _mysqld_proc
    if _mysqld_proc is not None and _mysqld_proc.poll() is None:
        try:
            _mysqld_proc.terminate()
            _mysqld_proc.wait(timeout=3)
        except Exception:
            try:
                _mysqld_proc.kill()
            except Exception:
                pass


class MySQLAdapter:
    """Engine adapter encapsulating an isolated MySQL 8.4 instance."""

    engine = ENGINE

    def __init__(self, dataset: str):
        self.dataset = dataset
        self._user_password = secrets.token_hex(16)
        self._cached_schema = []
        self._cached_size = 0
        self.admin_conn = self._connect(ADMIN_USER, "", None)
        self._ensure_role_and_db()
        self.db = self._connect(USER_ROLE, self._user_password, USER_DB)
        self._seed_dataset()
        self._cached_schema = self.schema()
        self._cached_size = self.size()

    def _connect(self, user: str, password: str, database: str | None):
        kwargs = dict(
            unix_socket=str(MYSOCK),
            user=user,
            password=password,
            charset="utf8mb4",
            autocommit=True,
            init_command=f"SET SESSION max_execution_time={QUERY_TIMEOUT_SEC * 1000}, SESSION time_zone='+00:00'",
        )
        if database:
            kwargs["database"] = database
        return pymysql.connect(**kwargs)

    def _ensure_connection(self):
        try:
            self.db.ping(reconnect=False)
        except pymysql.Error:
            try:
                self.db.close()
            except Exception:
                pass
            self.db = self._connect(USER_ROLE, self._user_password, USER_DB)

    def _ensure_role_and_db(self):
        with self.admin_conn.cursor() as cur:
            cur.execute(f"DROP DATABASE IF EXISTS `{USER_DB}`")
            cur.execute(
                f"CREATE DATABASE `{USER_DB}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
            )
            cur.execute(
                f"CREATE USER IF NOT EXISTS '{USER_ROLE}'@'localhost' IDENTIFIED BY %s",
                (self._user_password,),
            )
            cur.execute(
                f"ALTER USER '{USER_ROLE}'@'localhost' IDENTIFIED BY %s",
                (self._user_password,),
            )
            cur.execute(
                "GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, DROP, ALTER, INDEX, "
                "CREATE TEMPORARY TABLES, LOCK TABLES, EXECUTE, CREATE VIEW, SHOW VIEW, "
                "CREATE ROUTINE, ALTER ROUTINE, TRIGGER, REFERENCES "
                f"ON `{USER_DB}`.* TO '{USER_ROLE}'@'localhost'"
            )
            cur.execute("FLUSH PRIVILEGES")

    def _seed_dataset(self):
        init_script_path = Path("/ipc/init.sql")
        if not init_script_path.is_file():
            return
        script = init_script_path.read_text(encoding="utf-8")
        if not script.strip():
            return
        with self.db.cursor() as cur:
            for statement in _statements(script):
                cur.execute(statement)

    def reset(self):
        try:
            self.db.close()
        except pymysql.Error:
            pass
        self.admin_conn.ping(reconnect=True)
        with self.admin_conn.cursor() as cur:
            cur.execute(f"DROP DATABASE IF EXISTS `{USER_DB}`")
            cur.execute(
                f"CREATE DATABASE `{USER_DB}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
            )
        self.db = self._connect(USER_ROLE, self._user_password, USER_DB)
        self._seed_dataset()
        self._cached_schema = self.schema()
        self._cached_size = self.size()

    def size(self) -> int:
        try:
            self.admin_conn.ping(reconnect=True)
            with self.admin_conn.cursor() as cur:
                cur.execute(SIZE_SQL, (USER_DB,))
                row = cur.fetchone()
                self._cached_size = int(row[0] or 0) if row else 0
        except pymysql.Error:
            pass
        return self._cached_size

    def schema(self):
        tables = []
        try:
            self.admin_conn.ping(reconnect=True)
            with self.admin_conn.cursor() as cur:
                cur.execute(SCHEMA_SQL, (USER_DB,))
                rows = cur.fetchall()
                for name, kind in rows:
                    cur.execute(COLUMNS_SQL, (USER_DB, name))
                    columns = [
                        [col_name, str(col_type), int(pk_pos)]
                        for col_name, col_type, pk_pos in cur.fetchall()
                    ]
                    tables.append(dict(name=name, kind=kind, columns=columns))
            self._cached_schema = tables
        except pymysql.Error:
            pass
        return self._cached_schema

    def foreign_keys(self, send):
        self.admin_conn.ping(reconnect=True)
        with self.admin_conn.cursor() as cur:
            cur.execute(FOREIGN_KEYS_SQL, (USER_DB,))
            rows = cur.fetchmany(1001)
        truncated = len(rows) > 1000
        rows = [[_value(v) for v in row] for row in rows[:1000]]
        send("columns", columns=["name", "from", "table", "to", "seq"])
        if rows:
            send("rows", rows=rows)
        send("summary", changed=0, truncated=truncated)

    def interrupt(self):
        target_id = self.db.thread_id()
        if not target_id:
            return
        try:
            ctrl = pymysql.connect(
                unix_socket=str(MYSOCK),
                user=ADMIN_USER,
                password="",
                charset="utf8mb4",
                autocommit=True,
            )
            try:
                with ctrl.cursor() as cur:
                    cur.execute(f"KILL QUERY {int(target_id)}")
            finally:
                ctrl.close()
        except pymysql.Error:
            pass

    def prepare_export(self):
        self._ensure_connection()
        if self.db.server_status & SERVER_STATUS.SERVER_STATUS_IN_TRANS:
            raise ValueError("Hãy COMMIT hoặc ROLLBACK trước khi tải.")
        return {
            "size": None,
            "filename": EXPORT_FILENAME,
            "contentType": EXPORT_CONTENT_TYPE,
        }

    def iter_export_chunks(self):
        proc = subprocess.Popen(
            [
                "mysqldump",
                f"--socket={MYSOCK}",
                f"--user={ADMIN_USER}",
                "--single-transaction",
                "--no-tablespaces",
                "--skip-comments",
                "--routines",
                "--triggers",
                "--default-character-set=utf8mb4",
                USER_DB,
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
        self._ensure_connection()
        for index, statement in enumerate(_statements(sql)):
            if index >= 100:
                raise ValueError("Tối đa 100 câu lệnh mỗi lần chạy.")
            if cancel_event.is_set() or time.monotonic() >= deadline:
                raise ValueError("interrupted")
            with self.db.cursor() as cur:
                cur.execute(statement)
                if cancel_event.is_set():
                    raise ValueError("interrupted")
                while True:
                    columns = [c[0] for c in (cur.description or ())]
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
                        if truncated:
                            # Drain remaining rows in this result set cleanly or close cursor
                            pass
                    if batch:
                        send("rows", rows=batch)
                    send("summary", changed=max(cur.rowcount or 0, 0), truncated=truncated)
                    if not cur.nextset():
                        break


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
        except (pymysql.Error, ValueError, OSError, subprocess.SubprocessError) as exc:
            timer.cancel()
            self.budget = 8192
            err_code = exc.args[0] if isinstance(exc, pymysql.Error) and exc.args else None
            if cancel.is_set():
                message = "Đã dừng truy vấn."
            elif time.monotonic() >= deadline or err_code in (1317, 3024):
                message = "Quá thời gian 10 giây."
            elif isinstance(exc, pymysql.Error) and len(exc.args) >= 2:
                message = str(exc.args[1])
            else:
                message = str(exc)
            # Reconnect gracefully if the user connection dropped mid-query
            if err_code in (2006, 2013):
                try:
                    adapter._ensure_connection()
                except Exception:
                    pass
            self.send("error", message=message[:1000])
        finally:
            active = None
            timer.cancel()
            lock.release()


def shutdown(code=0):
    _stop_server()
    os._exit(code)


def _write_startup_error(exc: BaseException) -> None:
    try:
        if isinstance(exc, pymysql.Error) and len(exc.args) >= 2:
            message = f"MySQL error {exc.args[0]}: {exc.args[1]}"
        else:
            message = str(exc) or type(exc).__name__
        payload = {"code": type(exc).__name__, "message": message[:500]}
        tmp = Path("/ipc/.startup_error.tmp")
        tmp.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, Path("/ipc/startup_error.json"))
    except OSError:
        pass


startup_timer = threading.Timer(45, shutdown, args=(1,))
startup_timer.daemon = True
startup_timer.start()
try:
    _start_server()
    adapter = MySQLAdapter(dataset)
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
