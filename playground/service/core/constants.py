"""Shared constants across playground API service and Docker broker."""
from __future__ import annotations

import re
from pathlib import Path

SERVICE_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_ENGINES_CONFIG_PATH = SERVICE_ROOT / "config" / "engines.json"
DEFAULT_DATASETS_SEED_PATH = SERVICE_ROOT / "config" / "datasets.json"

REDIS_PREFIX = "seeql:playground:"
MINIO_DATASET_PREFIX = "playground-datasets"

DATASET_KEY_RE = re.compile(r"^[a-z0-9][a-z0-9_-]{0,31}$")
MYSQL_IDENTIFIER_RE = re.compile(r"^[A-Za-z0-9_]+$")

ALLOWED_ICONS = frozenset({
    "shop",
    "school",
    "office",
    "empty",
    "database",
    "code",
    "finance",
    "health",
    "analytics",
    "science",
})
ALLOWED_COLORS = frozenset({"primary", "secondary", "success", "warning", "error", "neutral"})

MAX_INIT_SQL_BYTES = 5 * 1024 * 1024  # 5 MiB
MAX_EXAMPLE_SQL_BYTES = 32 * 1024  # 32 KiB

BROKER_CONTROL_SOCKET = "/ipc/control.sock"
IPC_ROOT = Path("/ipc")
SANDBOX_LABEL = "seeql.playground"
ENGINE_LABEL = "seeql.playground.engine"
SANDBOX_PREFIX = "seeql-pg-"

AUDIT_LIMIT = 500
TICKET_TTL_SEC = 20
SESSION_PROVISION_TTL_SEC = 60
SESSION_FAILED_TTL_SEC = 30
SESSION_EXTEND_STEP_SEC = 1800
SESSION_EXPIRING_WARNING_SEC = 300
ADMIN_WS_REAUTH_SEC = 60
ADMIN_WS_POLL_SEC = 3
USAGE_CACHE_TTL_SEC = 5
DATASET_CACHE_TTL_SEC = 30
