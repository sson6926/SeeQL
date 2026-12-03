from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.core.config import Settings
from app.core.errors import AppError
from app.features.chat.repository import ChatRepository
from app.features.chat.router import router as chat_router
from app.features.chat.service import ChatService
from app.features.conversations.repository import ConversationRepository
from app.features.conversations.router import router as conversation_router
from app.features.conversations.service import ConversationService
from app.features.tools.get_problem import GetProblemTool
from app.features.tools.registry import ToolRegistry
from app.features.tools.run_sql_preview import RunSqlPreviewTool
from app.infrastructure.backend.client import SeeQLBackendClient
from app.infrastructure.database.session import Database
from app.infrastructure.llm.client import LLMClient


def create_app(settings=None, llm=None, backend=None):
    settings = settings or Settings()
    database = Database(settings.database_path)

    @asynccontextmanager
    async def lifespan(app):
        try:
            await database.initialize()
            async with (
                httpx.AsyncClient(
                    follow_redirects=False, trust_env=False, timeout=10
                ) as backend_http,
                httpx.AsyncClient(follow_redirects=False, trust_env=False) as llm_http,
            ):
                backend_client = backend or SeeQLBackendClient(settings, backend_http)
                tools = [
                    GetProblemTool(backend_client),
                    RunSqlPreviewTool(backend_client),
                ]
                app.state.backend = backend_client
                app.state.conversations = ConversationService(
                    ConversationRepository(database.sessions), backend_client
                )
                app.state.chat = ChatService(
                    settings,
                    ChatRepository(database.sessions),
                    ToolRegistry(tools),
                    llm or LLMClient(settings, llm_http),
                )
                yield
        finally:
            await database.close()

    app = FastAPI(title="SeeQL AI Service", version="0.2.0", lifespan=lifespan)
    app.state.settings = settings
    app.state.database = database

    @app.exception_handler(AppError)
    async def handle_app_error(_request: Request, exc: AppError) -> JSONResponse:
        return JSONResponse(
            status_code=exc.status_code, content={"detail": exc.message}
        )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_methods=["GET", "POST", "PATCH", "DELETE"],
        allow_headers=["Content-Type", "Authorization"],
    )

    @app.get("/health/live")
    def live():
        return {"status": "ok"}

    @app.get("/health/ready")
    async def ready():
        try:
            await database.ready()
        except Exception as exc:
            raise HTTPException(503, "Database chưa sẵn sàng") from exc
        if not settings.configured():
            raise HTTPException(503, "Cần LLM_API_KEY và LLM_MODEL")
        return {"status": "configured", "provider_checked": False}

    app.include_router(conversation_router)
    app.include_router(chat_router)
    return app


app = create_app()
