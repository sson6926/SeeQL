import os

import aiomysql
import pytest
from pymysql import MySQLError

from infrastructure.database.mysql_sandbox import MySQLSandbox
from settings import Settings

pytestmark = pytest.mark.skipif(
    os.getenv("JUDGE_INTEGRATION") != "1", reason="set JUDGE_INTEGRATION=1"
)


@pytest.fixture
def settings() -> Settings:
    return Settings(
        _env_file=None,
        rabbitmq_url="amqp://guest:guest@localhost:5672/",
        minio_endpoint="localhost:9000",
        minio_access_key="test-access-key",
        minio_secret_key="test-secret-key",
        mysql_host=os.getenv("MYSQL_HOST", "localhost"),
        mysql_port=int(os.getenv("MYSQL_PORT", "33307")),
        mysql_admin_user="root",
        mysql_admin_password="root",
    )


@pytest.mark.asyncio
async def test_sandbox_resets_data_and_restricts_runner(settings: Settings) -> None:
    manager = MySQLSandbox(settings)
    async with manager.lifecycle(8801) as sandbox:
        await manager.apply_schema(sandbox, "CREATE TABLE items (id INT PRIMARY KEY, name TEXT);")
        await manager.truncate(sandbox)
        await manager.apply_seed(sandbox, "INSERT INTO items VALUES (1, 'first');")

        connection = await aiomysql.connect(
            host=settings.mysql_host,
            port=settings.mysql_port,
            user=sandbox.runner_username,
            password=sandbox.runner_password,
            db=sandbox.database_name,
        )
        try:
            async with connection.cursor() as cursor:
                await cursor.execute("SELECT name FROM items")
                assert await cursor.fetchall() == (("first",),)
                with pytest.raises(MySQLError):
                    await cursor.execute("INSERT INTO items VALUES (2, 'forbidden')")
        finally:
            connection.close()

        await manager.truncate(sandbox)
        await manager.apply_seed(sandbox, "INSERT INTO items VALUES (3, 'second');")
        admin = await manager._admin_connection(sandbox.database_name)
        try:
            async with admin.cursor() as cursor:
                await cursor.execute("SELECT id FROM items")
                assert await cursor.fetchall() == ((3,),)
        finally:
            admin.close()
