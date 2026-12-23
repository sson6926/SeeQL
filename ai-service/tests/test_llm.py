import json

import httpx
import pytest

from app.infrastructure.llm.client import LLMClient
from app.infrastructure.llm.types import Finished, ProviderError, TextDelta, ToolCall, Usage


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
        "id": "chatcmpl-1",
        "object": "chat.completion.chunk",
        "created": 1,
        "model": "test-model",
        "choices": [
            {"index": 0, "delta": {"content": "Tiếng Việt"}, "finish_reason": None}
        ],
    }
    end_chunk = {
        "id": "chatcmpl-1",
        "object": "chat.completion.chunk",
        "created": 1,
        "model": "test-model",
        "choices": [{"index": 0, "delta": {}, "finish_reason": "stop"}],
    }
    raw = (
        "data: "
        + json.dumps(chunk, ensure_ascii=False)
        + "\n\ndata: "
        + json.dumps(end_chunk)
        + "\n\ndata: [DONE]\n\n"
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
        TextDelta("Tiếng Việt"),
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
        (401, b'{"error":{"message":"secret error"}}', "provider_auth"),
        (429, b'{"error":{"message":"quota"}}', "provider_rate_limit"),
        (500, b'{"error":{"message":"boom"}}', "provider_http"),
    ],
)
async def test_provider_failures_are_sanitized(settings, status, body, code):
    def handler(request):
        return httpx.Response(
            status, headers={"content-type": "application/json"}, content=body
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        with pytest.raises(ProviderError) as error:
            _ = [c async for c in LLMClient(settings, http).stream([], [])]
    assert error.value.code == code
    assert "secret" not in error.value.message


async def test_truncated_stream_raises_provider_truncated(settings):
    chunk = {
        "id": "chatcmpl-1",
        "object": "chat.completion.chunk",
        "created": 1,
        "model": "test-model",
        "choices": [{"index": 0, "delta": {"content": "hi"}, "finish_reason": None}],
    }
    raw = ("data: " + json.dumps(chunk) + "\n\ndata: [DONE]\n\n").encode()

    def handler(request):
        return httpx.Response(
            200, headers={"content-type": "text/event-stream"}, content=raw
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        with pytest.raises(ProviderError) as error:
            _ = [c async for c in LLMClient(settings, http).stream([], [])]
    assert error.value.code == "provider_truncated"


async def test_wire_tool_calls_with_usage_after_finish(settings):
    events = [
        {
            "id": "c1",
            "object": "chat.completion.chunk",
            "created": 1,
            "model": "test-model",
            "choices": [
                {
                    "index": 0,
                    "delta": {
                        "tool_calls": [
                            {
                                "index": 1,
                                "id": "b",
                                "type": "function",
                                "function": {
                                    "name": "get_problem",
                                    "arguments": '{"problem_',
                                },
                            },
                            {
                                "index": 0,
                                "id": "a",
                                "type": "function",
                                "function": {
                                    "name": "run_sql_preview",
                                    "arguments": '{"problem_id":',
                                },
                            },
                        ]
                    },
                    "finish_reason": None,
                }
            ],
        },
        {
            "id": "c1",
            "object": "chat.completion.chunk",
            "created": 1,
            "model": "test-model",
            "choices": [
                {
                    "index": 0,
                    "delta": {
                        "tool_calls": [
                            {"index": 0, "function": {"arguments": '"joins-01"}'}},
                            {"index": 1, "function": {"arguments": 'id":"joins-01"}'}},
                        ]
                    },
                    "finish_reason": "tool_calls",
                }
            ],
        },
        {
            "id": "c1",
            "object": "chat.completion.chunk",
            "created": 1,
            "model": "test-model",
            "choices": [],
            "usage": {
                "prompt_tokens": 10,
                "completion_tokens": 5,
                "total_tokens": 15,
            },
        },
    ]
    raw = ("".join("data: " + json.dumps(e) + "\n\n" for e in events) + "data: [DONE]\n\n").encode()

    def handler(request):
        return httpx.Response(
            200, headers={"content-type": "text/event-stream"}, content=raw
        )

    async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as http:
        out = [c async for c in LLMClient(settings, http).stream([], [])]
    assert out == [
        ToolCall("a", "run_sql_preview", '{"problem_id":"joins-01"}'),
        ToolCall("b", "get_problem", '{"problem_id":"joins-01"}'),
        Finished("tool_calls"),
        Usage(10, 5, 15),
    ]
