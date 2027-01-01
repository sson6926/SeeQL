"""HTTP client communicating with the main SeeQL backend for user identity."""
from __future__ import annotations

import httpx

from core.exceptions import ForbiddenError, ServiceUnavailableError, UnauthorizedError


class BackendClient:
    def __init__(self, base_url: str, *, timeout: float = 10.0):
        self._client = httpx.AsyncClient(base_url=base_url, timeout=timeout)

    async def get_user_by_token(self, authorization: str) -> dict:
        try:
            res = await self._client.get("/api/users/me", headers={"Authorization": authorization})
            if res.status_code == 401:
                raise UnauthorizedError()
            if res.status_code == 403:
                raise ForbiddenError("Forbidden")
            body = res.raise_for_status().json()
            user = body.get("data", body)
            user["id"] = int(user["id"])
            return user
        except (UnauthorizedError, ForbiddenError):
            raise
        except (httpx.HTTPError, ValueError, TypeError, KeyError) as exc:
            raise ServiceUnavailableError("Không thể xác thực tài khoản.") from exc

    async def aclose(self) -> None:
        await self._client.aclose()
