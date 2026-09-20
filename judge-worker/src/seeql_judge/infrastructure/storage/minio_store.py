import asyncio
from typing import Any

from minio import Minio

from seeql_judge.domain.errors import StorageError


class MinioStore:
    def __init__(self, client: Minio, bucket: str) -> None:
        self._client = client
        self._bucket = bucket

    async def get_text(self, key: str) -> str:
        return await asyncio.to_thread(self._get_text_sync, key)

    def _get_text_sync(self, key: str) -> str:
        response: Any | None = None
        try:
            response = self._client.get_object(self._bucket, key)
            return response.read().decode("utf-8")
        except UnicodeDecodeError as error:
            raise StorageError(f"Object is not valid UTF-8: {key}") from error
        except Exception as error:
            raise StorageError(f"Unable to read object: {key}") from error
        finally:
            if response is not None:
                response.close()
                response.release_conn()
