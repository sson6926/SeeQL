"""Thread-safe lightweight PyMySQL connection pool."""
from __future__ import annotations

from contextlib import contextmanager
import logging
from queue import Empty, Full, LifoQueue
from typing import Any, Iterator

from core.constants import MYSQL_IDENTIFIER_RE

logger = logging.getLogger(__name__)


class MySQLConnectionPool:
    def __init__(
        self,
        *,
        host: str,
        port: int,
        user: str,
        password: str,
        database: str,
        max_size: int = 8,
    ):
        if not MYSQL_IDENTIFIER_RE.fullmatch(database):
            raise ValueError(f"Invalid MYSQL_DATABASE name: {database}")
        self.host = host
        self.port = port
        self.user = user
        self.password = password
        self.database = database
        self._pool: LifoQueue[Any] = LifoQueue(maxsize=max(1, max_size))

    def _new_connection(self, database: str | None) -> Any:
        import pymysql
        from pymysql.cursors import DictCursor

        kwargs: dict[str, Any] = {
            "host": self.host,
            "port": self.port,
            "user": self.user,
            "password": self.password,
            "charset": "utf8mb4",
            "cursorclass": DictCursor,
            "autocommit": False,
            "init_command": "SET time_zone = '+00:00'",
            "connect_timeout": 10,
            "read_timeout": 15,
            "write_timeout": 15,
        }
        if database:
            kwargs["database"] = database
        return pymysql.connect(**kwargs)

    @contextmanager
    def server_connection(self) -> Iterator[Any]:
        """Short-lived connection without selecting a database (for CREATE DATABASE)."""
        conn = self._new_connection(database=None)
        try:
            yield conn
        finally:
            try:
                conn.close()
            except Exception:
                pass

    def _acquire(self) -> Any:
        while True:
            try:
                conn = self._pool.get_nowait()
            except Empty:
                return self._new_connection(database=self.database)
            try:
                conn.ping(reconnect=True)
                return conn
            except Exception:
                try:
                    conn.close()
                except Exception:
                    pass

    def _release(self, conn: Any, *, broken: bool = False) -> None:
        if broken:
            try:
                conn.close()
            except Exception:
                pass
            return
        try:
            self._pool.put_nowait(conn)
        except Full:
            try:
                conn.close()
            except Exception:
                pass

    @contextmanager
    def connection(self) -> Iterator[Any]:
        """Borrow a pooled connection; callers control commit/rollback or let context handle errors."""
        conn = self._acquire()
        broken = False
        try:
            yield conn
        except Exception:
            try:
                conn.rollback()
            except Exception:
                broken = True
            raise
        finally:
            self._release(conn, broken=broken)

    def close_all(self) -> None:
        while True:
            try:
                conn = self._pool.get_nowait()
            except Empty:
                break
            try:
                conn.close()
            except Exception as exc:
                logger.debug("Ignoring error closing pooled MySQL connection: %s", exc)
