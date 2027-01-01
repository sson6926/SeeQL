"""Domain exceptions decoupled from FastAPI, with standardized error responses."""
from __future__ import annotations

from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel


class ErrorFieldDetail(BaseModel):
    field: str
    message: str


class ErrorResponse(BaseModel):
    code: str
    detail: str
    errors: list[ErrorFieldDetail] | None = None
    details: dict[str, Any] | None = None


class PlaygroundError(Exception):
    status_code: int = 500
    error_code: str = "INTERNAL_ERROR"
    default_message: str = "Lỗi hệ thống Playground."

    def __init__(
        self,
        message: str | None = None,
        *,
        status_code: int | None = None,
        error_code: str | None = None,
        details: dict[str, Any] | None = None,
    ):
        self.message = self.default_message if message is None else message
        if status_code is not None:
            self.status_code = status_code
        if error_code is not None:
            self.error_code = error_code
        self.details = details
        super().__init__(self.message)


class BadRequestError(PlaygroundError):
    status_code = 400
    error_code = "BAD_REQUEST"
    default_message = "Yêu cầu không hợp lệ."


class UnauthorizedError(PlaygroundError):
    status_code = 401
    error_code = "UNAUTHORIZED"
    default_message = "Unauthorized"


class ForbiddenError(PlaygroundError):
    status_code = 403
    error_code = "FORBIDDEN"
    default_message = "Cần quyền quản trị."


class NotFoundError(PlaygroundError):
    status_code = 404
    error_code = "NOT_FOUND"
    default_message = "Không tìm thấy tài nguyên."


class ConflictError(PlaygroundError):
    status_code = 409
    error_code = "CONFLICT"
    default_message = "Xung đột trạng thái."


class GoneError(PlaygroundError):
    status_code = 410
    error_code = "GONE"
    default_message = "Phiên không còn khả dụng."


class ValidationError(PlaygroundError):
    status_code = 422
    error_code = "VALIDATION_ERROR"
    default_message = "Dữ liệu không hợp lệ."


class TooManyRequestsError(PlaygroundError):
    status_code = 429
    error_code = "TOO_MANY_REQUESTS"
    default_message = "Hết chỗ cho phiên mới."


class QuotaExceededError(TooManyRequestsError):
    status_code = 429
    error_code = "QUOTA_EXCEEDED"
    default_message = "Bạn đã sử dụng hết thời gian Playground trong tháng này."


class ServiceUnavailableError(PlaygroundError):
    status_code = 503
    error_code = "SERVICE_UNAVAILABLE"
    default_message = "Dịch vụ tạm thời không khả dụng."


def _clean_pydantic_message(raw: str) -> str:
    prefix = "Value error, "
    return raw[len(prefix) :] if raw.startswith(prefix) else raw


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(PlaygroundError)
    async def handle_playground_error(_: Request, exc: PlaygroundError) -> JSONResponse:
        body = ErrorResponse(code=exc.error_code, detail=exc.message, details=exc.details)
        return JSONResponse(
            status_code=exc.status_code,
            content=body.model_dump(exclude_none=True),
        )

    @app.exception_handler(RequestValidationError)
    async def handle_request_validation_error(
        _: Request,
        exc: RequestValidationError,
    ) -> JSONResponse:
        field_errors: list[ErrorFieldDetail] = []
        for err in exc.errors():
            loc_parts = [str(part) for part in err.get("loc", ()) if part != "body"]
            field = ".".join(loc_parts) or "body"
            message = _clean_pydantic_message(str(err.get("msg") or "Giá trị không hợp lệ."))
            field_errors.append(ErrorFieldDetail(field=field, message=message))

        detail = field_errors[0].message if field_errors else "Dữ liệu không hợp lệ."
        body = ErrorResponse(
            code="VALIDATION_ERROR",
            detail=detail,
            errors=field_errors or None,
        )
        return JSONResponse(
            status_code=422,
            content=body.model_dump(exclude_none=True),
        )
