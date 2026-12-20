from datetime import datetime, timedelta, timezone

import pytest
from fastapi.testclient import TestClient

from app.features.recommendations import evaluation, training
from app.features.recommendations.catalog import (
    build_catalog,
    topic_counts,
)
from app.features.recommendations.cosolve import (
    CoSolveHistory,
    build_index,
    first_accepts,
)
from app.features.recommendations.evaluation import evaluate_ranking
from app.features.recommendations.features import (
    ALL_FEATURES,
    FEATURES,
    FEATURES_V4,
    as_dict,
    feature_row,
)
from app.features.recommendations.model import ModelBundle, display_scores
from app.features.recommendations.profile import Submission, build_profile, skill_score
from app.features.recommendations.reasons import pedagogical_reason
from app.features.recommendations.store import BOOTSTRAP_PATH
from app.features.recommendations.topics import topic_group, topic_groups
from app.infrastructure.backend.recommendation_data import fetch_submissions
from app.main import create_app

NOW = datetime(2026, 12, 8, 3, 0, tzinfo=timezone.utc)
TOPICS = ["JOIN", "GROUP BY", "WINDOW FUNCTION", "SUBQUERY", "BASIC", "CTE"]
DIFFS = ["EASY", "MEDIUM", "HARD"]


def problems(n=24):
    return [
        {
            "id": 100 + i,
            "slug": f"bai-{i}",
            "title": f"Bài {i}",
            "difficulty": DIFFS[i % 3],
            "topics": [TOPICS[i % len(TOPICS)]],
        }
        for i in range(n)
    ]


def sub(i, pid, kind="SUBMIT", verdict="WRONG_ANSWER", at=NOW, user=7, **kw):
    return Submission(
        id=i,
        user_id=user,
        problem_id=pid,
        kind=kind,
        verdict=verdict,
        error_type=kw.get("error_type"),
        passed=kw.get("passed", 1),
        total=kw.get("total", 4),
        submitted_at=at,
    )


def as_json(s: Submission) -> dict:
    return {
        "id": s.id,
        "userId": s.user_id,
        "problemId": s.problem_id,
        "kind": s.kind,
        "verdict": s.verdict,
        "errorType": s.error_type,
        "passedCount": s.passed,
        "totalCount": s.total,
        "submittedAt": s.submitted_at.isoformat().replace("+00:00", "Z"),
    }


class RecBackend:
    def __init__(self, subs, page_size=1000):
        self.subs = subs
        self.page_size = page_size
        self.calls = []

    async def current_user(self, token):
        return {"u7": "7", "u8": "8", "admin": "1"}[token]

    async def current_user_info(self, token):
        uid = await self.current_user(token)
        return {"user_id": uid, "roles": ["ADMIN"] if token == "admin" else ["USER"]}

    async def rec_problems(self):
        return problems()

    async def rec_submissions(self, afterId, limit, userId=None):
        self.calls.append((afterId, userId))
        rows = [
            s
            for s in self.subs
            if s.id > afterId and (userId is None or s.user_id == userId)
        ]
        page = rows[: min(limit, self.page_size)]
        more = len(rows) > len(page)
        return {
            "items": [as_json(s) for s in page],
            "nextAfterId": page[-1].id if more else None,
        }


def test_topic_groups_merge_synonyms():
    assert topic_group("recursive") == topic_group("RECURSIVE CTE") == "RECURSIVE CTE"
    assert topic_group("Dense  Rank") == "WINDOW FUNCTION"
    assert topic_groups(["GROUP BY", "HAVING", "NEW TOPIC"]) == (
        "AGGREGATION",
        "NEW TOPIC",
    )
    assert topic_groups([]) == ("BASIC",)


def test_profile_counts_and_point_in_time():
    catalog = {p.id: p for p in build_catalog(problems(), {})}
    history = [
        sub(
            1,
            100,
            kind="RUN",
            verdict="RUNTIME_ERROR",
            error_type="SYNTAX",
            at=NOW - timedelta(days=3),
        ),
        sub(2, 100, at=NOW - timedelta(days=3), passed=2),
        sub(3, 100, verdict="ACCEPTED", at=NOW - timedelta(days=2), passed=4),
        sub(
            4, 101, verdict="TIME_LIMIT_EXCEEDED", at=NOW - timedelta(hours=5), passed=1
        ),
        sub(
            5, 102, verdict="ACCEPTED", at=NOW + timedelta(hours=1)
        ),
    ]
    profile = build_profile(history, catalog, NOW)
    assert profile.solved == {100}
    assert profile.submit_count == 3
    assert profile.skill == skill_score([1])
    assert profile.problems[101].failed_submits == 1
    assert profile.problems[100].runs == 1
    join = profile.topics["JOIN"]
    assert (
        join.attempts,
        join.submits,
        join.fails,
        join.syntax_errors,
        join.solved,
    ) == (3, 2, 1, 1, 1)

    p101 = catalog[101]
    row = as_dict(feature_row(profile, p101, topic_counts(list(catalog.values())), NOW))
    assert row["is_in_progress"] == 1
    assert row["problem_failed_submit_count"] == 1
    assert row["problem_best_pass_ratio"] == 0.25
    assert row["hours_since_last_attempt_problem"] == pytest.approx(5)
    assert row["problem_difficulty_level"] == 2


async def test_fetch_submissions_pages_by_cursor():
    subs = [sub(i, 100 + i % 5) for i in range(1, 8)]
    backend = RecBackend(subs, page_size=3)
    result = await fetch_submissions(backend, user_id=7)
    assert [s.id for s in result] == list(range(1, 8))
    assert backend.calls == [(0, 7), (3, 7), (6, 7)]


def test_bootstrap_model_matches_features():
    bundle = ModelBundle.load(BOOTSTRAP_PATH)
    assert bundle.version == "bootstrap"
    assert set(bundle.features) <= set(ALL_FEATURES)
    assert bundle.model.n_features_in_ == len(bundle.features)


def history_for_user(user=7):
    base = NOW - timedelta(days=20)
    rows, i = [], 0
    for k, pid in enumerate([100, 103, 106, 101]):
        for j in range(3):
            i += 1
            verdict = "ACCEPTED" if (j == 2 and pid != 101) else "WRONG_ANSWER"
            rows.append(
                sub(
                    user * 1000 + i,
                    pid,
                    verdict=verdict,
                    at=base + timedelta(days=k, hours=j),
                    user=user,
                )
            )
    return rows


def test_recommend_api_excludes_solved_and_logs_impressions(settings):
    backend = RecBackend(history_for_user() + history_for_user(8))
    with TestClient(create_app(settings, backend=backend)) as client:
        assert client.get("/recommendations").status_code == 401
        res = client.get(
            "/recommendations?limit=6", headers={"Authorization": "Bearer u7"}
        )
        assert res.status_code == 200
        body = res.json()
        assert body["coldStart"] is False and body["modelVersion"] == "bootstrap"
        ids = [item["problemId"] for item in body["items"]]
        assert len(ids) == 6 and not {100, 103, 106} & set(ids)
        assert all(
            0 <= item["score"] <= 100 and item["reason"] for item in body["items"]
        )
        per_topic = {}
        for item in body["items"]:
            group = topic_groups(item["topics"])[0]
            per_topic[group] = per_topic.get(group, 0) + 1
        assert max(per_topic.values()) <= 2

        client.get("/recommendations?limit=6", headers={"Authorization": "Bearer u7"})
        rows = client.portal.call(
            client.app.state.recommendations.repo.list_impressions
        )
        assert len(rows) == 6 and {r["user_id"] for r in rows} == {
            "7"
        }


def test_recommend_cold_start(settings):
    backend = RecBackend([sub(1, 100)])
    with TestClient(create_app(settings, backend=backend)) as client:
        body = client.get(
            "/recommendations", headers={"Authorization": "Bearer u7"}
        ).json()
        assert body == {**body, "coldStart": True, "items": []}


def test_admin_endpoints_require_admin(settings):
    with TestClient(create_app(settings, backend=RecBackend([]))) as client:
        user = {"Authorization": "Bearer u7"}
        admin = {"Authorization": "Bearer admin"}
        assert (
            client.get("/admin/recommendations/status", headers=user).status_code == 403
        )
        status = client.get("/admin/recommendations/status", headers=admin).json()
        assert status["activeVersion"] == "bootstrap"
        assert client.get("/admin/recommendations/models", headers=admin).json() == {
            "items": []
        }
        assert (
            client.post(
                "/admin/recommendations/models/x/activate", headers=admin
            ).status_code
            == 404
        )


def test_real_dataset_labels():
    catalog = build_catalog(problems(), {})
    counts = topic_counts(catalog)
    start = NOW - timedelta(days=30)
    subs = [
        sub(1, 100, at=start),
        sub(
            2, 100, verdict="ACCEPTED", at=start + timedelta(days=2)
        ),
        sub(3, 101, at=start + timedelta(days=3)),
        sub(4, 102, at=NOW - timedelta(days=2)),
    ]
    impressions = [
        {"user_id": "7", "problem_id": 104, "created_at": "2026-11-10T00:00:00Z"}
    ]
    _, plain, _ = training.build_real_dataset(subs, catalog, counts, impressions, NOW)
    rows, labels, _ = training.build_real_dataset(
        subs, catalog, counts, impressions, NOW, in_progress=True
    )
    per_event = 1 + training.NEGATIVES_PER_EVENT
    assert len(plain) == 2 * per_event + 1
    assert len(labels) == 2 * per_event + 2
    assert labels[0] == 1 and labels[per_event] == 0
    assert sum(labels) == 2
    retry = as_dict(rows[-1])
    assert labels[-1] == 1
    assert retry["is_in_progress"] == 1 and retry["problem_failed_submit_count"] == 1


def test_trainer_skips_then_trains_and_promotes(settings, monkeypatch, tmp_path):
    monkeypatch.setattr(training, "SYNTHETIC_STUDENTS", 40)
    many = []
    for user in range(10, 40):
        for row in history_for_user(user):
            many.append(row)
    backend = RecBackend(many, page_size=10000)

    settings_skip = settings.model_copy(update={"rec_min_real_samples": 100000})
    with TestClient(create_app(settings_skip, backend=backend)) as client:
        result = client.portal.call(client.app.state.rec_trainer.run)
        assert result["status"] == "skipped" and result["real_samples"] > 0

    settings_train = settings.model_copy(update={"rec_min_real_samples": 50})
    with TestClient(create_app(settings_train, backend=backend)) as client:
        trainer = client.app.state.rec_trainer
        result = client.portal.call(trainer.run)
        assert result["status"] == "trained", result
        assert {"precision", "recall", "f1"} <= set(result["metrics"]["test"])
        assert result["metrics"]["train"]["samples"] > 0
        admin = {"Authorization": "Bearer admin"}
        models = client.get("/admin/recommendations/models", headers=admin).json()[
            "items"
        ]
        assert [m["version"] for m in models] == [result["version"]]
        assert models[0]["is_active"] is result["promote"]
        if result["promote"]:
            status = client.get("/admin/recommendations/status", headers=admin).json()
            assert status["activeVersion"] == result["version"]


def test_skill_score_uses_hardest_solved():
    assert skill_score([]) == 1.0
    assert skill_score([1] * 30) == 1.0
    assert skill_score([1] * 8 + [2] * 10 + [3] * 6) == round(28 / 12, 3)
    assert skill_score([3, 3]) == 2.0


def test_in_progress_reason_depends_on_passed_tests():
    base = {"is_in_progress": 1, "problem_best_pass_ratio": 0.68}
    assert "68%" in pedagogical_reason(base)[1]
    _, detail = pedagogical_reason({**base, "problem_best_pass_ratio": 0.0})
    assert "chưa qua test nào" in detail


async def test_trainer_keeps_next_run_after_run():
    trainer = training.Trainer(None, None, None, None, None)
    trainer.status["next_run"] = "2026-12-09T02:00:00+07:00"
    result = await trainer.run("manual")
    assert result["status"] == "error"
    assert trainer.status["next_run"] == "2026-12-09T02:00:00+07:00"


def test_evaluate_ranking_counts_hits_in_top_k():
    catalog = build_catalog(problems(), {})
    cutoff = NOW - timedelta(days=3)
    history = [sub(i, 100, at=cutoff - timedelta(days=1, minutes=i)) for i in range(1, 4)]
    history.append(sub(9, 105, verdict="ACCEPTED", at=cutoff + timedelta(days=1)))
    target = [p.id for p in catalog].index(105)

    def oracle(rows):
        return [1.0 if i == target else 0.0 for i in range(len(rows))]

    result = evaluate_ranking(history, lambda _: catalog, {"model": oracle}, cutoff, NOW)
    assert result["cases"] == 1
    assert result["methods"]["model"] == {"precision": 0.2, "hit_rate": 1.0}
    assert 0 < result["methods"]["random"]["hit_rate"] < 1
    assert result["bootstrap"]["users"] == 1
    assert result["bootstrap"]["diff_vs_popularity"]["model"]["ci95"][0] <= 0.2
    assert result["activity"]["problems_with_submissions"] == 2


def test_evaluate_ranking_rebuilds_problem_stats_at_each_cutoff():
    backend = problems()
    base = build_catalog(backend, {})
    start = NOW - timedelta(days=15)
    history = []
    for user in range(10, 16):
        for i in range(3):
            history.append(sub(user * 10 + i, 100, at=start - timedelta(days=2, minutes=i), user=user))
        solved_at = start + timedelta(days=2 if user < 13 else 8)
        history.append(sub(user * 10 + 5, 103, verdict="ACCEPTED", at=solved_at, user=user))
    catalog_at = training.catalog_until(history, backend, {}, base)
    second = start + timedelta(days=7)
    index = [p.id for p in base].index(103)
    popularity_index = ALL_FEATURES.index("problem_popularity")
    seen = []

    def spy(rows):
        if len(rows) == len(base):
            seen.append(round(rows[index][popularity_index], 4))
        return [0.0] * len(rows)

    evaluate_ranking(history, catalog_at, {"model": spy}, start, NOW)
    pop_start = {p.id: p.popularity for p in catalog_at(start)}[103]
    pop_second = {p.id: p.popularity for p in catalog_at(second)}[103]
    assert pop_second > pop_start
    assert seen[0] == round(pop_start, 4)
    assert round(pop_second, 4) in seen


def test_cutoffs_are_daily_with_full_window():
    start = NOW - timedelta(days=10)
    points = evaluation.cutoffs_between(start, NOW)
    assert points[0] == start
    assert points[-1] == NOW - evaluation.WINDOW
    assert len(points) == 4
    assert evaluation.cutoffs_between(NOW - timedelta(days=3), NOW) == [NOW - timedelta(days=3)]


def test_catalog_until_ignores_future_submissions():
    backend = problems()
    base = build_catalog(backend, {})
    cutoff = NOW - timedelta(days=5)
    history = [sub(1, 104, verdict="ACCEPTED", at=cutoff + timedelta(hours=1), user=3)]
    before = {p.id: p.popularity for p in training.catalog_until(history, backend, {}, base)(cutoff)}
    after = {p.id: p.popularity for p in training.catalog_until(history, backend, {}, base)(NOW)}
    assert before[104] == {p.id: p.popularity for p in base}[104]
    assert after[104] > before[104]


def test_bootstrap_resamples_whole_users():
    per_case = {"model": [1.0, 1.0, 0.0], "popularity": [0.0, 0.0, 0.0]}
    result = evaluation.bootstrap_by_user(per_case, [1, 1, 2], "popularity", rounds=200)
    assert result["users"] == 2
    low, high = result["diff_vs_popularity"]["model"]["ci95"]
    assert low == 0.0 and high == 1.0
    assert result["diff_vs_popularity"]["model"]["diff"] == round(2 / 3, 4)


def test_display_scores_are_model_probabilities():
    assert display_scores([]) == []
    assert display_scores([0.0, 2.0, -2.0]) == [50, 88, 12]


def test_trainer_drops_synthetic_data_when_real_data_is_enough(settings, monkeypatch):
    monkeypatch.setattr(training, "REAL_FOR_NO_SYNTHETIC", 10)
    many = [row for user in range(10, 40) for row in history_for_user(user)]
    backend = RecBackend(many, page_size=10000)
    settings_train = settings.model_copy(update={"rec_min_real_samples": 50})
    with TestClient(create_app(settings_train, backend=backend)) as client:
        result = client.portal.call(client.app.state.rec_trainer.run)
        assert result["status"] == "trained", result
        assert result["synthetic_samples"] == 0


def test_problem_popularity_counts_distinct_solvers():
    catalog = build_catalog(problems(), {})
    subs = [
        sub(1, 100, verdict="ACCEPTED", user=1),
        sub(2, 100, verdict="ACCEPTED", user=1),
        sub(3, 100, verdict="ACCEPTED", user=2),
        sub(4, 101, user=3),
    ]
    popularity = training.problem_popularity(subs, catalog)
    assert popularity[100] == round((2 + 0.5) / 8, 4)
    assert popularity[101] == round(0.5 / 8, 4)


def test_feature_sets():
    assert len(FEATURES) == 18
    assert "co_solve_score" in FEATURES
    assert "problem_query_complexity_score" in FEATURES
    assert not {"student_topic_syntax_error_rate", "student_topic_timeout_rate"} & set(FEATURES)
    assert ALL_FEATURES[: len(FEATURES_V4)] == FEATURES_V4


def test_co_solve_uses_only_past_accepts_of_other_users():
    day = datetime(2026, 12, 1, tzinfo=timezone.utc)
    subs = [
        sub(1, 100, verdict="ACCEPTED", at=day - timedelta(days=3), user=1),
        sub(2, 101, verdict="ACCEPTED", at=day - timedelta(days=2), user=1),
        sub(3, 100, verdict="ACCEPTED", at=day - timedelta(days=3), user=2),
        sub(4, 101, verdict="ACCEPTED", at=day + timedelta(hours=5), user=2),
        sub(5, 100, verdict="ACCEPTED", at=day - timedelta(days=1), user=9),
    ]
    history = CoSolveHistory(subs, [100, 101, 102], NOW)
    morning = day + timedelta(hours=10)
    assert history.score(9, {100}, 101, morning) == round(1 / (2 + 5), 4)
    assert history.score(9, {100}, 101, morning + timedelta(days=1)) == round(2 / (2 + 5), 4)
    assert history.score(1, {100}, 101, morning) == round(0 / (1 + 5), 4)
    assert history.score(9, set(), 101, morning) == 0.0
    assert history.score(9, {100}, 999, morning) == 0.0


def test_bundle_keeps_old_feature_set_and_co_solve(tmp_path):
    import numpy as np
    from sklearn.ensemble import HistGradientBoostingClassifier

    X = np.random.default_rng(0).random((40, len(ALL_FEATURES)))
    y = (X[:, 0] > 0.5).astype(int)
    old = HistGradientBoostingClassifier(max_iter=5).fit(X[:, : len(FEATURES_V4)], y)
    bundle = ModelBundle(old, "v4", "t", features=FEATURES_V4, feature_version=4)
    bundle.save(tmp_path / "old.joblib")
    loaded = ModelBundle.load(tmp_path / "old.joblib")
    assert loaded.features == FEATURES_V4 and loaded.co_solve is None
    assert len(loaded.predict(X.tolist())) == 40
    assert len(loaded.predict([])) == 0

    accepts = first_accepts([sub(1, 100, verdict="ACCEPTED", user=1), sub(2, 101, verdict="ACCEPTED", user=1)])
    index = build_index(accepts, [100, 101], NOW + timedelta(days=1))
    new = HistGradientBoostingClassifier(max_iter=5).fit(X[:, : len(FEATURES)], y)
    ModelBundle(new, "v5", "t", co_solve=index).save(tmp_path / "new.joblib")
    loaded = ModelBundle.load(tmp_path / "new.joblib")
    assert loaded.features == FEATURES
    assert loaded.co_solve.score({100}, 101) == round(1 / 6, 4)
    assert loaded.co_solve.score({100}, 101, {100, 101}) == 0.0


def test_co_solve_reason_after_in_progress():
    row = {name: 0.0 for name in ALL_FEATURES}
    row.update(student_topic_fail_rate=0.2, difficulty_gap=0.0, co_solve_score=0.8)
    assert pedagogical_reason(row)[0] == "Bước tiếp theo trên lộ trình"
    row["is_in_progress"] = 1
    assert pedagogical_reason(row)[0] == "Hoàn thành bài đang làm dở"
