"""Unix-domain-socket HTTP client for talking to the private Docker broker."""
from __future__ import annotations

import httpx

from core.constants import BROKER_CONTROL_SOCKET


def create_broker_client(socket_path: str = BROKER_CONTROL_SOCKET, *, timeout: float = 25.0) -> httpx.AsyncClient:
    return httpx.AsyncClient(
        base_url="http://broker",
        timeout=timeout,
        transport=httpx.AsyncHTTPTransport(uds=socket_path),
    )
