import logging
import re
import secrets
from dataclasses import dataclass
from typing import Any

import pymssql

from domain.errors import SandboxError
from settings import Settings

logger = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class Sandbox:
    database_name: str
    runner_username: str
    runner_password: str


class MSSQLSandbox:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def _admin_connection(self, database: str | None = None) -> Any:
        return pymssql.connect(
            server=self._settings.db_host,
            port=self._settings.db_port,
            user=self._settings.db_admin_user,
            password=self._settings.db_admin_password,
            database=database or "master",
            autocommit=True,
            timeout=10,
        )

    def create(self, submission_id: int) -> Sandbox:
        suffix = secrets.token_hex(6)
        sandbox = Sandbox(
            database_name=f"judge_{str(submission_id)[-15:]}_{suffix}",
            runner_username=f"jr_{suffix}",
            runner_password=f"P@ss_{secrets.token_urlsafe(16)}!",
        )
        try:
            with self._admin_connection() as conn:
                with conn.cursor() as cursor:
                    # Create database
                    cursor.execute(f"CREATE DATABASE [{sandbox.database_name}]")
                    # Create login in master
                    cursor.execute(
                        f"CREATE LOGIN [{sandbox.runner_username}] WITH PASSWORD = %s, CHECK_POLICY = OFF",
                        (sandbox.runner_password,),
                    )

            # In the sandbox database, create user mapped to login and grant read-only access
            with self._admin_connection(sandbox.database_name) as conn:
                with conn.cursor() as cursor:
                    cursor.execute(
                        f"CREATE USER [{sandbox.runner_username}] FOR LOGIN [{sandbox.runner_username}]"
                    )
                    cursor.execute(
                        f"ALTER ROLE [db_datareader] ADD MEMBER [{sandbox.runner_username}]"
                    )

            return sandbox
        except Exception as error:
            self._best_effort_drop(sandbox)
            raise SandboxError("Unable to create MSSQL sandbox") from error

    def apply_schema(self, sandbox: Sandbox, sql: str) -> None:
        self._execute_batches(sandbox, sql, "schema")

    def apply_seed(self, sandbox: Sandbox, sql: str) -> None:
        self._execute_batches(sandbox, sql, "seed")

    def _execute_batches(self, sandbox: Sandbox, sql: str, label: str) -> None:
        # T-SQL scripts often contain 'GO' batch separators
        batches = [batch.strip() for batch in re.split(r"^\s*GO\s*$", sql, flags=re.MULTILINE | re.IGNORECASE) if batch.strip()]
        try:
            with self._admin_connection(sandbox.database_name) as conn:
                with conn.cursor() as cursor:
                    for batch in batches:
                        cursor.execute(batch)
        except Exception as error:
            raise SandboxError(f"Unable to apply MSSQL {label}") from error

    def truncate(self, sandbox: Sandbox) -> None:
        try:
            with self._admin_connection(sandbox.database_name) as conn:
                with conn.cursor() as cursor:
                    # Disable all foreign key constraints, truncate tables, re-enable constraints
                    cursor.execute(
                        "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE'"
                    )
                    tables = [row[0] for row in cursor.fetchall()]
                    for table in tables:
                        cursor.execute(f"ALTER TABLE [{table}] NOCHECK CONSTRAINT ALL")
                    for table in tables:
                        try:
                            cursor.execute(f"TRUNCATE TABLE [{table}]")
                        except Exception:
                            cursor.execute(f"DELETE FROM [{table}]")
                    for table in tables:
                        cursor.execute(f"ALTER TABLE [{table}] WITH CHECK CHECK CONSTRAINT ALL")
        except Exception as error:
            raise SandboxError("Unable to truncate MSSQL sandbox") from error

    def drop(self, sandbox: Sandbox) -> None:
        self._best_effort_drop(sandbox)

    def _best_effort_drop(self, sandbox: Sandbox) -> None:
        try:
            with self._admin_connection() as conn:
                with conn.cursor() as cursor:
                    # Set single_user to kill active sessions and drop database
                    cursor.execute(
                        f"IF DB_ID('{sandbox.database_name}') IS NOT NULL "
                        f"ALTER DATABASE [{sandbox.database_name}] SET SINGLE_USER WITH ROLLBACK IMMEDIATE; "
                        f"IF DB_ID('{sandbox.database_name}') IS NOT NULL "
                        f"DROP DATABASE [{sandbox.database_name}]"
                    )
                    # Drop server login
                    cursor.execute(
                        f"IF EXISTS (SELECT * FROM sys.server_principals WHERE name = '{sandbox.runner_username}') "
                        f"DROP LOGIN [{sandbox.runner_username}]"
                    )
        except Exception:
            logger.warning("Failed to cleanly drop MSSQL sandbox %s", sandbox.database_name)

