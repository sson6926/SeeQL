"""Environment configuration for API service and Docker broker."""
from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from core.constants import (
    BROKER_CONTROL_SOCKET,
    DEFAULT_DATASETS_SEED_PATH,
    DEFAULT_ENGINES_CONFIG_PATH,
    IPC_ROOT,
)


def _as_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in ("1", "true", "yes", "on")


@dataclass(frozen=True)
class ApiSettings:
    redis_url: str
    backend_url: str
    broker_socket: str = BROKER_CONTROL_SOCKET
    ipc_root: str = str(IPC_ROOT)
    engines_file: Path = DEFAULT_ENGINES_CONFIG_PATH
    datasets_file: Path = DEFAULT_DATASETS_SEED_PATH
    mysql_host: str = ""
    mysql_port: int = 3306
    mysql_user: str = "root"
    mysql_password: str = ""
    mysql_database: str = "seeql_playground"
    mysql_pool_size: int = 8
    minio_endpoint: str = "minio:9000"
    minio_access_key: str = "admin"
    minio_secret_key: str = "admin123"
    minio_bucket: str = "seeql"
    minio_secure: bool = False

    @classmethod
    def from_env(cls) -> "ApiSettings":
        return cls(
            redis_url=os.environ["REDIS_URL"],
            backend_url=os.environ["BACKEND_URL"],
            broker_socket=os.environ.get("BROKER_SOCKET", BROKER_CONTROL_SOCKET),
            ipc_root=os.environ.get("IPC_ROOT", str(IPC_ROOT)),
            engines_file=Path(os.environ.get("PLAYGROUND_ENGINES_FILE", DEFAULT_ENGINES_CONFIG_PATH)),
            datasets_file=Path(os.environ.get("PLAYGROUND_DATASETS_FILE", DEFAULT_DATASETS_SEED_PATH)),
            mysql_host=os.environ.get("MYSQL_HOST", "").strip(),
            mysql_port=int(os.environ.get("MYSQL_PORT", "3306")),
            mysql_user=os.environ.get("MYSQL_USER", "root"),
            mysql_password=os.environ.get("MYSQL_PASSWORD", ""),
            mysql_database=os.environ.get("MYSQL_DATABASE", "seeql_playground"),
            mysql_pool_size=int(os.environ.get("MYSQL_POOL_SIZE", "8")),
            minio_endpoint=os.environ.get("MINIO_ENDPOINT", "minio:9000"),
            minio_access_key=os.environ.get("MINIO_ACCESS_KEY", "admin"),
            minio_secret_key=os.environ.get("MINIO_SECRET_KEY", "admin123"),
            minio_bucket=os.environ.get("MINIO_BUCKET", "seeql"),
            minio_secure=_as_bool(os.environ.get("MINIO_SECURE"), default=False),
        )


@dataclass(frozen=True)
class BrokerSettings:
    ipc_volume: str
    ipc_root: Path = IPC_ROOT
    docker_socket: str = "/var/run/docker.sock"
    docker_api_version: str = "v1.48"
    max_total_sandboxes: int | None = None
    engines_file: Path = DEFAULT_ENGINES_CONFIG_PATH
    sweep_interval_sec: int = 30

    @classmethod
    def from_env(cls) -> "BrokerSettings":
        max_raw = os.environ.get("MAX_TOTAL_SANDBOXES", "").strip()
        return cls(
            ipc_volume=os.environ["IPC_VOLUME"],
            ipc_root=Path(os.environ.get("IPC_ROOT", str(IPC_ROOT))),
            docker_socket=os.environ.get("DOCKER_SOCKET", "/var/run/docker.sock"),
            docker_api_version=os.environ.get("DOCKER_API_VERSION", "v1.48"),
            max_total_sandboxes=int(max_raw) if max_raw else None,
            engines_file=Path(os.environ.get("PLAYGROUND_ENGINES_FILE", DEFAULT_ENGINES_CONFIG_PATH)),
            sweep_interval_sec=int(os.environ.get("SWEEP_INTERVAL_SEC", "30")),
        )
