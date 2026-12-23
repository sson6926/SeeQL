from dataclasses import dataclass
from datetime import datetime

from app.features.recommendations.features import (
    GLOBAL_FAIL_PRIOR,
    ProblemMeta,
    ProblemState,
    StudentProfile,
    TopicStats,
    smooth,
)

RECENT_SUBMITS = 10
SKILL_TOP_SOLVED = 10
SKILL_PRIOR_LEVEL = 1.0
SKILL_PRIOR_WEIGHT = 2.0


@dataclass(frozen=True)
class Submission:
    id: int
    user_id: int
    problem_id: int
    kind: str
    verdict: str | None
    error_type: str | None
    passed: int | None
    total: int | None
    submitted_at: datetime

    @property
    def accepted(self) -> bool:
        return self.verdict == "ACCEPTED"


def skill_score(levels) -> float:
    top = sorted(levels, reverse=True)[:SKILL_TOP_SOLVED]
    total = sum(top) + SKILL_PRIOR_WEIGHT * SKILL_PRIOR_LEVEL
    return round(total / (len(top) + SKILL_PRIOR_WEIGHT), 3)


def build_profile(
    submissions: list[Submission],
    catalog: dict[int, ProblemMeta],
    now: datetime,
) -> StudentProfile:
    history = sorted(
        (s for s in submissions if s.submitted_at < now and s.problem_id in catalog),
        key=lambda s: (s.submitted_at, s.id),
    )
    topics: dict[str, TopicStats] = {}
    problems: dict[int, ProblemState] = {}
    solved: set[int] = set()
    submit_results: list[bool] = []

    for sub in history:
        meta = catalog[sub.problem_id]
        state = problems.setdefault(sub.problem_id, ProblemState())
        state.last_attempt = sub.submitted_at
        is_submit = sub.kind == "SUBMIT"
        if is_submit:
            state.submits += 1
            submit_results.append(sub.accepted)
            if not sub.accepted:
                state.failed_submits += 1
            if sub.total:
                state.best_pass_ratio = max(
                    state.best_pass_ratio, (sub.passed or 0) / sub.total
                )
        else:
            state.runs += 1

        newly_solved = is_submit and sub.accepted and sub.problem_id not in solved
        if newly_solved:
            solved.add(sub.problem_id)
        for group in meta.groups:
            stats = topics.setdefault(group, TopicStats())
            stats.attempts += 1
            stats.last_practice = sub.submitted_at
            if sub.error_type == "SYNTAX":
                stats.syntax_errors += 1
            if sub.verdict == "TIME_LIMIT_EXCEEDED":
                stats.timeouts += 1
            if is_submit:
                stats.submits += 1
                if not sub.accepted:
                    stats.fails += 1
            if newly_solved:
                stats.solved += 1

    fails = sum(1 for ok in submit_results if not ok)
    base_fail = smooth(fails, len(submit_results), GLOBAL_FAIL_PRIOR)
    recent = submit_results[-RECENT_SUBMITS:]
    recent_form = sum(recent) / len(recent) if recent else 1.0 - base_fail
    return StudentProfile(
        skill=skill_score([catalog[pid].level for pid in solved]),
        base_fail=round(base_fail, 4),
        recent_form=round(recent_form, 4),
        topics=topics,
        problems=problems,
        solved=solved,
        submit_count=len(submit_results),
    )