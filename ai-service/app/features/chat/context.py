import json

from app.features.prompts.templates import system_prompt


class ContextTooLarge(Exception):
    pass


def user_content(body):
    return json.dumps({"message": body.message, "sql": body.sql}, ensure_ascii=False)


def size(messages):
    return len(json.dumps(messages, ensure_ascii=False))


def build_context(body, groups, settings):
    first = {"role": "system", "content": system_prompt(body.mode, body.problem_id)}
    current = {"role": "user", "content": user_content(body)}
    messages = [first, current]
    if size(messages) > settings.max_context_chars:
        raise ContextTooLarge()
    history = []
    for group in groups:
        candidate = group + history
        if (
            len(candidate) > settings.max_history_messages
            or size([first, *candidate, current]) > settings.max_context_chars
        ):
            break
        history = candidate
    return [first, *history, current]
