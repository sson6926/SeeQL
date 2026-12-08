from typing import Literal
from urllib.parse import urlsplit

from pydantic import Field, field_validator

from app.core.schemas import StrictModel


def validate_base_url(value: str) -> str:
    parts = urlsplit(value.strip())
    if (
        parts.scheme not in ("http", "https")
        or not parts.netloc
        or parts.query
        or parts.fragment
        or parts.username
    ):
        raise ValueError(
            "base_url phải là HTTP(S) URL hợp lệ, không chứa credentials hoặc query"
        )
    return value.strip().rstrip("/")


class CreateModelRequest(StrictModel):
    name: str = Field(min_length=1, max_length=120)
    model_id: str = Field(min_length=1, max_length=120)
    base_url: str = Field(min_length=1, max_length=500)
    api_key: str = Field(min_length=1, max_length=500)
    token_parameter: Literal["max_completion_tokens", "max_tokens"] = (
        "max_completion_tokens"
    )
    include_usage: bool = True
    is_active: bool = True
    is_default: bool = False

    @field_validator("name", "model_id", "api_key")
    @classmethod
    def strip_required(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Trường này không được để trống")
        return cleaned

    @field_validator("base_url")
    @classmethod
    def check_base_url(cls, value: str) -> str:
        return validate_base_url(value)


class UpdateModelRequest(StrictModel):
    name: str | None = Field(default=None, min_length=1, max_length=120)
    model_id: str | None = Field(default=None, min_length=1, max_length=120)
    base_url: str | None = Field(default=None, min_length=1, max_length=500)
    api_key: str | None = Field(default=None, min_length=1, max_length=500)
    token_parameter: Literal["max_completion_tokens", "max_tokens"] | None = None
    include_usage: bool | None = None
    is_active: bool | None = None
    is_default: bool | None = None

    @field_validator("name", "model_id", "api_key")
    @classmethod
    def strip_optional(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Trường này không được để trống")
        return cleaned

    @field_validator("base_url")
    @classmethod
    def check_base_url(cls, value: str | None) -> str | None:
        if value is None:
            return None
        return validate_base_url(value)


class TestModelRequest(StrictModel):
    model_id: str = Field(min_length=1, max_length=120)
    base_url: str = Field(min_length=1, max_length=500)
    api_key: str = Field(min_length=1, max_length=500)
    token_parameter: Literal["max_completion_tokens", "max_tokens"] = (
        "max_completion_tokens"
    )

    @field_validator("model_id", "api_key")
    @classmethod
    def strip_required(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Trường này không được để trống")
        return cleaned

    @field_validator("base_url")
    @classmethod
    def check_base_url(cls, value: str) -> str:
        return validate_base_url(value)
