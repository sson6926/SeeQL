"""Unit tests for monthly usage quota, fail-closed hard mode, settlement, locks, and activity auto-stop."""
from __future__ import annotations

import asyncio
import json
import sys
import time
from pathlib import Path

SERVICE_DIR = Path(__file__).resolve().parents[2]
if str(SERVICE_DIR) not in sys.path:
    sys.path.insert(0, str(SERVICE_DIR))

from fastapi.testclient import TestClient  # noqa: E402

from api import create_app  # noqa: E402
from core.constants import ACTIVITY_HASH_TTL_BUFFER_SEC  # noqa: E402
from core.exceptions import ConflictError, QuotaExceededError, ServiceUnavailableError  # noqa: E402
from core.lifespan import AppContext, run_reconciler_tick  # noqa: E402
from core.locks import UserLockRegistry  # noqa: E402
from features.admin.audit import MemoryAuditRepository  # noqa: E402
from features.admin.monitor import MonitorService  # noqa: E402
from features.datasets.memory import MemoryDatasetRepository  # noqa: E402
from features.datasets.service import DatasetService  # noqa: E402
from features.engines.registry import load_registry  # noqa: E402
from features.engines.settings_store import (  # noqa: E402
    EngineSettingsStore,
    MemoryEngineSettingsRepository,
)
from features.quota.repository import (  # noqa: E402
    MemoryQuotaRepository,
    compute_entitled_sec,
    period_and_reset_for,
)
from features.quota.schemas import QuotaPolicyUpdateRequest  # noqa: E402
from features.quota.service import QuotaService  # noqa: E402
from features.saved_queries.repository import MemorySavedQueryRepository  # noqa: E402
from features.saved_queries.service import SavedQueryService  # noqa: E402
from features.sessions.activity import SessionActivityService  # noqa: E402
from features.sessions.history import (  # noqa: E402
    BestEffortSessionHistory,
    MemorySessionHistoryRepository,
)
from features.sessions.repository import SessionRepository  # noqa: E402
from features.sessions.schemas import CreateSessionRequest  # noqa: E402
from features.sessions.service import SessionService  # noqa: E402
from tests.unit.test_datasets import _FakeBackendClient, _FakeRedis  # noqa: E402


class _FakeDriver:
    def __init__(self) -> None:
        self.provisioned: list[tuple[str, dict]] = []
        self.destroyed: list[str] = []
        self.extended: list[tuple[str, float]] = []

    async def provision(self, sid: str, engine_id: str, dataset: str, limits: dict, *, init_sql: str | None = None):
        self.provisioned.append((sid, dict(limits)))
        return {"id": sid}

    async def destroy(self, sid: str):
        self.destroyed.append(sid)

    async def single(self, sid: str, action: str, **kwargs):
        if action == "schema":
            ttl_min = 60
            for psid, limits in self.provisioned:
                if psid == sid:
                    ttl_min = int(limits.get("ttl", 60))
            return {"expiresAt": time.time() + ttl_min * 60}
        if action == "extend":
            target = float(kwargs["until"])
            self.extended.append((sid, target))
            return {"expiresAt": target}
        return {}

    async def usage(self):
        return {}


class _FailingQuotaRepository(MemoryQuotaRepository):
    def __init__(self, history_repo: MemorySessionHistoryRepository, *, fail_reads: bool = True):
        super().__init__(history_repo)
        self.fail_reads = fail_reads

    async def get_user_monthly(self, user_id: int, period_ym: str):
        if self.fail_reads:
            raise RuntimeError("MySQL connection lost")
        return await super().get_user_monthly(user_id, period_ym)


class _FailingHistoryRepository(MemorySessionHistoryRepository):
    async def insert_created(self, **kwargs):
        raise RuntimeError("MySQL write failed")


def _build_stack(*, quota_repo=None, history_repo=None):
    registry = load_registry()
    redis = _FakeRedis()
    settings_store = EngineSettingsStore(redis, registry, MemoryEngineSettingsRepository())
    dataset_repo = MemoryDatasetRepository()
    dataset_service = DatasetService(dataset_repo, registry)
    session_repo = SessionRepository(redis, registry.default_engine)
    history_repo = history_repo or MemorySessionHistoryRepository()
    session_history = BestEffortSessionHistory(history_repo)
    quota_repo = quota_repo or MemoryQuotaRepository(history_repo)
    quota_service = QuotaService(quota_repo, registry)
    activity_service = SessionActivityService(session_repo)
    user_locks = UserLockRegistry()
    fake_driver = _FakeDriver()
    drivers = {"container": fake_driver}
    session_service = SessionService(
        session_repo,
        registry,
        settings_store,
        dataset_service,
        drivers,
        history=session_history,
        quota_service=quota_service,
        activity=activity_service,
        user_locks=user_locks,
    )
    audit_repo = MemoryAuditRepository()
    monitor_service = MonitorService(session_repo, registry, settings_store, audit_repo, drivers)
    saved_query_service = SavedQueryService(MemorySavedQueryRepository(), registry)

    ctx = AppContext(
        settings=None,
        mysql_pool=None,
        migration_runner=None,
        redis=redis,
        backend_client=_FakeBackendClient(),
        broker_client=None,
        drivers=drivers,
        engine_registry=registry,
        settings_store=settings_store,
        dataset_repo=dataset_repo,
        dataset_service=dataset_service,
        session_repo=session_repo,
        session_history=session_history,
        session_service=session_service,
        audit_repo=audit_repo,
        monitor_service=monitor_service,
        saved_query_service=saved_query_service,
        mutation_lock=asyncio.Lock(),
        quota_repo=quota_repo,
        quota_service=quota_service,
        activity_service=activity_service,
        user_locks=user_locks,
    )
    return ctx, fake_driver


def test_period_reset_and_entitled_duration_math():
    # 2026-12-31 17:30:00Z is 2027-01-01 00:30:00 +07:00
    ts = 1798738200.0
    period, reset_iso = period_and_reset_for(ts, "Asia/Ho_Chi_Minh")
    assert period == "2027-01", period
    # 2027-02-01 00:00:00 +07:00 = 2027-01-31 17:00:00Z
    assert reset_iso == "2027-01-31T17:00:00.000Z", reset_iso

    # Entitled duration caps at expires_at even if reconciler runs late
    assert compute_entitled_sec(1000.0, 5000.0, 4600.0) == 3600
    # Early deletion charges only actual elapsed time
    assert compute_entitled_sec(1000.0, 1900.0, 4600.0) == 900
    # FAILED / never-ready session charges 0
    assert compute_entitled_sec(None, 5000.0, 4600.0) == 0


def test_hard_mode_ttl_cap_block_and_exempt_roles():
    async def scenario():
        ctx, _ = _build_stack()
        await ctx.quota_service.update_policy(
            QuotaPolicyUpdateRequest(
                enabled=True,
                enforcementMode="hard",
                defaultMonthlyLimitSec=3600,  # 60 minutes
                minSessionSec=300,
            ),
            actor_id=1,
        )

        now = time.time()
        period_ym, _ = period_and_reset_for(now, "Asia/Ho_Chi_Minh")
        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        teacher = {"id": 10, "name": "Teacher", "roles": ["TEACHER"]}
        student_key = ctx.session_repo.user_key(2)
        teacher_key = ctx.session_repo.user_key(10)

        # User has 25 minutes left -> engine default 60m gets capped to 25m
        await ctx.quota_repo.set_user_monthly_for_test(2, period_ym, used_sec=35 * 60)
        item, _ = await ctx.session_service.create_session(
            CreateSessionRequest(name="Capped", dataset="shop", engine="sqlite"),
            student_key,
            student,
        )
        assert item["limits"]["ttl"] == 25, item["limits"]
        await ctx.session_repo.delete_if_match(student_key, item)

        # User has 4 minutes left (< minSessionSec 5m) -> 429 QUOTA_EXCEEDED
        await ctx.quota_repo.set_user_monthly_for_test(2, period_ym, used_sec=56 * 60)
        try:
            await ctx.session_service.create_session(
                CreateSessionRequest(name="Blocked", dataset="shop", engine="sqlite"),
                student_key,
                student,
            )
            raise AssertionError("Expected QuotaExceededError")
        except QuotaExceededError as exc:
            assert exc.status_code == 429
            assert exc.error_code == "QUOTA_EXCEEDED"
            assert exc.details["remainingSec"] == 4 * 60
            assert exc.details["resetAt"].endswith("Z")

        # Teacher is exempt -> gets full 60m even if used_sec > limit
        await ctx.quota_repo.set_user_monthly_for_test(10, period_ym, used_sec=99999)
        t_item, _ = await ctx.session_service.create_session(
            CreateSessionRequest(name="Teacher Lab", dataset="shop", engine="sqlite"),
            teacher_key,
            teacher,
        )
        assert t_item["limits"]["ttl"] == 60

    asyncio.run(scenario())


def test_hard_mode_fail_closed_vs_soft_mode_fail_open():
    async def scenario():
        history_repo = MemorySessionHistoryRepository()
        failing_quota = _FailingQuotaRepository(history_repo, fail_reads=True)
        ctx, _ = _build_stack(quota_repo=failing_quota, history_repo=history_repo)
        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        key = ctx.session_repo.user_key(2)

        # Soft mode -> DB read error fails open
        item, _ = await ctx.session_service.create_session(
            CreateSessionRequest(name="Soft OK", dataset="shop", engine="sqlite"),
            key,
            student,
        )
        assert item["status"] == "PROVISIONING"
        await ctx.session_repo.delete_if_match(key, item)

        # Switch to hard mode -> DB read error MUST raise 503 (never fail open to used=0)
        failing_quota.fail_reads = False
        await ctx.quota_service.update_policy(
            QuotaPolicyUpdateRequest(enforcementMode="hard"),
            actor_id=1,
        )
        failing_quota.fail_reads = True
        try:
            await ctx.session_service.create_session(
                CreateSessionRequest(name="Hard 503", dataset="shop", engine="sqlite"),
                key,
                student,
            )
            raise AssertionError("Expected ServiceUnavailableError in hard mode")
        except ServiceUnavailableError as exc:
            assert exc.status_code == 503
        assert await ctx.session_repo.get_current(key) is None

        # Hard mode history insert_created failure -> 503 AND cleans up Redis reservation
        failing_hist = _FailingHistoryRepository()
        ctx2, _ = _build_stack(history_repo=failing_hist)
        await ctx2.quota_service.update_policy(
            QuotaPolicyUpdateRequest(enforcementMode="hard"),
            actor_id=1,
        )
        try:
            await ctx2.session_service.create_session(
                CreateSessionRequest(name="Hist Fail", dataset="shop", engine="sqlite"),
                key,
                student,
            )
            raise AssertionError("Expected ServiceUnavailableError when insert_created fails in hard mode")
        except ServiceUnavailableError as exc:
            assert exc.status_code == 503
        assert await ctx2.session_repo.get_current(key) is None

    asyncio.run(scenario())


def test_idempotent_settlement_on_demand_expiry_and_recovery():
    async def scenario():
        ctx, _ = _build_stack()
        await ctx.quota_service.update_policy(
            QuotaPolicyUpdateRequest(
                enforcementMode="hard",
                defaultMonthlyLimitSec=3600,
            ),
            actor_id=1,
        )
        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        key = ctx.session_repo.user_key(2)
        now = time.time()
        period_ym, _ = period_and_reset_for(now, "Asia/Ho_Chi_Minh")

        # Simulate expired session A: Redis key already gone, history still READY (reconciler hasn't run yet)
        sid_a = "1" * 32
        await ctx.session_history.record_created(
            sid=sid_a,
            user_id=2,
            user_name="Student",
            session_name="Expired A",
            engine_id="sqlite",
            dataset_key="shop",
            limits={"ttl": 40, "memory": 128, "cpu": 25},
        )
        ctx.session_history.repo._items[sid_a]["status"] = "READY"
        ctx.session_history.repo._items[sid_a]["ready_at"] = now - 2500
        ctx.session_history.repo._items[sid_a]["expires_at"] = now - 100  # 2400s (40m) entitled

        # GET /quota is read-only: reflects unsettled 2400s without writing billed_at
        q_before = await ctx.session_service.get_user_quota(key, student)
        assert q_before.usedSec == 2400, q_before
        assert q_before.remainingSec == 1200
        assert ctx.session_history.repo._items[sid_a]["billed_at"] is None

        # POST /sessions runs on-demand settlement FIRST -> settles 2400s -> caps new session to 20m!
        item_b, _ = await ctx.session_service.create_session(
            CreateSessionRequest(name="Session B", dataset="shop", engine="sqlite"),
            key,
            student,
        )
        assert item_b["limits"]["ttl"] == 20, item_b["limits"]
        assert ctx.session_history.repo._items[sid_a]["billed_at"] is not None
        monthly = await ctx.quota_repo.get_user_monthly(2, period_ym)
        assert monthly["usedSec"] == 2400

        # Calling settle_session again on sid_a is strictly idempotent (no double-charge)
        settled_again = await ctx.quota_service.settle_session(
            sid=sid_a,
            user_id=2,
            end_reason="EXPIRED",
            ended_at=now,
            ready_at=now - 2500,
            expires_at=now - 100,
        )
        assert settled_again is False
        assert (await ctx.quota_repo.get_user_monthly(2, period_ym))["usedSec"] == 2400

        # Simulate crash between record_ended and settle for sid_c -> reconciler recovers it
        sid_c = "2" * 32
        await ctx.session_history.record_created(
            sid=sid_c,
            user_id=2,
            user_name="Student",
            session_name="Crash C",
            engine_id="sqlite",
            dataset_key="shop",
            limits={"ttl": 10, "memory": 128, "cpu": 25},
        )
        ctx.session_history.repo._items[sid_c]["status"] = "ENDED"
        ctx.session_history.repo._items[sid_c]["end_reason"] = "USER_DELETED"
        ctx.session_history.repo._items[sid_c]["ready_at"] = now - 700
        ctx.session_history.repo._items[sid_c]["ended_at"] = now - 100  # 600s
        ctx.session_history.repo._items[sid_c]["expires_at"] = now + 500
        recovered = await ctx.quota_service.recover_unsettled_ended()
        assert recovered == 1
        assert (await ctx.quota_repo.get_user_monthly(2, period_ym))["usedSec"] == 3000

    asyncio.run(scenario())


def test_activity_hash_isolation_ttl_restart_and_auto_stop():
    async def scenario():
        ctx, fake_driver = _build_stack()
        await ctx.quota_service.update_policy(
            QuotaPolicyUpdateRequest(
                idleTimeoutSec=900,
                disconnectGraceSec=300,
            ),
            actor_id=1,
        )
        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        key = ctx.session_repo.user_key(2)

        item, init_sql = await ctx.session_service.create_session(
            CreateSessionRequest(name="Live Lab", dataset="shop", engine="sqlite"),
            key,
            student,
        )
        await ctx.session_service.provision(key, item, init_sql)
        sid = item["id"]

        # Verify session JSON in Redis is untouched when activity hash updates (CAS-safe!)
        raw_session_before = await ctx.redis.get(key)
        act_key = ctx.session_repo.activity_key(sid)
        assert ctx.redis.ttls[act_key] >= 3590 + ACTIVITY_HASH_TTL_BUFFER_SEC

        await ctx.activity_service.on_ws_connect(sid, now=time.time())
        await ctx.activity_service.touch_activity(sid, now=time.time())
        assert await ctx.redis.get(key) == raw_session_before

        # Extend session succeeds via CAS AND refreshes activity hash TTL
        old_act_ttl = ctx.redis.ttls[act_key]
        await ctx.session_service.extend_session(2, sid)
        assert ctx.redis.ttls[act_key] > old_act_ttl

        # Executing query protects against idle timeout
        t_base = time.time()
        await ctx.activity_service.on_exec_start(sid, now=t_base)
        stats_busy = await run_reconciler_tick(ctx, now=t_base + 1000)
        assert stats_busy["idle"] == 0
        assert await ctx.session_repo.get_current(key) is not None

        # Finish execution -> advance 901s -> reconciler stops session as IDLE_TIMEOUT
        await ctx.activity_service.on_exec_end(sid, now=t_base)
        stats_idle = await run_reconciler_tick(ctx, now=t_base + 901)
        assert stats_idle["idle"] == 1
        assert await ctx.session_repo.get_current(key) is None
        assert sid in fake_driver.destroyed
        assert act_key not in ctx.redis.hashes
        assert ctx.session_history.repo._items[sid]["end_reason"] == "IDLE_TIMEOUT"

        # Restart simulation: create session 2, connect WS, clear in-memory counters to simulate restart
        item2, init_sql2 = await ctx.session_service.create_session(
            CreateSessionRequest(name="Restart Lab", dataset="shop", engine="sqlite"),
            key,
            student,
        )
        await ctx.session_service.provision(key, item2, init_sql2)
        sid2 = item2["id"]
        t0 = time.time()
        await ctx.activity_service.on_ws_connect(sid2, now=t0)
        # Simulate process restart: wipe in-memory runtime counters while Redis has lastDisconnectedAt=""
        ctx.activity_service._runtime.clear()

        # Tick 1 initializes disconnect grace from t0 + 10 (does NOT kill immediately)
        stats_t1 = await run_reconciler_tick(ctx, now=t0 + 10)
        assert stats_t1["disconnected"] == 0
        assert await ctx.session_repo.get_current(key) is not None

        # Tick 2 after 301s grace -> stops with DISCONNECTED_TIMEOUT
        stats_t2 = await run_reconciler_tick(ctx, now=t0 + 311)
        assert stats_t2["disconnected"] == 1
        assert await ctx.session_repo.get_current(key) is None
        assert ctx.session_history.repo._items[sid2]["end_reason"] == "DISCONNECTED_TIMEOUT"

    asyncio.run(scenario())


def test_per_user_concurrency_and_http_quota_endpoints():
    ctx, _ = _build_stack()
    app = create_app(ctx=ctx)

    async def concurrent_create():
        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        key = ctx.session_repo.user_key(2)
        req = CreateSessionRequest(name="Race", dataset="shop", engine="sqlite")
        results = await asyncio.gather(
            ctx.session_service.create_session(req, key, student),
            ctx.session_service.create_session(req, key, student),
            return_exceptions=True,
        )
        successes = [r for r in results if not isinstance(r, Exception)]
        conflicts = [r for r in results if isinstance(r, ConflictError)]
        assert len(successes) == 1 and len(conflicts) == 1, results
        await ctx.session_repo.delete_if_match(key, successes[0][0])

    asyncio.run(concurrent_create())

    with TestClient(app) as client:
        user_headers = {"Authorization": "Bearer user-token"}
        admin_headers = {"Authorization": "Bearer admin-token"}

        # GET /quota and GET /defaults include quota payload
        q_res = client.get("/quota", headers=user_headers)
        assert q_res.status_code == 200
        q_body = q_res.json()
        assert q_body["enabled"] is True
        assert q_body["enforcementMode"] == "soft"
        assert q_body["limitSec"] == 43200
        assert q_body["unlimited"] is False

        d_res = client.get("/defaults", headers=user_headers)
        assert d_res.status_code == 200
        assert d_res.json()["quota"]["periodYm"] == q_body["periodYm"]

        # Admin is exempt by default
        admin_q = client.get("/quota", headers=admin_headers).json()
        assert admin_q["unlimited"] is True
        assert admin_q["exemptReason"] == "role:admin"

        # Non-admin blocked from /admin/quota/policy
        assert client.get("/admin/quota/policy", headers=user_headers).status_code == 403
        assert client.put("/admin/quota/policy", headers=user_headers, json={"enforcementMode": "hard"}).status_code == 403

        # Admin policy GET/PUT + validation + audit log
        pol_get = client.get("/admin/quota/policy", headers=admin_headers)
        assert pol_get.status_code == 200
        assert pol_get.json()["defaultMonthlyLimitSec"] == 43200

        bad_pol = client.put(
            "/admin/quota/policy",
            headers=admin_headers,
            json={"minSessionSec": 60},
        )
        assert bad_pol.status_code == 422

        upd_pol = client.put(
            "/admin/quota/policy",
            headers=admin_headers,
            json={
                "enforcementMode": "hard",
                "defaultMonthlyLimitSec": 10 * 3600,
                "idleTimeoutSec": 600,
                "disconnectGraceSec": 180,
                "exemptRoles": ["admin", "teacher"],
            },
        )
        assert upd_pol.status_code == 200
        assert upd_pol.json()["enforcementMode"] == "hard"
        assert upd_pol.json()["defaultMonthlyLimitSec"] == 36000

        audit_res = client.get("/admin/audit?action=quota_policy", headers=admin_headers)
        assert audit_res.status_code == 200
        assert audit_res.json()["total"] == 1
        assert audit_res.json()["items"][0]["details"]["after"]["enforcementMode"] == "hard"


def test_user_usage_summary_and_scoped_history():
    ctx, _ = _build_stack()
    app = create_app(ctx=ctx)

    async def seed():
        now = time.time()
        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        admin = {"id": 1, "name": "Admin", "roles": ["ADMIN"]}
        student_key = ctx.session_repo.user_key(2)
        admin_key = ctx.session_repo.user_key(1)

        # Create + provision + settle a completed SQLite session for user 2
        s1, init_sql1 = await ctx.session_service.create_session(
            CreateSessionRequest(name="Shop Practice", dataset="shop", engine="sqlite"),
            student_key,
            student,
        )
        await ctx.session_service.provision(student_key, s1, init_sql1)
        sid1 = s1["id"]
        ctx.session_history.repo._items[sid1]["ready_at"] = now - 1800
        await ctx.session_repo.increment_query_count(sid1)
        await ctx.session_repo.increment_query_count(sid1)
        await ctx.session_service.remove_session(student_key, sid1, user_id=2)

        # Create another user's session (admin, id=1) to verify strict user isolation
        a1, init_sqla = await ctx.session_service.create_session(
            CreateSessionRequest(name="Admin Secret Lab", dataset="shop", engine="sqlite"),
            admin_key,
            admin,
        )
        await ctx.session_service.provision(admin_key, a1, init_sqla)

        # Create an active session for user 2 with live query count
        s2, init_sql2 = await ctx.session_service.create_session(
            CreateSessionRequest(name="Active Lab", dataset="shop", engine="sqlite"),
            student_key,
            student,
        )
        await ctx.session_service.provision(student_key, s2, init_sql2)
        sid2 = s2["id"]
        ctx.session_history.repo._items[sid2]["ready_at"] = now - 600
        await ctx.session_repo.increment_query_count(sid2)
        await ctx.session_repo.increment_query_count(sid2)
        await ctx.session_repo.increment_query_count(sid2)

    asyncio.run(seed())

    with TestClient(app) as client:
        user_headers = {"Authorization": "Bearer user-token"}

        usage_res = client.get("/usage?months=6", headers=user_headers)
        assert usage_res.status_code == 200, usage_res.text
        usage = usage_res.json()
        assert len(usage["monthlyTrend"]) == 6
        assert usage["currentMonth"]["sessionCount"] == 2, usage["currentMonth"]
        assert usage["currentMonth"]["queryCount"] == 5, usage["currentMonth"]
        assert usage["currentMonth"]["billedSec"] >= 2390, usage["currentMonth"]
        assert usage["currentMonth"]["billedSec"] == usage["quota"]["usedSec"]
        assert usage["allTime"]["sessionCount"] == 2
        assert usage["allTime"]["queryCount"] == 5
        assert len(usage["engineBreakdown"]) == 1
        assert usage["engineBreakdown"][0]["engineId"] == "sqlite"
        assert usage["engineBreakdown"][0]["sessionCount"] == 2
        assert usage["engineBreakdown"][0]["queryCount"] == 5

        hist_res = client.get("/usage/history?page=1&size=10", headers=user_headers)
        assert hist_res.status_code == 200, hist_res.text
        hist = hist_res.json()
        assert hist["total"] == 2, hist
        names = {item["sessionName"] for item in hist["items"]}
        assert names == {"Shop Practice", "Active Lab"}, names
        assert "Admin Secret Lab" not in names
        active_row = next(item for item in hist["items"] if item["sessionName"] == "Active Lab")
        assert active_row["status"] == "READY"
        assert active_row["queryCount"] == 3

        ended_only = client.get("/usage/history?status=ENDED", headers=user_headers).json()
        assert ended_only["total"] == 1
        assert ended_only["items"][0]["sessionName"] == "Shop Practice"
        assert ended_only["items"][0]["queryCount"] == 2


def test_provision_fails_fast_on_startup_error():
    async def scenario():
        ctx, fake_driver = _build_stack()

        async def failing_single(sid: str, action: str, **kwargs):
            raise FileNotFoundError("db.sock not created")

        fake_driver.single = failing_single
        fake_driver.read_startup_error = lambda sid: {
            "code": "OperationalError",
            "message": "MySQL error 1142: ANY command denied to user 'playground'@'localhost' for table 'actor'",
        }

        student = {"id": 2, "name": "Student", "roles": ["USER"]}
        key = ctx.session_repo.user_key(2)
        item, init_sql = await ctx.session_service.create_session(
            CreateSessionRequest(name="Broken SQL", dataset="shop", engine="sqlite"),
            key,
            student,
        )
        t0 = time.monotonic()
        await ctx.session_service.provision(key, item, init_sql)
        elapsed = time.monotonic() - t0
        assert elapsed < 2.0, f"Expected fail-fast, took {elapsed:.2f}s"

        current = await ctx.session_repo.get_current(key)
        assert current is not None and current["status"] == "FAILED"
        assert "1142" in (current.get("failureMessage") or "")

        hist_row = ctx.session_history.repo._items[item["id"]]
        assert hist_row["status"] == "FAILED"
        assert hist_row["failure_code"] == "OperationalError"
        assert "1142" in (hist_row["failure_message"] or "")

    asyncio.run(scenario())


if __name__ == "__main__":
    test_period_reset_and_entitled_duration_math()
    test_hard_mode_ttl_cap_block_and_exempt_roles()
    test_hard_mode_fail_closed_vs_soft_mode_fail_open()
    test_idempotent_settlement_on_demand_expiry_and_recovery()
    test_activity_hash_isolation_ttl_restart_and_auto_stop()
    test_per_user_concurrency_and_http_quota_endpoints()
    test_user_usage_summary_and_scoped_history()
    test_provision_fails_fast_on_startup_error()
    print("All playground quota unit tests passed!")
