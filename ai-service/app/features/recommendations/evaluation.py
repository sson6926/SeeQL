from collections import defaultdict
from datetime import datetime, timedelta
from math import comb

from app.features.recommendations.features import ProblemMeta, feature_row
from app.features.recommendations.profile import Submission, build_profile
from app.features.recommendations.service import diverse_top

TOP_K = 5
WINDOW = timedelta(days=7)
MIN_HISTORY = 3
TARGET_GAP = 0.2


def cutoffs_between(start: datetime, now: datetime) -> list[datetime]:
    points, at = [], start
    while at + timedelta(days=1) <= now:
        points.append(at)
        at += WINDOW
    return points or [start]


def _popularity(by_user: dict[int, list[Submission]], cutoff: datetime) -> dict[int, int]:
    solvers: dict[int, set[int]] = defaultdict(set)
    for user_id, subs in by_user.items():
        for sub in subs:
            if sub.submitted_at < cutoff and sub.kind == "SUBMIT" and sub.accepted:
                solvers[sub.problem_id].add(user_id)
    return {pid: len(users) for pid, users in solvers.items()}


def _future_solved(subs: list[Submission], cutoff: datetime, solved: set[int]) -> set[int]:
    end = cutoff + WINDOW
    return {
        s.problem_id
        for s in subs
        if s.kind == "SUBMIT" and s.accepted and cutoff <= s.submitted_at < end
        and s.problem_id not in solved
    }


def _random_scores(n: int, hits: int, k: int) -> tuple[float, float]:
    take = min(k, n)
    precision = hits / n if n else 0.0
    hit_rate = 1 - comb(n - hits, take) / comb(n, take) if n >= take > 0 else 0.0
    return precision, hit_rate


def evaluate_ranking(
    submissions: list[Submission],
    catalog: list[ProblemMeta],
    counts: dict[str, int],
    models: dict,
    start: datetime,
    now: datetime,
    k: int = TOP_K,
) -> dict:
    by_id = {p.id: p for p in catalog}
    by_user: dict[int, list[Submission]] = defaultdict(list)
    for sub in submissions:
        if sub.problem_id in by_id:
            by_user[sub.user_id].append(sub)

    names = [*models, "popularity", "difficulty", "random"]
    totals = {name: [0.0, 0.0] for name in names}
    cases = 0
    for cutoff in cutoffs_between(start, now):
        popularity = _popularity(by_user, cutoff)
        for subs in by_user.values():
            profile = build_profile(subs, by_id, cutoff)
            if profile.submit_count < MIN_HISTORY:
                continue
            truth = _future_solved(subs, cutoff, profile.solved)
            candidates = [p for p in catalog if p.id not in profile.solved]
            if not truth or not candidates:
                continue
            cases += 1
            pop = [popularity.get(p.id, 0) for p in candidates]
            scores = {
                "popularity": pop,
                "difficulty": [
                    -abs(0.55 * p.level + 0.45 * p.complexity / 3.33 - profile.skill - TARGET_GAP)
                    + 1e-3 * pop[i]
                    for i, p in enumerate(candidates)
                ],
            }
            rows = [feature_row(profile, p, counts, cutoff) for p in candidates]
            for name, predict in models.items():
                scores[name] = list(predict(rows))
            for name, values in scores.items():
                picked = {candidates[i].id for i in diverse_top(candidates, values, k)}
                hits = len(picked & truth)
                totals[name][0] += hits / k
                totals[name][1] += 1.0 if hits else 0.0
            precision, hit_rate = _random_scores(len(candidates), len(truth), k)
            totals["random"][0] += precision
            totals["random"][1] += hit_rate

    methods = {
        name: {
            "precision": round(p / cases, 4) if cases else None,
            "hit_rate": round(h / cases, 4) if cases else None,
        }
        for name, (p, h) in totals.items()
    }
    return {"k": k, "cases": cases, "methods": methods}
