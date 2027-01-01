"""Playground API FastAPI application entrypoint."""
from __future__ import annotations

from uuid import uuid4

from fastapi import FastAPI, Request

from core.exceptions import register_exception_handlers
from core.lifespan import AppContext, app_lifespan
from features.admin.router import router as admin_router
from features.datasets.router import router as datasets_router
from features.saved_queries.router import router as saved_queries_router
from features.sessions.router import router as sessions_router
from features.sessions.websocket import router as sessions_ws_router


def create_app(*, ctx: AppContext | None = None) -> FastAPI:
    application = FastAPI(lifespan=app_lifespan, docs_url=None, redoc_url=None)
    if ctx is not None:
        application.state.ctx = ctx

    @application.middleware("http")
    async def attach_request_id(request: Request, call_next):
        request_id = request.headers.get("X-Request-ID") or uuid4().hex[:16]
        request.state.request_id = request_id
        response = await call_next(request)
        response.headers["X-Request-ID"] = request_id
        return response

    register_exception_handlers(application)
    application.include_router(sessions_router)
    application.include_router(sessions_ws_router)
    application.include_router(saved_queries_router)
    application.include_router(admin_router)
    application.include_router(datasets_router)
    return application


app = create_app()
