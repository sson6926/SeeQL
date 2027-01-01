"""Shared UTC timestamp conversion helpers (ISO-8601 strings at API boundaries)."""
from __future__ import annotations

from datetime import datetime, timezone
from typing import Any


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


def utc_now_iso() -> str:
    return format_iso(utc_now())


def format_iso(dt: datetime) -> str:
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    else:
        dt = dt.astimezone(timezone.utc)
    return dt.isoformat(timespec="milliseconds").replace("+00:00", "Z")


def to_iso(value: Any) -> str | None:
    """Convert unix seconds (int/float), datetime, or ISO-8601 string into UTC ISO-8601."""
    if value is None or value == "":
        return None
    if isinstance(value, datetime):
        return format_iso(value)
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return format_iso(datetime.fromtimestamp(float(value), tz=timezone.utc))
    if isinstance(value, str):
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        return format_iso(parsed)
    return None


def to_unix(value: Any) -> float | None:
    """Convert unix seconds (int/float), datetime, or ISO-8601 string into unix epoch seconds."""
    if value is None or value == "":
        return None
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return float(value)
    if isinstance(value, datetime):
        if value.tzinfo is None:
            return value.replace(tzinfo=timezone.utc).timestamp()
        return value.timestamp()
    if isinstance(value, str):
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.timestamp()
    return None
