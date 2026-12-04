from app.features.tools.base import BaseTool, SqlArgs
from app.infrastructure.backend.sql_runs import run_sql_preview


class RunSqlPreviewTool(BaseTool):
    name = "run_sql_preview"
    description = "Chạy nguyên SQL người học cung cấp trên judge sandbox thật của bài hiện tại, dùng test case mẫu công khai và dialect hiện tại. Không tự sửa hoặc tự tạo SQL."
    args_schema = SqlArgs
    source = "seeql_judge"

    def __init__(self, backend):
        self.backend = backend

    async def execute(self, args, problem_id):
        return await run_sql_preview(self.backend, problem_id, args.sql)
