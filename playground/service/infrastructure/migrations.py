"""Simple versioned SQL migration runner for seeql_playground."""
from __future__ import annotations

import asyncio
import hashlib
import logging
from pathlib import Path
import re
import time

from core.constants import MIGRATIONS_DIR
from infrastructure.mysql import MySQLConnectionPool

logger = logging.getLogger(__name__)

_MIGRATION_FILE_RE = re.compile(r"^(V\d+)__([a-z0-9_]+)\.sql$")

_CREATE_SCHEMA_MIGRATIONS_SQL = """
CREATE TABLE IF NOT EXISTS schema_migrations (
    version VARCHAR(32) PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    checksum CHAR(64) NOT NULL,
    applied_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
"""


def _split_sql_statements(sql_text: str) -> list[str]:
    statements: list[str] = []
    for part in sql_text.split(";"):
        cleaned = part.strip()
        if cleaned:
            statements.append(cleaned)
    return statements


def discover_migrations(migrations_dir: Path = MIGRATIONS_DIR) -> list[tuple[str, str, str, Path]]:
    if not migrations_dir.exists():
        return []
    found: list[tuple[int, str, str, str, Path]] = []
    for path in sorted(migrations_dir.iterdir()):
        if not path.is_file():
            continue
        match = _MIGRATION_FILE_RE.fullmatch(path.name)
        if not match:
            continue
        version = match.group(1)
        order = int(version[1:])
        raw = path.read_text(encoding="utf-8")
        checksum = hashlib.sha256(raw.encode("utf-8")).hexdigest()
        found.append((order, version, path.name, checksum, path))
    found.sort(key=lambda item: item[0])
    return [(version, filename, checksum, path) for _, version, filename, checksum, path in found]


class MigrationRunner:
    def __init__(self, pool: MySQLConnectionPool, *, migrations_dir: Path = MIGRATIONS_DIR):
        self.pool = pool
        self.migrations_dir = migrations_dir

    def run_sync(self) -> list[str]:
        last_exc: Exception | None = None
        for attempt in range(15):
            try:
                with self.pool.server_connection() as conn:
                    with conn.cursor() as cur:
                        cur.execute(
                            f"CREATE DATABASE IF NOT EXISTS `{self.pool.database}` "
                            "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
                        )
                    conn.commit()
                break
            except Exception as exc:
                last_exc = exc
                logger.info("Waiting for MySQL (%s/15): %s", attempt + 1, exc)
                time.sleep(1.5)
        else:
            raise RuntimeError(f"Unable to connect to MySQL: {last_exc}") from last_exc

        applied_now: list[str] = []
        migrations = discover_migrations(self.migrations_dir)
        with self.pool.connection() as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT GET_LOCK('seeql_playground_migrate', 30) AS acquired")
                lock_row = cur.fetchone()
                if not lock_row or not lock_row.get("acquired"):
                    raise RuntimeError("Could not acquire MySQL migration lock.")
                try:
                    cur.execute(_CREATE_SCHEMA_MIGRATIONS_SQL)
                    conn.commit()

                    cur.execute("SELECT version, checksum FROM schema_migrations")
                    existing = {row["version"]: row["checksum"] for row in cur.fetchall()}

                    for version, filename, checksum, path in migrations:
                        if version in existing:
                            if existing[version] != checksum:
                                logger.warning(
                                    "Migration %s (%s) checksum mismatch (db=%s, file=%s); keeping applied state",
                                    version,
                                    filename,
                                    existing[version][:12],
                                    checksum[:12],
                                )
                            continue
                        sql_text = path.read_text(encoding="utf-8")
                        for stmt in _split_sql_statements(sql_text):
                            cur.execute(stmt)
                        cur.execute(
                            "INSERT INTO schema_migrations (version, filename, checksum) VALUES (%s, %s, %s)",
                            (version, filename, checksum),
                        )
                        conn.commit()
                        applied_now.append(version)
                        logger.info("Applied migration %s (%s)", version, filename)
                finally:
                    try:
                        cur.execute("SELECT RELEASE_LOCK('seeql_playground_migrate')")
                    except Exception:
                        pass
        return applied_now

    async def run(self) -> list[str]:
        return await asyncio.to_thread(self.run_sync)
