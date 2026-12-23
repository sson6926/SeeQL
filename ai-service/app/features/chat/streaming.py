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


STREAM_QUEUE_MAXSIZE = 32
QUEUE_POLL_INTERVAL_SECONDS = 0.25
HEARTBEAT_INTERVAL_SECONDS = 10


def encode(event: ChatEvent) -> str:
    return (
        f"event: {event.name}\ndata: {json.dumps(event.data, ensure_ascii=False)}\n\n"
    )


async def stream_events(
    service, turn_id: str, body, messages: list[dict], model_name: str | None = None
):
    queue: asyncio.Queue[ChatEvent] = asyncio.Queue(maxsize=STREAM_QUEUE_MAXSIZE)
    task = asyncio.create_task(service.run(turn_id, body, messages, queue.put))
    last_heartbeat = monotonic()
    try:
        yield encode(
            ChatEvent(
                "meta",
                {
                    "conversation_id": body.conversation_id,
                    "turn_id": turn_id,
                    "model": model_name or service.settings.llm_model,
                },
            )
        )
        while not task.done() or not queue.empty():
            try:
                yield encode(
                    await asyncio.wait_for(
                        queue.get(), timeout=QUEUE_POLL_INTERVAL_SECONDS
                    )
                )
            except TimeoutError:
                if (
                    not task.done()
                    and monotonic() - last_heartbeat >= HEARTBEAT_INTERVAL_SECONDS
                ):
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
                await service.cancel(turn_id)
