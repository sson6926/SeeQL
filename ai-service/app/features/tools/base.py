from abc import ABC, abstractmethod

from pydantic import BaseModel, Field

from app.core.schemas import StrictModel


class ProblemArgs(StrictModel):
    problem_id: str = Field(min_length=1, max_length=60)


class SqlArgs(ProblemArgs):
    sql: str = Field(min_length=1, max_length=10000)


class BaseTool(ABC):
    name: str
    description: str
    args_schema: type[BaseModel]
    source: str | None = None

    @abstractmethod
    async def execute(self, args, problem_id):
        """Return public data; registry supplies the common result envelope."""
