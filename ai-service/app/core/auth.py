from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.dependencies import get_backend
from app.infrastructure.backend.client import BackendError

bearer = HTTPBearer(auto_error=False)


async def current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
    backend=Depends(get_backend),
):
    if credentials is None:
        raise HTTPException(
            401, "Authentication is required", headers={"WWW-Authenticate": "Bearer"}
        )
    try:
        return await backend.current_user(credentials.credentials)
    except BackendError as exc:
        raise HTTPException(exc.status, exc.message) from exc
