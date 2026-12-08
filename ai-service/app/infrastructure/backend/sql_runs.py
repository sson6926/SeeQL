from app.infrastructure.backend.client import BackendError
from app.infrastructure.backend.problems import get_problem

RUN_FIELDS = ("status", "verdict", "executionTimeMs", "passedCount", "totalCount")
CASE_FIELDS = ("verdict", "executionTimeMs")
SCALAR_TYPES = (str, int, float, bool)


def _pick(data: dict, fields: tuple[str, ...]) -> dict:
    return {
        k: data[k] for k in fields if k in data and type(data[k]) in (str, int)
    }


def _parse_actual_output(output) -> dict | None:
    if not isinstance(output, dict):
        return None
    columns, rows = output.get("columns"), output.get("rows")
    if not isinstance(columns, list) or not all(isinstance(c, str) for c in columns):
        return None
    if not isinstance(rows, list):
        return None
    valid_rows = all(
        isinstance(row, list)
        and all(cell is None or type(cell) in SCALAR_TYPES for cell in row)
        for row in rows
    )
    return {"columns": columns, "rows": rows} if valid_rows else None


def _parse_case(case) -> dict:
    if not isinstance(case, dict):
        raise BackendError("backend_protocol", "Kết quả judge không hợp lệ.")
    item = _pick(case, CASE_FIELDS)
    actual_output = _parse_actual_output(case.get("actualOutput"))
    if actual_output is not None:
        item["actualOutput"] = actual_output
    return item


async def run_sql_preview(backend, slug: str, sql: str) -> dict:
    if not hasattr(backend, "request"):
        return await backend.run_sql_preview(slug, sql)
    key = backend.settings.ai_service_api_key.get_secret_value()
    if not key:
        raise BackendError("judge_unconfigured", "Chưa cấu hình SQL preview.")
    problem = await get_problem(backend, slug)
    dialect = problem.get("currentDialect")
    if dialect not in ("MYSQL", "MSSQL"):
        raise BackendError("backend_protocol", "Dialect của bài không hợp lệ.")
    result = await backend.post(
        "/api/internal/ai/sql-runs",
        headers={"X-AI-Service-Key": key},
        json={"problemId": problem["id"], "sql": sql, "dialect": dialect},
        timeout=backend.settings.judge_timeout_seconds,
    )
    if not isinstance(result.get("verdict"), str):
        raise BackendError("backend_protocol", "Kết quả judge không hợp lệ.")
    cases = result.get("cases") or []
    if not isinstance(cases, list):
        raise BackendError("backend_protocol", "Kết quả judge không hợp lệ.")
    public = _pick(result, RUN_FIELDS)
    public["cases"] = [_parse_case(case) for case in cases]
    return public
