import os

import pymssql
import pymysql
import pytest

from application.judge_service import JudgeService
from domain.comparator import ResultComparator
from domain.enums import JudgeStatus
from domain.errors import SandboxError
from domain.models import JudgeJob, Sandbox
from infrastructure.database.mssql_executor import MSSQLExecutor
from infrastructure.database.mssql_sandbox import MSSQLSandbox
from infrastructure.database.mysql_executor import MySQLExecutor
from infrastructure.database.mysql_sandbox import MySQLSandbox
from settings import Settings

pytestmark = [
    pytest.mark.integration,
    pytest.mark.skipif(os.getenv("JUDGE_INTEGRATION") != "1", reason="set JUDGE_INTEGRATION=1"),
]

SCHEMA = "CREATE TABLE items (id INT PRIMARY KEY)"
SEED = "INSERT INTO items (id) VALUES (1)"


@pytest.fixture
def database(
    sandbox_settings: Settings,
) -> tuple[MySQLSandbox, MySQLExecutor] | tuple[MSSQLSandbox, MSSQLExecutor]:
    if sandbox_settings.db_engine == "mysql":
        return MySQLSandbox(sandbox_settings), MySQLExecutor(sandbox_settings)
    return MSSQLSandbox(sandbox_settings), MSSQLExecutor(sandbox_settings)


def test_loader_can_setup_its_database_with_scoped_permissions(
    database: tuple[MySQLSandbox, MySQLExecutor] | tuple[MSSQLSandbox, MSSQLExecutor],
) -> None:
    manager, executor = database
    sandbox = manager.create(8810)
    try:
        other = manager.create(8811)
        try:
            manager.apply_schema(sandbox, SCHEMA)
            manager.apply_schema(other, SCHEMA)
            manager.apply_seed(sandbox, SEED)
            assert executor.execute(sandbox, "SELECT id FROM items", 2000).result_set.rows == [[1]]

            if isinstance(manager, MySQLSandbox):
                cross_database = f"`{other.database_name}`.items"
                grant = (
                    f"GRANT INSERT ON `{sandbox.database_name}`.* "
                    f"TO '{sandbox.runner_username}'@'%'"
                )
            else:
                cross_database = f"[{other.database_name}].dbo.items"
                grant = f"GRANT INSERT ON OBJECT::dbo.items TO [{sandbox.runner_username}]"

            with pytest.raises(SandboxError, match="seed"):
                manager.apply_seed(sandbox, f"INSERT INTO {cross_database} (id) VALUES (2)")
            with pytest.raises(SandboxError, match="seed"):
                manager.apply_seed(sandbox, grant)
            with pytest.raises((pymysql.MySQLError, pymssql.Error), match="(?i)denied"):
                executor._execute(sandbox, "INSERT INTO items (id) VALUES (2)", 2000)
            assert executor.execute(other, "SELECT id FROM items", 2000).result_set.rows == []
        finally:
            manager.drop(other)
    finally:
        manager.drop(sandbox)


@pytest.mark.parametrize("broken_script", ["schema.sql", "seed.sql"])
def test_failed_setup_removes_database_and_accounts(
    database: tuple[MySQLSandbox, MySQLExecutor] | tuple[MSSQLSandbox, MSSQLExecutor],
    sandbox_settings: Settings,
    broken_script: str,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    manager, executor = database
    artifacts = {
        "schema.sql": SCHEMA,
        "seed.sql": SEED,
        "query.sql": "SELECT id FROM items",
    }
    artifacts[broken_script] = "invalid SQL"
    sandbox = manager.create(8812)
    monkeypatch.setattr(manager, "create", lambda _: sandbox)

    class Storage:
        def get_text(self, key: str) -> str:
            return artifacts[key]

    job = JudgeJob.model_validate({
        "submissionId": 8812,
        "kind": "RUN",
        "dialect": sandbox_settings.db_engine.upper(),
        "questionType": "QUERY",
        "sqlQueryKey": "query.sql",
        "solutionQueryKey": "query.sql",
        "schemaKey": "schema.sql",
        "testCases": [{"id": 1, "seedDataKey": "seed.sql"}],
        "timeLimitMs": 2000,
    })
    try:
        service = JudgeService(Storage(), manager, executor, ResultComparator())
        assert service.judge(job).status is JudgeStatus.FAILED
        assert_sandbox_removed(manager, sandbox)
    finally:
        manager.drop(sandbox)


def assert_sandbox_removed(manager: MySQLSandbox | MSSQLSandbox, sandbox: Sandbox) -> None:
    if isinstance(manager, MySQLSandbox):
        database_query = "SELECT 1 FROM information_schema.SCHEMATA WHERE SCHEMA_NAME = %s"
        account_query = "SELECT 1 FROM mysql.user WHERE User IN (%s, %s)"
    else:
        database_query = "SELECT 1 FROM sys.databases WHERE name = %s"
        account_query = "SELECT 1 FROM sys.server_principals WHERE name IN (%s, %s)"

    with manager._admin_connection() as connection, connection.cursor() as cursor:
        cursor.execute(database_query, (sandbox.database_name,))
        assert cursor.fetchone() is None
        cursor.execute(account_query, (sandbox.loader_username, sandbox.runner_username))
        assert cursor.fetchone() is None
