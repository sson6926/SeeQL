from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import StreamingResponse
from starlette.background import BackgroundTask
from app.features.chat.schemas import ChatRequest
from app.features.context.builder import build_context, user_content, ContextTooLarge
from app.features.conversations.repository import Busy


def chat_router(settings, repo, has_test_llm=False):
    router = APIRouter(prefix="/api/chat", tags=["chat"])

    @router.post("/stream")
    async def chat(body: ChatRequest, request: Request):
        if not settings.configured() and not has_test_llm:
            raise HTTPException(503, "Cấu hình LLM_API_KEY và LLM_MODEL trước khi chat")
        conv = repo.get(body.conversation_id)
        if conv is None:
            raise HTTPException(404, "Hội thoại không tồn tại")
        if body.problem_id != conv["problem_id"]:
            raise HTTPException(422, "Bài phải trùng với bài của hội thoại")
        try:
            messages = build_context(body, repo.history(body.conversation_id), settings)
        except ContextTooLarge:
            raise HTTPException(413, "Context quá lớn; rút ngắn câu hỏi hoặc SQL")
        try:
            tid = repo.reserve(body.conversation_id, body.mode, user_content(body))
        except Busy:
            raise HTTPException(409, "Hội thoại đang xử lý một lượt khác")
        return StreamingResponse(request.app.state.chat.events(tid,body,messages), media_type="text/event-stream",
            headers={"Cache-Control":"no-cache, no-transform","X-Accel-Buffering":"no"},
            background=BackgroundTask(repo.finish,tid,"cancelled","client_disconnected"))

    return router
