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
from app.features.diagnose.router import router as diagnose_router
from app.features.diagnose.service import DiagnoseService
from app.features.models.repository import ModelRepository
from app.features.models.router import router as models_router
from app.features.models.service import ModelService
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
                model_repo = ModelRepository(database.sessions)
                app.state.model_repo = model_repo
                app.state.models = ModelService(model_repo, llm_http)
                app.state.conversations = ConversationService(
                    ConversationRepository(database.sessions), backend_client
                )
                llm_client = llm or LLMClient(settings, llm_http)
                app.state.chat = ChatService(
                    settings,
                    ChatRepository(database.sessions),
                    ToolRegistry(tools),
                    llm_client,
                    model_repo,
                )
                app.state.diagnose = DiagnoseService(
                    llm_client, backend_client, model_repo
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
        if await app.state.model_repo.get_default() is None:
            raise HTTPException(503, "Chưa cấu hình model mặc định")
        return {"status": "configured", "provider_checked": False}

    app.include_router(conversation_router)
    app.include_router(chat_router)
    app.include_router(models_router)
    app.include_router(diagnose_router)
    return app


app = create_app()
