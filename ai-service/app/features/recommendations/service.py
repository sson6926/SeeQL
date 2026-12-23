from datetime import datetime, timezone

import anyio

from app.features.recommendations.catalog import (
    build_catalog,
    load_problem_meta,
    topic_counts,
)
from app.features.recommendations.cosolve import solved_before
from app.features.recommendations.features import as_dict, feature_row
from app.features.recommendations.model import display_scores
from app.features.recommendations.profile import build_profile
from app.features.recommendations.reasons import pedagogical_reason
from app.infrastructure.backend.recommendation_data import (
    fetch_problems,
    fetch_submissions,
)

MAX_PER_TOPIC = 2


class CatalogService:

    def __init__(self, backend, ttl_seconds: float, meta: dict | None = None):
        self.backend = backend
        self.ttl = ttl_seconds
        self.meta = load_problem_meta() if meta is None else meta
        self.problems: list[dict] | None = None
        self.loaded_at: datetime | None = None
        self.lock = anyio.Lock()

    def replace(self, problems: list[dict], now: datetime) -> None:
        self.problems, self.loaded_at = problems, now

    async def get(self) -> list[dict]:
        now = datetime.now(timezone.utc)
        fresh = self.loaded_at and (now - self.loaded_at).total_seconds() < self.ttl
        if self.problems is not None and fresh:
            return self.problems
        async with self.lock:
            if self.problems is None or not fresh:
                try:
                    self.replace(await fetch_problems(self.backend), now)
                except Exception:
                    if self.problems is None:
                        raise
        return self.problems


def diverse_top(candidates, scores, limit: int) -> list[int]:
    order = sorted(range(len(candidates)), key=lambda i: (-scores[i], candidates[i].id))
    picked, per_topic = [], {}
    for i in order:
        topic = candidates[i].groups[0]
        if per_topic.get(topic, 0) >= MAX_PER_TOPIC:
            continue
        per_topic[topic] = per_topic.get(topic, 0) + 1
        picked.append(i)
        if len(picked) >= limit:
            break
    return picked


def rank(profile, catalog, bundle, now, limit, own=frozenset()):
    counts = topic_counts(catalog)
    candidates = [p for p in catalog if p.id not in profile.solved]
    index = bundle.co_solve
    rows = [
        feature_row(
            profile,
            p,
            counts,
            now,
            index.score(profile.solved, p.id, own) if index else 0.0,
        )
        for p in candidates
    ]
    probs = bundle.predict(rows)
    scores = display_scores(probs)
    picked = []
    for i in diverse_top(candidates, probs, limit):
        problem = candidates[i]
        reason, detail = pedagogical_reason(as_dict(rows[i]))
        picked.append(
            {
                "problemId": problem.id,
                "slug": problem.slug,
                "title": problem.title,
                "difficulty": problem.difficulty,
                "topics": list(problem.topics),
                "score": scores[i],
                "reason": reason,
                "reasonDetail": detail,
            }
        )
    return picked


class RecommendationService:
    def __init__(self, settings, backend, catalog_service, store, repository):
        self.settings = settings
        self.backend = backend
        self.catalog = catalog_service
        self.store = store
        self.repo = repository

    async def recommend(self, user_id: str, limit: int) -> dict:
        now = datetime.now(timezone.utc)
        problems = await self.catalog.get()
        submissions = await fetch_submissions(self.backend, user_id=int(user_id))
        bundle = await self.store.active()

        def compute():
            catalog = build_catalog(
                problems,
                self.catalog.meta,
                bundle.problem_fail_rates,
                bundle.problem_popularity,
            )
            by_id = {p.id: p for p in catalog}
            profile = build_profile(submissions, by_id, now)
            if profile.submit_count < self.settings.rec_min_history:
                return None
            index = bundle.co_solve
            own = solved_before(submissions, index.cutoff) if index else frozenset()
            return rank(profile, catalog, bundle, now, limit, own)

        items = await anyio.to_thread.run_sync(compute)
        response = {
            "coldStart": items is None,
            "modelVersion": bundle.version,
            "generatedAt": now.isoformat(),
            "items": items or [],
        }
        if items:
            await self.repo.add_impressions(user_id, items, bundle.version, now)
        return response