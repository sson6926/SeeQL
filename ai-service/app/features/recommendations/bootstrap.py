import random
from datetime import datetime, timedelta, timezone

import numpy as np

from app.features.recommendations.features import (
    ProblemMeta,
    ProblemState,
    StudentProfile,
    TopicStats,
    as_dict,
    feature_row,
)
from app.features.recommendations.profile import skill_score

PERSONAS = ("newbie", "stuck_intermediate", "fluctuating", "advanced", "returning")
PERSONA_WEIGHTS = (0.30, 0.30, 0.15, 0.15, 0.10)
CORE_WEAK = ("JOIN", "AGGREGATION", "SUBQUERY", "WINDOW FUNCTION")
ADVANCED_WEAK = ("RECURSIVE CTE", "WINDOW FUNCTION", "CTE")
BOOTSTRAP_NOW = datetime(2026, 12, 1, tzinfo=timezone.utc)
SOLVED_LEVEL_WEIGHTS = {
    "newbie": (1.0, 0.12, 0.0),
    "stuck_intermediate": (1.0, 1.2, 0.03),
    "fluctuating": (1.0, 1.2, 0.3),
    "advanced": (0.6, 1.2, 1.0),
    "returning": (1.0, 0.9, 0.05),
}


def _persona(kind: str, groups: list[str], rng: random.Random, nrng):
    if kind == "newbie":
        skill = nrng.uniform(1.0, 1.45)
        base = float(np.clip(0.65 + nrng.normal(0, 0.06), 0.50, 0.85))
        form = float(np.clip(1.0 - base + nrng.normal(0, 0.08), 0.15, 0.55))
        weak = set(rng.sample(CORE_WEAK, k=rng.randint(3, 4)))
        syntax_high, max_days = True, 15
    elif kind == "stuck_intermediate":
        skill = nrng.uniform(1.50, 2.15)
        base = float(np.clip(0.38 + nrng.normal(0, 0.05), 0.25, 0.52))
        form = float(np.clip(1.0 - base + nrng.normal(0, 0.08), 0.40, 0.75))
        weak = set(rng.sample(CORE_WEAK, k=rng.randint(2, 3)))
        syntax_high, max_days = rng.random() < 0.30, 25
    elif kind == "fluctuating":
        skill = nrng.uniform(1.40, 2.30)
        base = float(np.clip(0.42 + nrng.normal(0, 0.08), 0.20, 0.65))
        form = nrng.uniform(0.20, 0.85)
        weak = set(rng.sample(groups, k=min(len(groups), rng.randint(2, 4))))
        syntax_high, max_days = rng.random() < 0.45, 20
    elif kind == "advanced":
        skill = nrng.uniform(2.25, 3.0)
        base = float(np.clip(0.18 + nrng.normal(0, 0.04), 0.08, 0.30))
        form = float(np.clip(1.0 - base + nrng.normal(0, 0.06), 0.70, 0.96))
        weak = (
            set(rng.sample(ADVANCED_WEAK, k=rng.randint(1, 2)))
            if rng.random() < 0.5
            else set()
        )
        syntax_high, max_days = False, 30
    else:
        skill = nrng.uniform(1.30, 2.40)
        base = float(np.clip(0.45 + nrng.normal(0, 0.07), 0.25, 0.65))
        form = nrng.uniform(0.30, 0.65)
        weak = set(rng.sample(groups, k=min(len(groups), rng.randint(2, 5))))
        syntax_high, max_days = rng.random() < 0.40, 50
    return round(skill, 2), base, round(form, 2), weak, syntax_high, max_days


def generate_student(
    catalog: list[ProblemMeta],
    topic_counts: dict[str, int],
    rng: random.Random,
    nrng,
    now: datetime = BOOTSTRAP_NOW,
) -> tuple[str, StudentProfile]:
    groups = sorted(topic_counts)
    kind = rng.choices(PERSONAS, weights=PERSONA_WEIGHTS, k=1)[0]
    skill, base, form, weak, syntax_high, max_days = _persona(kind, groups, rng, nrng)

    solved: set[int] = set()
    solved_target = int(len(catalog) * nrng.uniform(0.02, 0.10) * skill)
    level_weights = SOLVED_LEVEL_WEIGHTS[kind]
    pool = [p for p in catalog if level_weights[p.level - 1] > 0]
    weights = np.array([level_weights[p.level - 1] for p in pool])
    picks = nrng.choice(
        len(pool),
        size=min(len(pool), solved_target),
        replace=False,
        p=weights / weights.sum(),
    )
    for index in picks:
        problem = pool[int(index)]
        if not (set(problem.groups) & weak) or rng.random() < 0.35:
            solved.add(problem.id)

    topics: dict[str, TopicStats] = {}
    for group in groups:
        submits = rng.randint(0, 25) if rng.random() > 0.08 else 0
        fail_prob = float(
            np.clip(base + (0.26 if group in weak else -0.12), 0.06, 0.92)
        )
        fails = int(nrng.binomial(submits, fail_prob)) if submits else 0
        runs = int(submits * nrng.uniform(0.5, 3.0))
        syntax_rate = (
            nrng.uniform(0.28, 0.65) if syntax_high else nrng.uniform(0.02, 0.20)
        )
        timeout_rate = (
            nrng.uniform(0.20, 0.55)
            if rng.random() < 0.35
            else nrng.uniform(0.01, 0.18)
        )
        idle = (
            rng.randint(15, max_days)
            if kind == "returning"
            else rng.randint(1, max_days)
        )
        attempts = submits + runs
        topics[group] = TopicStats(
            submits=submits,
            fails=fails,
            attempts=attempts,
            syntax_errors=int(attempts * syntax_rate),
            timeouts=int(attempts * timeout_rate),
            solved=sum(1 for p in catalog if p.id in solved and group in p.groups),
            last_practice=now - timedelta(days=idle) if attempts else None,
        )

    problems: dict[int, ProblemState] = {pid: ProblemState(submits=1) for pid in solved}
    open_pool = [p.id for p in catalog if p.id not in solved]
    for pid in rng.sample(open_pool, k=min(len(open_pool), rng.randint(0, 12))):
        submits = rng.randint(1, 8)
        problems[pid] = ProblemState(
            failed_submits=submits,
            best_pass_ratio=round(rng.uniform(0.10, 0.95), 2),
            runs=int(submits * rng.uniform(0.4, 4.5)),
            submits=submits,
            last_attempt=now - timedelta(hours=rng.randint(1, 96)),
        )

    profile = StudentProfile(
        skill=skill_score([p.level for p in catalog if p.id in solved]),
        base_fail=round(base, 3),
        recent_form=form,
        topics=topics,
        problems=problems,
        solved=solved,
        submit_count=sum(t.submits for t in topics.values()),
    )
    return kind, profile


def pedagogical_label(f: dict[str, float], noise: float) -> int:
    skill = f["student_skill_score"]
    comp = f["problem_query_complexity_score"]
    level = f["problem_difficulty_level"]
    gap = f["difficulty_gap"]
    form = f["student_recent_form_rate"]
    in_prog = f["is_in_progress"]
    failed = f["problem_failed_submit_count"]
    best = f["problem_best_pass_ratio"]
    syn = f["student_topic_syntax_error_rate"]

    if (
        f["prerequisites_met"] == 0
        or (level == 3 and skill < 1.60)
        or (comp >= 5.5 and skill < 1.45)
    ):
        return 0
    if in_prog == 1 and failed >= 5 and best < 0.28:
        return 0
    if form < 0.35 and gap > 0.15:
        return 0
    if syn > 0.40 and comp >= 4.2:
        return 0

    u_topic = (
        1.10 * f["weak_topic_overlap_ratio"]
        + 1.15 * f["student_topic_fail_rate"]
        + 2.10 * (1.0 - f["student_topic_coverage_ratio"])
    )
    idle = f["days_since_last_practice_topic"]
    u_spaced = 0.85 if 7 <= idle <= 28 else (-0.25 if idle < 4 else 0.20)
    u_prereq = 0.80
    optimal_gap = 0.10 + 0.65 * (form - 0.50)
    u_zpd = (
        1.15 - 1.25 * abs(gap - optimal_gap) + 1.30 * (form if gap >= 0 else 1.0 - form)
    )
    if in_prog == 1:
        u_prog = (
            0.75
            + 1.15 * best
            + 0.25 * min(f["problem_run_to_submit_ratio"], 3.5)
            - 0.30 * max(0, failed - 2)
            + (0.45 if f["hours_since_last_attempt_problem"] <= 36 else -0.20)
        )
    else:
        u_prog = -0.15
    u_error_fit = (
        2.10 * syn * (1.0 if comp <= 4.0 else -0.70)
        + 2.10 * f["student_topic_timeout_rate"] * (1.0 if comp >= 3.2 else -0.60)
        - 0.75 * abs(f["problem_expected_fail_rate"] - (0.72 - 0.12 * skill))
    )
    latent = u_topic + u_spaced + u_prereq + u_zpd + u_prog + u_error_fit + noise
    return 1 if latent >= 4.20 else 0


def build_bootstrap_dataset(
    catalog: list[ProblemMeta],
    topic_counts: dict[str, int],
    students: int = 1000,
    samples_per_student: int = 100,
    seed: int = 42,
):
    rng = random.Random(seed)
    nrng = np.random.default_rng(seed)
    rows, labels, personas = [], [], []
    for _ in range(students):
        kind, profile = generate_student(catalog, topic_counts, rng, nrng)
        candidates = [p for p in catalog if p.id not in profile.solved]
        doing = [p for p in candidates if p.id in profile.problems]
        others = [p for p in candidates if p.id not in profile.problems]
        k = max(0, min(samples_per_student - len(doing), len(others)))
        for problem in doing + rng.sample(others, k=k):
            row = feature_row(profile, problem, topic_counts, BOOTSTRAP_NOW)
            rows.append(row)
            labels.append(pedagogical_label(as_dict(row), float(nrng.normal(0, 0.20))))
            personas.append(kind)
    return (
        np.asarray(rows, dtype=np.float64),
        np.asarray(labels, dtype=np.int8),
        personas,
    )