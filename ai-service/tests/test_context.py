import json

import pytest

from app.features.chat.context import ContextTooLarge, build_context, user_content
from app.features.chat.schemas import ChatRequest
from app.features.prompts.templates import MODES


@pytest.mark.parametrize("mode", list(MODES))
def test_context_modes_and_whole_tool_turns(settings, mode):
    body = ChatRequest(
        conversation_id="c", problem_id="joins-01", mode=mode, message="hi"
    )
    older = [
        {"role": "user", "content": "old"},
        {"role": "assistant", "content": "old reply"},
    ]
    recent = [
        {"role": "user", "content": "recent"},
        {"role": "assistant", "content": None, "tool_calls": [{"id": "t"}]},
        {"role": "tool", "tool_call_id": "t", "content": "mock"},
        {"role": "assistant", "content": "answer"},
    ]
    settings.max_history_messages = 4
    messages = build_context(body, [recent, older], settings)
    assert messages[1:-1] == recent
    assert MODES[mode] in messages[0]["content"]
    assert messages[-1]["content"] == user_content(body)
    assert "old" not in json.dumps(messages)


def test_context_rejects_oversized_current_input(settings):
    body = ChatRequest(conversation_id="c", problem_id="joins-01", message="x" * 6000)
    settings.max_context_chars = 4000
    with pytest.raises(ContextTooLarge):
        build_context(body, [], settings)
