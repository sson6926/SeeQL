from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class ChatRequest(StrictModel):
    conversation_id: str = Field(min_length=1, max_length=36)
    problem_id: str = Field(min_length=1, max_length=60)
    mode: Literal["CHAT", "HINT", "DEBUG", "EXPLAIN"] = "CHAT"
    message: str = Field(min_length=1, max_length=6000)
    sql: str = Field(default="", max_length=10000)


class CreateConversation(StrictModel):
    problem_id: str = Field(min_length=1, max_length=60)
    title: str = Field(default="Hội thoại mới", min_length=1, max_length=120)
