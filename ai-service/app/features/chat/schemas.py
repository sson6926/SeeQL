from typing import Literal

from pydantic import Field

from app.core.schemas import StrictModel


class ChatRequest(StrictModel):
    conversation_id: str = Field(min_length=1, max_length=36)
    problem_id: str = Field(min_length=1, max_length=60)
    mode: Literal["CHAT", "HINT", "DEBUG", "EXPLAIN"] = "CHAT"
    message: str = Field(min_length=1, max_length=6000)
    sql: str = Field(default="", max_length=10000)
