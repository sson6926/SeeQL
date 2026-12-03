import json
from uuid import uuid4

from sqlalchemy import delete, literal_column, select, update

from app.infrastructure.database.models import (
    NOW,
    Conversation,
    LLMCall,
    Message,
    ToolExecution,
    Turn,
)
from app.infrastructure.database.session import Busy, settled_write

MAX_CONVERSATIONS_LIST = 100


class ConversationRepository:
    def __init__(self, session_factory):
        self.sessions = session_factory

    @settled_write
    async def create(self, user_id, title, problem_id):
        async with self.sessions.begin() as session:
            row = Conversation(
                id=str(uuid4()), user_id=user_id, title=title, problem_id=problem_id
            )
            session.add(row)
            await session.flush()
            result = row.as_dict()
        return result

    async def list(self, user_id, problem_id=None):
        async with self.sessions() as session:
            stmt = select(Conversation).where(Conversation.user_id == user_id)
            if problem_id is not None:
                stmt = stmt.where(Conversation.problem_id == problem_id)
            rows = await session.scalars(
                stmt.order_by(
                    Conversation.updated_at.desc(),
                    literal_column("conversations.rowid").desc(),
                ).limit(MAX_CONVERSATIONS_LIST)
            )
            return [r.as_dict() for r in rows]

    @settled_write
    async def rename(self, cid, user_id, title):
        async with self.sessions.begin() as session:
            result = await session.execute(
                update(Conversation)
                .where(Conversation.id == cid, Conversation.user_id == user_id)
                .values(title=title, updated_at=NOW)
            )
            if result.rowcount == 0:
                return None
            row = await session.scalar(
                select(Conversation).where(
                    Conversation.id == cid, Conversation.user_id == user_id
                )
            )
            return row.as_dict() if row else None

    async def get(self, cid, user_id):
        async with self.sessions() as session:
            row = await session.scalar(
                select(Conversation).where(
                    Conversation.id == cid, Conversation.user_id == user_id
                )
            )
            return row.as_dict() if row else None

    async def detail(self, cid, user_id):
        # Explicit batch queries keep a fixed five reads and preserve legacy rowid order.
        async with self.sessions.begin() as session:
            row = await session.scalar(
                select(Conversation).where(
                    Conversation.id == cid, Conversation.user_id == user_id
                )
            )
            if row is None:
                return None
            result = row.as_dict()
            turns = [
                t.as_dict()
                for t in await session.scalars(
                    select(Turn)
                    .where(Turn.conversation_id == cid)
                    .order_by(literal_column("turns.rowid"))
                )
            ]
            by_id = {t["id"]: t for t in turns}
            for key, model in (
                ("messages", Message),
                ("llm_calls", LLMCall),
                ("tools", ToolExecution),
            ):
                for turn in turns:
                    turn[key] = []
                query = (
                    select(model)
                    .join(Turn, Turn.id == model.turn_id)
                    .where(Turn.conversation_id == cid)
                    .order_by(literal_column(model.__tablename__ + ".rowid"))
                )
                for child in await session.scalars(query):
                    item = child.as_dict()
                    if key == "messages" and item["tool_calls"]:
                        item["tool_calls"] = json.loads(item["tool_calls"])
                    if key == "tools":
                        item["arguments"] = json.loads(item["arguments"])
                        item["result"] = (
                            json.loads(item["result"]) if item["result"] else None
                        )
                    by_id[item["turn_id"]][key].append(item)
            result["turns"] = turns
            return result

    @settled_write
    async def delete(self, cid, user_id):
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            if not await session.scalar(
                select(Conversation.id).where(
                    Conversation.id == cid, Conversation.user_id == user_id
                )
            ):
                return False
            if await session.scalar(
                select(Turn.id).where(
                    Turn.conversation_id == cid, Turn.status == "running"
                )
            ):
                raise Busy()
            await session.execute(
                delete(Conversation).where(
                    Conversation.id == cid, Conversation.user_id == user_id
                )
            )
            return True
