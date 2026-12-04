from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.dependencies import get_backend
from app.infrastructure.backend.client import BackendError

bearer = HTTPBearer(auto_error=False)


async def current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
    backend=Depends(get_backend),
) -> str:
    if credentials is None:
        raise HTTPException(
            401, "Yêu cầu xác thực.", headers={"WWW-Authenticate": "Bearer"}
        )
    try:
        return await backend.current_user(credentials.credentials)
    except BackendError as exc:
        raise HTTPException(exc.status, exc.message) from exc


async def require_admin(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
    backend=Depends(get_backend),
) -> str:
    if credentials is None:
        raise HTTPException(
            401, "Yêu cầu xác thực.", headers={"WWW-Authenticate": "Bearer"}
        )
    try:
        info = await backend.current_user_info(credentials.credentials)
    except BackendError as exc:
        raise HTTPException(exc.status, exc.message) from exc
    roles = {str(r).upper() for r in info.get("roles", [])}
    if not (roles & {"ADMIN", "ROLE_ADMIN"}):
        raise HTTPException(403, "Chỉ quản trị viên mới có quyền thực hiện thao tác này.")
    return info["user_id"]
