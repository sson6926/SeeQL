from dataclasses import dataclass
from typing import AsyncIterator, Protocol


class ProviderError(Exception):
    def __init__(
        self, code="provider_protocol", message="Stream từ provider không hợp lệ."
    ):
        self.code, self.message = code, message
        super().__init__(code)


@dataclass(frozen=True)
class TextDelta:
    text: str


@dataclass(frozen=True)
class ToolCall:
    id: str
    name: str
    arguments: str

    def as_message(self):
        return {
            "id": self.id,
            "type": "function",
            "function": {"name": self.name, "arguments": self.arguments},
        }


@dataclass(frozen=True)
class Usage:
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int

    def as_dict(self):
        return {
            "prompt_tokens": self.prompt_tokens,
            "completion_tokens": self.completion_tokens,
            "total_tokens": self.total_tokens,
        }


@dataclass(frozen=True)
class Finished:
    reason: str


LLMEvent = TextDelta | ToolCall | Usage | Finished


class LLMProvider(Protocol):
    def stream(
        self, messages: list[dict], tools: list[dict]
    ) -> AsyncIterator[LLMEvent]: ...
