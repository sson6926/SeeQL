from urllib.parse import quote

from app.infrastructure.backend.client import BackendError

PROBLEM_FIELDS = (
    "id",
    "slug",
    "title",
    "content",
    "questionType",
    "difficulty",
    "currentDialect",
    "schema",
    "timeLimit",
)
SCALAR_TYPES = (str, int, float, bool)


def _pick_public_fields(data: dict) -> dict:
    return {
        k: data[k]
        for k in PROBLEM_FIELDS
        if k in data and (data[k] is None or type(data[k]) in SCALAR_TYPES)
    }


async def get_problem(backend, slug: str) -> dict:
    if not hasattr(backend, "request"):
        return await backend.get_problem(slug)
    if slug in (".", ".."):
        raise BackendError("problem_not_found", "Bài không tồn tại.", 404)
    data = backend.extract_data(
        await backend.get(
            "/api/v1/problems/slug/" + quote(slug, safe=""),
            timeout=10,
        )
    )
    if type(data.get("id")) is not int or data["id"] <= 0:
        raise BackendError("backend_protocol", "Dữ liệu bài không hợp lệ.")
    # Only scalar public fields; never forward solutions or hidden testcases.
    return _pick_public_fields(data)
