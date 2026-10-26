import time

import pymssql
import sqlparse

from domain.errors import (
    QueryRuntimeError,
    QuerySyntaxError,
    QueryTimeoutError,
    ResultLimitError,
)
from domain.models import ExecutionResult, ResultSet
from infrastructure.database.mssql_sandbox import Sandbox
from settings import Settings


class MSSQLExecutor:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def execute(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ExecutionResult:
        self._validate_query(sql)
        started = time.perf_counter()
        try:
            result_set = self._execute(sandbox, sql, timeout_ms)
        except pymssql.ProgrammingError as error:
            message, line = self._parse_mssql_error(error)
            if error.args and error.args[0] in {102, 156}:
                raise QuerySyntaxError(message, line=line) from error
            raise QueryRuntimeError(message, line=line) from error
        except pymssql.OperationalError as error:
            message, line = self._parse_mssql_error(error)
            if "timeout" in message.lower() or "interrupted" in message.lower():
                raise QueryTimeoutError("Query exceeded its time limit") from error
            raise QueryRuntimeError(message, line=line) from error
        except (QuerySyntaxError, QueryTimeoutError, QueryRuntimeError, ResultLimitError):
            raise
        except Exception as error:
            raise QueryRuntimeError(f"MSSQL query execution failed: {error}") from error

        elapsed_ms = max(0, round((time.perf_counter() - started) * 1000))
        return ExecutionResult(result_set=result_set, execution_time_ms=elapsed_ms)

    def _validate_query(self, sql: str) -> None:
        statements = [statement for statement in sqlparse.parse(sql) if statement.value.strip()]
        if len(statements) != 1 or statements[0].get_type() != "SELECT":  # type: ignore[no-untyped-call]
            raise QueryRuntimeError("Only one SELECT statement is allowed")

    def _execute(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ResultSet:
        timeout_seconds = max(1, round(timeout_ms / 1000))
        with pymssql.connect(
            server=self._settings.db_host,
            port=self._settings.db_port,
            user=sandbox.runner_username,
            password=sandbox.runner_password,
            database=sandbox.database_name,
            autocommit=True,
            timeout=timeout_seconds,
            login_timeout=10,
        ) as connection:
            with connection.cursor() as cursor:
                # Set lock timeout in milliseconds
                cursor.execute(f"SET LOCK_TIMEOUT {timeout_ms}")
                cursor.execute(sql)
                if cursor.description is None:
                    raise QueryRuntimeError("SELECT did not return a result set")
                if len(cursor.description) > self._settings.max_result_columns:
                    raise ResultLimitError(
                        f"Query returned more than {self._settings.max_result_columns} columns"
                    )
                rows = cursor.fetchmany(self._settings.max_result_rows + 1)
                if len(rows) > self._settings.max_result_rows:
                    raise ResultLimitError(
                        f"Query returned more than {self._settings.max_result_rows} rows"
                    )
                columns = [str(column[0]) for column in cursor.description]
                if any(
                    value is not None and len(str(value)) > self._settings.max_cell_length
                    for row in rows
                    for value in row
                ):
                    raise ResultLimitError(
                        "Query returned a cell longer than "
                        f"{self._settings.max_cell_length} characters"
                    )
                return ResultSet(columns=columns, rows=[list(row) for row in rows])

    @staticmethod
    def _parse_mssql_error(error: Exception) -> tuple[str, int | None]:
        payload = error.args[1] if len(error.args) > 1 else None
        if isinstance(payload, bytes):
            message = payload.decode("utf-8", errors="replace")
        elif isinstance(payload, str):
            message = payload
        else:
            message = str(error)

        # pymssql wraps the low-level exception, whose structured line is
        # retained in the exception context rather than the DB-API args.
        current: BaseException | None = error
        visited: set[int] = set()
        while current is not None and id(current) not in visited:
            visited.add(id(current))
            line = getattr(current, "line", None)
            if isinstance(line, int) and not isinstance(line, bool) and line > 0:
                return message, line
            current = current.__cause__ or current.__context__
        return message, None
