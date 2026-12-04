import json
from unittest.mock import AsyncMock

import httpx
import pytest

from app.features.tools.get_problem import GetProblemTool
from app.features.tools.registry import ToolRegistry
from app.features.tools.run_sql_preview import RunSqlPreviewTool
from app.infrastructure.backend.client import BackendError, SeeQLBackendClient
from app.infrastructure.backend.problems import get_problem
from app.infrastructure.backend.sql_runs import run_sql_preview
from app.infrastructure.backend.users import current_user


@pytest.mark.parametrize("name", ["run_sql_preview"])
@pytest.mark.parametrize("supplied", ["", "SELECT 2", "SELECT 1;"])
async def test_sql_tool_rejects_generated_sql(registry, name, supplied):
    tool = registry.get(name)
    tool.execute = AsyncMock()
    result = await registry.execute(
        name,
        json.dumps(
            {
                "problem_id": "joins-01",
                "sql": "SELECT 1",
            }
        ),
        "joins-01",
        supplied,
    )
    assert result["error"]["code"] == "sql_mismatch"
    tool.execute.assert_not_awaited()


@pytest.mark.parametrize("dialect", ["MYSQL", "MSSQL"])
async def test_judge_filters_expected_output(settings, dialect):
    from pydantic import SecretStr

    settings.ai_service_api_key = SecretStr("secret")

    def handler(request):
        if request.method == "GET":
            return httpx.Response(
                200, json={"data": {"id": 1, "currentDialect": dialect}}
            )
        assert json.loads(request.content)["dialect"] == dialect
        return httpx.Response(
            200,
            json={
                "verdict": "WRONG_ANSWER",
                "solution": "secret",
                "errorMessage": "secret",
                "cases": [
                    {
                        "verdict": "WRONG_ANSWER",
                        "expectedOutput": {"rows": [["secret"]]},
                        "actualOutput": {
                            "columns": ["x"],
                            "rows": [[1]],
                            "secret": "secret",
                        },
                        "errorMessage": "secret",
                    }
                ],
            },
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        result = await run_sql_preview(
            SeeQLBackendClient(settings, http), "x", "SELECT 1"
        )
    assert "secret" not in json.dumps(result)
    assert result["cases"][0]["actualOutput"] == {"columns": ["x"], "rows": [[1]]}


@pytest.mark.parametrize("failure", ["timeout", "connection", "json", "redirect"])
async def test_backend_failures_are_sanitized(settings, failure):
    def handler(request):
        if failure == "timeout":
            raise httpx.ReadTimeout("secret", request=request)
        if failure == "connection":
            raise httpx.ConnectError("secret", request=request)
        if failure == "redirect":
            return httpx.Response(
                302, headers={"Location": "https://example.com/secret"}
            )
        return httpx.Response(200, text="secret")

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        with pytest.raises(BackendError) as error:
            await current_user(SeeQLBackendClient(settings, http), "token")
    assert error.value.status == 503
    assert "secret" not in str(error.value)


@pytest.mark.parametrize(
    "name,args,code",
    [
        ("shell", "{}", "unknown_tool"),
        ("get_problem", "{", "invalid_arguments"),
        (
            "get_problem",
            '{"problem_id":"joins-01","hidden_testcases":true}',
            "invalid_arguments",
        ),
        ("get_problem", '{"problem_id":"filter-01"}', "problem_mismatch"),
    ],
)
async def test_tool_validation(registry, name, args, code):
    result = await registry.execute(name, args, "joins-01")
    assert result["error"]["code"] == code


def test_registry_single_source_and_duplicates(registry):
    definitions = registry.definitions()
    assert len(definitions) == 2
    with pytest.raises(ValueError, match="Duplicate"):
        registry.register(registry.get("get_problem"))


async def test_backend_allowlist_and_judge_wire(settings):
    from pydantic import SecretStr

    settings.ai_service_api_key = SecretStr("judge-secret")
    requests = []

    def handler(request):
        requests.append(request)
        if request.url.path.endswith("/sql-runs"):
            return httpx.Response(200, json={"verdict": "ACCEPTED"})
        return httpx.Response(
            200,
            json={
                "data": {
                    "id": 42,
                    "slug": "joins-01",
                    "title": "Public",
                    "currentDialect": "MYSQL",
                    "schema": "schema",
                    "solution": "secret",
                    "testCases": ["hidden"],
                }
            },
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        backend = SeeQLBackendClient(settings, http)
        registry = ToolRegistry([GetProblemTool(backend), RunSqlPreviewTool(backend)])
        result = await registry.execute(
            "get_problem", '{"problem_id":"joins-01"}', "joins-01"
        )
        assert (
            result["ok"]
            and "solution" not in result["data"]
            and "testCases" not in result["data"]
        )
        result = await registry.execute(
            "run_sql_preview",
            json.dumps({"problem_id": "joins-01", "sql": "SELECT 1"}),
            "joins-01",
            supplied_sql="SELECT 1",
        )
        assert (
            result["source"] == "seeql_judge"
            and result["data"]["verdict"] == "ACCEPTED"
        )
    assert requests[-1].headers["X-AI-Service-Key"] == "judge-secret"
    assert "X-AI-Service-Key" not in requests[0].headers
    assert json.loads(requests[-1].content) == {
        "problemId": 42,
        "sql": "SELECT 1",
        "dialect": "MYSQL",
    }


@pytest.mark.parametrize(
    "status,code", [(404, "problem_not_found"), (500, "backend_error")]
)
async def test_backend_error_mapping(settings, status, code):
    async with httpx.AsyncClient(
        transport=httpx.MockTransport(lambda r: httpx.Response(status))
    ) as http:
        with pytest.raises(BackendError) as error:
            await get_problem(SeeQLBackendClient(settings, http), "x")
        assert error.value.code == code


@pytest.mark.parametrize(
    "status,data,expected",
    [(200, {"id": 7}, "7"), (401, None, 401), (200, {}, 503), (500, None, 503)],
)
async def test_auth_uses_backend_identity(settings, status, data, expected):
    def handler(request):
        assert request.url.path == "/api/users/me"
        assert request.headers["Authorization"] == "Bearer user-token"
        assert "X-AI-Service-Key" not in request.headers
        return httpx.Response(status, json={"data": data})

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        backend = SeeQLBackendClient(settings, http)
        if isinstance(expected, str):
            assert await current_user(backend, "user-token") == expected
        else:
            with pytest.raises(BackendError) as error:
                await current_user(backend, "user-token")
            assert error.value.status == expected
