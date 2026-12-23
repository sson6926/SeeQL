from functools import partial

from fastapi import APIRouter, Depends

from app.core.auth import current_user
from app.core.dependencies import get_chat, get_conversations
from app.features.chat.schemas import ChatRequest
from app.features.chat.streaming import ChatStreamingResponse, stream_events

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/stream")
async def chat(
    body: ChatRequest,
    user: str = Depends(current_user),
    service=Depends(get_chat),
    conversations=Depends(get_conversations),
):
    model_config = await service.resolve_model(body.model_id)
    conversation = await conversations.get(body.conversation_id, user)
    turn_id, messages = await service.prepare_turn(body, user, conversation)
    model_name = model_config["model_id"] if model_config else None
    return ChatStreamingResponse(
        stream_events(service, turn_id, body, messages, model_name=model_name),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no"},
        on_close=partial(service.cancel, turn_id),
    )
