from unittest.mock import Mock

import pytest
from pymysql import err

from domain.errors import QueryRuntimeError, QuerySyntaxError, QueryTimeoutError
from domain.models import ResultSet
from infrastructure.database.mysql_executor import MySQLExecutor
from infrastructure.database.mysql_sandbox import Sandbox
from settings import Settings


@pytest.fixture
def executor(settings: Settings) -> MySQLExecutor:
    return MySQLExecutor(settings)


@pytest.fixture
def sandbox() -> Sandbox:
    return Sandbox("judge_db", "runner", "secret")


def test_execute_returns_domain_result(
    executor: MySQLExecutor, sandbox: Sandbox, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        executor, "_execute", Mock(return_value=ResultSet(columns=["n"], rows=[[1]]))
    )

    result = executor.execute(sandbox, "SELECT 1 AS n", 1000)

    assert result.result_set.rows == [[1]]
    assert result.execution_time_ms >= 0


def test_non_select_and_multiple_statements_are_rejected(
    executor: MySQLExecutor, sandbox: Sandbox
) -> None:
    for sql in ("DELETE FROM items", "SELECT 1; SELECT 2"):
        with pytest.raises(QueryRuntimeError, match="SELECT"):
            executor.execute(sandbox, sql, 1000)


def test_syntax_error_is_mapped(
    executor: MySQLExecutor, sandbox: Sandbox, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        executor, "_execute", Mock(side_effect=err.ProgrammingError(1064, "bad syntax"))
    )

    with pytest.raises(QuerySyntaxError):
        executor.execute(sandbox, "SELECT broken", 1000)


def test_mysql_timeout_is_mapped(
    executor: MySQLExecutor, sandbox: Sandbox, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        executor, "_execute", Mock(side_effect=err.OperationalError(3024, "timeout"))
    )

    with pytest.raises(QueryTimeoutError):
        executor.execute(sandbox, "SELECT SLEEP(10)", 1)
