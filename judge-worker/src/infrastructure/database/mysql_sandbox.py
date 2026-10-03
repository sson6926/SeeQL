import logging
import secrets
from collections.abc import Iterator
from contextlib import contextmanager
from dataclasses import dataclass

import pymysql
from pymysql.connections import Connection
from pymysql.constants import CLIENT

from domain.errors import SandboxError
from settings import Settings

logger = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class Sandbox:
    database_name: str
    runner_username: str
    runner_password: str


class MySQLSandbox:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def _admin_connection(self, database: str | None = None) -> Connection:
        return pymysql.connect(
            host=self._settings.mysql_host,
            port=self._settings.mysql_port,
            user=self._settings.mysql_admin_user,
            password=self._settings.mysql_admin_password,
            database=database,
            autocommit=True,
            connect_timeout=10,
            client_flag=CLIENT.MULTI_STATEMENTS,
        )

    def create(self, submission_id: int) -> Sandbox:
        suffix = secrets.token_hex(6)
        sandbox = Sandbox(
            database_name=f"judge_{str(submission_id)[-20:]}_{suffix}",
            runner_username=f"jr_{suffix}",
            runner_password=secrets.token_urlsafe(24),
        )
        try:
            with self._admin_connection() as connection, connection.cursor() as cursor:
                cursor.execute(f"CREATE DATABASE `{sandbox.database_name}`")
                cursor.execute(
                    "CREATE USER %s@'%%' IDENTIFIED BY %s",
                    (sandbox.runner_username, sandbox.runner_password),
                )
                cursor.execute(
                    f"GRANT SELECT ON `{sandbox.database_name}`.* TO %s@'%%'",
                    (sandbox.runner_username,),
                )
            return sandbox
        except Exception as error:
            self._best_effort_drop(sandbox)
            raise SandboxError("Unable to create MySQL sandbox") from error

    def apply_schema(self, sandbox: Sandbox, sql: str) -> None:
        self._execute_script(sandbox, sql, "schema")

    def apply_seed(self, sandbox: Sandbox, sql: str) -> None:
        self._execute_script(sandbox, sql, "seed")

    def _execute_script(self, sandbox: Sandbox, sql: str, label: str) -> None:
        try:
            with self._admin_connection(sandbox.database_name) as connection:
                with connection.cursor() as cursor:
                    cursor.execute(sql)
                    while cursor.nextset():
                        pass
        except Exception as error:
            raise SandboxError(f"Unable to apply sandbox {label}") from error

    def truncate(self, sandbox: Sandbox) -> None:
        connection: Connection | None = None
        foreign_keys_disabled = False
        try:
            connection = self._admin_connection(sandbox.database_name)
            with connection.cursor() as cursor:
                cursor.execute(
                    "SELECT TABLE_NAME FROM information_schema.TABLES "
                    "WHERE TABLE_SCHEMA = %s AND TABLE_TYPE = 'BASE TABLE'",
                    (sandbox.database_name,),
                )
                tables = [row[0] for row in cursor.fetchall()]
                cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
                foreign_keys_disabled = True
                for table in tables:
                    safe_table = str(table).replace("`", "``")
                    cursor.execute(f"TRUNCATE TABLE `{safe_table}`")
                cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
                foreign_keys_disabled = False
        except Exception as error:
            raise SandboxError("Unable to truncate MySQL sandbox") from error
        finally:
            if connection is not None:
                if foreign_keys_disabled:
                    try:
                        with connection.cursor() as cursor:
                            cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
                    except Exception:
                        logger.exception("Failed to restore FOREIGN_KEY_CHECKS")
                connection.close()

    def drop(self, sandbox: Sandbox) -> None:
        errors = self._best_effort_drop(sandbox)
        if errors:
            raise SandboxError("Unable to completely drop MySQL sandbox") from errors[0]

    def _best_effort_drop(self, sandbox: Sandbox) -> list[Exception]:
        errors: list[Exception] = []
        try:
            with self._admin_connection() as connection, connection.cursor() as cursor:
                try:
                    cursor.execute("DROP USER IF EXISTS %s@'%%'", (sandbox.runner_username,))
                except Exception as error:
                    errors.append(error)
                try:
                    cursor.execute(f"DROP DATABASE IF EXISTS `{sandbox.database_name}`")
                except Exception as error:
                    errors.append(error)
        except Exception as error:
            errors.append(error)
        return errors

    @contextmanager
    def lifecycle(self, submission_id: int) -> Iterator[Sandbox]:
        sandbox = self.create(submission_id)
        try:
            yield sandbox
        finally:
            self.drop(sandbox)
