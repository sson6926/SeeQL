import json


class ProviderError(Exception):
    def __init__(self, code="provider_protocol", message="Stream từ provider không hợp lệ."):
        self.code, self.message = code, message
        super().__init__(code)


async def parse_sse(lines):
    """httpx aiter_lines handles byte/UTF-8 splits and CRLF. Join SSE data lines."""
    data = []
    length = 0
    async for line in lines:
        if line == "":
            if data:
                yield "\n".join(data)
            data, length = [], 0
        elif line.startswith("data:"):
            part = line[5:].removeprefix(" ")
            length += len(part)
            if length > 131072:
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
            index = delta.get("index")
            if type(index) is not int or index < 0 or index > 15:
                raise ProviderError("provider_limit", "Tool call index không hợp lệ.")
            item = self.items.setdefault(index, {"id":"","type":"function","function":{"name":"","arguments":""}})
            if delta.get("type", "function") != "function":
                raise ProviderError()
            item["id"] += delta.get("id") or ""
            fn = delta.get("function") or {}
            item["function"]["name"] += fn.get("name") or ""
            item["function"]["arguments"] += fn.get("arguments") or ""
            if len(item["id"]) > 256 or len(item["function"]["name"]) > 100 or len(item["function"]["arguments"]) > 20000:
                raise ProviderError("provider_limit", "Tool arguments quá lớn.")

    def complete(self):
        calls = [self.items[k] for k in sorted(self.items)]
        ids = [c["id"] for c in calls]
        if any(not c["id"] or not c["function"]["name"] for c in calls) or len(set(ids)) != len(ids):
            raise ProviderError()
        return calls
