import logging
import re
import secrets
from typing import Any

import pymssql

from domain.errors import SandboxError
from domain.models import Sandbox
from settings import Settings

logger = logging.getLogger(__name__)


class MSSQLSandbox:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def _admin_connection(self, database: str | None = None) -> Any:
        return pymssql.connect(
            server=self._settings.db_host,
            port=str(self._settings.db_port),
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
            loader_username=f"jl_{suffix}",
            loader_password=f"P@ss_{secrets.token_urlsafe(16)}!",
        )
        try:
            with self._admin_connection() as conn:
                with conn.cursor() as cursor:
                    cursor.execute(f"CREATE DATABASE [{sandbox.database_name}]")
                    for username, password in (
                        (sandbox.runner_username, sandbox.runner_password),
                        (sandbox.loader_username, sandbox.loader_password),
                    ):
                        cursor.execute(
                            f"CREATE LOGIN [{username}] WITH PASSWORD = %s, "
                            "CHECK_POLICY = OFF",
                            (password,),
                        )

            with self._admin_connection(sandbox.database_name) as conn:
                with conn.cursor() as cursor:
                    cursor.execute(
                        f"CREATE USER [{sandbox.runner_username}] "
                        f"FOR LOGIN [{sandbox.runner_username}]"
                    )
                    cursor.execute(
                        f"ALTER ROLE [db_datareader] ADD MEMBER [{sandbox.runner_username}]"
                    )
                    cursor.execute(
                        f"CREATE USER [{sandbox.loader_username}] "
                        f"FOR LOGIN [{sandbox.loader_username}] WITH DEFAULT_SCHEMA = [dbo]"
                    )
                    cursor.execute(f"GRANT CREATE TABLE TO [{sandbox.loader_username}]")
                    cursor.execute(
                        "GRANT ALTER, REFERENCES, INSERT ON SCHEMA::[dbo] "
                        f"TO [{sandbox.loader_username}]"
                    )

            return sandbox
        except Exception as error:
            if self._best_effort_drop(sandbox):
                logger.error(
                    "Could not fully clean up SQL Server sandbox %s", sandbox.database_name
                )
            raise SandboxError("Unable to create MSSQL sandbox") from error

    def apply_schema(self, sandbox: Sandbox, sql: str) -> None:
        self._execute_batches(sandbox, sql, "schema")

    def apply_seed(self, sandbox: Sandbox, sql: str) -> None:
        self._execute_batches(sandbox, sql, "seed")

    def _execute_batches(self, sandbox: Sandbox, sql: str, label: str) -> None:
        # T-SQL scripts often contain 'GO' batch separators
        batches = re.split(r"^\s*GO\s*$", sql, flags=re.MULTILINE | re.IGNORECASE)
        try:
            with pymssql.connect(
                server=self._settings.db_host,
                port=str(self._settings.db_port),
                user=sandbox.loader_username,
                password=sandbox.loader_password,
                database=sandbox.database_name,
                autocommit=True,
                timeout=10,
            ) as conn:
                with conn.cursor() as cursor:
                    for batch in batches:
                        if batch.strip():
                            cursor.execute(batch.strip())
        except Exception as error:
            raise SandboxError(f"Unable to apply MSSQL {label}") from error

    def truncate(self, sandbox: Sandbox) -> None:
        try:
            with self._admin_connection(sandbox.database_name) as conn:
                with conn.cursor() as cursor:
                    cursor.execute(
                        "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES "
                        "WHERE TABLE_TYPE = 'BASE TABLE'"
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
        errors = self._best_effort_drop(sandbox)
        if errors:
            raise SandboxError("Unable to completely drop SQL Server sandbox") from errors[0]

    def _best_effort_drop(self, sandbox: Sandbox) -> list[Exception]:
        errors: list[Exception] = []
        try:
            with self._admin_connection() as conn:
                with conn.cursor() as cursor:
                    try:
                        cursor.execute(
                            f"IF DB_ID('{sandbox.database_name}') IS NOT NULL BEGIN "
                            f"ALTER DATABASE [{sandbox.database_name}] "
                            "SET SINGLE_USER WITH ROLLBACK IMMEDIATE; "
                            f"DROP DATABASE [{sandbox.database_name}]; END"
                        )
                    except Exception as error:
                        errors.append(error)
                    for username in (sandbox.loader_username, sandbox.runner_username):
                        try:
                            cursor.execute(
                                "IF EXISTS (SELECT * FROM sys.server_principals WHERE name = %s) "
                                f"DROP LOGIN [{username}]",
                                (username,),
                            )
                        except Exception as error:
                            errors.append(error)
        except Exception as error:
            errors.append(error)
        return errors
