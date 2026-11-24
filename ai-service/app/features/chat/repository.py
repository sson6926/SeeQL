import json
from uuid import uuid4

from sqlalchemy import literal_column, select, update

from app.infrastructure.database.models import (
    NOW,
    Conversation,
    LLMCall,
    Message,
    ToolExecution,
    Turn,
)
from app.infrastructure.database.session import Busy, settled_write

MAX_HISTORY_TURNS = 100


class ChatRepository:
    def __init__(self, session_factory):
        self.sessions = session_factory

    @settled_write
    async def start_turn(self, cid, user_id, mode, content, tid=None):
        tid = tid or str(uuid4())
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            if not await session.scalar(
                select(Conversation.id).where(
                    Conversation.id == cid, Conversation.user_id == user_id
                )
            ):
                raise LookupError("Conversation not found")
            if await session.scalar(
                select(Turn.id).where(
                    Turn.conversation_id == cid, Turn.status == "running"
                )
            ):
                raise Busy()
            session.add(Turn(id=tid, conversation_id=cid, mode=mode))
            await session.flush()
            session.add(Message(turn_id=tid, role="user", content=content))
            await session.execute(
                update(Conversation)
                .where(Conversation.id == cid)
                .values(updated_at=NOW)
            )
        return tid

    async def history(self, cid, user_id):
        position = literal_column("turns.rowid")
        recent = (
            select(Turn.id, position.label("position"))
            .join(Conversation)
            .where(
                Conversation.id == cid,
                Conversation.user_id == user_id,
                Turn.status == "completed",
            )
            .order_by(position.desc())
            .limit(MAX_HISTORY_TURNS)
            .cte("recent")
        )
        async with self.sessions() as session:
            rows = await session.scalars(
                select(Message)
                .join(recent, recent.c.id == Message.turn_id)
                .order_by(recent.c.position.desc(), Message.id)
            )
            groups, last = [], None
            for row in rows:
                if last != row.turn_id:
                    groups.append([])
                    last = row.turn_id
                message = {"role": row.role, "content": row.content}
                if row.tool_calls:
                    message["tool_calls"] = json.loads(row.tool_calls)
                if row.tool_call_id:
                    message["tool_call_id"] = row.tool_call_id
                groups[-1].append(message)
            return groups

    @settled_write
    async def finish_turn(self, tid, status, error=None):
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            row = await session.get(Turn, tid)
            if row is None or row.status != "running":
                return
            row.status, row.error_code, row.finished_at = status, error, NOW
            await session.execute(
                update(Conversation)
                .where(Conversation.id == row.conversation_id)
                .values(updated_at=NOW)
            )
            if status in ("cancelled", "error", "interrupted"):
                await session.execute(
                    update(LLMCall)
                    .where(LLMCall.turn_id == tid, LLMCall.status == "running")
                    .values(status=status, error_code=error)
                )
                await session.execute(
                    update(ToolExecution)
                    .where(
                        ToolExecution.turn_id == tid, ToolExecution.status == "running"
                    )
                    .values(status=status)
                )

    @settled_write
    async def start_call(self, tid, model):
        call_id = str(uuid4())
        async with self.sessions.begin() as session:
            session.add(LLMCall(id=call_id, turn_id=tid, model=model))
        return call_id

    @settled_write
    async def complete_llm_call(
        self, call_id, text, calls, status, duration_ms, usage, reason, error
    ):
        usage = usage or {}
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            row = await session.get(LLMCall, call_id)
            if row is None or row.status != "running":
                return
            row.status, row.duration_ms = status, duration_ms
            row.prompt_tokens = usage.get("prompt_tokens")
            row.completion_tokens = usage.get("completion_tokens")
            row.total_tokens = usage.get("total_tokens")
            row.finish_reason, row.error_code = reason, error
            session.add(
                Message(
                    turn_id=row.turn_id,
                    role="assistant",
                    content=text or None,
                    tool_calls=json.dumps(calls) if calls else None,
                )
            )

    @settled_write
    async def start_tool(self, tid, tc):
        eid = str(uuid4())
        async with self.sessions.begin() as session:
            session.add(
                ToolExecution(
                    id=eid,
                    turn_id=tid,
                    tool_call_id=tc["id"],
                    name=tc["function"]["name"],
                    # JSON-encode the raw arguments string so malformed LLM JSON round-trips intact.
                    arguments=json.dumps(tc["function"]["arguments"]),
                )
            )
        return eid

    @settled_write
    async def complete_tool(self, eid, status, result, duration_ms):
        raw = json.dumps(result, ensure_ascii=False) if result is not None else None
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            row = await session.get(ToolExecution, eid)
            if row is None or row.status != "running":
                return
            row.status, row.result, row.duration_ms = status, raw, duration_ms
            if raw is not None:
                session.add(
                    Message(
                        turn_id=row.turn_id,
                        role="tool",
                        content=raw,
                        tool_call_id=row.tool_call_id,
                    )
                )
