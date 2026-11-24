from pydantic import ValidationError

from app.core.errors import ToolValidationError
from app.features.tools.base import BaseTool, SqlArgs
from app.infrastructure.backend.client import BackendError


class ToolRegistry:
    def __init__(self, tools=()):
        self._tools: dict[str, BaseTool] = {}
        for tool in tools:
            self.register(tool)

    def register(self, tool: BaseTool) -> None:
        if tool.name in self._tools:
            raise ValueError("Duplicate tool: " + tool.name)
        self._tools[tool.name] = tool

    def get(self, name: str) -> BaseTool | None:
        return self._tools.get(name)

    def definitions(self) -> list[dict]:
        return [
            {
                "type": "function",
                "function": {
                    "name": tool.name,
                    "description": tool.description,
                    "parameters": tool.args_schema.model_json_schema(),
                },
            }
            for tool in self._tools.values()
        ]

    @staticmethod
    def _parse_args(tool: BaseTool, raw: str):
        try:
            return tool.args_schema.model_validate_json(raw)
        except (ValidationError, ValueError) as exc:
            raise ToolValidationError(
                "invalid_arguments", "Arguments không đúng schema của tool."
            ) from exc

    @staticmethod
    def _check_sql(tool: BaseTool, args, supplied_sql: str) -> None:
        if not issubclass(tool.args_schema, SqlArgs):
            return
        if not supplied_sql.strip() or args.sql != supplied_sql.strip():
            raise ToolValidationError(
                "sql_mismatch",
                "Tool chỉ được chạy SQL trong trường sql của lượt hiện tại.",
            )

    def validate_sql(self, name: str, raw: str, supplied_sql: str) -> None:
        tool = self.get(name)
        if tool is None or not issubclass(tool.args_schema, SqlArgs):
            return
        args = self._parse_args(tool, raw)
        self._check_sql(tool, args, supplied_sql)

    async def execute(
        self, name: str, raw: str, problem_id: str, supplied_sql: str = ""
    ) -> dict:
        tool = self.get(name)
        if tool is None:
            return {
                "ok": False,
                "error": {"code": "unknown_tool", "message": "Tool không được phép."},
            }
        try:
            args = self._parse_args(tool, raw)
            if args.problem_id != problem_id:
                raise ToolValidationError(
                    "problem_mismatch", "Tool chỉ được truy cập bài hiện tại."
                )
            self._check_sql(tool, args, supplied_sql)
            data = await tool.execute(args, problem_id)
        except (ToolValidationError, BackendError) as exc:
            return {"ok": False, "error": {"code": exc.code, "message": exc.message}}
        result: dict = {"ok": True, "data": data}
        if tool.source:
            result["source"] = tool.source
        return result
