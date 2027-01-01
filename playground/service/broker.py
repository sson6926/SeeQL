"""Private Docker provisioner entrypoint (runs over Unix socket with network_mode=none)."""
from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager
from uuid import UUID

from fastapi import Body, FastAPI, Request

from core.config import BrokerSettings
from core.exceptions import register_exception_handlers
from features.engines.registry import load_registry
from runtime.docker_client import DockerClient
from runtime.manager import SandboxManager


@asynccontextmanager
async def broker_lifespan(application: FastAPI):
    injected = getattr(application.state, "manager", None) is not None
    sweep_task: asyncio.Task | None = None
    docker: DockerClient | None = None

    if not injected:
        settings = BrokerSettings.from_env()
        registry = load_registry(settings.engines_file)
        docker = DockerClient(
            ipc_volume=settings.ipc_volume,
            socket_path=settings.docker_socket,
            api_version=settings.docker_api_version,
        )
        manager = SandboxManager(docker, registry, settings)
        application.state.manager = manager
        sweep_task = asyncio.create_task(manager.sweep_loop())

    try:
        yield
    finally:
        if sweep_task is not None:
            sweep_task.cancel()
        if docker is not None:
            await docker.aclose()


def _manager(request: Request) -> SandboxManager:
    return request.app.state.manager


def create_broker_app(*, manager: SandboxManager | None = None) -> FastAPI:
    application = FastAPI(lifespan=broker_lifespan, docs_url=None, redoc_url=None)
    if manager is not None:
        application.state.manager = manager
    register_exception_handlers(application)

    @application.get("/engines")
    async def list_engines(request: Request) -> list[str]:
        return _manager(request).enabled_engines()

    @application.post("/{sid}")
    async def provision(
        sid: UUID,
        dataset: str,
        request: Request,
        engine: str | None = None,
        payload: dict = Body(default_factory=dict),
    ) -> dict:
        return await _manager(request).provision(sid, dataset, engine, payload)

    @application.delete("/{sid}")
    async def destroy(sid: UUID, request: Request) -> dict:
        return await _manager(request).destroy(sid)

    @application.get("/usage")
    async def metrics(request: Request) -> dict:
        return await _manager(request).collect_usage()

    return application


app = create_broker_app()
