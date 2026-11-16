from app.features.tools.base import BaseTool, ProblemArgs


class GetProblemTool(BaseTool):
    name = "get_problem"
    description = "Lấy nội dung đề bài công khai hiện tại từ backend SeeQL."
    args_schema = ProblemArgs
    source = "seeql_backend"

    def __init__(self, backend):
        self.backend = backend

    async def execute(self, args, problem_id):
        return await self.backend.get_problem(problem_id)
