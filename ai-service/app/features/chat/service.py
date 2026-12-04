import asyncio
import json
import logging
from contextlib import aclosing
from time import monotonic
from uuid import uuid4

from anyio import CancelScope

from app.core.errors import (
    ConflictError,
    DomainValidationError,
    NotFoundError,
    PayloadTooLargeError,
    ServiceUnavailableError,
    ToolValidationError,
)
from app.features.chat.context import ContextTooLarge, build_context, size, user_content
from app.features.chat.events import ChatEvent
from app.infrastructure.database.session import Busy
from app.infrastructure.llm.types import (
    Finished,
    ProviderError,
    TextDelta,
    ToolCall,
    Usage,
)

log = logging.getLogger(__name__)

MAX_TOOL_RESULT_CHARS = 20_000
VALID_FINISH_REASONS = ("stop", "length", "tool_calls", "content_filter")
FINISH_REASON_STATUS = {
    "stop": "completed",
    "length": "truncated",
    "content_filter": "filtered",
}


class ChatService:
    def __init__(self, settings, repo, registry, llm, models=None):
        self.settings = settings
        self.repo = repo
        self.registry = registry
        self.llm = llm
        self.models = models

    def ensure_ready(self) -> None:
        is_configured = getattr(self.llm, "is_configured", None)
        if callable(is_configured) and not is_configured():
            raise ServiceUnavailableError(
                "Cấu hình LLM_API_KEY và LLM_MODEL trước khi chat",
                code="llm_unconfigured",
            )

    async def resolve_model(self, model_id: str | None = None) -> dict | None:
        if self.models is not None:
            if model_id:
                model = await self.models.get_active(model_id)
                if model is None:
                    raise DomainValidationError("Model không tồn tại hoặc đã bị tắt")
                return model
            default_model = await self.models.get_default()
            if default_model is None:
                raise ServiceUnavailableError(
                    "Chưa cấu hình model mặc định",
                    code="llm_unconfigured",
                )
            return default_model
        self.ensure_ready()
        return None

    async def prepare_turn(
        self, body, user_id: str, conversation: dict
    ) -> tuple[str, list[dict]]:
        if body.problem_id != conversation["problem_id"]:
            raise DomainValidationError("Bài phải trùng với bài của hội thoại")
        # Reserve before reading history so a concurrent turn cannot change context.
        turn_id = str(uuid4())
        try:
            await self.repo.start_turn(
                body.conversation_id,
                user_id,
                user_content(body),
                turn_id,
            )
        except Busy as exc:
            raise ConflictError("Hội thoại đang xử lý một lượt khác") from exc
        except LookupError as exc:
            raise NotFoundError("Hội thoại không tồn tại") from exc
        except BaseException:
            await self.cancel(turn_id)
            raise
        try:
            groups = await self.repo.history(body.conversation_id, user_id)
            messages = build_context(body, groups, self.settings)
        except ContextTooLarge as exc:
            await self.repo.finish_turn(turn_id, "error", "context_limit")
            raise PayloadTooLargeError(
                "Context quá lớn; rút ngắn câu hỏi hoặc SQL", code="context_limit"
            ) from exc
        except BaseException:
            await self.cancel(turn_id)
            raise
        return turn_id, messages

    async def cancel(self, turn_id: str) -> None:
        with CancelScope(shield=True):
            await self.repo.finish_turn(turn_id, "cancelled", "client_disconnected")

    async def run(self, turn_id: str, body, messages: list[dict], emit) -> None:
        async def send(name: str, data: dict) -> None:
            await emit(ChatEvent(name, data))

        try:
            async with asyncio.timeout(self.settings.turn_timeout_seconds):
                await self.run_turn(turn_id, body, messages, send)
        except asyncio.CancelledError:
            await self.cancel(turn_id)
            raise
        except TimeoutError:
            await self.repo.finish_turn(turn_id, "error", "turn_timeout")
            await send(
                "error",
                {
                    "code": "turn_timeout",
                    "message": "Lượt chat vượt thời gian cho phép.",
                },
            )
        except ProviderError as exc:
            await self.repo.finish_turn(turn_id, "error", exc.code)
            await send("error", {"code": exc.code, "message": exc.message})
        except Exception as exc:
            log.error("Chat failed: turn=%s type=%s", turn_id, type(exc).__name__)
            await self.repo.finish_turn(turn_id, "error", "internal_error")
            await send(
                "error",
                {"code": "internal_error", "message": "Không thể hoàn tất lượt chat."},
            )

    async def run_turn(self, turn_id: str, body, messages: list[dict], emit) -> None:
        model_config = await self.resolve_model(getattr(body, "model_id", None))
        known_usage = {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0}
        usage_complete = True
        output_chars = 0

        for round_index in range(self.settings.max_tool_rounds + 1):
            if size(messages) > self.settings.max_context_chars:
                raise ProviderError(
                    "context_limit", "Context và tool results vượt giới hạn."
                )
            (
                call_id,
                text,
                calls,
                usage,
                reason,
                output_chars,
            ) = await self._run_llm_round(
                turn_id, body, messages, output_chars, emit, model_config
            )
            if usage is None:
                usage_complete = False
            else:
                for key in known_usage:
                    known_usage[key] += usage[key]
            await emit(
                "usage",
                {
                    "call_id": call_id,
                    "call": usage,
                    "total_known": known_usage.copy(),
                    "complete": usage_complete,
                },
            )
            if not calls:
                status = FINISH_REASON_STATUS[reason]
                await self.repo.finish_turn(turn_id, status)
                await emit(
                    "done",
                    {
                        "status": status,
                        "finish_reason": reason,
                        "usage_complete": usage_complete,
                    },
                )
                return
            if round_index >= self.settings.max_tool_rounds:
                raise ProviderError(
                    "tool_round_limit", "Đã đạt giới hạn số vòng gọi tool."
                )
            messages.append(
                {"role": "assistant", "content": text or None, "tool_calls": calls}
            )
            for tool_call in calls:
                result = await self._execute_tool_call(turn_id, tool_call, body, emit)
                messages.append(
                    {
                        "role": "tool",
                        "tool_call_id": tool_call["id"],
                        "content": json.dumps(result, ensure_ascii=False),
                    }
                )

    async def _run_llm_round(
        self,
        turn_id: str,
        body,
        messages: list[dict],
        output_chars: int,
        emit,
        model_config: dict | None = None,
    ) -> tuple[str, str, list[dict], dict | None, str, int]:
        model_name = model_config["model_id"] if model_config else self.settings.llm_model
        call_id = await self.repo.start_call(turn_id, model_name)
        started_at = monotonic()
        usage = None
        reason = None
        text = ""
        calls: list[dict] = []
        call_status = "error"
        error: str | None = "provider_protocol"

        try:
            stream_iter = (
                self.llm.stream(
                    messages, self.registry.definitions(), model_config=model_config
                )
                if model_config is not None
                else self.llm.stream(messages, self.registry.definitions())
            )
            async with aclosing(stream_iter) as stream:
                async for event in stream:
                    if isinstance(event, TextDelta):
                        text += event.text
                        output_chars += len(event.text)
                        if output_chars > self.settings.max_output_chars:
                            raise ProviderError(
                                "output_limit", "Câu trả lời vượt giới hạn độ dài."
                            )
                        await emit("delta", {"content": event.text, "call_id": call_id})
                    elif isinstance(event, Usage):
                        usage = event.as_dict()
                    elif isinstance(event, ToolCall):
                        calls.append(event.as_message())
                    elif isinstance(event, Finished):
                        reason = event.reason
                    else:
                        raise ProviderError()
            if reason not in VALID_FINISH_REASONS or bool(calls) != (
                reason == "tool_calls"
            ):
                raise ProviderError()
            # Validate the whole batch before persisting or exposing arguments.
            for tool_call in calls:
                try:
                    self.registry.validate_sql(
                        tool_call["function"]["name"],
                        tool_call["function"]["arguments"],
                        body.sql,
                    )
                except ToolValidationError as exc:
                    raise ProviderError(exc.code, exc.message) from exc
            call_status, error = "completed", None
        except asyncio.CancelledError:
            call_status, error = "cancelled", "cancelled"
            raise
        except ProviderError as exc:
            error = exc.code
            raise
        finally:
            await self.repo.complete_llm_call(
                call_id,
                text,
                calls if call_status == "completed" else None,
                call_status,
                int((monotonic() - started_at) * 1000),
                usage,
                reason,
                error,
            )
        return call_id, text, calls, usage, reason, output_chars

    async def _execute_tool_call(
        self, turn_id: str, tool_call: dict, body, emit
    ) -> dict:
        execution_id = await self.repo.start_tool(turn_id, tool_call)
        started_at = monotonic()
        fn = tool_call["function"]
        try:
            await emit(
                "tool_start",
                {
                    "tool_call_id": tool_call["id"],
                    "name": fn["name"],
                    "arguments": fn["arguments"],
                },
            )
            async with asyncio.timeout(self.settings.tool_timeout_seconds):
                result = await self.registry.execute(
                    fn["name"], fn["arguments"], body.problem_id, body.sql
                )
            if len(json.dumps(result)) > MAX_TOOL_RESULT_CHARS:
                result = {"ok": False, "error": {"code": "tool_result_limit"}}
        except TimeoutError:
            result = {
                "ok": False,
                "error": {"code": "tool_timeout", "message": "Tool quá thời gian."},
            }
        except asyncio.CancelledError:
            await self.repo.complete_tool(
                execution_id,
                "cancelled",
                None,
                int((monotonic() - started_at) * 1000),
            )
            raise
        except Exception:
            result = {
                "ok": False,
                "error": {"code": "tool_error", "message": "Tool không hoàn tất."},
            }
        await self.repo.complete_tool(
            execution_id,
            "completed" if result["ok"] else "error",
            result,
            int((monotonic() - started_at) * 1000),
        )
        await emit(
            "tool_result",
            {"tool_call_id": tool_call["id"], "name": fn["name"], **result},
        )
        return result
