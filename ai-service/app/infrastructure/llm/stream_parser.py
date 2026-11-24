import json

from app.infrastructure.llm.types import (
    Finished,
    ProviderError,
    TextDelta,
    ToolCall,
    Usage,
)

MAX_SSE_EVENT_BYTES = 131_072
MAX_TOOL_CALL_INDEX = 15
MAX_TOOL_ID_CHARS = 256
MAX_TOOL_NAME_CHARS = 100
MAX_TOOL_ARGS_CHARS = 20_000


async def parse_sse(lines):
    data, length = [], 0
    async for line in lines:
        if line == "":
            if data:
                yield "\n".join(data)
            data, length = [], 0
        elif line.startswith("data:"):
            part = line[5:].removeprefix(" ")
            length += len(part)
            if length > MAX_SSE_EVENT_BYTES:
                raise ProviderError("provider_limit", "Một event từ provider quá lớn.")
            data.append(part)
    if data:
        yield "\n".join(data)


def decode_chunk(raw):
    try:
        value = json.loads(raw)
        if not isinstance(value, dict) or "error" in value:
            raise ValueError()
        return value
    except (ValueError, TypeError) as exc:
        raise ProviderError() from exc


class ToolAccumulator:
    def __init__(self):
        self.items = {}

    def add(self, deltas):
        if not isinstance(deltas, list):
            raise ProviderError()
        for delta in deltas:
            if not isinstance(delta, dict):
                raise ProviderError()
            index = delta.get("index")
            if type(index) is not int or not 0 <= index <= MAX_TOOL_CALL_INDEX:
                raise ProviderError("provider_limit", "Tool call index không hợp lệ.")
            item = self.items.setdefault(
                index,
                {
                    "id": "",
                    "type": "function",
                    "function": {"name": "", "arguments": ""},
                },
            )
            fn = delta.get("function") or {}
            if delta.get("type", "function") != "function" or not isinstance(fn, dict):
                raise ProviderError()
            for target, key, value, limit in (
                (item, "id", delta.get("id"), MAX_TOOL_ID_CHARS),
                (item["function"], "name", fn.get("name"), MAX_TOOL_NAME_CHARS),
                (
                    item["function"],
                    "arguments",
                    fn.get("arguments"),
                    MAX_TOOL_ARGS_CHARS,
                ),
            ):
                if value is not None:
                    if not isinstance(value, str):
                        raise ProviderError()
                    target[key] += value
                    if len(target[key]) > limit:
                        raise ProviderError("provider_limit", "Tool arguments quá lớn.")

    def complete(self):
        calls = [self.items[k] for k in sorted(self.items)]
        ids = [c["id"] for c in calls]
        if any(not c["id"] or not c["function"]["name"] for c in calls) or len(
            set(ids)
        ) != len(ids):
            raise ProviderError()
        return calls


class StreamDecoder:
    def __init__(self):
        self.tools = ToolAccumulator()
        self.reason = None

    def feed(self, chunk):
        events = []
        if chunk.get("usage") is not None:
            usage = chunk["usage"]
            keys = ("prompt_tokens", "completion_tokens", "total_tokens")
            if not isinstance(usage, dict) or any(
                type(usage.get(k)) is not int or usage[k] < 0 for k in keys
            ):
                raise ProviderError()
            events.append(Usage(**{k: usage[k] for k in keys}))
        choices = chunk.get("choices", [])
        if not isinstance(choices, list) or len(choices) > 1:
            raise ProviderError()
        if not choices:
            return events
        choice = choices[0]
        if not isinstance(choice, dict) or choice.get("index", 0) != 0:
            raise ProviderError()
        delta = choice.get("delta") or {}
        if not isinstance(delta, dict):
            raise ProviderError()
        content = delta.get("content")
        if content is not None:
            if not isinstance(content, str) or (content and self.reason is not None):
                raise ProviderError()
            if content:
                events.append(TextDelta(content))
        if delta.get("tool_calls"):
            if self.reason is not None:
                raise ProviderError()
            self.tools.add(delta["tool_calls"])
        reason = choice.get("finish_reason")
        if reason is not None:
            if self.reason is not None or reason not in (
                "stop",
                "length",
                "tool_calls",
                "content_filter",
            ):
                raise ProviderError()
            self.reason = reason
        return events

    def complete(self):
        if self.reason is None:
            raise ProviderError(
                "provider_truncated", "Provider không gửi finish_reason hợp lệ."
            )
        calls = self.tools.complete()
        if bool(calls) != (self.reason == "tool_calls"):
            raise ProviderError()
        return [
            ToolCall(c["id"], c["function"]["name"], c["function"]["arguments"])
            for c in calls
        ] + [Finished(self.reason)]
