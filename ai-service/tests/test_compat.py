import httpx
import pytest

from app.infrastructure.llm.client import LLMClient
from app.infrastructure.llm.stream_parser import ProviderError


@pytest.mark.parametrize(
    "reason,ok", [("stop", True), ("tool_calls", False), (None, False)]
)
async def test_optional_done_requires_finish_reason(settings, reason, ok):
    import json

    settings.llm_require_done = False
    raw = (
        "data: "
        + json.dumps({"choices": [{"index": 0, "delta": {}, "finish_reason": reason}]})
        + "\n\n"
    )
    async with httpx.AsyncClient(
        transport=httpx.MockTransport(
            lambda r: httpx.Response(
                200, headers={"content-type": "text/event-stream"}, content=raw
            )
        )
    ) as http:
        if ok:
            assert len([c async for c in LLMClient(settings, http).stream([], [])]) == 1
        else:
            with pytest.raises(ProviderError):
                _ = [c async for c in LLMClient(settings, http).stream([], [])]
