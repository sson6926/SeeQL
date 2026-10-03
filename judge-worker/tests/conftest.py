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
        mysql_host="localhost",
        mysql_admin_user="test-admin",
        mysql_admin_password="test-password",
    )
