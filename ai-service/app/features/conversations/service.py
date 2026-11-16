from fastapi import HTTPException

from app.infrastructure.backend.client import BackendError
from app.infrastructure.database.session import Busy


class ConversationService:
    def __init__(self, repository, backend):
        self.repo, self.backend = repository, backend

    async def create(self, user_id, body):
        try:
            await self.backend.get_problem(body.problem_id)
        except BackendError as exc:
            raise HTTPException(exc.status, exc.message) from exc
        return await self.repo.create(user_id, body.title, body.problem_id)

    async def list(self, user_id):
        return await self.repo.list(user_id)

    async def get(self, cid, user_id, detail=False):
        value = await (
            self.repo.detail(cid, user_id) if detail else self.repo.get(cid, user_id)
        )
        if value is None:
            raise HTTPException(404, "Hội thoại không tồn tại")
        return value

    async def delete(self, cid, user_id):
        try:
            deleted = await self.repo.delete(cid, user_id)
        except Busy as exc:
            raise HTTPException(409, "Hội thoại đang xử lý") from exc
        if not deleted:
            raise HTTPException(404, "Hội thoại không tồn tại")
