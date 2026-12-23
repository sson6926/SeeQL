import random
from collections import Counter, defaultdict
from collections.abc import Callable
from datetime import datetime, timedelta
from math import comb

from app.features.recommendations.catalog import topic_counts
from app.features.recommendations.features import ProblemMeta, feature_row
from app.features.recommendations.profile import Submission, build_profile
from app.features.recommendations.service import diverse_top

TOP_K = 5
WINDOW = timedelta(days=7)
CUTOFF_STEP = timedelta(days=1)
MIN_HISTORY = 3
TARGET_GAP = 0.2
BOOTSTRAP_ROUNDS = 1000
BOOTSTRAP_SEED = 42
TOP_SHARE = 0.2


def cutoffs_between(start: datetime, now: datetime) -> list[datetime]:
    points, at = [], start
    while at + WINDOW <= now:
        points.append(at)
        at += CUTOFF_STEP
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


def _mean(values: list[float]) -> float:
    return sum(values) / len(values) if values else 0.0


def _interval(samples: list[float]) -> list[float]:
    ordered = sorted(samples)
    low = ordered[int(0.025 * (len(ordered) - 1))]
    high = ordered[int(0.975 * (len(ordered) - 1))]
    return [round(low, 4), round(high, 4)]


def bootstrap_by_user(
    per_case: dict[str, list[float]],
    users: list[int],
    baseline: str,
    rounds: int = BOOTSTRAP_ROUNDS,
    seed: int = BOOTSTRAP_SEED,
) -> dict:
    groups: dict[int, list[int]] = defaultdict(list)
    for index, user_id in enumerate(users):
        groups[user_id].append(index)
    ids = sorted(groups)
    if not ids:
        return {}
    rng = random.Random(seed)
    samples: dict[str, list[float]] = {name: [] for name in per_case}
    diffs: dict[str, list[float]] = {name: [] for name in per_case if name != baseline}
    for _ in range(rounds):
        picked = [i for _ in ids for i in groups[rng.choice(ids)]]
        means = {name: _mean([values[i] for i in picked]) for name, values in per_case.items()}
        for name, value in means.items():
            samples[name].append(value)
            if name in diffs:
                diffs[name].append(value - means[baseline])
    return {
        "rounds": rounds,
        "users": len(ids),
        "precision_ci95": {name: _interval(values) for name, values in samples.items()},
        "diff_vs_" + baseline: {
            name: {
                "diff": round(_mean([a - b for a, b in zip(per_case[name], per_case[baseline])]), 4),
                "ci95": _interval(values),
            }
            for name, values in diffs.items()
        },
    }


def activity_concentration(submissions: list[Submission], problem_ids: set[int]) -> dict:
    counts = Counter(
        s.problem_id for s in submissions if s.kind == "SUBMIT" and s.problem_id in problem_ids
    )
    total = sum(counts.values())
    top_n = max(1, round(TOP_SHARE * len(problem_ids)))
    top = sum(n for _, n in counts.most_common(top_n))
    return {
        "problems": len(problem_ids),
        "problems_with_submissions": len(counts),
        "submissions": total,
        "top_problem_share": TOP_SHARE,
        "top_submission_share": round(top / total, 4) if total else None,
    }


def evaluate_ranking(
    submissions: list[Submission],
    catalog_at: Callable[[datetime], list[ProblemMeta]],
    models: dict,
    start: datetime,
    now: datetime,
    k: int = TOP_K,
    co_solve=None,
) -> dict:
    problem_ids = {p.id for p in catalog_at(start)}
    by_user: dict[int, list[Submission]] = defaultdict(list)
    for sub in submissions:
        if sub.problem_id in problem_ids:
            by_user[sub.user_id].append(sub)

    names = [*models, "popularity", "difficulty", "random"]
    precisions: dict[str, list[float]] = {name: [] for name in names}
    hit_rates: dict[str, list[float]] = {name: [] for name in names}
    case_users: list[int] = []
    for cutoff in cutoffs_between(start, now):
        catalog = catalog_at(cutoff)
        by_id = {p.id: p for p in catalog}
        counts = topic_counts(catalog)
        popularity = _popularity(by_user, cutoff)
        for user_id, subs in by_user.items():
            profile = build_profile(subs, by_id, cutoff)
            if profile.submit_count < MIN_HISTORY:
                continue
            truth = _future_solved(subs, cutoff, profile.solved)
            candidates = [p for p in catalog if p.id not in profile.solved]
            if not truth or not candidates:
                continue
            case_users.append(user_id)
            pop = [popularity.get(p.id, 0) for p in candidates]
            scores = {
                "popularity": pop,
                "difficulty": [
                    -abs(0.55 * p.level + 0.45 * p.complexity / 3.33 - profile.skill - TARGET_GAP)
                    + 1e-3 * pop[i]
                    for i, p in enumerate(candidates)
                ],
            }
            rows = [
                feature_row(
                    profile,
                    p,
                    counts,
                    cutoff,
                    co_solve.score(user_id, profile.solved, p.id, cutoff) if co_solve else 0.0,
                )
                for p in candidates
            ]
            for name, predict in models.items():
                scores[name] = list(predict(rows))
            for name, values in scores.items():
                picked = {candidates[i].id for i in diverse_top(candidates, values, k)}
                hits = len(picked & truth)
                precisions[name].append(hits / k)
                hit_rates[name].append(1.0 if hits else 0.0)
            precision, hit_rate = _random_scores(len(candidates), len(truth), k)
            precisions["random"].append(precision)
            hit_rates["random"].append(hit_rate)

    cases = len(case_users)
    methods = {
        name: {
            "precision": round(_mean(precisions[name]), 4) if cases else None,
            "hit_rate": round(_mean(hit_rates[name]), 4) if cases else None,
        }
        for name in names
    }
    return {
        "k": k,
        "cases": cases,
        "methods": methods,
        "bootstrap": bootstrap_by_user(precisions, case_users, "popularity") if cases else {},
        "activity": activity_concentration(submissions, problem_ids),
    }
