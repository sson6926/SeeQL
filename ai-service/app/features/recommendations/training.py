import asyncio
import logging
import random
from collections import defaultdict
from datetime import datetime, timedelta, timezone

import anyio
import numpy as np

from app.features.recommendations.bootstrap import build_bootstrap_dataset
from app.features.recommendations.catalog import build_catalog, topic_counts
from app.features.recommendations.cosolve import (
    CoSolveHistory,
    build_index,
    first_accepts,
)
from app.features.recommendations.evaluation import evaluate_ranking
from app.features.recommendations.features import (
    BAYES_M,
    DEFAULT_POPULARITY,
    FEATURES,
    ProblemMeta,
    feature_row,
    smooth,
)
from app.features.recommendations.model import (
    REAL_GBDT_PARAMS,
    ModelBundle,
    evaluate,
    new_version,
    select_columns,
    train,
)
from app.features.recommendations.profile import Submission, build_profile
from app.features.recommendations.repository import parse_time
from app.infrastructure.backend.recommendation_data import (
    fetch_problems,
    fetch_submissions,
)

LABEL_WINDOW = timedelta(days=7)
IN_PROGRESS_LEAD = timedelta(seconds=1)
NEGATIVES_PER_EVENT = 3
SYNTHETIC_STUDENTS = 300
SYNTHETIC_SAMPLES = 100
REAL_FOR_NO_SYNTHETIC = 5000
TEST_RATIO = 0.2
AUC_TOLERANCE = 0.005
KEEP_VERSIONS = 5
VN = timezone(timedelta(hours=7))
log = logging.getLogger(__name__)


def problem_fail_rates(
    submissions: list[Submission], catalog: list[ProblemMeta]
) -> dict[int, float]:
    counts: dict[int, list[int]] = defaultdict(lambda: [0, 0])
    for sub in submissions:
        if sub.kind == "SUBMIT":
            counts[sub.problem_id][0] += 0 if sub.accepted else 1
            counts[sub.problem_id][1] += 1
    return {
        p.id: round(
            smooth(counts[p.id][0], counts[p.id][1], p.expected_fail_rate, 2 * BAYES_M),
            4,
        )
        for p in catalog
    }


def problem_popularity(
    submissions: list[Submission], catalog: list[ProblemMeta]
) -> dict[int, float]:
    users = {s.user_id for s in submissions}
    solvers: dict[int, set[int]] = defaultdict(set)
    for sub in submissions:
        if sub.kind == "SUBMIT" and sub.accepted:
            solvers[sub.problem_id].add(sub.user_id)
    return {
        p.id: round(smooth(len(solvers[p.id]), len(users), DEFAULT_POPULARITY), 4)
        for p in catalog
    }


def catalog_until(
    submissions: list[Submission],
    backend_problems: list[dict],
    meta: dict[str, dict],
    base: list[ProblemMeta],
):
    def at(cutoff: datetime) -> list[ProblemMeta]:
        past = [s for s in submissions if s.submitted_at < cutoff]
        return build_catalog(
            backend_problems,
            meta,
            problem_fail_rates(past, base),
            problem_popularity(past, base),
        )

    return at


def build_real_dataset(
    submissions: list[Submission],
    catalog: list[ProblemMeta],
    counts: dict[str, int],
    impressions: list[dict],
    now: datetime,
    seed: int = 42,
    co_solve: CoSolveHistory | None = None,
    in_progress: bool = False,
):
    rng = random.Random(seed)
    by_id = {p.id: p for p in catalog}
    by_user: dict[int, list[Submission]] = defaultdict(list)
    for sub in submissions:
        if sub.problem_id in by_id:
            by_user[sub.user_id].append(sub)
    shown: dict[int, list[tuple[datetime, int]]] = defaultdict(list)
    for imp in impressions:
        if str(imp["user_id"]).isdigit():
            shown[int(imp["user_id"])].append(
                (parse_time(imp["created_at"]), imp["problem_id"])
            )

    rows, labels, times = [], [], []
    cutoff = now - LABEL_WINDOW
    for user_id in sorted(set(by_user) | set(shown)):
        subs = sorted(by_user.get(user_id, []), key=lambda s: (s.submitted_at, s.id))
        first_seen: dict[int, datetime] = {}
        first_ac: dict[int, datetime] = {}
        for sub in subs:
            first_seen.setdefault(sub.problem_id, sub.submitted_at)
            if sub.kind == "SUBMIT" and sub.accepted:
                first_ac.setdefault(sub.problem_id, sub.submitted_at)

        def add(problem: ProblemMeta, at: datetime, label: int, profile):
            score = (
                co_solve.score(user_id, profile.solved, problem.id, at)
                if co_solve
                else 0.0
            )
            rows.append(feature_row(profile, problem, counts, at, score))
            labels.append(label)
            times.append(at.timestamp())

        def solved_in_window(pid: int, at: datetime) -> int:
            ac = first_ac.get(pid)
            return 1 if ac is not None and at <= ac <= at + LABEL_WINDOW else 0

        for pid, started in first_seen.items():
            if started > cutoff:
                continue
            profile = build_profile(subs, by_id, started)
            add(by_id[pid], started, solved_in_window(pid, started), profile)
            untouched = [
                p
                for p in catalog
                if p.id not in profile.solved
                and first_seen.get(p.id, datetime.max.replace(tzinfo=timezone.utc))
                > started + LABEL_WINDOW
            ]
            for problem in rng.sample(
                untouched, k=min(NEGATIVES_PER_EVENT, len(untouched))
            ):
                add(problem, started, 0, profile)

        for at, pid in shown.get(user_id, []):
            if at > cutoff or pid not in by_id:
                continue
            profile = build_profile(subs, by_id, at)
            if pid in profile.solved:
                continue
            add(by_id[pid], at, solved_in_window(pid, at), profile)

        retried: set[int] = set()
        for i, sub in enumerate(subs if in_progress else []):
            pid = sub.problem_id
            if pid in retried or sub.kind != "SUBMIT" or sub.accepted:
                continue
            following = next(
                (s for s in subs[i + 1 :] if s.submitted_at > sub.submitted_at), None
            )
            if following is None:
                continue
            at = following.submitted_at - IN_PROGRESS_LEAD
            ac = first_ac.get(pid)
            if at <= sub.submitted_at or at > cutoff or (ac is not None and ac <= at):
                continue
            retried.add(pid)
            profile = build_profile(subs, by_id, at)
            if pid not in profile.solved:
                add(by_id[pid], at, solved_in_window(pid, at), profile)
    return rows, labels, times


def event_split_time(
    submissions: list[Submission], problem_ids: set[int], now: datetime
) -> datetime | None:
    first: dict[tuple[int, int], datetime] = {}
    for sub in submissions:
        if sub.problem_id in problem_ids:
            key = (sub.user_id, sub.problem_id)
            if key not in first or sub.submitted_at < first[key]:
                first[key] = sub.submitted_at
    events = sorted(t for t in first.values() if t <= now - LABEL_WINDOW)
    if not events:
        return None
    return events[min(len(events) - 1, int(len(events) * (1 - TEST_RATIO)))]


def fit_candidate(
    submissions: list[Submission],
    backend_problems: list[dict],
    meta: dict[str, dict],
    impressions: list[dict],
    active: ModelBundle,
    min_real: int,
    now: datetime,
    in_progress: bool = False,
) -> dict:
    base = build_catalog(backend_problems, meta)
    fail_rates = problem_fail_rates(submissions, base)
    popularity = problem_popularity(submissions, base)
    split_time = event_split_time(submissions, {p.id for p in base}, now) or now
    catalog_at = catalog_until(submissions, backend_problems, meta, base)
    catalog = catalog_at(split_time)
    counts = topic_counts(catalog)
    problem_ids = [p.id for p in base]
    history = CoSolveHistory(submissions, problem_ids, split_time)
    rows, labels, times = build_real_dataset(
        submissions,
        catalog,
        counts,
        impressions,
        now,
        co_solve=history,
        in_progress=in_progress,
    )
    summary = {
        "submissions": len(submissions),
        "problems": len(catalog),
        "impressions": len(impressions),
        "real_samples": len(labels),
        "real_positive_rate": round(float(np.mean(labels)), 4) if labels else None,
        "in_progress_samples": in_progress,
    }
    if len(labels) < min_real:
        return {
            **summary,
            "status": "skipped",
            "reason": f"Cần ít nhất {min_real} mẫu thật.",
        }

    order = np.argsort(times)
    X_real = np.asarray(rows, dtype=np.float64)[order]
    y_real = np.asarray(labels)[order]
    split = int(np.searchsorted(np.asarray(times)[order], split_time.timestamp()))
    if not 0 < split < len(y_real):
        split = int(len(y_real) * (1 - TEST_RATIO))
    syn_weight = max(0.0, 1 - len(y_real) / REAL_FOR_NO_SYNTHETIC)
    if syn_weight > 0:
        X_syn, y_syn, _ = build_bootstrap_dataset(
            catalog, counts, SYNTHETIC_STUDENTS, SYNTHETIC_SAMPLES
        )
    else:
        X_syn, y_syn = np.empty((0, X_real.shape[1])), np.empty(0, dtype=y_real.dtype)
    X_train = np.vstack([X_syn, X_real[:split]])
    y_train = np.concatenate([y_syn, y_real[:split]])
    weights = np.concatenate([np.full(len(y_syn), syn_weight), np.ones(split)])
    model = train(
        select_columns(X_train, FEATURES),
        y_train,
        sample_weight=weights,
        params=REAL_GBDT_PARAMS,
    )

    X_test, y_test = X_real[split:], y_real[split:]
    candidate_metrics = evaluate(model, select_columns(X_test, FEATURES), y_test)
    active_metrics = evaluate(active.model, active.columns(X_test), y_test)
    if "auc" not in candidate_metrics:
        promote, note = False, "Tập kiểm tra chỉ có một loại nhãn, chưa so sánh được."
    elif candidate_metrics["auc"] + AUC_TOLERANCE >= active_metrics.get("auc", 0):
        promote, note = True, None
    else:
        promote, note = False, "AUC thấp hơn mô hình đang chạy."
    ranking = evaluate_ranking(
        submissions,
        catalog_at,
        {
            "model": lambda rows: model.decision_function(
                select_columns(rows, FEATURES)
            ),
            "active": active.predict,
        },
        split_time,
        now,
        co_solve=history,
    )
    bundle = ModelBundle(
        model=model,
        version=new_version(now),
        trained_at=now.isoformat(),
        metrics={
            "train": evaluate(
                model, select_columns(X_real[:split], FEATURES), y_real[:split]
            ),
            "test": candidate_metrics,
            "active_on_same_test": active_metrics,
            "ranking": ranking,
        },
        problem_fail_rates=fail_rates,
        problem_popularity=popularity,
        co_solve=build_index(first_accepts(submissions), problem_ids, now),
    )
    return {
        **summary,
        "status": "trained",
        "synthetic_samples": int(len(y_syn)),
        "synthetic_weight": round(syn_weight, 3),
        "promote": promote,
        "note": note,
        "metrics": bundle.metrics,
        "bundle": bundle,
    }


class Trainer:
    def __init__(self, settings, backend, catalog_service, store, repository):
        self.settings = settings
        self.backend = backend
        self.catalog = catalog_service
        self.store = store
        self.repo = repository
        self.lock = asyncio.Lock()
        self.status: dict = {"state": "idle", "last": None}
        self.tasks: set[asyncio.Task] = set()

    @property
    def running(self) -> bool:
        return self.lock.locked()

    def start_background(self, trigger: str) -> None:
        task = asyncio.create_task(self.run(trigger))
        self.tasks.add(task)
        task.add_done_callback(self.tasks.discard)

    async def run(self, trigger: str = "manual") -> dict:
        async with self.lock:
            started = datetime.now(timezone.utc)
            self.status = {
                **self.status,
                "state": "running",
                "trigger": trigger,
                "started_at": started.isoformat(),
            }
            try:
                result = await self._run(started)
            except Exception as exc:
                log.exception("Train mô hình gợi ý thất bại")
                result = {"status": "error", "reason": str(exc) or type(exc).__name__}
            result.update(
                trigger=trigger,
                started_at=started.isoformat(),
                finished_at=datetime.now(timezone.utc).isoformat(),
            )
            self.status = {
                "state": "idle",
                "last": result,
                "next_run": self.status.get("next_run"),
            }
            return result

    async def _run(self, now: datetime) -> dict:
        problems = await fetch_problems(self.backend)
        self.catalog.replace(problems, now)
        submissions = await fetch_submissions(self.backend)
        impressions = await self.repo.list_impressions()
        active = await self.store.active()
        result = await anyio.to_thread.run_sync(
            fit_candidate,
            submissions,
            problems,
            self.catalog.meta,
            impressions,
            active,
            self.settings.rec_min_real_samples,
            now,
            self.settings.rec_in_progress_samples,
        )
        bundle = result.pop("bundle", None)
        if bundle is None:
            return result
        file_name = await self.store.save(bundle)
        await self.repo.add_version(
            bundle.version,
            file_name,
            result["real_samples"],
            result["synthetic_samples"],
            bundle.metrics,
            result["note"],
            activate=result["promote"],
        )
        if result["promote"]:
            self.store.use(bundle)
        self.store.remove_files(await self.repo.prune(KEEP_VERSIONS))
        result["version"] = bundle.version
        return result

    def next_run(self, now: datetime | None = None) -> datetime:
        now = (now or datetime.now(timezone.utc)).astimezone(VN)
        target = now.replace(
            hour=self.settings.rec_train_hour, minute=0, second=0, microsecond=0
        )
        if target <= now:
            target += timedelta(days=1)
        return target

    async def schedule_forever(self) -> None:
        while True:
            target = self.next_run()
            self.status["next_run"] = target.isoformat()
            await asyncio.sleep(max(1.0, (target - datetime.now(VN)).total_seconds()))
            if not self.running:
                await self.run("schedule")