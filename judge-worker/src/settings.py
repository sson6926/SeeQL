from functools import lru_cache

from pydantic import Field, PositiveInt
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    # RabbitMQ
    rabbitmq_url: str
    rabbitmq_run_queue: str = "judge.run"
    rabbitmq_submit_queue: str = "judge.submit"
    rabbitmq_result_exchange: str = "judge.results"
    rabbitmq_result_routing_key: str = "result"
    rabbitmq_retry_exchange: str = "judge.retry"
    rabbitmq_prefetch: PositiveInt = 1
    rabbitmq_max_retries: int = Field(default=3, ge=0)

    # MinIO
    minio_endpoint: str
    minio_access_key: str
    minio_secret_key: str
    minio_bucket: str = "seeql"
    minio_secure: bool = False

    # MySQL Sandbox
    mysql_host: str
    mysql_port: PositiveInt = 3306
    mysql_admin_user: str
    mysql_admin_password: str

    # Judge
    max_result_rows: PositiveInt = 100
    max_result_columns: PositiveInt = 50
    max_cell_length: PositiveInt = 1000
    max_run_result_bytes: PositiveInt = 512000

    # Logging
    log_level: str = "INFO"


@lru_cache
def get_settings() -> Settings:
    # Required values are provided by environment variables at runtime.
    return Settings()  # type: ignore[call-arg]
