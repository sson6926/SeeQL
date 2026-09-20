from seeql_judge.settings import Settings


def test_settings_have_safe_worker_defaults() -> None:
    settings = Settings(_env_file=None)

    assert settings.rabbitmq_prefetch == 1
    assert settings.rabbitmq_max_retries == 3
    assert settings.max_result_rows == 1000
