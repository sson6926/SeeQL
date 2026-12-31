"""Domain exceptions decoupled from FastAPI, with centralized HTTP handler registration."""
from __future__ import annotations

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse


class PlaygroundError(Exception):
    status_code: int = 500
    default_message: str = "Lỗi hệ thống Playground."

    def __init__(self, message: str | None = None, *, status_code: int | None = None):
        self.message = self.default_message if message is None else message
        if status_code is not None:
            self.status_code = status_code
        super().__init__(self.message)


class BadRequestError(PlaygroundError):
    status_code = 400
    default_message = "Yêu cầu không hợp lệ."


class UnauthorizedError(PlaygroundError):
    status_code = 401
    default_message = "Unauthorized"


class ForbiddenError(PlaygroundError):
    status_code = 403
    default_message = "Cần quyền quản trị."


class NotFoundError(PlaygroundError):
    status_code = 404
    default_message = "Không tìm thấy tài nguyên."


class ConflictError(PlaygroundError):
    status_code = 409
    default_message = "Xung đột trạng thái."


class GoneError(PlaygroundError):
    status_code = 410
    default_message = "Phiên không còn khả dụng."


class ValidationError(PlaygroundError):
    status_code = 422
    default_message = "Dữ liệu không hợp lệ."


class TooManyRequestsError(PlaygroundError):
    status_code = 429
    default_message = "Hết chỗ cho phiên mới."


class ServiceUnavailableError(PlaygroundError):
    status_code = 503
    default_message = "Dịch vụ tạm thời không khả dụng."


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(PlaygroundError)
    async def handle_playground_error(_: Request, exc: PlaygroundError) -> JSONResponse:
        return JSONResponse(status_code=exc.status_code, content={"detail": exc.message})
