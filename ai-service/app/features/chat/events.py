from dataclasses import dataclass
from typing import Literal

EventName = Literal[
    "meta", "delta", "tool_start", "tool_result", "usage", "done", "error"
]


@dataclass(frozen=True)
class ChatEvent:
    name: EventName
    data: dict
