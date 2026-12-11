import pytest

from settings import Settings


@pytest.fixture
def settings() -> Settings:
    return Settings(
        _env_file=None,
        rabbitmq_url="amqp://guest:guest@localhost:5672/",
        minio_endpoint="localhost:9000",
        minio_access_key="test-access-key",
        minio_secret_key="test-secret-key",
        sandbox_db_host="localhost",
        sandbox_db_admin_user="test-admin",
        sandbox_db_admin_password="test-password",
    )


@pytest.fixture(params=["mysql", "mssql"])
def sandbox_settings(request: pytest.FixtureRequest, settings: Settings) -> Settings:
    engine = request.param
    port, user, password = (33307, "root", "root") if engine == "mysql" else (
        31433, "sa", "Judge_test123!"
    )
    return settings.model_copy(update={
        "db_engine": engine,
        "sandbox_db_host": "127.0.0.1",
        "sandbox_db_port": port,
        "sandbox_db_admin_user": user,
        "sandbox_db_admin_password": password,
    })
