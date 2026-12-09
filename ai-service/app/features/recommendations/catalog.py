import json
from pathlib import Path

from app.features.recommendations.features import (
    DEFAULT_COMPLEXITY,
    DEFAULT_EXPECTED_FAIL,
    DEFAULT_POPULARITY,
    DIFFICULTY_LEVEL,
    ProblemMeta,
)
from app.features.recommendations.topics import topic_groups

ASSETS = Path(__file__).parent / "assets"
PROBLEMS_META_PATH = ASSETS / "problems_meta.json"


def load_problem_meta(path: Path = PROBLEMS_META_PATH) -> dict[str, dict]:
    if not path.exists():
        return {}
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def make_problem(
    *,
    id: int,
    slug: str,
    title: str,
    difficulty: str,
    topics,
    meta: dict | None = None,
    expected_fail_rate: float | None = None,
    popularity: float | None = None,
) -> ProblemMeta:
    level = DIFFICULTY_LEVEL.get(str(difficulty).upper(), 1)
    meta = meta or {}
    fail = expected_fail_rate
    if fail is None:
        fail = meta.get("expected_fail_rate", DEFAULT_EXPECTED_FAIL[level])
    topics = tuple(str(t).upper() for t in topics or ())
    return ProblemMeta(
        id=int(id),
        slug=slug,
        title=title,
        difficulty=str(difficulty).upper(),
        level=level,
        topics=topics,
        groups=topic_groups(topics),
        complexity=float(meta.get("complexity", DEFAULT_COMPLEXITY[level])),
        expected_fail_rate=float(fail),
        popularity=float(DEFAULT_POPULARITY if popularity is None else popularity),
    )


def build_catalog(
    backend_problems: list[dict],
    meta_by_slug: dict[str, dict],
    fail_rates: dict[int, float] | None = None,
    popularity: dict[int, float] | None = None,
) -> list[ProblemMeta]:
    fail_rates = fail_rates or {}
    popularity = popularity or {}
    return [
        make_problem(
            id=p["id"],
            slug=p["slug"],
            title=p.get("title") or p["slug"],
            difficulty=p.get("difficulty") or "EASY",
            topics=p.get("topics") or (),
            meta=meta_by_slug.get(p["slug"]),
            expected_fail_rate=fail_rates.get(int(p["id"])),
            popularity=popularity.get(int(p["id"])),
        )
        for p in backend_problems
    ]


def topic_counts(catalog: list[ProblemMeta]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for problem in catalog:
        for group in problem.groups:
            counts[group] = counts.get(group, 0) + 1
    return counts