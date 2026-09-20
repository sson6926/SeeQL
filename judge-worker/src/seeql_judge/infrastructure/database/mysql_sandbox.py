import logging
import secrets
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from dataclasses import dataclass
from typing import Any

import aiomysql
from pymysql.constants import CLIENT

from seeql_judge.domain.errors import SandboxError
from seeql_judge.settings import Settings

logger = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class Sandbox:
    database_name: str
    runner_username: str
    runner_password: str


class MySQLSandbox:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    async def _admin_connection(self, database: str | None = None) -> Any:
        return await aiomysql.connect(
            host=self._settings.mysql_host,
            port=self._settings.mysql_port,
            user=self._settings.mysql_admin_user,
            password=self._settings.mysql_admin_password,
            db=database,
            autocommit=True,
            connect_timeout=10,
            client_flag=CLIENT.MULTI_STATEMENTS,
        )

    async def create(self, submission_id: int) -> Sandbox:
        suffix = secrets.token_hex(6)
        database_name = f"judge_{str(submission_id)[-20:]}_{suffix}"
        runner_username = f"jr_{suffix}"
        runner_password = secrets.token_urlsafe(24)
        sandbox = Sandbox(database_name, runner_username, runner_password)

        connection = None
        try:
            connection = await self._admin_connection()
            async with connection.cursor() as cursor:
                await cursor.execute(f"CREATE DATABASE `{database_name}`")
                await cursor.execute(
                    "CREATE USER %s@'%%' IDENTIFIED BY %s",
                    (runner_username, runner_password),
                )
                await cursor.execute(
                    f"GRANT SELECT ON `{database_name}`.* TO %s@'%%'",
                    (runner_username,),
                )
            return sandbox
        except Exception as error:
            if connection is not None:
                connection.close()
            await self._best_effort_drop(sandbox)
            raise SandboxError("Unable to create MySQL sandbox") from error
        finally:
            if connection is not None:
                connection.close()

    async def apply_schema(self, sandbox: Sandbox, sql: str) -> None:
        await self._execute_script(sandbox, sql, "schema")

    async def apply_seed(self, sandbox: Sandbox, sql: str) -> None:
        await self._execute_script(sandbox, sql, "seed")

    async def _execute_script(self, sandbox: Sandbox, sql: str, label: str) -> None:
        connection = None
        try:
            connection = await self._admin_connection(sandbox.database_name)
            async with connection.cursor() as cursor:
                await cursor.execute(sql)
                while await cursor.nextset():
                    pass
        except Exception as error:
            raise SandboxError(f"Unable to apply sandbox {label}") from error
        finally:
            if connection is not None:
                connection.close()

    async def truncate(self, sandbox: Sandbox) -> None:
        connection = None
        foreign_keys_disabled = False
        try:
            connection = await self._admin_connection(sandbox.database_name)
            async with connection.cursor() as cursor:
                await cursor.execute(
                    "SELECT TABLE_NAME FROM information_schema.TABLES "
                    "WHERE TABLE_SCHEMA = %s AND TABLE_TYPE = 'BASE TABLE'",
                    (sandbox.database_name,),
                )
                tables = [row[0] for row in await cursor.fetchall()]
                await cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
                foreign_keys_disabled = True
                for table in tables:
                    safe_table = str(table).replace("`", "``")
                    await cursor.execute(f"TRUNCATE TABLE `{safe_table}`")
                await cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
                foreign_keys_disabled = False
        except Exception as error:
            raise SandboxError("Unable to truncate MySQL sandbox") from error
        finally:
            if connection is not None:
                if foreign_keys_disabled:
                    try:
                        async with connection.cursor() as cursor:
                            await cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
                    except Exception:
                        logger.exception("Failed to restore FOREIGN_KEY_CHECKS")
                connection.close()

    async def drop(self, sandbox: Sandbox) -> None:
        errors = await self._best_effort_drop(sandbox)
        if errors:
            raise SandboxError("Unable to completely drop MySQL sandbox") from errors[0]

    async def _best_effort_drop(self, sandbox: Sandbox) -> list[Exception]:
        connection = None
        errors: list[Exception] = []
        try:
            connection = await self._admin_connection()
            async with connection.cursor() as cursor:
                try:
                    await cursor.execute("DROP USER IF EXISTS %s@'%%'", (sandbox.runner_username,))
                except Exception as error:
                    errors.append(error)
                try:
                    await cursor.execute(f"DROP DATABASE IF EXISTS `{sandbox.database_name}`")
                except Exception as error:
                    errors.append(error)
        except Exception as error:
            errors.append(error)
        finally:
            if connection is not None:
                connection.close()
        return errors

    @asynccontextmanager
    async def lifecycle(self, submission_id: int) -> AsyncIterator[Sandbox]:
        sandbox = await self.create(submission_id)
        try:
            yield sandbox
        finally:
            await self.drop(sandbox)
