"""MinIO object storage helper for playground dataset SQL scripts."""
from __future__ import annotations

import io
import logging

logger = logging.getLogger(__name__)


class MinioSqlStorage:
    def __init__(
        self,
        endpoint: str,
        access_key: str,
        secret_key: str,
        bucket: str,
        *,
        secure: bool = False,
    ):
        from minio import Minio

        self.bucket = bucket
        self.client = Minio(
            endpoint,
            access_key=access_key,
            secret_key=secret_key,
            secure=secure,
        )

    def ensure_bucket(self) -> None:
        if not self.client.bucket_exists(self.bucket):
            self.client.make_bucket(self.bucket)

    def save_text(self, object_key: str, content: str) -> None:
        raw = content.encode("utf-8")
        self.client.put_object(
            self.bucket,
            object_key,
            io.BytesIO(raw),
            length=len(raw),
            content_type="application/sql; charset=utf-8",
        )

    def read_text(self, object_key: str | None) -> str:
        if not object_key:
            return ""
        response = self.client.get_object(self.bucket, object_key)
        try:
            return response.read().decode("utf-8")
        finally:
            response.close()
            response.release_conn()

    def read_text_optional(self, object_key: str | None) -> str | None:
        if not object_key:
            return None
        try:
            return self.read_text(object_key)
        except Exception:
            return None

    def delete_object(self, object_key: str | None) -> None:
        if not object_key:
            return
        try:
            self.client.remove_object(self.bucket, object_key)
        except Exception as exc:  # pragma: no cover - best-effort cleanup
            logger.warning("Failed to delete MinIO object %s: %s", object_key, exc)
