import asyncio
import json
from pathlib import Path

from app.features.tools.base import BaseTool, ProblemArgs, SqlArgs
from app.infrastructure.backend.client import BackendError


def load_fixtures(path):
    problems = json.loads(Path(path).read_text(encoding="utf-8"))
    return {
        p["id"]: {
            k: p[k] for k in ("id", "title", "statement", "schema", "public_samples")
        }
        for p in problems
    }


class FixtureTool(BaseTool):
    is_mock = True

    def __init__(self, problems):
        self.problems = problems

    async def problem(self, problem_id):
        await asyncio.sleep(0)
        if problem_id not in self.problems:
            raise BackendError(
                "problem_mismatch", "Tool mock chỉ hỗ trợ bài trong fixtures.", 422
            )
        return self.problems[problem_id]


class MockSchemaTool(FixtureTool):
    name = "get_database_schema"
    description = "Lấy schema và quan hệ công khai của bài demo. MOCK."
    args_schema = ProblemArgs

    async def execute(self, args, problem_id):
        return (await self.problem(problem_id))["schema"]


class MockCheckSqlTool(FixtureTool):
    name = "check_sql"
    description = (
        "Nhận xét SQL theo heuristic mô phỏng; không parse hay thực thi SQL. MOCK."
    )
    args_schema = SqlArgs

    async def execute(self, args, problem_id):
        await self.problem(problem_id)
        lowered = args.sql.lower()
        notes = []
        if "join" in lowered:
            notes.append(
                "Kiểm tra khóa JOIN và quan hệ một-nhiều; một dòng bên trái có thể khớp nhiều dòng bên phải."
            )
        if "count(" in lowered.replace(" ", "") and "group by" not in lowered:
            notes.append(
                "Nếu cần đếm theo nhóm, kiểm tra GROUP BY. Nhận xét này chỉ là heuristic."
            )
        if "select" not in lowered:
            notes.append("Demo này chỉ hướng dẫn truy vấn SELECT.")
        return {
            "notes": notes
            or [
                "Không thấy dấu hiệu thuộc các heuristic demo; không có nghĩa SQL đúng."
            ],
            "validated": False,
        }
