"""Unit tests for migrations, engines, datasets, settings cache, audit, session history, saved queries, and routers."""
from __future__ import annotations

import asyncio
from datetime import datetime
import sqlite3
import sys
from pathlib import Path

SERVICE_DIR = Path(__file__).resolve().parents[2]
if str(SERVICE_DIR) not in sys.path:
    sys.path.insert(0, str(SERVICE_DIR))

from fastapi.testclient import TestClient  # noqa: E402

from api import create_app  # noqa: E402
from broker import create_broker_app  # noqa: E402
from core.constants import MAX_SAVED_QUERIES_PER_USER, SETTINGS_CACHE_TTL_SEC, TICKET_TTL_SEC  # noqa: E402
from core.exceptions import ConflictError, ValidationError  # noqa: E402
from core.lifespan import AppContext  # noqa: E402
from core.locks import UserLockRegistry  # noqa: E402
from features.admin.audit import MemoryAuditRepository  # noqa: E402
from features.admin.monitor import MonitorService  # noqa: E402
from features.datasets.memory import MemoryDatasetRepository  # noqa: E402
from features.datasets.schemas import (  # noqa: E402
    DatasetCreateRequest,
    DatasetEngineInput,
    DatasetUpdateRequest,
    init_sql_object_key,
    load_seed_datasets,
)
from features.datasets.service import DatasetService  # noqa: E402
from features.engines.registry import load_registry  # noqa: E402
from features.engines.settings_store import (  # noqa: E402
    EngineSettingsStore,
    MemoryEngineSettingsRepository,
)
from features.quota.repository import MemoryQuotaRepository  # noqa: E402
from features.quota.service import QuotaService  # noqa: E402
from features.saved_queries.repository import MemorySavedQueryRepository  # noqa: E402
from features.saved_queries.service import SavedQueryService  # noqa: E402
from features.sessions.activity import SessionActivityService  # noqa: E402
from features.sessions.history import (  # noqa: E402
    BestEffortSessionHistory,
    MemorySessionHistoryRepository,
)
from features.sessions.repository import SessionRepository  # noqa: E402
from features.sessions.service import SessionService  # noqa: E402
from infrastructure.migrations import discover_migrations  # noqa: E402
from infrastructure.mysql import MySQLConnectionPool  # noqa: E402


def _assert_iso_utc(value: str | None) -> None:
    assert isinstance(value, str) and value.endswith("Z"), f"Expected ISO-8601 UTC string, got {value!r}"
    datetime.fromisoformat(value.replace("Z", "+00:00"))


def test_migrations_discovery_and_immutable_keys():
    migrations = discover_migrations()
    versions = [m[0] for m in migrations]
    assert versions == ["V001", "V002", "V003", "V004", "V005", "V006"], versions

    # Immutable UUID object keys must never collide for the same dataset+engine
    k1 = init_sql_object_key("shop", "sqlite")
    k2 = init_sql_object_key("shop", "sqlite")
    assert k1 != k2
    assert k1.startswith("playground-datasets/shop/sqlite/") and k1.endswith(".sql")


def test_seed_datasets_valid_sqlite_sql():
    seeds = load_seed_datasets()
    keys = [item["key"] for item in seeds]
    assert keys == ["shop", "school", "office", "empty"]
    for item in seeds:
        sqlite_cfg = item["engines"]["sqlite"]
        con = sqlite3.connect(":memory:")
        con.execute("PRAGMA foreign_keys=ON;")
        if sqlite_cfg["initSql"].strip():
            con.executescript(sqlite_cfg["initSql"])
        if sqlite_cfg["exampleSql"].strip():
            cur = con.execute(sqlite_cfg["exampleSql"])
            rows = cur.fetchall()
            assert len(rows) >= 1, f"Example query returned no rows for {item['key']}"
        con.close()


def test_engine_limits_validation_across_engines():
    registry = load_registry()
    pg = registry.get("postgres", require_enabled=False)
    parsed = pg.validate_limits({"memory": 1024, "cpu": 200, "ttl": 90, "capacity": 8})
    assert parsed.memory == 1024
    assert parsed.cpu == 200

    try:
        pg.validate_limits({"memory": 128})
        raise AssertionError("Expected ValueError for below-min Postgres memory")
    except ValueError:
        pass

    try:
        pg.validate_limits({"memory": True})
        raise AssertionError("Expected ValueError for bool memory")
    except ValueError:
        pass


def test_dataset_service_crud_cache_and_protections():
    registry = load_registry()
    repo = MemoryDatasetRepository()
    service = DatasetService(repo, registry)

    async def scenario():
        public = await service.list_public({"sqlite"})
        assert [d["key"] for d in public] == ["shop", "school", "office", "empty"]
        assert all("engineIds" in d and "engines" not in d for d in public)

        created = await service.create(
            DatasetCreateRequest(
                key="library",
                name="Thư viện",
                description="Sách và phiếu mượn",
                iconKey="database",
                colorKey="warning",
                enabled=True,
                sortOrder=15,
                engines=[
                    DatasetEngineInput(
                        engineId="sqlite",
                        active=True,
                        initSql="CREATE TABLE books(id INTEGER PRIMARY KEY, title TEXT); INSERT INTO books VALUES(1, 'Clean Code');",
                        exampleSql="SELECT * FROM books;",
                    )
                ],
            ),
            actor_id=42,
        )
        assert created["key"] == "library"
        assert created["engines"][0]["initSqlKey"].startswith("playground-datasets/library/sqlite/")
        _assert_iso_utc(created["createdAt"])

        resolved = await service.resolve_for_session("library", "sqlite")
        assert "CREATE TABLE books" in resolved["initSql"]
        assert resolved["exampleSql"] == "SELECT * FROM books;"

        # Unknown engine rejected with ValidationError (422)
        try:
            await service.create(
                DatasetCreateRequest(
                    key="unknown-eng",
                    name="Bad Engine",
                    engines=[DatasetEngineInput(engineId="oracle", active=True)],
                ),
                actor_id=42,
            )
            raise AssertionError("Expected ValidationError for unknown engine")
        except ValidationError as exc:
            assert exc.status_code == 422

        # Duplicate key rejected with ConflictError (409)
        try:
            await service.create(
                DatasetCreateRequest(
                    key="library",
                    name="Dup",
                    engines=[DatasetEngineInput(engineId="sqlite", active=True)],
                ),
                actor_id=42,
            )
            raise AssertionError("Expected ConflictError for duplicate key")
        except ConflictError as exc:
            assert exc.status_code == 409

        # Toggle disabled hides from public list & blocks session creation
        await service.set_enabled("library", False, actor_id=42)
        public_after = await service.list_public({"sqlite"})
        assert "library" not in [d["key"] for d in public_after]
        try:
            await service.resolve_for_session("library", "sqlite")
            raise AssertionError("Expected ValidationError for disabled dataset")
        except ValidationError as exc:
            assert exc.status_code == 422

        # Update keeps existing SQL when initSql is None
        updated = await service.update(
            "library",
            DatasetUpdateRequest(
                name="Thư viện v2",
                description="Cập nhật",
                iconKey="code",
                colorKey="primary",
                enabled=True,
                sortOrder=5,
                engines=[
                    DatasetEngineInput(
                        engineId="sqlite",
                        active=True,
                        initSql=None,
                        exampleSql="SELECT title FROM books;",
                    )
                ],
            ),
            actor_id=42,
        )
        assert updated["name"] == "Thư viện v2"
        assert "CREATE TABLE books" in updated["engines"][0]["initSql"]

        # Upload SQL replaces initSql with a new immutable key
        old_key = updated["engines"][0]["initSqlKey"]
        uploaded = await service.upload_engine_sql(
            "library",
            "sqlite",
            "CREATE TABLE authors(id INT PRIMARY KEY);",
            actor_id=42,
        )
        assert "authors" in uploaded["engines"][0]["initSql"]
        assert uploaded["engines"][0]["initSqlKey"] != old_key

        # System dataset 'empty' cannot be disabled or deleted
        for coro in (service.set_enabled("empty", False, actor_id=42), service.delete("empty")):
            try:
                await coro
                raise AssertionError("Expected ConflictError for system dataset")
            except ConflictError as exc:
                assert exc.status_code == 409

        deleted = await service.delete("library")
        assert deleted["deleted"] is True

        await service.set_enabled("shop", False, actor_id=42)
        reset_items = await service.reset_defaults(actor_id=42)
        shop_after = next(item for item in reset_items if item["key"] == "shop")
        assert shop_after["enabled"] is True

    asyncio.run(scenario())


def test_mysql_database_name_validation():
    try:
        MySQLConnectionPool(
            host="localhost",
            port=3306,
            user="root",
            password="pw",
            database="bad-db;DROP TABLE x",
        )
        raise AssertionError("Expected ValueError for unsafe database name")
    except ValueError:
        pass


class _FakeRedis:
    def __init__(self):
        self.kv: dict[str, str] = {}
        self.hashes: dict[str, dict[str, str]] = {}
        self.ttls: dict[str, int | None] = {}

    async def get(self, key):
        return self.kv.get(key)

    async def mget(self, keys):
        return [self.kv.get(k) for k in keys]

    async def set(self, key, value, ex=None, nx=False):
        if nx and key in self.kv:
            return False
        self.kv[key] = value
        self.ttls[key] = ex
        return True

    async def delete(self, *keys):
        removed = 0
        for key in keys:
            if key in self.kv:
                del self.kv[key]
                self.ttls.pop(key, None)
                removed += 1
            if key in self.hashes:
                del self.hashes[key]
                self.ttls.pop(key, None)
                removed += 1
        return removed

    async def exists(self, key):
        return int(key in self.kv or key in self.hashes)

    async def hset(self, key, mapping=None, **kwargs):
        bucket = self.hashes.setdefault(key, {})
        if mapping:
            for k, v in mapping.items():
                bucket[str(k)] = str(v)
        for k, v in kwargs.items():
            bucket[str(k)] = str(v)
        return len(bucket)

    async def hgetall(self, key):
        return dict(self.hashes.get(key, {}))

    async def getdel(self, key):
        self.ttls.pop(key, None)
        return self.kv.pop(key, None)

    async def incr(self, key):
        val = int(self.kv.get(key, "0")) + 1
        self.kv[key] = str(val)
        return val

    async def expire(self, key, ttl):
        self.ttls[key] = ttl
        return True

    async def eval(self, script, numkeys, key, *args):
        if "del" in script and len(args) == 1:
            if self.kv.get(key) == args[0]:
                del self.kv[key]
                self.ttls.pop(key, None)
                return 1
            return None
        if len(args) >= 2 and self.kv.get(key) == args[0]:
            self.kv[key] = args[1]
            return "OK"
        return None

    async def scan_iter(self, match=None, count=500):
        prefix = (match or "").rstrip("*")
        for k in list(self.kv):
            if k.startswith(prefix):
                yield k

    async def aclose(self):
        return None


class _FakeBackendClient:
    async def get_user_by_token(self, authorization: str) -> dict:
        token = authorization.removeprefix("Bearer ").strip()
        if token == "admin-token":
            return {"id": 1, "name": "Admin", "roles": ["ADMIN"]}
        if token == "other-token":
            return {"id": 3, "name": "Other", "roles": ["USER"]}
        return {"id": 2, "name": "Student", "roles": ["USER"]}

    async def aclose(self):
        return None


def test_api_http_wiring_persistence_and_standardized_json():
    registry = load_registry()
    redis = _FakeRedis()
    settings_repo = MemoryEngineSettingsRepository()
    settings_store = EngineSettingsStore(redis, registry, settings_repo)
    dataset_repo = MemoryDatasetRepository()
    dataset_service = DatasetService(dataset_repo, registry)
    session_repo = SessionRepository(redis, registry.default_engine)
    history_repo = MemorySessionHistoryRepository()
    session_history = BestEffortSessionHistory(history_repo)
    quota_repo = MemoryQuotaRepository(history_repo)
    quota_service = QuotaService(quota_repo, registry)
    activity_service = SessionActivityService(session_repo)
    user_locks = UserLockRegistry()
    session_service = SessionService(
        session_repo,
        registry,
        settings_store,
        dataset_service,
        {},
        history=session_history,
        quota_service=quota_service,
        activity=activity_service,
        user_locks=user_locks,
    )
    audit_repo = MemoryAuditRepository()
    monitor_service = MonitorService(session_repo, registry, settings_store, audit_repo, {})
    saved_query_service = SavedQueryService(MemorySavedQueryRepository(), registry)

    ctx = AppContext(
        settings=None,
        mysql_pool=None,
        migration_runner=None,
        redis=redis,
        backend_client=_FakeBackendClient(),
        broker_client=None,
        drivers={},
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
    app = create_app(ctx=ctx)
    with TestClient(app) as client:
        assert client.get("/health").json() == {"status": "ok"}

        unauth = client.get("/sessions")
        assert unauth.status_code == 401
        assert unauth.json()["code"] == "UNAUTHORIZED"
        assert isinstance(unauth.json()["detail"], str)
        assert "X-Request-ID" in unauth.headers

        user_headers = {"Authorization": "Bearer user-token"}
        other_headers = {"Authorization": "Bearer other-token"}
        admin_headers = {"Authorization": "Bearer admin-token"}

        assert client.get("/sessions", headers=user_headers).json() == {"items": []}

        # Defaults response check
        defaults_res = client.get("/defaults", headers=user_headers)
        assert defaults_res.status_code == 200
        defaults_body = defaults_res.json()
        assert "ttl" not in defaults_body
        assert defaults_body["defaultEngine"] == "sqlite"
        enabled_engine_ids = [e["id"] for e in defaults_body["engines"]]
        assert {"sqlite", "postgres", "mysql"}.issubset(enabled_engine_ids)
        assert defaults_body["engines"][0]["acceptingSessions"] is True
        assert "datasets" not in defaults_body["engines"][0]
        assert "examples" not in defaults_body["engines"][0]
        assert all("engineIds" in d and "engines" not in d for d in defaults_body["datasets"])
        assert all({"sqlite", "postgres", "mysql"}.issubset(d["engineIds"]) for d in defaults_body["datasets"])

        # Settings cache TTL = 60s
        assert redis.ttls.get(settings_store.cache_key("sqlite")) == SETTINGS_CACHE_TTL_SEC

        # Non-admin blocked
        forb = client.get("/admin/datasets", headers=user_headers)
        assert forb.status_code == 403
        assert forb.json()["code"] == "FORBIDDEN"
        assert client.get("/admin/audit", headers=user_headers).status_code == 403
        assert client.get("/admin/history", headers=user_headers).status_code == 403

        # Ticket returns object
        ticket_body = client.post("/admin/ticket", headers=admin_headers).json()
        assert isinstance(ticket_body["ticket"], str) and ticket_body["expiresIn"] == TICKET_TTL_SEC

        # 422 validation errors always have string detail + code
        bad_limits = client.put("/admin/settings", headers=admin_headers, json={"memory": 1})
        assert bad_limits.status_code == 422
        assert bad_limits.json()["code"] == "VALIDATION_ERROR"
        assert isinstance(bad_limits.json()["detail"], str)

        bad_dataset = client.post("/admin/datasets", headers=admin_headers, json={"key": "BAD KEY!", "name": ""})
        assert bad_dataset.status_code == 422
        assert bad_dataset.json()["code"] == "VALIDATION_ERROR"
        assert isinstance(bad_dataset.json()["detail"], str)
        assert isinstance(bad_dataset.json().get("errors"), list)

        # Update settings + pause acceptingSessions -> 503 when user tries to create session
        paused_cfg = client.put(
            "/admin/settings/sqlite",
            headers=admin_headers,
            json={"ttl": 30, "capacity": 5, "memory": 256, "cpu": 50, "acceptingSessions": False},
        )
        assert paused_cfg.status_code == 200
        assert paused_cfg.json()["acceptingSessions"] is False
        blocked_session = client.post(
            "/sessions",
            headers=user_headers,
            json={"name": "Test", "dataset": "shop", "engine": "sqlite"},
        )
        assert blocked_session.status_code == 503
        assert blocked_session.json()["code"] == "SERVICE_UNAVAILABLE"

        # Re-enable acceptingSessions
        ok_cfg = client.put(
            "/admin/settings/sqlite",
            headers=admin_headers,
            json={"acceptingSessions": True},
        )
        assert ok_cfg.status_code == 200
        assert ok_cfg.json()["ttl"] == 30
        assert ok_cfg.json()["acceptingSessions"] is True

        # Admin dataset CRUD: initSqlKey hidden, ISO timestamps, DELETE 204
        create_res = client.post(
            "/admin/datasets",
            headers=admin_headers,
            json={
                "key": "cinema",
                "name": "Rạp phim",
                "description": "Phim và vé",
                "iconKey": "analytics",
                "colorKey": "primary",
                "enabled": True,
                "sortOrder": 10,
                "engines": [{"engineId": "sqlite", "active": True, "initSql": "CREATE TABLE m(id INT);", "exampleSql": "SELECT * FROM m;"}],
            },
        )
        assert create_res.status_code == 201
        assert "initSqlKey" not in create_res.json()["engines"][0]
        _assert_iso_utc(create_res.json()["createdAt"])

        assert client.post("/admin/datasets/reset", headers=admin_headers).status_code == 200
        assert client.delete("/admin/datasets/cinema", headers=admin_headers).status_code == 204
        assert client.delete("/admin/datasets/empty", headers=admin_headers).status_code == 409

        # Audit log REST pagination & filter + before/after diff on settings
        audit_all = client.get("/admin/audit?page=1&size=10", headers=admin_headers)
        assert audit_all.status_code == 200
        audit_body = audit_all.json()
        assert audit_body["total"] >= 5
        assert len(audit_body["items"]) == audit_body["total"]
        for entry in audit_body["items"]:
            _assert_iso_utc(entry["createdAt"])
            assert entry["requestId"] is not None

        audit_settings = client.get("/admin/audit?action=settings", headers=admin_headers).json()
        assert audit_settings["total"] == 2
        assert "before" in audit_settings["items"][0]["details"]
        assert "after" in audit_settings["items"][0]["details"]

        # Slim AdminMonitorSnapshot: carries latestAuditId, omits audit array and datasets array
        snapshot = asyncio.run(monitor_service.snapshot())
        assert "audit" not in snapshot
        assert "datasets" not in snapshot
        assert "settings" not in snapshot
        assert "engineSettings" not in snapshot
        assert snapshot["latestAuditId"] == audit_body["items"][0]["id"]
        _assert_iso_utc(snapshot["serverTime"])

        # Session history + Redis query counter + reconciler
        async def test_history_and_reconciler():
            await session_history.record_created(
                sid="a" * 32,
                user_id=2,
                user_name="Student",
                session_name="Lab 1",
                engine_id="sqlite",
                dataset_key="shop",
                limits={"ttl": 30, "capacity": 5, "memory": 256, "cpu": 50},
            )
            await session_history.record_ready("a" * 32, expires_at=1800000000.0)
            await session_repo.increment_query_count("a" * 32)
            await session_repo.increment_query_count("a" * 32)
            # Reconcile when session is no longer in Redis
            reconciled = await session_history.reconcile_stale(set(), session_repo.pop_query_count)
            assert reconciled == 1

        asyncio.run(test_history_and_reconciler())
        hist_res = client.get("/admin/history?status=ENDED", headers=admin_headers)
        assert hist_res.status_code == 200
        hist_item = hist_res.json()["items"][0]
        assert hist_item["id"] == "a" * 32
        assert hist_item["endReason"] == "EXPIRED"
        assert hist_item["queryCount"] == 2
        assert "capacity" not in hist_item["limits"]

        # Saved queries CRUD + ownership isolation + 50/user quota
        sq_create = client.post(
            "/saved-queries",
            headers=user_headers,
            json={
                "title": "Top orders",
                "description": "Doanh thu",
                "engineId": "sqlite",
                "datasetKey": "shop",
                "sqlContent": "SELECT * FROM orders;",
                "isPinned": True,
            },
        )
        assert sq_create.status_code == 201
        sq_id = sq_create.json()["id"]
        _assert_iso_utc(sq_create.json()["createdAt"])

        sq_list = client.get("/saved-queries", headers=user_headers).json()
        assert sq_list["total"] == 1 and sq_list["limit"] == MAX_SAVED_QUERIES_PER_USER

        # Other user cannot see, update, or delete user 2's saved query
        assert client.get("/saved-queries", headers=other_headers).json()["total"] == 0
        assert client.delete(f"/saved-queries/{sq_id}", headers=other_headers).status_code == 404

        sq_update = client.put(
            f"/saved-queries/{sq_id}",
            headers=user_headers,
            json={
                "title": "Top orders v2",
                "description": "Updated",
                "engineId": "sqlite",
                "datasetKey": "shop",
                "sqlContent": "SELECT id FROM orders;",
                "isPinned": False,
            },
        )
        assert sq_update.status_code == 200
        assert sq_update.json()["title"] == "Top orders v2"
        assert client.delete(f"/saved-queries/{sq_id}", headers=user_headers).status_code == 204

        # Quota 50/user enforced
        for idx in range(MAX_SAVED_QUERIES_PER_USER):
            res = client.post(
                "/saved-queries",
                headers=other_headers,
                json={"title": f"Q{idx}", "sqlContent": f"SELECT {idx};"},
            )
            assert res.status_code == 201
        overflow = client.post(
            "/saved-queries",
            headers=other_headers,
            json={"title": "Overflow", "sqlContent": "SELECT 999;"},
        )
        assert overflow.status_code == 409
        assert overflow.json()["code"] == "CONFLICT"


def test_broker_app_import_without_env():
    broker_app = create_broker_app()
    route_paths = {route.path for route in broker_app.routes}
    assert "/engines" in route_paths
    assert "/{sid}" in route_paths
    assert "/usage" in route_paths


if __name__ == "__main__":
    test_migrations_discovery_and_immutable_keys()
    test_seed_datasets_valid_sqlite_sql()
    test_engine_limits_validation_across_engines()
    test_dataset_service_crud_cache_and_protections()
    test_mysql_database_name_validation()
    test_api_http_wiring_persistence_and_standardized_json()
    test_broker_app_import_without_env()
    print("All playground service unit tests passed!")
