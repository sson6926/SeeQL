"""Authentication and authorization dependencies backed by SeeQL backend."""
from __future__ import annotations

from fastapi import Depends, Header

from core.constants import REDIS_PREFIX
from core.dependencies import get_backend_client
from core.exceptions import ForbiddenError, UnauthorizedError
from infrastructure.backend_client import BackendClient


async def get_current_user(
    authorization: str = Header(""),
    backend_client: BackendClient = Depends(get_backend_client),
) -> dict:
    if not authorization.startswith("Bearer "):
        raise UnauthorizedError()
    return await backend_client.get_user_by_token(authorization)


def get_owner_key(user: dict = Depends(get_current_user)) -> str:
    return f"{REDIS_PREFIX}user:{user['id']}"


def require_admin(user: dict = Depends(get_current_user)) -> dict:
    roles = [str(role).lower() for role in user.get("roles", [])]
    if "admin" not in roles:
        raise ForbiddenError("Cần quyền quản trị.")
    return user
