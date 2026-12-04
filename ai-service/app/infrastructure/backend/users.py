from app.infrastructure.backend.client import BackendError


async def current_user_info(backend, token: str) -> dict:
    if not hasattr(backend, "request"):
        return await backend.current_user_info(token)
    data = backend.extract_data(
        await backend.get(
            "/api/users/me",
            auth=True,
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
    )
    uid = data.get("id")
    if type(uid) is not int or uid <= 0:
        raise BackendError("backend_protocol", "Định danh người dùng không hợp lệ.")
    raw_roles = data.get("roles") or []
    roles = [str(r).upper() for r in raw_roles if isinstance(r, str)]
    return {"user_id": str(uid), "roles": roles}


async def current_user(backend, token: str) -> str:
    if not hasattr(backend, "request"):
        return await backend.current_user(token)
    return (await current_user_info(backend, token))["user_id"]
