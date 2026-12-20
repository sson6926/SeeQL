from urllib.parse import urlsplit

from pydantic import Field, SecretStr, ValidationInfo, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")
    llm_base_url: str = "https://api.openai.com/v1"
    backend_base_url: str = "http://localhost:8080"
    ai_service_api_key: SecretStr = SecretStr("")
    judge_timeout_seconds: float = Field(50, gt=0, le=180)
    llm_api_key: SecretStr = SecretStr("")
    llm_model: str = ""
    llm_include_usage: bool = True
    llm_require_done: bool = True
    llm_max_output_tokens: int = Field(2048, ge=1, le=16384)
    llm_token_parameter: str = "max_completion_tokens"
    llm_timeout_seconds: float = Field(60, gt=0, le=600)
    turn_timeout_seconds: float = Field(180, gt=0, le=1800)
    tool_timeout_seconds: float = Field(60, gt=0, le=180)
    max_tool_rounds: int = Field(4, ge=0, le=10)
    max_history_messages: int = Field(20, ge=2, le=200)
    max_context_chars: int = Field(30000, ge=4000, le=200000)
    max_output_chars: int = Field(64000, ge=100, le=500000)
    database_path: str = "data/seeql-ai-v2.db"
    cors_origins: list[str] = ["http://localhost:5173", "http://127.0.0.1:5173"]
    rec_model_dir: str = "data/rec-models"
    rec_scheduler_enabled: bool = True
    rec_train_hour: int = Field(2, ge=0, le=23)
    rec_min_real_samples: int = Field(200, ge=1)
    rec_min_history: int = Field(3, ge=0)
    rec_in_progress_samples: bool = False
    rec_catalog_ttl_seconds: float = Field(300, gt=0)

    @field_validator("llm_base_url", "backend_base_url")
    @classmethod
    def valid_url(cls, value: str, info: ValidationInfo) -> str:
        parts = urlsplit(value)
        if (
            parts.scheme not in ("http", "https")
            or not parts.netloc
            or parts.query
            or parts.fragment
            or parts.username
        ):
            field_name = (info.field_name or "URL").upper()
            raise ValueError(
                f"{field_name} must be an HTTP(S) base URL without credentials/query"
            )
        return value.rstrip("/")

    @field_validator("llm_token_parameter")
    @classmethod
    def token_parameter(cls, value: str) -> str:
        if value not in ("max_tokens", "max_completion_tokens"):
            raise ValueError("Use max_tokens or max_completion_tokens")
        return value

    def configured(self) -> bool:
        return bool(self.llm_api_key.get_secret_value() and self.llm_model.strip())
