from dataclasses import dataclass, field
from datetime import datetime

FEATURE_VERSION = 5
FEATURES_V4 = (
    "student_topic_fail_rate",
    "student_topic_coverage_ratio",
    "weak_topic_overlap_ratio",
    "days_since_last_practice_topic",
    "prerequisites_met",
    "is_in_progress",
    "problem_failed_submit_count",
    "problem_best_pass_ratio",
    "problem_run_to_submit_ratio",
    "hours_since_last_attempt_problem",
    "student_skill_score",
    "student_recent_form_rate",
    "student_topic_syntax_error_rate",
    "student_topic_timeout_rate",
    "problem_difficulty_level",
    "difficulty_gap",
    "problem_query_complexity_score",
    "problem_expected_fail_rate",
    "problem_popularity",
)
CO_SOLVE = "co_solve_score"
ALL_FEATURES = (*FEATURES_V4, CO_SOLVE)
DROPPED_IN_V5 = ("student_topic_syntax_error_rate", "student_topic_timeout_rate")
FEATURES = tuple(name for name in ALL_FEATURES if name not in DROPPED_IN_V5)

DIFFICULTY_LEVEL = {"EASY": 1, "MEDIUM": 2, "HARD": 3}
DEFAULT_COMPLEXITY = {1: 2.99, 2: 6.61, 3: 9.0}
DEFAULT_EXPECTED_FAIL = {1: 0.45, 2: 0.71, 3: 0.85}

BAYES_M = 5.0
DEFAULT_POPULARITY = 0.1
GLOBAL_FAIL_PRIOR = 0.45
SYNTAX_PRIOR = 0.10
TIMEOUT_PRIOR = 0.05
WEAK_THRESHOLD = 0.50
NEVER_PRACTICED_DAYS = 30
MAX_DAYS = 60
NOT_ATTEMPTED_HOURS = 168
MAX_HOURS = 720


def smooth(count: float, total: float, prior: float, m: float = BAYES_M) -> float:
    return (count + m * prior) / (total + m)


def prerequisites_met(skill: float, complexity: float, level: int) -> int:
    max_allowed = skill * 2.85 + 1.15
    if level == 3 and skill < 1.55:
        return 0
    return 1 if complexity <= max_allowed else 0


@dataclass
class TopicStats:
    submits: int = 0
    fails: int = 0
    attempts: int = 0
    syntax_errors: int = 0
    timeouts: int = 0
    solved: int = 0
    last_practice: datetime | None = None


@dataclass
class ProblemState:
    failed_submits: int = 0
    best_pass_ratio: float = 0.0
    runs: int = 0
    submits: int = 0
    last_attempt: datetime | None = None


@dataclass
class StudentProfile:
    skill: float
    base_fail: float
    recent_form: float
    topics: dict[str, TopicStats] = field(default_factory=dict)
    problems: dict[int, ProblemState] = field(default_factory=dict)
    solved: set[int] = field(default_factory=set)
    submit_count: int = 0


@dataclass(frozen=True)
class ProblemMeta:
    id: int
    slug: str
    title: str
    difficulty: str
    level: int
    topics: tuple[str, ...]
    groups: tuple[str, ...]
    complexity: float
    expected_fail_rate: float
    popularity: float = DEFAULT_POPULARITY


def _days(now: datetime, then: datetime | None) -> float:
    if then is None:
        return NEVER_PRACTICED_DAYS
    return min(MAX_DAYS, max(0.0, (now - then).total_seconds() / 86400))


def _hours(now: datetime, then: datetime | None) -> float:
    if then is None:
        return NOT_ATTEMPTED_HOURS
    return min(MAX_HOURS, max(0.0, (now - then).total_seconds() / 3600))


def feature_row(
    profile: StudentProfile,
    problem: ProblemMeta,
    topic_counts: dict[str, int],
    now: datetime,
    co_solve: float = 0.0,
) -> list[float]:
    fail_rates, coverages, weak, days, syntax, timeout = [], [], [], [], [], []
    for group in problem.groups:
        stats = profile.topics.get(group) or TopicStats()
        fail = smooth(stats.fails, stats.submits, profile.base_fail)
        fail_rates.append(fail)
        coverages.append(min(1.0, stats.solved / max(1, topic_counts.get(group, 1))))
        weak.append(1.0 if fail >= WEAK_THRESHOLD else 0.0)
        days.append(_days(now, stats.last_practice))
        syntax.append(smooth(stats.syntax_errors, stats.attempts, SYNTAX_PRIOR))
        timeout.append(smooth(stats.timeouts, stats.attempts, TIMEOUT_PRIOR))

    state = profile.problems.get(problem.id)
    in_progress = state is not None and problem.id not in profile.solved
    effective = 0.55 * problem.level + 0.45 * (problem.complexity / 3.33)
    n = len(problem.groups)
    return [
        sum(fail_rates) / n,
        sum(coverages) / n,
        sum(weak) / n,
        min(days),
        prerequisites_met(profile.skill, problem.complexity, problem.level),
        1 if in_progress else 0,
        state.failed_submits if in_progress else 0,
        state.best_pass_ratio if in_progress else 0.0,
        state.runs / max(1, state.submits) if in_progress else 0.0,
        _hours(now, state.last_attempt) if in_progress else NOT_ATTEMPTED_HOURS,
        profile.skill,
        profile.recent_form,
        sum(syntax) / n,
        sum(timeout) / n,
        problem.level,
        effective - profile.skill,
        problem.complexity,
        problem.expected_fail_rate,
        problem.popularity,
        co_solve,
    ]


def as_dict(row: list[float]) -> dict[str, float]:
    return dict(zip(ALL_FEATURES, row))


def column_indices(names) -> list[int]:
    return [ALL_FEATURES.index(name) for name in names]