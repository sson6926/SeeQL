from fastapi import APIRouter, Depends

from app.core.auth import current_user
from app.core.dependencies import get_conversations
from app.features.conversations.schemas import CreateConversation

router = APIRouter(prefix="/api/conversations", tags=["conversations"])


@router.post("", status_code=201)
async def create(
    body: CreateConversation,
    user=Depends(current_user),
    service=Depends(get_conversations),
):
    return await service.create(user, body)


@router.get("")
async def conversations(user=Depends(current_user), service=Depends(get_conversations)):
    return await service.list(user)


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
