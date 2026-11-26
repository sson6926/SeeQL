import asyncio
import json
import logging
from contextlib import aclosing
from time import monotonic

from app.features.chat.events import sse
from app.features.context.builder import size
from app.features.tools.schemas import definitions
from app.infrastructure.llm.stream_parser import ProviderError, ToolAccumulator

log = logging.getLogger(__name__)


class ChatService:
    def __init__(self, settings, repo, registry, llm):
        self.s, self.repo, self.registry, self.llm = settings, repo, registry, llm

    async def events(self, tid, body, messages):
        queue = asyncio.Queue(maxsize=32)

        async def emit(event, data):
            await queue.put(sse(event, data))

        async def run():
            try:
                async with asyncio.timeout(self.s.turn_timeout_seconds):
                    await self.run_turn(tid, body, messages, emit)
            except asyncio.CancelledError:
                self.repo.finish(tid, "cancelled", "client_disconnected")
                raise
            except TimeoutError:
                self.repo.finish(tid, "error", "turn_timeout")
                await emit("error", {"code":"turn_timeout","message":"Lượt chat vượt thời gian cho phép."})
            except ProviderError as exc:
                self.repo.finish(tid, "error", exc.code)
                await emit("error", {"code":exc.code,"message":exc.message})
            except Exception as exc:
                # No raw provider body, prompt, arguments or secrets in logs/events.
                log.error("Chat failed: turn=%s type=%s", tid, type(exc).__name__)
                self.repo.finish(tid, "error", "internal_error")
                await emit("error", {"code":"internal_error","message":"Không thể hoàn tất lượt chat."})
            finally:
                # Generator cancellation cancels this task, so never block in finally.
                pass

        task = asyncio.create_task(run())
        last_heartbeat = monotonic()
        try:
            yield sse("meta", {"conversation_id":body.conversation_id,"turn_id":tid,"model":self.s.llm_model})
            while not task.done() or not queue.empty():
                try:
                    item = await asyncio.wait_for(queue.get(), timeout=0.25)
                    yield item
                except TimeoutError:
                    # A comment keeps quiet upstream/tool phases visible to proxies.
                    if not task.done():
                        # Limit heartbeat frequency independently from completion polling.
                        now = monotonic()
                        if now - last_heartbeat >= 10:
                            last_heartbeat = now
                            yield ": keep-alive\n\n"
            await task
        finally:
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
            self.repo.finish(tid, "cancelled", "client_disconnected")

    async def run_turn(self, tid, body, messages, emit):
        known_usage = {"prompt_tokens":0,"completion_tokens":0,"total_tokens":0}
        usage_complete = True
        output_chars = 0
        for round_index in range(self.s.max_tool_rounds + 1):
            if size(messages) > self.s.max_context_chars:
                raise ProviderError("context_limit", "Context và tool results vượt giới hạn.")
            call_id = self.repo.start_call(tid, self.s.llm_model)
            started = monotonic()
            usage, reason, text = None, None, ""
            tools = ToolAccumulator()
            call_status, error = "error", "provider_protocol"
            try:
                async with aclosing(self.llm.stream(messages, definitions())) as stream:
                    async for chunk in stream:
                        if chunk.get("usage") is not None:
                            value = chunk["usage"]
                            if not isinstance(value, dict) or any(type(value.get(k)) is not int or value[k] < 0 for k in known_usage):
                                raise ProviderError()
                            usage = {k:value[k] for k in known_usage}
                        choices = chunk.get("choices", [])
                        if not isinstance(choices, list) or len(choices) > 1:
                            raise ProviderError()
                        if not choices:
                            continue
                        choice = choices[0]
                        if choice.get("index", 0) != 0:
                            raise ProviderError()
                        delta = choice.get("delta") or {}
                        content = delta.get("content")
                        if content:
                            if reason is not None or not isinstance(content, str):
                                raise ProviderError()
                            text += content
                            output_chars += len(content)
                            if output_chars > self.s.max_output_chars:
                                raise ProviderError("output_limit", "Câu trả lời vượt giới hạn độ dài.")
                            await emit("delta", {"content":content,"call_id":call_id})
                        if delta.get("tool_calls"):
                            if reason is not None:
                                raise ProviderError()
                            tools.add(delta["tool_calls"])
                        if choice.get("finish_reason") is not None:
                            reason = choice["finish_reason"]
                calls = tools.complete()
                if reason not in ("stop", "length", "tool_calls", "content_filter"):
                    raise ProviderError("provider_truncated", "Provider không gửi finish_reason hợp lệ.")
                if bool(calls) != (reason == "tool_calls"):
                    raise ProviderError()
                call_status, error = "completed", None
            except asyncio.CancelledError:
                call_status, error = "cancelled", "cancelled"
                raise
            except ProviderError as exc:
                error = exc.code
                raise
            finally:
                self.repo.message(tid, "assistant", text or None, tools.complete() if call_status == "completed" and tools.items else None)
                self.repo.finish_call(call_id, call_status, int((monotonic()-started)*1000), usage, reason, error)
            if usage is None:
                usage_complete = False
            else:
                for key in known_usage:
                    known_usage[key] += usage[key]
            await emit("usage", {"call_id":call_id,"call":usage,"total_known":known_usage.copy(),"complete":usage_complete})
            if not calls:
                status = {"stop":"completed","length":"truncated","content_filter":"filtered"}[reason]
                self.repo.finish(tid, status)
                await emit("done", {"status":status,"finish_reason":reason,"usage_complete":usage_complete})
                return
            if round_index >= self.s.max_tool_rounds:
                raise ProviderError("tool_round_limit", "Đã đạt giới hạn số vòng gọi tool.")
            messages.append({"role":"assistant","content":text or None,"tool_calls":calls})
            for tc in calls:
                eid = self.repo.start_tool(tid, tc)
                started = monotonic()
                fn = tc["function"]
                try:
                    is_mock = fn["name"] in ("get_database_schema", "check_sql")
                    await emit("tool_start", {"tool_call_id":tc["id"],"name":fn["name"],"arguments":fn["arguments"],"mock":is_mock})
                    async with asyncio.timeout(self.s.tool_timeout_seconds):
                        result = await self.registry.execute(fn["name"], fn["arguments"], body.problem_id)
                    if len(json.dumps(result)) > 20000:
                        result = {"ok":False,"mock":is_mock,"error":{"code":"tool_result_limit"}}
                except TimeoutError:
                    result = {"ok":False,"mock":is_mock,"error":{"code":"tool_timeout","message":"Tool quá thời gian."}}
                except asyncio.CancelledError:
                    self.repo.finish_tool(eid, "cancelled", None, int((monotonic()-started)*1000))
                    raise
                except Exception:
                    result = {"ok":False,"mock":is_mock,"error":{"code":"tool_error","message":"Tool không hoàn tất."}}
                self.repo.finish_tool(eid, "completed" if result["ok"] else "error", result, int((monotonic()-started)*1000))
                raw_result = json.dumps(result, ensure_ascii=False)
                messages.append({"role":"tool","tool_call_id":tc["id"],"content":raw_result})
                self.repo.message(tid, "tool", raw_result, tool_call_id=tc["id"])
                await emit("tool_result", {"tool_call_id":tc["id"],"name":fn["name"],**result})
