from pathlib import Path
import pytest
from app.core.config import Settings
from app.features.conversations.repository import Repository
from app.features.tools.registry import ToolRegistry

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture
def settings(tmp_path):
    return Settings(_env_file=None, database_path=str(tmp_path/"test.db"), fixtures_path=str(ROOT/"fixtures/problems.json"),
                    llm_api_key="test-only-not-a-real-key", llm_model="test-model")


@pytest.fixture
def repo(settings):
    repo = Repository(settings.database_path)
    repo.initialize()
    return repo


@pytest.fixture
def registry(settings):
    return ToolRegistry(settings.fixtures_path)
