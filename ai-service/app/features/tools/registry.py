from pydantic import ValidationError

from app.features.tools.base import SqlArgs
from app.infrastructure.backend.client import BackendError


class ToolRegistry:
    def __init__(self, tools=()):
        self._tools = {}
        for tool in tools:
            self.register(tool)

    def register(self, tool):
        if tool.name in self._tools:
            raise ValueError("Duplicate tool: " + tool.name)
        self._tools[tool.name] = tool

    def get(self, name):
        return self._tools.get(name)

    def definitions(self):
        return [
            {
                "type": "function",
                "function": {
                    "name": t.name,
                    "description": t.description,
                    "parameters": t.args_schema.model_json_schema(),
                },
            }
            for t in self._tools.values()
        ]

    def validate_sql(self, name, raw, supplied_sql):
        tool = self.get(name)
        if tool is None or not issubclass(tool.args_schema, SqlArgs):
            return
        try:
            args = tool.args_schema.model_validate_json(raw)
        except (ValidationError, ValueError) as exc:
            raise BackendError('invalid_arguments', 'Arguments không đúng schema của tool.', 422) from exc
        if not supplied_sql.strip() or args.sql != supplied_sql.strip():
            raise BackendError('sql_mismatch', 'Tool chỉ được chạy SQL trong trường sql của lượt hiện tại.', 422)

    async def execute(self, name, raw, problem_id, supplied_sql=""):
        tool = self.get(name)
        result = {"ok": False, "mock": bool(tool and tool.is_mock)}
        if tool is None:
            return {
                **result,
                "error": {"code": "unknown_tool", "message": "Tool không được phép."},
            }
        if tool.is_mock:
            result["warnings"] = ["Tool mô phỏng; không thực thi SQL thật."]
        try:
            args = tool.args_schema.model_validate_json(raw)
        except (ValidationError, ValueError):
            return {
                **result,
                "error": {
                    "code": "invalid_arguments",
                    "message": "Arguments không đúng schema của tool.",
                },
            }
        if args.problem_id != problem_id:
            return {
                **result,
                "error": {
                    "code": "problem_mismatch",
                    "message": "Tool chỉ được truy cập bài hiện tại.",
                },
            }
        try:
            self.validate_sql(name, raw, supplied_sql)
            data = await tool.execute(args, problem_id)
        except BackendError as exc:
            return {**result, "error": {"code": exc.code, "message": exc.message}}
        result.update(ok=True, data=data)
        if tool.source:
            result["source"] = tool.source
        return result
