from datetime import datetime, timezone

from app.features.recommendations.profile import Submission
from app.infrastructure.backend.client import BackendError

BASE = "/api/internal/ai/recommendation"
PAGE_SIZE = 5000
MAX_PAGES = 400


def _headers(backend) -> dict:
    key = backend.settings.ai_service_api_key.get_secret_value()
    if not key:
        raise BackendError("rec_unconfigured", "Chưa cấu hình AI_SERVICE_API_KEY.")
    return {"X-AI-Service-Key": key}


def _items(value: dict) -> list:
    items = value.get("items")
    if not isinstance(items, list):
        raise BackendError("backend_protocol", "Dữ liệu backend không hợp lệ.")
    return items


def parse_problem(item) -> dict:
    if (
        not isinstance(item, dict)
        or type(item.get("id")) is not int
        or not isinstance(item.get("slug"), str)
    ):
        raise BackendError("backend_protocol", "Dữ liệu bài không hợp lệ.")
    topics = item.get("topics") or []
    return {
        "id": item["id"],
        "slug": item["slug"],
        "title": str(item.get("title") or item["slug"]),
        "difficulty": str(item.get("difficulty") or "EASY"),
        "topics": [str(t) for t in topics if isinstance(t, str)],
    }


def _parse_time(value) -> datetime:
    if not isinstance(value, str):
        raise ValueError("submittedAt")
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    return parsed if parsed.tzinfo else parsed.replace(tzinfo=timezone.utc)


def parse_submission(item) -> Submission:
    try:
        return Submission(
            id=int(item["id"]),
            user_id=int(item["userId"]),
            problem_id=int(item["problemId"]),
            kind=str(item["kind"]),
            verdict=item.get("verdict"),
            error_type=item.get("errorType"),
            passed=item.get("passedCount"),
            total=item.get("totalCount"),
            submitted_at=_parse_time(item.get("submittedAt")),
        )
    except (KeyError, TypeError, ValueError) as exc:
        raise BackendError(
            "backend_protocol", "Dữ liệu submission không hợp lệ."
        ) from exc


async def fetch_problems(backend) -> list[dict]:
    if not hasattr(backend, "request"):
        return [parse_problem(p) for p in await backend.rec_problems()]
    value = await backend.get(f"{BASE}/problems", headers=_headers(backend), timeout=30)
    return [parse_problem(p) for p in _items(value)]


async def fetch_submissions(backend, user_id: int | None = None) -> list[Submission]:
    result: list[Submission] = []
    after_id = 0
    for _ in range(MAX_PAGES):
        params = {"afterId": after_id, "limit": PAGE_SIZE}
        if user_id is not None:
            params["userId"] = user_id
        if hasattr(backend, "request"):
            value = await backend.get(
                f"{BASE}/submissions",
                headers=_headers(backend),
                params=params,
                timeout=60,
            )
        else:
            value = await backend.rec_submissions(**params)
        result.extend(parse_submission(i) for i in _items(value))
        next_id = value.get("nextAfterId")
        if next_id is None:
            return result
        if type(next_id) is not int or next_id <= after_id:
            raise BackendError("backend_protocol", "Con trỏ phân trang không hợp lệ.")
        after_id = next_id
    raise BackendError("backend_protocol", "Quá nhiều trang submission.")