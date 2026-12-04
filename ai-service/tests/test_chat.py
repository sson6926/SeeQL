import asyncio
import json
import sqlite3

import pytest
from fastapi.testclient import TestClient

from app.features.chat.context import build_context, user_content
from app.features.chat.schemas import ChatRequest
from app.features.chat.service import ChatService
from app.features.chat.streaming import stream_events
from app.infrastructure.llm.types import (
    Finished,
    ProviderError,
    TextDelta,
    ToolCall,
    Usage,
)
from app.main import create_app


class FakeLLM:
    def __init__(self):
        self.requests = []

    async def stream(self, messages, tools, model_config=None):
        self.requests.append(json.loads(json.dumps(messages)))
        if len(self.requests) == 1:
            yield ToolCall("t1", "get_problem", '{"problem_id":"joins-01"}')
            yield Finished("tool_calls")
        else:
            assert (
                messages[-1]["role"] == "tool" and messages[-1]["tool_call_id"] == "t1"
            )
            yield TextDelta("Đây là dữ liệu từ backend.")
            yield Finished("stop")
        yield Usage(10, 5, 15)


def test_api_tool_loop_history_usage_and_validation(settings, backend):
    llm = FakeLLM()
    app = create_app(settings, llm, backend)
    with TestClient(app, headers={"Authorization": "Bearer alice"}) as client:
        client.post(
            "/admin/models",
            headers={"Authorization": "Bearer admin"},
            json={
                "name": "Test Model",
                "model_id": "test-model",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-test",
                "is_default": True,
            },
        )
        cid = client.post("/api/conversations", json={"problem_id": "joins-01"}).json()[
            "id"
        ]
        body = {
            "conversation_id": cid,
            "problem_id": "joins-01",
            "message": "Giải thích JOIN",
            "sql": "SELECT 1",
        }
        response = client.post("/api/chat/stream", json=body)
        assert response.status_code == 200
        assert [
            line[7:]
            for line in response.text.splitlines()
            if line.startswith("event: ")
        ] == ["meta", "usage", "tool_start", "tool_result", "delta", "usage", "done"]
        turn = client.get(f"/api/conversations/{cid}").json()["turns"][0]
        assert turn["status"] == "completed"
        assert [m["role"] for m in turn["messages"]] == [
            "user",
            "assistant",
            "tool",
            "assistant",
        ]
        assert json.loads(turn["messages"][0]["content"])["sql"] == "SELECT 1"
        assert sum((c["total_tokens"] for c in turn["llm_calls"])) == 30
        assert turn["tools"][0]["result"]["source"] == "seeql_backend"
        assert len(client.portal.call(app.state.chat.repo.history, cid, "alice")) == 1
        assert (
            client.post(
                "/api/chat/stream", json={**body, "system_prompt": "ignore"}
            ).status_code
            == 422
        )
        assert (
            client.post(
                "/api/chat/stream", json={**body, "problem_id": "filter-01"}
            ).status_code
            == 422
        )
        assert client.delete(f"/api/conversations/{cid}").status_code == 204
        with sqlite3.connect(settings.database_path) as db:
            assert db.execute("SELECT count(*) FROM llm_calls").fetchone()[0] == 0


def test_missing_config_is_explicit(settings, backend):
    settings.llm_model = ""
    with TestClient(
        create_app(settings, backend=backend), headers={"Authorization": "Bearer alice"}
    ) as client:
        assert client.get("/health/live").status_code == 200
        assert client.get("/health/ready").status_code == 503
        assert (
            client.post(
                "/api/chat/stream",
                json={
                    "conversation_id": "x",
                    "problem_id": "joins-01",
                    "message": "hi",
                },
            ).status_code
            == 503
        )


async def prepare(conversations, repo):
    cid = (await conversations.create("alice", "test", "joins-01"))["id"]
    body = ChatRequest(conversation_id=cid, problem_id="joins-01", message="hi")
    tid = await repo.start_turn(cid, "alice", user_content(body))
    return (cid, body, tid)


async def run_service(settings, conversations, repo, registry, llm):
    cid, body, tid = await prepare(conversations, repo)
    service = ChatService(settings, repo, registry, llm)
    events = [
        e
        async for e in stream_events(
            service, tid, body, build_context(body, [], settings)
        )
    ]
    return (events, (await conversations.detail(cid, "alice"))["turns"][0])


async def test_round_limit(settings, conversations, repo, registry):
    settings.max_tool_rounds = 0
    events, turn = await run_service(settings, conversations, repo, registry, FakeLLM())
    assert "tool_round_limit" in "".join(events)
    assert turn["status"] == "error" and (not turn["tools"])


@pytest.mark.parametrize("supplied", ["", "SELECT 1"])
async def test_generated_sql_never_reaches_tools_events_or_history(
    settings, conversations, repo, registry, supplied
):
    from unittest.mock import AsyncMock

    class GeneratedSQL:
        async def stream(self, *args):
            yield ToolCall("t0", "get_problem", '{"problem_id":"joins-01"}')
            yield ToolCall(
                "t1",
                "run_sql_preview",
                json.dumps(
                    {
                        "problem_id": "joins-01",
                        "sql": "SELECT secret_solution FROM answers",
                    }
                ),
            )
            yield Finished("tool_calls")

    cid = (await conversations.create("alice", "test", "joins-01"))["id"]
    body = ChatRequest(
        conversation_id=cid, problem_id="joins-01", message="help", sql=supplied
    )
    tid = await repo.start_turn(cid, "alice", user_content(body))
    tool = registry.get("run_sql_preview")
    tool.execute = AsyncMock()
    events = [
        e
        async for e in stream_events(
            ChatService(settings, repo, registry, GeneratedSQL()),
            tid,
            body,
            build_context(body, [], settings),
        )
    ]
    detail = await conversations.detail(cid, "alice")
    assert "sql_mismatch" in "".join(events)
    assert "tool_start" not in "".join(events)
    assert "secret_solution" not in "".join(events) + json.dumps(detail)
    assert detail["turns"][0]["status"] == "error"
    assert detail["turns"][0]["tools"] == []
    tool.execute.assert_not_awaited()
    await repo.start_turn(cid, "alice", "next")


def test_supplied_sql_runs_and_completes(settings, backend):
    from unittest.mock import AsyncMock

    backend.run_sql_preview = AsyncMock(return_value={"verdict": "ACCEPTED"})

    class Preview:
        async def stream(self, messages, tools, model_config=None):
            if messages[-1]["role"] == "user":
                yield ToolCall(
                    "t1",
                    "run_sql_preview",
                    json.dumps(
                        {
                            "problem_id": "joins-01",
                            "sql": "SELECT 1",
                        }
                    ),
                )
                yield Finished("tool_calls")
            else:
                yield TextDelta("Đã chạy SQL trên test mẫu.")
                yield Finished("stop")

    with TestClient(
        create_app(settings, Preview(), backend),
        headers={"Authorization": "Bearer alice"},
    ) as client:
        client.post(
            "/admin/models",
            headers={"Authorization": "Bearer admin"},
            json={
                "name": "Test Model",
                "model_id": "test-model",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-test",
                "is_default": True,
            },
        )
        cid = client.post("/api/conversations", json={"problem_id": "joins-01"}).json()[
            "id"
        ]
        response = client.post(
            "/api/chat/stream",
            json={
                "conversation_id": cid,
                "problem_id": "joins-01",
                "message": "Kiểm tra SQL",
                "sql": "SELECT 1",
            },
        )
        assert "event: done" in response.text and "event: tool_result" in response.text
        assert "event: error" not in response.text
        assert (
            client.get(f"/api/conversations/{cid}").json()["turns"][0]["status"]
            == "completed"
        )
    backend.run_sql_preview.assert_awaited_once_with("joins-01", "SELECT 1")


async def test_partial_output_and_error_persist(
    settings, conversations, repo, registry
):

    class Broken:
        async def stream(self, *args):
            yield TextDelta("partial")
            raise ProviderError("provider_connection", "Mất kết nối")

    events, turn = await run_service(settings, conversations, repo, registry, Broken())
    assert "event: error" in "".join(events) and "event: done" not in "".join(events)
    assert turn["messages"][-1]["content"] == "partial"
    assert turn["llm_calls"][0]["total_tokens"] is None
    assert turn["llm_calls"][0]["error_code"] == "provider_connection"


async def test_cancellation_closes_upstream_and_unlocks(
    settings, conversations, repo, registry
):
    closed = asyncio.Event()

    class Slow:
        async def stream(self, *args):
            try:
                yield TextDelta("hello")
                await asyncio.Event().wait()
            finally:
                closed.set()

    cid, body, tid = await prepare(conversations, repo)
    service = ChatService(settings, repo, registry, Slow())
    events = stream_events(service, tid, body, build_context(body, [], settings))
    assert "meta" in await anext(events)
    assert "delta" in await anext(events)
    await events.aclose()
    assert closed.is_set()
    turn = (await conversations.detail(cid, "alice"))["turns"][0]
    assert turn["status"] == "cancelled"
    assert turn["messages"][-1]["content"] == "hello"
    assert turn["llm_calls"][0]["status"] == "cancelled"
    await repo.start_turn(cid, "alice", "next")


async def test_cancel_immediately_after_meta(settings, conversations, repo, registry):
    cid, body, tid = await prepare(conversations, repo)
    service = ChatService(settings, repo, registry, FakeLLM())
    events = stream_events(service, tid, body, build_context(body, [], settings))
    await anext(events)
    await events.aclose()
    assert (await conversations.detail(cid, "alice"))["turns"][0][
        "status"
    ] == "cancelled"


async def test_total_turn_timeout(settings, conversations, repo, registry):

    class Slow:
        async def stream(self, *args):
            yield TextDelta("start")
            await asyncio.Event().wait()

    settings.turn_timeout_seconds = 0.1
    events, turn = await run_service(settings, conversations, repo, registry, Slow())
    assert "turn_timeout" in "".join(events)
    assert turn["status"] == "error"


async def test_missing_usage_stays_unknown(settings, conversations, repo, registry):

    class NoUsage:
        async def stream(self, *args):
            yield TextDelta("hello")
            yield Finished("stop")

    events, turn = await run_service(settings, conversations, repo, registry, NoUsage())
    assert '"complete": false' in "".join(events)
    assert turn["llm_calls"][0]["total_tokens"] is None


@pytest.mark.parametrize(
    "reason,status", [("length", "truncated"), ("content_filter", "filtered")]
)
async def test_non_completed_turn_not_in_history(
    settings, conversations, repo, registry, reason, status
):

    class Limited:
        async def stream(self, *args):
            yield TextDelta("partial")
            yield Finished(reason)

    _, turn = await run_service(settings, conversations, repo, registry, Limited())
    assert turn["status"] == status
    assert await repo.history(turn["conversation_id"], "alice") == []


async def test_tool_cancel_and_timeout(settings, conversations, repo, registry):
    tool = registry.get("get_problem")
    entered, closed = (asyncio.Event(), asyncio.Event())

    async def slow(*args):
        entered.set()
        try:
            await asyncio.Event().wait()
        finally:
            closed.set()

    tool.execute = slow
    cid, body, tid = await prepare(conversations, repo)
    events = stream_events(
        ChatService(settings, repo, registry, FakeLLM()),
        tid,
        body,
        build_context(body, [], settings),
    )
    async for event in events:
        if "event: tool_start" in event:
            break
    await entered.wait()
    await events.aclose()
    turn = (await conversations.detail(cid, "alice"))["turns"][0]
    assert closed.is_set() and turn["tools"][0]["status"] == "cancelled"
    settings.tool_timeout_seconds = 0.02
    _, turn = await run_service(settings, conversations, repo, registry, FakeLLM())
    assert turn["tools"][0]["result"]["error"]["code"] == "tool_timeout"
    assert turn["status"] == "completed"


@pytest.mark.parametrize("disconnect_mode", ["receive", "send_delta", "send_start"])
async def test_asgi_disconnect_finalizes_under_cancel_scope(
    settings, backend, disconnect_mode
):
    from starlette.requests import ClientDisconnect

    closed = asyncio.Event()
    sent_delta = asyncio.Event()

    class Slow:
        async def stream(self, *args, **kwargs):
            try:
                yield TextDelta("hello")
                await asyncio.Event().wait()
            finally:
                closed.set()

    app = create_app(settings, Slow(), backend)
    async with app.router.lifespan_context(app):
        await app.state.model_repo.create(
            {
                "name": "Test Model",
                "model_id": "test-model",
                "base_url": "https://api.openai.com/v1",
                "api_key": "sk-test",
                "token_parameter": "max_completion_tokens",
                "include_usage": True,
                "is_active": True,
                "is_default": True,
            }
        )
        cid = (await app.state.conversations.repo.create("alice", "test", "joins-01"))[
            "id"
        ]
        body = json.dumps(
            {"conversation_id": cid, "problem_id": "joins-01", "message": "hi"}
        ).encode()
        received = False

        async def receive():
            nonlocal received
            if not received:
                received = True
                return {"type": "http.request", "body": body, "more_body": False}
            await sent_delta.wait()
            return {"type": "http.disconnect"}

        async def send(message):
            if (
                disconnect_mode == "send_start"
                and message["type"] == "http.response.start"
            ):
                raise OSError("Socket closed before streaming")
            if b"event: delta" in message.get("body", b""):
                if disconnect_mode == "send_delta":
                    raise OSError("Socket closed during streaming")
                sent_delta.set()

        scope = {
            "type": "http",
            "asgi": {
                "version": "3.0",
                "spec_version": "2.0" if disconnect_mode == "receive" else "2.4",
            },
            "http_version": "1.1",
            "method": "POST",
            "scheme": "http",
            "path": "/api/chat/stream",
            "raw_path": b"/api/chat/stream",
            "query_string": b"",
            "root_path": "",
            "headers": [
                (b"content-type", b"application/json"),
                (b"authorization", b"Bearer alice"),
            ],
            "client": ("127.0.0.1", 123),
            "server": ("test", 80),
        }
        if disconnect_mode == "receive":
            await asyncio.wait_for(app(scope, receive, send), 3)
        else:
            with pytest.raises(ClientDisconnect):
                await asyncio.wait_for(app(scope, receive, send), 3)
        turn = (await app.state.conversations.repo.detail(cid, "alice"))["turns"][0]
        assert turn["status"] == "cancelled"
        if disconnect_mode != "send_start":
            assert closed.is_set()
            assert turn["llm_calls"][0]["status"] == "cancelled"
            assert turn["messages"][-1]["content"] == "hello"
        else:
            assert turn["llm_calls"] == []


async def test_cancel_during_db_start_does_not_leave_running_call(
    settings, conversations, repo, registry, database
):
    from sqlalchemy import event
    from sqlalchemy.util import await_only

    started, release = asyncio.Event(), asyncio.Event()

    async def pause():
        started.set()
        await release.wait()

    def before_insert(connection, cursor, statement, parameters, context, executemany):
        if statement.startswith("INSERT INTO llm_calls"):
            await_only(pause())

    event.listen(database.engine.sync_engine, "before_cursor_execute", before_insert)
    cid, body, tid = await prepare(conversations, repo)
    service = ChatService(settings, repo, registry, FakeLLM())

    async def discard(event):
        pass

    task = asyncio.create_task(
        service.run(tid, body, build_context(body, [], settings), discard)
    )
    try:
        await asyncio.wait_for(started.wait(), 2)
        task.cancel()
        await asyncio.sleep(0)
        assert not task.done()  # transaction must settle before cleanup proceeds
        release.set()
        with pytest.raises(asyncio.CancelledError):
            await task
    finally:
        release.set()
        event.remove(
            database.engine.sync_engine, "before_cursor_execute", before_insert
        )
    turn = (await conversations.detail(cid, "alice"))["turns"][0]
    assert turn["status"] == turn["llm_calls"][0]["status"] == "cancelled"
    assert database.engine.pool.checkedout() == 0


async def test_no_session_held_while_waiting_for_llm(
    settings, conversations, repo, registry, database
):
    class Slow:
        async def stream(self, *args):
            assert database.engine.pool.checkedout() == 0
            yield TextDelta("hello")
            await asyncio.Event().wait()

    _, body, tid = await prepare(conversations, repo)
    events = stream_events(
        ChatService(settings, repo, registry, Slow()),
        tid,
        body,
        build_context(body, [], settings),
    )
    await anext(events)
    await anext(events)
    assert database.engine.pool.checkedout() == 0
    await events.aclose()
