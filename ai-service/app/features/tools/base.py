from abc import ABC, abstractmethod

from pydantic import BaseModel, ConfigDict, Field


class ProblemArgs(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    problem_id: str = Field(min_length=1, max_length=60)


class SqlArgs(ProblemArgs):
    sql: str = Field(min_length=1, max_length=10000)


class BaseTool(ABC):
    name: str
    description: str
    args_schema: type[BaseModel]
    is_mock = False
    source: str | None = None

    @abstractmethod
    async def execute(self, args, problem_id):
        """Return public data; registry supplies the common result envelope."""
