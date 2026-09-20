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
    rabbitmq_job_queue: str = "seeql.judge.jobs"
    rabbitmq_result_exchange: str = "seeql.judge.results"
    rabbitmq_result_routing_key: str = "seeql.judge.result"
    rabbitmq_dead_letter_exchange: str = "seeql.judge.dlx"
    rabbitmq_dead_letter_routing_key: str = "seeql.judge.dead"
    rabbitmq_dead_letter_queue: str = "seeql.judge.dead"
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
    max_result_rows: PositiveInt = 1000

    # Logging
    log_level: str = "INFO"


@lru_cache
def get_settings() -> Settings:
    # Required values are provided by environment variables at runtime.
    return Settings()  # type: ignore[call-arg]
