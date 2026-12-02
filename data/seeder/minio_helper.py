"""
Shared datetime helpers (anchored at October 1st) and parallel MinIO upload utilities.
"""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from io import BytesIO

from minio import Minio


def utc_now() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


def compute_season_start(now: datetime) -> datetime:
    """Anchor seed timeline cleanly at October 1st 00:00:00 of the active academic term."""
    year = now.year if now.month >= 10 else now.year - 1
    return datetime(year, 10, 1, 0, 0, 0)


def fmt_dt(dt: datetime) -> str:
    return dt.strftime("%Y-%m-%d %H:%M:%S.%f")


def upload_objects_parallel(
    minio_client: Minio,
    bucket: str,
    items: list[tuple[str, str]],
    workers: int = 10,
) -> None:
    if not items:
        return

    def _put_one(key: str, text: str) -> None:
        raw = text.encode("utf-8")
        minio_client.put_object(
            bucket,
            key,
            BytesIO(raw),
            length=len(raw),
            content_type="text/plain; charset=utf-8",
        )

    total = len(items)
    completed = 0
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = [pool.submit(_put_one, k, v) for k, v in items]
        for fut in as_completed(futures):
            fut.result()
            completed += 1
            if completed % 500 == 0 or completed == total:
                print(f"   [MinIO] Đã tải lên {completed}/{total} tệp đối tượng...")
