import re
import time

import pymysql
import sqlparse
from pymysql import err

from domain.errors import (
    QueryRuntimeError,
    QuerySyntaxError,
    QueryTimeoutError,
    ResultLimitError,
)
from domain.models import ExecutionResult, ResultSet
from infrastructure.database.mysql_sandbox import Sandbox
from settings import Settings

MYSQL_SYNTAX_ERROR = 1064
MYSQL_INTERRUPTED_ERRORS = {1317, 2013, 3024}


class MySQLExecutor:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    def execute(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ExecutionResult:
        self._validate_query(sql)
        started = time.perf_counter()
        try:
            result_set = self._execute(sandbox, sql, timeout_ms)
        except err.ProgrammingError as error:
            message = self._mysql_error_message(error)
            if self._mysql_error_code(error) == MYSQL_SYNTAX_ERROR:
                raise QuerySyntaxError(message, line=self._mysql_error_line(message)) from error
            raise QueryRuntimeError(message, line=self._mysql_error_line(message)) from error
        except err.MySQLError as error:
            if self._mysql_error_code(error) in MYSQL_INTERRUPTED_ERRORS:
                raise QueryTimeoutError("Query exceeded its time limit") from error
            message = self._mysql_error_message(error)
            raise QueryRuntimeError(message, line=self._mysql_error_line(message)) from error
        except (QuerySyntaxError, QueryTimeoutError, QueryRuntimeError):
            raise
        except Exception as error:
            raise QueryRuntimeError("Query execution failed") from error

        elapsed_ms = max(0, round((time.perf_counter() - started) * 1000))
        return ExecutionResult(result_set=result_set, execution_time_ms=elapsed_ms)

    def _validate_query(self, sql: str) -> None:
        statements = [statement for statement in sqlparse.parse(sql) if statement.value.strip()]
        if len(statements) != 1 or statements[0].get_type() != "SELECT":  # type: ignore[no-untyped-call]
            raise QueryRuntimeError("Only one SELECT statement is allowed")

    def _execute(self, sandbox: Sandbox, sql: str, timeout_ms: int) -> ResultSet:
        with pymysql.connect(
            host=self._settings.db_host,
            port=self._settings.db_port,
            user=sandbox.runner_username,
            password=sandbox.runner_password,
            database=sandbox.database_name,
            autocommit=True,
            connect_timeout=10,
            read_timeout=max(0.001, timeout_ms / 1000),
            write_timeout=10,
        ) as connection:
            with connection.cursor() as cursor:
                cursor.execute("SET SESSION MAX_EXECUTION_TIME = %s", (timeout_ms,))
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
    def _mysql_error_code(error: err.MySQLError) -> int | None:
        return error.args[0] if error.args and isinstance(error.args[0], int) else None

    @staticmethod
    def _mysql_error_message(error: err.MySQLError) -> str:
        if len(error.args) > 1 and isinstance(error.args[1], str):
            return error.args[1]
        return str(error)

    @staticmethod
    def _mysql_error_line(message: str) -> int | None:
        match = re.search(r"\bat line ([1-9]\d*)\s*$", message, re.IGNORECASE)
        return int(match.group(1)) if match else None
