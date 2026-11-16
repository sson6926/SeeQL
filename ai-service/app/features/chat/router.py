from functools import partial
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, Request

from app.core.auth import current_user
from app.core.dependencies import get_chat, get_conversations, get_settings
from app.features.chat.context import ContextTooLarge, build_context, user_content
from app.features.chat.schemas import ChatRequest
from app.features.chat.streaming import ChatStreamingResponse, stream_events
from app.infrastructure.database.session import Busy

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/stream")
async def chat(
    body: ChatRequest,
    request: Request,
    user=Depends(current_user),
    service=Depends(get_chat),
    conversations=Depends(get_conversations),
    settings=Depends(get_settings),
):
    if not settings.configured() and not request.app.state.has_test_llm:
        raise HTTPException(503, "Cấu hình LLM_API_KEY và LLM_MODEL trước khi chat")
    conv = await conversations.get(body.conversation_id, user)
    if body.problem_id != conv["problem_id"]:
        raise HTTPException(422, "Bài phải trùng với bài của hội thoại")
    # Reserve before reading history so a concurrent turn cannot change context.
    tid = str(uuid4())
    try:
        await service.repo.start_turn(
            body.conversation_id,
            user,
            body.mode,
            user_content(body),
            tid,
        )
    except Busy as exc:
        raise HTTPException(409, "Hội thoại đang xử lý một lượt khác") from exc
    except LookupError as exc:
        raise HTTPException(404, "Hội thoại không tồn tại") from exc
    except BaseException:
        await service.cancel(tid)
        raise
    try:
        groups = await service.repo.history(body.conversation_id, user)
        messages = build_context(body, groups, settings)
    except ContextTooLarge as exc:
        await service.repo.finish_turn(tid, "error", "context_limit")
        raise HTTPException(413, "Context quá lớn; rút ngắn câu hỏi hoặc SQL") from exc
    except BaseException:
        await service.cancel(tid)
        raise
    return ChatStreamingResponse(
        stream_events(service, tid, body, messages),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no"},
        on_close=partial(service.cancel, tid),
    )
