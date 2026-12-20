from dataclasses import dataclass, field
from datetime import datetime, timezone

import numpy as np

from app.features.recommendations.profile import Submission

SMOOTH = 5.0


def first_accepts(submissions: list[Submission]) -> dict[tuple[int, int], datetime]:
    first: dict[tuple[int, int], datetime] = {}
    for sub in submissions:
        if sub.kind == "SUBMIT" and sub.accepted:
            key = (sub.user_id, sub.problem_id)
            if key not in first or sub.submitted_at < first[key]:
                first[key] = sub.submitted_at
    return first


def solved_before(submissions: list[Submission], cutoff: datetime) -> set[int]:
    return {pid for (_, pid), at in first_accepts(submissions).items() if at < cutoff}


@dataclass
class CoSolveIndex:
    problem_ids: list[int]
    counts: np.ndarray
    cutoff: datetime
    position: dict[int, int] = field(init=False, repr=False)

    def __post_init__(self):
        self.position = {pid: i for i, pid in enumerate(self.problem_ids)}

    def score(self, solved, problem_id: int, own: set[int] | frozenset = frozenset()) -> float:
        j = self.position.get(problem_id)
        if j is None:
            return 0.0
        qs = [q for q in solved if q != problem_id and q in self.position]
        if not qs:
            return 0.0
        rows = [self.position[q] for q in qs]
        own_q = np.array([1 if q in own else 0 for q in qs])
        own_p = 1 if problem_id in own else 0
        together = self.counts[rows, j] - own_q * own_p
        solvers = np.diagonal(self.counts)[rows] - own_q
        return round(float(np.mean(together / (solvers + SMOOTH))), 4)

    def to_dict(self) -> dict:
        return {
            "problem_ids": list(self.problem_ids),
            "counts": self.counts,
            "cutoff": self.cutoff.isoformat(),
        }

    @classmethod
    def from_dict(cls, data: dict | None) -> "CoSolveIndex | None":
        if not data:
            return None
        return cls(
            problem_ids=[int(p) for p in data["problem_ids"]],
            counts=np.asarray(data["counts"], dtype=np.int32),
            cutoff=datetime.fromisoformat(data["cutoff"]),
        )


def build_index(
    accepts: dict[tuple[int, int], datetime], problem_ids: list[int], cutoff: datetime
) -> CoSolveIndex:
    position = {pid: i for i, pid in enumerate(problem_ids)}
    users = sorted({u for (u, pid), at in accepts.items() if at < cutoff and pid in position})
    row = {u: i for i, u in enumerate(users)}
    solved = np.zeros((len(users), len(problem_ids)), dtype=np.int32)
    for (user, pid), at in accepts.items():
        if at < cutoff and pid in position:
            solved[row[user], position[pid]] = 1
    return CoSolveIndex(list(problem_ids), solved.T @ solved, cutoff)


def day_start(moment: datetime) -> datetime:
    return moment.astimezone(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)


class CoSolveHistory:
    def __init__(self, submissions: list[Submission], problem_ids: list[int], limit: datetime):
        self.accepts = first_accepts(submissions)
        self.by_user: dict[int, list[tuple[datetime, int]]] = {}
        for (user, pid), at in self.accepts.items():
            self.by_user.setdefault(user, []).append((at, pid))
        self.problem_ids = list(problem_ids)
        self.limit = limit
        self.indexes: dict[datetime, CoSolveIndex] = {}
        self.owns: dict[tuple[int, datetime], set[int]] = {}

    def index_at(self, moment: datetime) -> CoSolveIndex:
        cutoff = min(day_start(moment), self.limit)
        if cutoff not in self.indexes:
            self.indexes[cutoff] = build_index(self.accepts, self.problem_ids, cutoff)
        return self.indexes[cutoff]

    def own(self, user_id: int, cutoff: datetime) -> set[int]:
        key = (user_id, cutoff)
        if key not in self.owns:
            self.owns[key] = {
                pid for at, pid in self.by_user.get(user_id, []) if at < cutoff
            }
        return self.owns[key]

    def score(self, user_id: int, solved, problem_id: int, moment: datetime) -> float:
        index = self.index_at(moment)
        return index.score(solved, problem_id, self.own(user_id, index.cutoff))
