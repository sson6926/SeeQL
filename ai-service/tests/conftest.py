from pathlib import Path

import pytest

from app.core.config import Settings
from app.features.chat.repository import ChatRepository
from app.features.conversations.repository import ConversationRepository
from app.features.tools.get_problem import GetProblemTool
from app.features.tools.mock_tools import (
    MockCheckSqlTool,
    MockSchemaTool,
    load_fixtures,
)
from app.features.tools.registry import ToolRegistry
from app.features.tools.run_sql_preview import RunSqlPreviewTool
from app.infrastructure.backend.client import BackendError
from app.infrastructure.database.session import Database

ROOT = Path(__file__).resolve().parents[1]


class FakeBackend:
    async def current_user(self, token):
        if token not in ("alice", "bob"):
            raise BackendError("unauthorized", "Invalid token", 401)
        return token

    async def get_problem(self, slug):
        if slug == "missing":
            raise BackendError("problem_not_found", "Not found", 404)
        return {
            "id": 1,
            "slug": slug,
            "title": "Public problem",
            "schema": "CREATE TABLE orders(id INT)",
            "currentDialect": "MYSQL",
        }

    async def run_sql_preview(self, slug, sql):
        return {"verdict": "ACCEPTED", "output": []}


@pytest.fixture
def backend():
    return FakeBackend()


@pytest.fixture
def settings(tmp_path):
    return Settings(
        _env_file=None,
        database_path=str(tmp_path / "test.db"),
        fixtures_path=str(ROOT / "fixtures/problems.json"),
        llm_api_key="test-only-not-a-real-key",
        llm_model="test-model",
        enable_mock_tools=True,
    )


@pytest.fixture
async def database(settings):
    db = Database(settings.database_path)
    try:
        await db.initialize()
        yield db
    finally:
        await db.close()


@pytest.fixture
def conversations(database):
    return ConversationRepository(database.sessions)


@pytest.fixture
def repo(database):
    return ChatRepository(database.sessions)


@pytest.fixture
def registry(settings, backend):
    problems = load_fixtures(settings.fixtures_path)
    return ToolRegistry(
        [
            GetProblemTool(backend),
            RunSqlPreviewTool(backend),
            MockSchemaTool(problems),
            MockCheckSqlTool(problems),
        ]
    )
