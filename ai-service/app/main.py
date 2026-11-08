from contextlib import asynccontextmanager
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import Settings
from app.features.chat.router import chat_router
from app.features.chat.service import ChatService
from app.features.conversations.router import conversation_router
from app.features.conversations.repository import Repository
from app.features.tools.registry import ToolRegistry
from app.infrastructure.llm.client import LLMClient


def create_app(settings=None, llm=None):
    settings = settings or Settings()
    repo = Repository(settings.database_path)
    registry = ToolRegistry(settings.fixtures_path, settings.backend_base_url,
                            settings.ai_service_api_key, settings.judge_timeout_seconds)

    @asynccontextmanager
    async def lifespan(app):
        repo.initialize()
        async with httpx.AsyncClient(follow_redirects=False, trust_env=False) as http:
            registry.backend_http = http
            app.state.chat = ChatService(settings, repo, registry, llm or LLMClient(settings,http))
            yield

    app = FastAPI(title="SeeQL AI Service", version="0.1.0", lifespan=lifespan)
    app.state.repo = repo
    app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["GET","POST","DELETE"], allow_headers=["Content-Type"])

    @app.get("/health/live")
    def live():
        return {"status":"ok"}

    @app.get("/health/ready")
    def ready():
        try:
            repo.ready()
        except Exception:
            raise HTTPException(503, "Database chưa sẵn sàng")
        if not settings.configured():
            raise HTTPException(503, "Cần LLM_API_KEY và LLM_MODEL")
        return {"status":"configured", "provider_checked":False}

    @app.get("/api/problems")
    def problems():
        return registry.list()

    app.include_router(conversation_router(repo, registry))
    app.include_router(chat_router(settings, repo, has_test_llm=llm is not None))

    return app


app = create_app()
