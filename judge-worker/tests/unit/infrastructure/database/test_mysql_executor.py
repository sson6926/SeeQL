from unittest.mock import AsyncMock

import pytest
from pymysql import err

from seeql_judge.domain.errors import QueryRuntimeError, QuerySyntaxError, QueryTimeoutError
from seeql_judge.domain.models import ResultSet
from seeql_judge.infrastructure.database.mysql_executor import MySQLExecutor
from seeql_judge.infrastructure.database.mysql_sandbox import Sandbox
from seeql_judge.settings import Settings


@pytest.fixture
def executor() -> MySQLExecutor:
    return MySQLExecutor(Settings(_env_file=None))


@pytest.fixture
def sandbox() -> Sandbox:
    return Sandbox("judge_db", "runner", "secret")


@pytest.mark.asyncio
async def test_execute_returns_domain_result(
    executor: MySQLExecutor, sandbox: Sandbox, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        executor, "_execute", AsyncMock(return_value=ResultSet(columns=["n"], rows=[[1]]))
    )

    result = await executor.execute(sandbox, "SELECT 1 AS n", 1000)

    assert result.result_set.rows == [[1]]
    assert result.execution_time_ms >= 0


@pytest.mark.asyncio
async def test_non_select_and_multiple_statements_are_rejected(
    executor: MySQLExecutor, sandbox: Sandbox
) -> None:
    for sql in ("DELETE FROM items", "SELECT 1; SELECT 2"):
        with pytest.raises(QueryRuntimeError, match="SELECT"):
            await executor.execute(sandbox, sql, 1000)


@pytest.mark.asyncio
async def test_syntax_error_is_mapped(
    executor: MySQLExecutor, sandbox: Sandbox, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        executor, "_execute", AsyncMock(side_effect=err.ProgrammingError(1064, "bad syntax"))
    )

    with pytest.raises(QuerySyntaxError):
        await executor.execute(sandbox, "SELECT broken", 1000)


@pytest.mark.asyncio
async def test_mysql_timeout_is_mapped(
    executor: MySQLExecutor, sandbox: Sandbox, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        executor, "_execute", AsyncMock(side_effect=err.OperationalError(3024, "timeout"))
    )

    with pytest.raises(QueryTimeoutError):
        await executor.execute(sandbox, "SELECT SLEEP(10)", 1)
