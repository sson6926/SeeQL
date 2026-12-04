from time import monotonic

import httpx

from app.core.errors import ConflictError, DomainValidationError, NotFoundError


class ModelService:
    def __init__(self, repo, http):
        self.repo = repo
        self.http = http

    async def list_public_models(self) -> list[dict]:
        rows = await self.repo.list_active()
        return [
            {
                "id": r["id"],
                "name": r["name"],
                "model_id": r["model_id"],
                "is_default": r["is_default"],
            }
            for r in rows
        ]

    async def list_admin_models(self) -> list[dict]:
        return await self.repo.list_all()

    async def create_model(self, body) -> dict:
        if body.is_default and not body.is_active:
            raise DomainValidationError("Model mặc định phải ở trạng thái hoạt động.")
        return await self.repo.create(body.model_dump())

    async def update_model(self, id: str, body) -> dict:
        existing = await self.repo.get(id)
        if existing is None:
            raise NotFoundError("Model không tồn tại.")
        patch = body.model_dump(exclude_unset=True)
        if not patch:
            return existing
        new_active = patch.get("is_active", existing["is_active"])
        new_default = patch.get("is_default", existing["is_default"])
        if new_default and not new_active:
            raise DomainValidationError("Model mặc định phải ở trạng thái hoạt động.")
        updated = await self.repo.update(id, patch)
        if updated is None:
            raise NotFoundError("Model không tồn tại.")
        return updated

    async def delete_model(self, id: str) -> None:
        existing = await self.repo.get(id)
        if existing is None:
            raise NotFoundError("Model không tồn tại.")
        if existing["is_default"]:
            raise ConflictError(
                "Không thể xóa model mặc định. Hãy đặt model khác làm mặc định trước."
            )
        await self.repo.delete(id)

    async def test_connection(
        self,
        *,
        base_url: str,
        api_key: str,
        model_id: str,
        token_parameter: str = "max_completion_tokens",
    ) -> dict:
        payload = {
            "model": model_id,
            "messages": [{"role": "user", "content": "ping"}],
            "stream": False,
            token_parameter: 1,
        }
        headers = {"Authorization": f"Bearer {api_key}"}
        started_at = monotonic()
        try:
            response = await self.http.post(
                base_url.rstrip("/") + "/chat/completions",
                json=payload,
                headers=headers,
                timeout=httpx.Timeout(15, connect=10),
            )
        except httpx.TimeoutException:
            return {
                "ok": False,
                "status_code": None,
                "latency_ms": int((monotonic() - started_at) * 1000),
                "detail": "Hết thời gian chờ provider.",
            }
        except httpx.HTTPError:
            return {
                "ok": False,
                "status_code": None,
                "latency_ms": int((monotonic() - started_at) * 1000),
                "detail": "Không kết nối được provider.",
            }

        latency_ms = int((monotonic() - started_at) * 1000)
        if response.status_code == 200:
            return {
                "ok": True,
                "status_code": 200,
                "latency_ms": latency_ms,
                "detail": "Kết nối thành công.",
            }
        return {
            "ok": False,
            "status_code": response.status_code,
            "latency_ms": latency_ms,
            "detail": f"Provider trả HTTP {response.status_code}.",
        }

    async def test_saved_model(self, id: str) -> dict:
        existing = await self.repo.get(id)
        if existing is None:
            raise NotFoundError("Model không tồn tại.")
        return await self.test_connection(
            base_url=existing["base_url"],
            api_key=existing["api_key"],
            model_id=existing["model_id"],
            token_parameter=existing["token_parameter"],
        )
