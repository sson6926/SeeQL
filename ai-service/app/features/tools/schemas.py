from pydantic import Field
from app.features.chat.schemas import StrictModel


class ProblemArgs(StrictModel):
    problem_id: str = Field(min_length=1, max_length=60)


class SqlArgs(ProblemArgs):
    sql: str = Field(min_length=1, max_length=10000)


TOOLS = {
    "get_problem": (ProblemArgs, "Lấy nội dung đề bài công khai hiện tại từ backend SeeQL."),
    "get_database_schema": (ProblemArgs, "Lấy schema và quan hệ công khai của bài hiện tại. MOCK."),
    "check_sql": (SqlArgs, "Nhận xét SQL theo một vài heuristic mô phỏng; không parse hay thực thi SQL."),
    "run_sql_preview": (SqlArgs, "Preview MOCK: chỉ hỗ trợ SELECT * FROM <bảng> [LIMIT 5] trên dữ liệu mẫu công khai. Không chạy SQL thật."),
}


def definitions():
    return [{"type":"function", "function":{"name":name,"description":desc,"parameters":schema.model_json_schema()}}
            for name,(schema,desc) in TOOLS.items()]
