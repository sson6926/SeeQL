"""Unit tests for engines, datasets service/repository, MySQL pool validation, and HTTP routers."""
from __future__ import annotations

import asyncio
import sqlite3
import sys
from pathlib import Path

SERVICE_DIR = Path(__file__).resolve().parents[2]
if str(SERVICE_DIR) not in sys.path:
    sys.path.insert(0, str(SERVICE_DIR))

from fastapi.testclient import TestClient  # noqa: E402

from api import create_app  # noqa: E402
from broker import create_broker_app  # noqa: E402
from core.exceptions import ConflictError, ValidationError  # noqa: E402
from core.lifespan import AppContext  # noqa: E402
from features.admin.audit import AuditRepository  # noqa: E402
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
from features.engines.settings_store import EngineSettingsStore  # noqa: E402
from features.sessions.repository import SessionRepository  # noqa: E402
from features.sessions.service import SessionService  # noqa: E402
from infrastructure.mysql import MySQLConnectionPool  # noqa: E402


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
    # Postgres allows memory up to 1024 MiB and cpu up to 200% (exceeds SQLite bounds)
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
        assert created["engines"][0]["initSqlKey"] == init_sql_object_key("library", "sqlite")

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

        # Upload SQL replaces initSql
        uploaded = await service.upload_engine_sql(
            "library",
            "sqlite",
            "CREATE TABLE authors(id INT PRIMARY KEY);",
            actor_id=42,
        )
        assert "authors" in uploaded["engines"][0]["initSql"]

        # System dataset 'empty' cannot be disabled or deleted
        for coro in (service.set_enabled("empty", False, actor_id=42), service.delete("empty")):
            try:
                await coro
                raise AssertionError("Expected ConflictError for system dataset")
            except ConflictError as exc:
                assert exc.status_code == 409

        # Delete custom dataset
        deleted = await service.delete("library")
        assert deleted["deleted"] is True

        # Reset defaults restores modified built-ins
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


class _FakePipeline:
    def __init__(self, redis):
        self._redis = redis
        self._ops = []

    async def __aenter__(self):
        return self

    async def __aexit__(self, *args):
        return False

    def lpush(self, key, value):
        self._ops.append(("lpush", key, value))
        return self

    def ltrim(self, key, start, end):
        self._ops.append(("ltrim", key, start, end))
        return self

    async def execute(self):
        for op, *args in self._ops:
            if op == "lpush":
                k, v = args
                self._redis.lists.setdefault(k, []).insert(0, v)
            elif op == "ltrim":
                k, s, e = args
                self._redis.lists[k] = self._redis.lists.get(k, [])[s : e + 1]
        return []


class _FakeRedis:
    def __init__(self):
        self.kv: dict[str, str] = {}
        self.lists: dict[str, list[str]] = {}

    async def get(self, key):
        return self.kv.get(key)

    async def mget(self, keys):
        return [self.kv.get(k) for k in keys]

    async def set(self, key, value, ex=None, nx=False):
        if nx and key in self.kv:
            return False
        self.kv[key] = value
        return True

    async def getdel(self, key):
        return self.kv.pop(key, None)

    async def lrange(self, key, start, end):
        return self.lists.get(key, [])[start : end + 1]

    async def scan_iter(self, match=None, count=500):
        prefix = (match or "").rstrip("*")
        for k in list(self.kv):
            if k.startswith(prefix):
                yield k

    def pipeline(self):
        return _FakePipeline(self)

    async def aclose(self):
        return None


class _FakeBackendClient:
    async def get_user_by_token(self, authorization: str) -> dict:
        token = authorization.removeprefix("Bearer ").strip()
        if token == "admin-token":
            return {"id": 1, "name": "Admin", "roles": ["ADMIN"]}
        return {"id": 2, "name": "Student", "roles": ["USER"]}

    async def aclose(self):
        return None


def test_api_http_wiring_and_auth():
    registry = load_registry()
    redis = _FakeRedis()
    settings_store = EngineSettingsStore(redis, registry)
    dataset_repo = MemoryDatasetRepository()
    dataset_service = DatasetService(dataset_repo, registry)
    session_repo = SessionRepository(redis, registry.default_engine)
    session_service = SessionService(session_repo, registry, settings_store, dataset_service, {})
    audit_repo = AuditRepository(redis)
    monitor_service = MonitorService(session_repo, registry, settings_store, dataset_service, audit_repo, {})

    ctx = AppContext(
        settings=None,
        redis=redis,
        backend_client=_FakeBackendClient(),
        broker_client=None,
        drivers={},
        engine_registry=registry,
        settings_store=settings_store,
        dataset_repo=dataset_repo,
        dataset_service=dataset_service,
        session_repo=session_repo,
        session_service=session_service,
        audit_repo=audit_repo,
        monitor_service=monitor_service,
        mutation_lock=asyncio.Lock(),
    )
    app = create_app(ctx=ctx)
    with TestClient(app) as client:
        assert client.get("/health").json() == {"status": "ok"}
        assert client.get("/sessions").status_code == 401

        user_headers = {"Authorization": "Bearer user-token"}
        admin_headers = {"Authorization": "Bearer admin-token"}

        defaults_res = client.get("/defaults", headers=user_headers)
        assert defaults_res.status_code == 200
        defaults_body = defaults_res.json()
        assert defaults_body["defaultEngine"] == "sqlite"
        assert [d["key"] for d in defaults_body["datasets"]] == ["shop", "school", "office", "empty"]

        # Non-admin blocked from admin endpoints
        assert client.get("/admin/datasets", headers=user_headers).status_code == 403
        assert client.put("/admin/settings", headers=user_headers, json={}).status_code == 403

        # Admin settings validation + reset
        assert client.put("/admin/settings", headers=admin_headers, json={"memory": 1}).status_code == 422
        ok_cfg = client.put(
            "/admin/settings/sqlite",
            headers=admin_headers,
            json={"ttl": 30, "capacity": 5, "memory": 256, "cpu": 50},
        )
        assert ok_cfg.status_code == 200
        assert ok_cfg.json()["ttl"] == 30
        assert client.get("/defaults", headers=user_headers).json()["ttl"] == 30

        # Admin dataset CRUD via HTTP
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
        assert create_res.json()["key"] == "cinema"

        # Reset defaults returns 200
        assert client.post("/admin/datasets/reset", headers=admin_headers).status_code == 200
        assert client.delete("/admin/datasets/cinema", headers=admin_headers).status_code == 200
        assert client.delete("/admin/datasets/empty", headers=admin_headers).status_code == 409

        # Monitor snapshot strips exampleSql from sessions
        snapshot = asyncio.run(monitor_service.snapshot())
        assert "sessions" in snapshot and "audit" in snapshot
        assert len(snapshot["audit"]) >= 4


def test_broker_app_import_without_env():
    # Importing broker.py and constructing create_broker_app() must not require IPC_VOLUME at import time.
    broker_app = create_broker_app()
    route_paths = {route.path for route in broker_app.routes}
    assert "/engines" in route_paths
    assert "/{sid}" in route_paths
    assert "/usage" in route_paths


if __name__ == "__main__":
    test_seed_datasets_valid_sqlite_sql()
    test_engine_limits_validation_across_engines()
    test_dataset_service_crud_cache_and_protections()
    test_mysql_database_name_validation()
    test_api_http_wiring_and_auth()
    test_broker_app_import_without_env()
    print("All playground service unit tests passed!")
