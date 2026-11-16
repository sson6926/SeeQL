from pydantic import Field

from app.features.chat.schemas import StrictModel


class CreateConversation(StrictModel):
    problem_id: str = Field(min_length=1, max_length=60)
    title: str = Field(default="Hội thoại mới", min_length=1, max_length=120)
