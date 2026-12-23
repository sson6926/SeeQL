from fastapi import APIRouter, Depends, Query

from app.core.auth import current_user
from app.core.dependencies import get_conversations
from app.features.conversations.schemas import CreateConversation, UpdateConversation

router = APIRouter(prefix="/api/conversations", tags=["conversations"])


@router.post("", status_code=201)
async def create(
    body: CreateConversation,
    user=Depends(current_user),
    service=Depends(get_conversations),
):
    return await service.create(user, body)


@router.get("")
async def conversations(
    problem_id: str | None = Query(default=None, min_length=1, max_length=60),
    user=Depends(current_user),
    service=Depends(get_conversations),
):
    return await service.list(user, problem_id=problem_id)


@router.patch("/{cid}")
async def rename(
    cid: str,
    body: UpdateConversation,
    user=Depends(current_user),
    service=Depends(get_conversations),
):
    return await service.rename(cid, user, body.title)


@router.get("/{cid}")
async def detail(
    cid: str, user=Depends(current_user), service=Depends(get_conversations)
):
    return await service.get(cid, user, detail=True)


@router.delete("/{cid}", status_code=204)
async def delete(
    cid: str, user=Depends(current_user), service=Depends(get_conversations)
):
    await service.delete(cid, user)
