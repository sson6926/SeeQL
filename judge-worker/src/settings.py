from functools import lru_cache

from pydantic import Field, PositiveInt
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    rabbitmq_url: str = "amqp://guest:guest@localhost:5672/"
    rabbitmq_job_queue: str = "seeql.judge.jobs"
    rabbitmq_result_exchange: str = "seeql.judge.results"
    rabbitmq_result_routing_key: str = "seeql.judge.result"
    rabbitmq_dead_letter_exchange: str = "seeql.judge.dlx"
    rabbitmq_dead_letter_routing_key: str = "seeql.judge.dead"
    rabbitmq_dead_letter_queue: str = "seeql.judge.dead"
    rabbitmq_prefetch: PositiveInt = 1
    rabbitmq_max_retries: int = Field(default=3, ge=0)

    minio_endpoint: str = "localhost:9000"
    minio_access_key: str = "admin"
    minio_secret_key: str = "admin123"
    minio_bucket: str = "seeql"
    minio_secure: bool = False

    mysql_host: str = "localhost"
    mysql_port: PositiveInt = 3306
    mysql_admin_user: str = "root"
    mysql_admin_password: str = "root"

    max_result_rows: PositiveInt = 1000
    log_level: str = "INFO"


@lru_cache
def get_settings() -> Settings:
    return Settings()
