from fastapi import APIRouter, HTTPException
from app.features.chat.schemas import CreateConversation
from app.features.conversations.repository import Busy


def conversation_router(repo, registry):
    router = APIRouter(prefix="/api/conversations", tags=["conversations"])

    @router.post("", status_code=201)
    def create(body: CreateConversation):
        if body.problem_id not in registry.problems:
            raise HTTPException(404, "Bài không tồn tại")
        return repo.create(body.title, body.problem_id)

    @router.get("")
    def conversations():
        return repo.list()

    @router.get("/{cid}")
    def detail(cid: str):
        value = repo.detail(cid)
        if value is None:
            raise HTTPException(404, "Hội thoại không tồn tại")
        return value

    @router.delete("/{cid}", status_code=204)
    def delete(cid: str):
        try:
            if not repo.delete(cid):
                raise HTTPException(404, "Hội thoại không tồn tại")
        except Busy:
            raise HTTPException(409, "Hội thoại đang xử lý")

    return router
