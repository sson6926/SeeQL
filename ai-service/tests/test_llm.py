import json

import httpx
import pytest

from app.infrastructure.llm.client import LLMClient
from app.infrastructure.llm.stream_parser import (
    ProviderError,
    ToolAccumulator,
)
from app.infrastructure.llm.types import Finished, TextDelta


class ByteStream(httpx.AsyncByteStream):
    def __init__(self, raw):
        self.raw, self.closed = raw, False

    async def __aiter__(self):
        for i in range(0, len(self.raw), 2):
            yield self.raw[i : i + 2]

    async def aclose(self):
        self.closed = True


async def test_real_adapter_wire_and_split_utf8(settings):
    captured = []
    chunk = {
        "choices": [
            {"index": 0, "delta": {"content": "Tiếng Việt"}, "finish_reason": None}
        ]
    }
    raw = (
        ": ping\r\n\r\ndata: "
        + json.dumps(chunk, ensure_ascii=False)
        + "\r\n\r\ndata: "
        + json.dumps({"choices": [{"delta": {}, "finish_reason": "stop"}]})
        + "\r\n\r\ndata: [DONE]\r\n\r\n"
    ).encode()
    stream = ByteStream(raw)

    def handler(request):
        captured.append(request)
        return httpx.Response(
            200, headers={"Content-Type": "text/event-stream"}, stream=stream
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        result = [
            c
            async for c in LLMClient(settings, http).stream(
                [{"role": "user", "content": "hi"}], []
            )
        ]
    assert result == [
        TextDelta(chunk["choices"][0]["delta"]["content"]),
        Finished("stop"),
    ]
    request = captured[0]
    assert str(request.url).endswith("/v1/chat/completions")
    payload = json.loads(request.content)
    assert (
        payload["stream"] is True and payload["stream_options"]["include_usage"] is True
    )
    assert request.headers["authorization"] == "Bearer test-only-not-a-real-key"
    assert stream.closed


@pytest.mark.parametrize(
    "status,body,code",
    [
        (401, b"secret error", "provider_auth"),
        (429, b"quota", "provider_rate_limit"),
        (200, b"data: nope\n\n", "provider_protocol"),
        (200, b"data: {}\n\n", "provider_truncated"),
    ],
)
async def test_provider_failures_are_sanitized(settings, status, body, code):
    def handler(request):
        return httpx.Response(
            status, headers={"content-type": "text/event-stream"}, content=body
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        with pytest.raises(ProviderError) as error:
            _ = [c async for c in LLMClient(settings, http).stream([], [])]
    assert error.value.code == code
    assert "secret" not in error.value.message


def test_interleaved_tool_argument_chunks():
    tools = ToolAccumulator()
    tools.add(
        [
            {
                "index": 1,
                "id": "b",
                "function": {"name": "get_problem", "arguments": '{"problem_'},
            },
            {
                "index": 0,
                "id": "a",
                "function": {
                    "name": "get_database_schema",
                    "arguments": '{"problem_id":',
                },
            },
        ]
    )
    tools.add(
        [
            {"index": 0, "function": {"arguments": '"joins-01"}'}},
            {"index": 1, "function": {"arguments": 'id":"joins-01"}'}},
        ]
    )
    calls = tools.complete()
    assert [c["id"] for c in calls] == ["a", "b"]
    assert all(
        json.loads(c["function"]["arguments"])["problem_id"] == "joins-01"
        for c in calls
    )


def test_tool_argument_limit():
    tools = ToolAccumulator()
    with pytest.raises(ProviderError):
        tools.add(
            [
                {
                    "index": 0,
                    "id": "a",
                    "function": {"name": "get_problem", "arguments": "x" * 20001},
                }
            ]
        )


async def test_wire_tool_calls_with_usage_after_finish(settings):
    from app.infrastructure.llm.types import ToolCall, Usage

    chunks = [
        {
            "choices": [
                {
                    "delta": {
                        "tool_calls": [
                            {
                                "index": 0,
                                "id": "t",
                                "function": {
                                    "name": "get_problem",
                                    "arguments": '{"problem_',
                                },
                            }
                        ]
                    }
                }
            ]
        },
        {
            "choices": [
                {
                    "delta": {
                        "tool_calls": [
                            {"index": 0, "function": {"arguments": 'id":"x"}'}}
                        ]
                    },
                    "finish_reason": "tool_calls",
                }
            ]
        },
        {
            "choices": [],
            "usage": {"prompt_tokens": 3, "completion_tokens": 2, "total_tokens": 5},
        },
    ]
    raw = (
        "".join("data: " + json.dumps(c) + "\n\n" for c in chunks) + "data: [DONE]\n\n"
    )
    async with httpx.AsyncClient(
        transport=httpx.MockTransport(
            lambda r: httpx.Response(
                200, headers={"content-type": "text/event-stream"}, text=raw
            )
        )
    ) as http:
        events = [e async for e in LLMClient(settings, http).stream([], [])]
    assert events == [
        Usage(3, 2, 5),
        ToolCall("t", "get_problem", '{"problem_id":"x"}'),
        Finished("tool_calls"),
    ]


@pytest.mark.parametrize(
    "chunk",
    [
        {"choices": [{"delta": {"content": 12}}]},
        {"choices": [{"index": 2, "delta": {}}]},
        {"choices": "invalid"},
        {
            "choices": [],
            "usage": {"prompt_tokens": True, "completion_tokens": 2, "total_tokens": 3},
        },
    ],
)
async def test_malformed_wire_events_are_protocol_errors(settings, chunk):
    raw = "data: " + json.dumps(chunk) + "\n\ndata: [DONE]\n\n"
    async with httpx.AsyncClient(
        transport=httpx.MockTransport(
            lambda r: httpx.Response(
                200, headers={"content-type": "text/event-stream"}, text=raw
            )
        )
    ) as http:
        with pytest.raises(ProviderError):
            _ = [e async for e in LLMClient(settings, http).stream([], [])]
