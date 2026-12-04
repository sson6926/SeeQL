import httpx
import pytest
from fastapi.testclient import TestClient

from app.infrastructure.llm.types import Finished, TextDelta
from app.main import create_app


class RecordingLLM:
    def __init__(self):
        self.calls = []

    def is_configured(self):
        return True

    async def stream(self, messages, tools, model_config=None):
        self.calls.append({"messages": messages, "model_config": model_config})
        yield TextDelta("ok")
        yield Finished("stop")


def test_models_auth_and_crud(settings, backend):
    with TestClient(create_app(settings, backend=backend)) as client:
        alice = {"Authorization": "Bearer alice"}
        admin = {"Authorization": "Bearer admin"}

        assert client.get("/models").status_code == 401
        assert client.get("/admin/models").status_code == 401
        assert client.get("/admin/models", headers=alice).status_code == 403
        assert (
            client.post(
                "/admin/models",
                headers=alice,
                json={
                    "name": "M1",
                    "model_id": "gpt-4o-mini",
                    "base_url": "https://api.openai.com/v1",
                    "api_key": "sk-test-1",
                },
            ).status_code
            == 403
        )

        # Create first model with defaults
        r1 = client.post(
            "/admin/models",
            headers=admin,
            json={
                "name": "GPT 4o Mini",
                "model_id": "gpt-4o-mini",
                "base_url": "https://api.openai.com/v1/",
                "api_key": "sk-test-1",
                "is_default": True,
            },
        )
        assert r1.status_code == 201
        m1 = r1.json()
        assert m1["base_url"] == "https://api.openai.com/v1"
        assert m1["api_key"] == "sk-test-1"
        assert m1["token_parameter"] == "max_completion_tokens"
        assert m1["include_usage"] is True
        assert m1["is_active"] is True
        assert m1["is_default"] is True

        # Create second model as default -> unsets first model's default
        r2 = client.post(
            "/admin/models",
            headers=admin,
            json={
                "name": "DeepSeek",
                "model_id": "deepseek-chat",
                "base_url": "https://api.deepseek.com/v1",
                "api_key": "sk-test-2",
                "token_parameter": "max_tokens",
                "include_usage": False,
                "is_default": True,
            },
        )
        assert r2.status_code == 201
        m2 = r2.json()
        assert m2["token_parameter"] == "max_tokens"
        assert m2["include_usage"] is False
        assert m2["is_default"] is True

        # Admin list returns both, m1 is no longer default
        admin_items = client.get("/admin/models", headers=admin).json()["items"]
        assert len(admin_items) == 2
        by_id = {item["id"]: item for item in admin_items}
        assert by_id[m1["id"]]["is_default"] is False
        assert by_id[m2["id"]]["is_default"] is True

        # Public list hides api_key and base_url
        pub_items = client.get("/models", headers=alice).json()["items"]
        assert len(pub_items) == 2
        for item in pub_items:
            assert set(item.keys()) == {"id", "name", "model_id", "is_default"}

        # Cannot deactivate default model
        assert (
            client.patch(
                f"/admin/models/{m2['id']}",
                headers=admin,
                json={"is_active": False},
            ).status_code
            == 422
        )

        # Cannot delete default model
        assert (
            client.delete(f"/admin/models/{m2['id']}", headers=admin).status_code == 409
        )

        # Deactivate m1 and verify public list hides it
        patched = client.patch(
            f"/admin/models/{m1['id']}",
            headers=admin,
            json={"is_active": False, "name": "GPT 4o Mini (Off)"},
        )
        assert patched.status_code == 200
        assert patched.json()["is_active"] is False
        assert patched.json()["name"] == "GPT 4o Mini (Off)"
        pub_items_after = client.get("/models", headers=alice).json()["items"]
        assert [i["id"] for i in pub_items_after] == [m2["id"]]

        # Delete non-default m1
        assert (
            client.delete(f"/admin/models/{m1['id']}", headers=admin).status_code == 204
        )
        assert len(client.get("/admin/models", headers=admin).json()["items"]) == 1


@pytest.mark.asyncio
async def test_connection_endpoint(settings, backend):
    with TestClient(create_app(settings, backend=backend)) as client:
        admin = {"Authorization": "Bearer admin"}

        def handler(request: httpx.Request) -> httpx.Response:
            if request.headers.get("Authorization") == "Bearer sk-good":
                return httpx.Response(200, json={"choices": []})
            return httpx.Response(401, json={"error": "bad key"})

        client.app.state.models.http = httpx.AsyncClient(
            transport=httpx.MockTransport(handler)
        )
        ok_res = client.post(
            "/admin/models/test",
            headers=admin,
            json={
                "model_id": "gpt-4o-mini",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-good",
            },
        )
        assert ok_res.status_code == 200
        assert ok_res.json()["ok"] is True
        assert ok_res.json()["status_code"] == 200

        bad_res = client.post(
            "/admin/models/test",
            headers=admin,
            json={
                "model_id": "gpt-4o-mini",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-bad",
            },
        )
        assert bad_res.status_code == 200
        assert bad_res.json()["ok"] is False
        assert bad_res.json()["status_code"] == 401


def test_chat_uses_selected_and_default_model(settings, backend):
    llm = RecordingLLM()
    with TestClient(create_app(settings, llm=llm, backend=backend)) as client:
        alice = {"Authorization": "Bearer alice"}
        admin = {"Authorization": "Bearer admin"}

        m1 = client.post(
            "/admin/models",
            headers=admin,
            json={
                "name": "Default Model",
                "model_id": "gpt-4o-mini",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-1",
                "is_default": True,
            },
        ).json()
        m2 = client.post(
            "/admin/models",
            headers=admin,
            json={
                "name": "Second Model",
                "model_id": "deepseek-chat",
                "base_url": "https://api.deepseek.com/v1",
                "api_key": "sk-2",
                "token_parameter": "max_tokens",
                "include_usage": False,
            },
        ).json()

        conv = client.post(
            "/api/conversations",
            headers=alice,
            json={"problem_id": "real-backend-slug"},
        ).json()
        cid = conv["id"]

        # Without model_id -> uses default m1
        r1 = client.post(
            "/api/chat/stream",
            headers=alice,
            json={
                "conversation_id": cid,
                "problem_id": "real-backend-slug",
                "message": "hello",
            },
        )
        assert r1.status_code == 200
        assert llm.calls[-1]["model_config"]["id"] == m1["id"]

        # With explicit model_id -> uses m2
        r2 = client.post(
            "/api/chat/stream",
            headers=alice,
            json={
                "conversation_id": cid,
                "problem_id": "real-backend-slug",
                "message": "hello again",
                "model_id": m2["id"],
            },
        )
        assert r2.status_code == 200
        assert llm.calls[-1]["model_config"]["id"] == m2["id"]
        assert llm.calls[-1]["model_config"]["token_parameter"] == "max_tokens"

        # Unknown model_id -> 422
        r3 = client.post(
            "/api/chat/stream",
            headers=alice,
            json={
                "conversation_id": cid,
                "problem_id": "real-backend-slug",
                "message": "bad model",
                "model_id": "non-existent",
            },
        )
        assert r3.status_code == 422


def test_no_default_model_returns_503_without_env_fallback(settings, backend):
    # Even if settings has llm_api_key and llm_model, without a DB default model -> 503
    with TestClient(create_app(settings, backend=backend)) as client:
        alice = {"Authorization": "Bearer alice"}
        assert client.get("/health/ready").status_code == 503
        conv = client.post(
            "/api/conversations",
            headers=alice,
            json={"problem_id": "real-backend-slug"},
        ).json()
        res = client.post(
            "/api/chat/stream",
            headers=alice,
            json={
                "conversation_id": conv["id"],
                "problem_id": "real-backend-slug",
                "message": "hi",
            },
        )
        assert res.status_code == 503
