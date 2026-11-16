import asyncio
import json
import logging
from contextlib import aclosing
from time import monotonic

from anyio import CancelScope

from app.features.chat.context import size
from app.features.chat.events import ChatEvent
from app.infrastructure.backend.client import BackendError
from app.infrastructure.llm.types import (
    Finished,
    ProviderError,
    TextDelta,
    ToolCall,
    Usage,
)

log = logging.getLogger(__name__)


class ChatService:
    def __init__(self, settings, repo, registry, llm):
        self.s, self.repo, self.registry, self.llm = settings, repo, registry, llm

    async def cancel(self, tid):
        with CancelScope(shield=True):
            await self.repo.finish_turn(tid, "cancelled", "client_disconnected")

    async def run(self, tid, body, messages, emit):
        async def send(name, data):
            await emit(ChatEvent(name, data))

        try:
            async with asyncio.timeout(self.s.turn_timeout_seconds):
                await self.run_turn(tid, body, messages, send)
        except asyncio.CancelledError:
            await self.cancel(tid)
            raise
        except TimeoutError:
            await self.repo.finish_turn(tid, "error", "turn_timeout")
            await send(
                "error",
                {
                    "code": "turn_timeout",
                    "message": "Lượt chat vượt thời gian cho phép.",
                },
            )
        except ProviderError as exc:
            await self.repo.finish_turn(tid, "error", exc.code)
            await send("error", {"code": exc.code, "message": exc.message})
        except Exception as exc:
            log.error("Chat failed: turn=%s type=%s", tid, type(exc).__name__)
            await self.repo.finish_turn(tid, "error", "internal_error")
            await send(
                "error",
                {"code": "internal_error", "message": "Không thể hoàn tất lượt chat."},
            )

    async def run_turn(self, tid, body, messages, emit):
        known_usage = {"prompt_tokens": 0, "completion_tokens": 0, "total_tokens": 0}
        usage_complete, output_chars = True, 0
        for round_index in range(self.s.max_tool_rounds + 1):
            if size(messages) > self.s.max_context_chars:
                raise ProviderError(
                    "context_limit", "Context và tool results vượt giới hạn."
                )
            call_id = await self.repo.start_call(tid, self.s.llm_model)
            started = monotonic()
            usage, reason, text, calls = None, None, "", []
            call_status, error = "error", "provider_protocol"
            try:
                async with aclosing(
                    self.llm.stream(messages, self.registry.definitions())
                ) as stream:
                    async for event in stream:
                        if isinstance(event, TextDelta):
                            text += event.text
                            output_chars += len(event.text)
                            if output_chars > self.s.max_output_chars:
                                raise ProviderError(
                                    "output_limit", "Câu trả lời vượt giới hạn độ dài."
                                )
                            await emit(
                                "delta", {"content": event.text, "call_id": call_id}
                            )
                        elif isinstance(event, Usage):
                            usage = event.as_dict()
                        elif isinstance(event, ToolCall):
                            calls.append(event.as_message())
                        elif isinstance(event, Finished):
                            reason = event.reason
                        else:
                            raise ProviderError()
                if reason not in (
                    "stop",
                    "length",
                    "tool_calls",
                    "content_filter",
                ) or bool(calls) != (reason == "tool_calls"):
                    raise ProviderError()
                # Validate the whole batch before persisting or exposing arguments.
                for tc in calls:
                    try:
                        self.registry.validate_sql(
                            tc['function']['name'], tc['function']['arguments'], body.sql
                        )
                    except BackendError as exc:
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
                    int((monotonic() - started) * 1000),
                    usage,
                    reason,
                    error,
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
                status = {
                    "stop": "completed",
                    "length": "truncated",
                    "content_filter": "filtered",
                }[reason]
                await self.repo.finish_turn(tid, status)
                await emit(
                    "done",
                    {
                        "status": status,
                        "finish_reason": reason,
                        "usage_complete": usage_complete,
                    },
                )
                return
            if round_index >= self.s.max_tool_rounds:
                raise ProviderError(
                    "tool_round_limit", "Đã đạt giới hạn số vòng gọi tool."
                )
            messages.append(
                {"role": "assistant", "content": text or None, "tool_calls": calls}
            )
            for tc in calls:
                eid = await self.repo.start_tool(tid, tc)
                started = monotonic()
                fn = tc["function"]
                tool = self.registry.get(fn["name"])
                is_mock = bool(tool and tool.is_mock)
                try:
                    await emit(
                        "tool_start",
                        {
                            "tool_call_id": tc["id"],
                            "name": fn["name"],
                            "arguments": fn["arguments"],
                            "mock": is_mock,
                        },
                    )
                    async with asyncio.timeout(self.s.tool_timeout_seconds):
                        result = await self.registry.execute(
                            fn["name"], fn["arguments"], body.problem_id, body.sql
                        )
                    if len(json.dumps(result)) > 20000:
                        result = {
                            "ok": False,
                            "mock": is_mock,
                            "error": {"code": "tool_result_limit"},
                        }
                except TimeoutError:
                    result = {
                        "ok": False,
                        "mock": is_mock,
                        "error": {
                            "code": "tool_timeout",
                            "message": "Tool quá thời gian.",
                        },
                    }
                except asyncio.CancelledError:
                    await self.repo.complete_tool(
                        eid,
                        "cancelled",
                        None,
                        int((monotonic() - started) * 1000),
                    )
                    raise
                except Exception:
                    result = {
                        "ok": False,
                        "mock": is_mock,
                        "error": {
                            "code": "tool_error",
                            "message": "Tool không hoàn tất.",
                        },
                    }
                await self.repo.complete_tool(
                    eid,
                    "completed" if result["ok"] else "error",
                    result,
                    int((monotonic() - started) * 1000),
                )
                messages.append(
                    {
                        "role": "tool",
                        "tool_call_id": tc["id"],
                        "content": json.dumps(result, ensure_ascii=False),
                    }
                )
                await emit(
                    "tool_result",
                    {"tool_call_id": tc["id"], "name": fn["name"], **result},
                )
