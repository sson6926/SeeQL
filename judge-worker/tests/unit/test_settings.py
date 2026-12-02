import pytest
from pydantic import ValidationError

from settings import Settings


def test_settings_have_safe_worker_defaults(settings: Settings) -> None:
    assert settings.rabbitmq_prefetch == 1
    assert settings.rabbitmq_max_retries == 3
    assert settings.max_result_rows == 100
    assert settings.rabbitmq_run_queue == "judge.run"
    assert settings.rabbitmq_submit_queue == "judge.submit"


def test_connection_settings_are_required(monkeypatch: pytest.MonkeyPatch) -> None:
    for name in (
        "RABBITMQ_URL",
        "MINIO_ENDPOINT",
        "MINIO_ACCESS_KEY",
        "MINIO_SECRET_KEY",
        "MYSQL_HOST",
        "MYSQL_ADMIN_USER",
        "MYSQL_ADMIN_PASSWORD",
    ):
        monkeypatch.delenv(name, raising=False)

    with pytest.raises(ValidationError) as error:
        Settings(_env_file=None)

    missing_fields = {item["loc"][0] for item in error.value.errors()}
    assert missing_fields == {
        "rabbitmq_url",
        "minio_endpoint",
        "minio_access_key",
        "minio_secret_key",
        "mysql_host",
        "mysql_admin_user",
        "mysql_admin_password",
    }
