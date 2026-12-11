import os

import pymysql
import pytest
from pymysql import MySQLError

from domain.errors import QueryTimeoutError
from infrastructure.database.mysql_executor import MySQLExecutor
from infrastructure.database.mysql_sandbox import MySQLSandbox
from settings import Settings

pytestmark = [
    pytest.mark.integration,
    pytest.mark.skipif(os.getenv("JUDGE_INTEGRATION") != "1", reason="set JUDGE_INTEGRATION=1"),
]


@pytest.fixture
def settings() -> Settings:
    return Settings(
        _env_file=None,
        rabbitmq_url="amqp://guest:guest@localhost:5672/",
        minio_endpoint="localhost:9000",
        minio_access_key="test-access-key",
        minio_secret_key="test-secret-key",
        sandbox_db_host=os.getenv("MYSQL_HOST", "127.0.0.1"),
        sandbox_db_port=int(os.getenv("MYSQL_PORT", "33307")),
        sandbox_db_admin_user="root",
        sandbox_db_admin_password="root",
    )


def test_sandbox_resets_data_and_restricts_runner(settings: Settings) -> None:
    manager = MySQLSandbox(settings)
    with manager.lifecycle(8801) as sandbox:
        manager.apply_schema(sandbox, "CREATE TABLE items (id INT PRIMARY KEY, name TEXT);")
        manager.truncate(sandbox)
        manager.apply_seed(sandbox, "INSERT INTO items VALUES (1, 'first');")

        connection = pymysql.connect(
            host=settings.db_host,
            port=settings.db_port,
            user=sandbox.runner_username,
            password=sandbox.runner_password,
            database=sandbox.database_name,
        )
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT name FROM items")
                assert cursor.fetchall() == (("first",),)
                with pytest.raises(MySQLError):
                    cursor.execute("INSERT INTO items VALUES (2, 'forbidden')")
        finally:
            connection.close()

        manager.truncate(sandbox)
        manager.apply_seed(sandbox, "INSERT INTO items VALUES (3, 'second');")
        admin = manager._admin_connection(sandbox.database_name)
        try:
            with admin.cursor() as cursor:
                cursor.execute("SELECT id FROM items")
                assert cursor.fetchall() == ((3,),)
        finally:
            admin.close()


def test_executor_enforces_mysql_query_timeout(settings: Settings) -> None:
    manager = MySQLSandbox(settings)
    executor = MySQLExecutor(settings)

    with manager.lifecycle(8802) as sandbox:
        with pytest.raises(QueryTimeoutError):
            executor.execute(sandbox, "SELECT 1 WHERE SLEEP(1) = 0", timeout_ms=100)
