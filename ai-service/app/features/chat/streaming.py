import asyncio
import json
from time import monotonic

from anyio import CancelScope
from starlette.responses import StreamingResponse

from app.features.chat.events import ChatEvent


class ChatStreamingResponse(StreamingResponse):
    """Close the generator even when ASGI send() fails before/after a yield."""

    def __init__(self, content, *, on_close, **kwargs):
        super().__init__(content, **kwargs)
        self.on_close = on_close

    async def __call__(self, scope, receive, send):
        try:
            await super().__call__(scope, receive, send)
        finally:
            with CancelScope(shield=True):
                try:
                    await self.body_iterator.aclose()
                finally:
                    await self.on_close()


def encode(event: ChatEvent):
    return (
        f"event: {event.name}\ndata: {json.dumps(event.data, ensure_ascii=False)}\n\n"
    )


async def stream_events(service, tid, body, messages):
    queue = asyncio.Queue(maxsize=32)
    task = asyncio.create_task(service.run(tid, body, messages, queue.put))
    last_heartbeat = monotonic()
    try:
        yield encode(
            ChatEvent(
                "meta",
                {
                    "conversation_id": body.conversation_id,
                    "turn_id": tid,
                    "model": service.s.llm_model,
                },
            )
        )
        while not task.done() or not queue.empty():
            try:
                yield encode(await asyncio.wait_for(queue.get(), timeout=0.25))
            except TimeoutError:
                if not task.done() and monotonic() - last_heartbeat >= 10:
                    last_heartbeat = monotonic()
                    yield ": keep-alive\n\n"
        await task
    finally:
        with CancelScope(shield=True):
            if not task.done():
                task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
            finally:
                # Also covers closing immediately after meta, before run() starts.
                await service.cancel(tid)
