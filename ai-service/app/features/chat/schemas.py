from pydantic import Field

from app.core.schemas import StrictModel


class ChatRequest(StrictModel):
    conversation_id: str = Field(min_length=1, max_length=36)
    problem_id: str = Field(min_length=1, max_length=60)
    message: str = Field(min_length=1, max_length=6000)
    sql: str = Field(default="", max_length=10000)
    model_id: str | None = Field(default=None, min_length=1, max_length=120)
