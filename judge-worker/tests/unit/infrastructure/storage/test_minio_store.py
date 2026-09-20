from typing import Any
from unittest.mock import Mock

import pytest

from seeql_judge.domain.errors import StorageError
from seeql_judge.infrastructure.storage.minio_store import MinioStore


@pytest.mark.asyncio
async def test_get_text_reads_and_closes_response() -> None:
    response = Mock()
    response.read.return_value = b"SELECT 1;"
    client = Mock()
    client.get_object.return_value = response
    store = MinioStore(client, "seeql")  # type: ignore[arg-type]

    assert await store.get_text("query.sql") == "SELECT 1;"
    client.get_object.assert_called_once_with("seeql", "query.sql")
    response.close.assert_called_once()
    response.release_conn.assert_called_once()


@pytest.mark.asyncio
async def test_get_text_maps_client_errors() -> None:
    client = Mock()
    client.get_object.side_effect = OSError("offline")
    store = MinioStore(client, "seeql")  # type: ignore[arg-type]

    with pytest.raises(StorageError, match="query.sql"):
        await store.get_text("query.sql")


@pytest.mark.asyncio
async def test_get_text_maps_invalid_utf8_and_releases_response() -> None:
    response: Any = Mock()
    response.read.return_value = b"\xff"
    client = Mock()
    client.get_object.return_value = response
    store = MinioStore(client, "seeql")  # type: ignore[arg-type]

    with pytest.raises(StorageError, match="UTF-8"):
        await store.get_text("query.sql")
    response.close.assert_called_once()
    response.release_conn.assert_called_once()
