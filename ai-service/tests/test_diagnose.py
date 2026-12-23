import json

import httpx
import pytest
from fastapi.testclient import TestClient

from app.infrastructure.llm.client import LLMClient
from app.main import create_app


class FakeDiagnoseLLM:
    def __init__(self, content: str):
        self.content = content
        self.calls = []

    async def complete(self, messages, *, response_format=None, model_config=None):
        self.calls.append(
            {
                "messages": messages,
                "response_format": response_format,
                "model_config": model_config,
            }
        )
        return self.content


def _seed_default_model(client):
    res = client.post(
        "/admin/models",
        headers={"Authorization": "Bearer admin"},
        json={
            "name": "Diagnose Model",
            "model_id": "gpt-4o-mini",
            "base_url": "https://api.openai.com/v1",
            "api_key": "sk-test",
            "is_default": True,
        },
    )
    assert res.status_code == 201
    return res.json()


def test_diagnose_auth_missing_model_and_problem_not_found(settings, backend):
    llm = FakeDiagnoseLLM("{}")
    with TestClient(create_app(settings, llm=llm, backend=backend)) as client:
        alice = {"Authorization": "Bearer alice"}
        payload = {"problem_id": "joins-01", "sql": "SELECT 1"}

        assert client.post("/api/ai/diagnose", json=payload).status_code == 401
        assert (
            client.post("/api/ai/diagnose", headers=alice, json=payload).status_code
            == 503
        )

        _seed_default_model(client)
        assert (
            client.post(
                "/api/ai/diagnose",
                headers=alice,
                json={"problem_id": "missing", "sql": "SELECT 1"},
            ).status_code
            == 404
        )


def test_diagnose_success_and_marker_clamping(settings, backend):
    raw_json = json.dumps(
        {
            "has_error": True,
            "summary": "Sai từ khóa ở dòng 2",
            "markers": [
                {
                    "line": 99,  # out of range -> clamped to line 2
                    "start_col": 1,
                    "end_col": 999,  # out of range -> clamped to len(line 2) + 1
                    "severity": "error",
                    "message": "Sai từ khóa WHER",
                }
            ],
            "hint": "Kiểm tra lại từ khóa lọc điều kiện.",
        },
        ensure_ascii=False,
    )
    llm = FakeDiagnoseLLM(f"```json\n{raw_json}\n```")
    with TestClient(create_app(settings, llm=llm, backend=backend)) as client:
        model = _seed_default_model(client)
        res = client.post(
            "/api/ai/diagnose",
            headers={"Authorization": "Bearer alice"},
            json={
                "problem_id": "joins-01",
                "sql": "SELECT *\nWHER id = 1",
                "execution_error": "Syntax error near WHER",
            },
        )
        assert res.status_code == 200
        data = res.json()
        assert data["has_error"] is True
        assert data["markers"] == [
            {
                "line": 2,
                "start_col": 1,
                "end_col": 12,
                "severity": "error",
                "message": "Sai từ khóa WHER",
            }
        ]
        assert llm.calls[0]["model_config"]["id"] == model["id"]
        assert llm.calls[0]["response_format"]["type"] == "json_schema"
        assert "2 | WHER id = 1" in llm.calls[0]["messages"][1]["content"]


def test_diagnose_invalid_json_returns_503(settings, backend):
    llm = FakeDiagnoseLLM("not valid json")
    with TestClient(create_app(settings, llm=llm, backend=backend)) as client:
        _seed_default_model(client)
        res = client.post(
            "/api/ai/diagnose",
            headers={"Authorization": "Bearer alice"},
            json={"problem_id": "joins-01", "sql": "SELECT 1"},
        )
        assert res.status_code == 503


@pytest.mark.asyncio
async def test_llm_complete_falls_back_to_json_object(settings):
    seen_formats = []

    def handler(request: httpx.Request) -> httpx.Response:
        body = json.loads(request.content)
        seen_formats.append(body["response_format"]["type"])
        if len(seen_formats) == 1:
            return httpx.Response(400, json={"error": "json_schema unsupported"})
        return httpx.Response(
            200,
            json={"choices": [{"message": {"content": '{"has_error": false}'}}]},
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        client = LLMClient(settings, http)
        out = await client.complete(
            [{"role": "user", "content": "hi"}],
            response_format={"type": "json_schema", "json_schema": {"name": "t", "schema": {}}},
        )
        assert out == '{"has_error": false}'
        assert seen_formats == ["json_schema", "json_object"]
