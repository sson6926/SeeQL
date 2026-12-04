from app.core.errors import AppError, ConflictError, NotFoundError
from app.infrastructure.backend.client import BackendError
from app.infrastructure.backend.problems import get_problem
from app.infrastructure.database.session import Busy


class ConversationService:
    def __init__(self, repository, backend):
        self.repo = repository
        self.backend = backend

    async def create(self, user_id: str, body):
        try:
            await get_problem(self.backend, body.problem_id)
        except BackendError as exc:
            raise AppError(exc.message, status_code=exc.status, code=exc.code) from exc
        return await self.repo.create(user_id, body.title, body.problem_id)

    async def list(self, user_id: str, problem_id: str | None = None):
        return await self.repo.list(user_id, problem_id=problem_id)

    async def rename(self, conversation_id: str, user_id: str, title: str):
        updated = await self.repo.rename(conversation_id, user_id, title)
        if updated is None:
            raise NotFoundError("Hội thoại không tồn tại")
        return updated

    async def get(self, conversation_id: str, user_id: str, detail: bool = False):
        value = await (
            self.repo.detail(conversation_id, user_id)
            if detail
            else self.repo.get(conversation_id, user_id)
        )
        if value is None:
            raise NotFoundError("Hội thoại không tồn tại")
        return value

    async def delete(self, conversation_id: str, user_id: str) -> None:
        try:
            deleted = await self.repo.delete(conversation_id, user_id)
        except Busy as exc:
            raise ConflictError("Hội thoại đang xử lý") from exc
        if not deleted:
            raise NotFoundError("Hội thoại không tồn tại")
