import asyncio
import json
import sqlite3
from pathlib import Path

import pytest
from sqlalchemy import event, inspect, text
from sqlalchemy.exc import IntegrityError, InvalidRequestError

from app.features.chat.repository import ChatRepository
from app.features.conversations.repository import ConversationRepository
from app.infrastructure.database.models import (
    Conversation,
    LLMCall,
    Message,
    Turn,
)
from app.infrastructure.database.session import Busy, Database


async def test_reservation_restart_and_cascade(database, conversations, repo):
    cid = (await conversations.create("alice", "test", "joins-01"))["id"]
    tid = await repo.start_turn(cid, "alice", "hello")
    await repo.start_call(tid, "model")
    tc = {"id": "t", "function": {"name": "test", "arguments": "{"}}
    await repo.start_tool(tid, tc)
    with pytest.raises(Busy):
        await repo.start_turn(cid, "alice", "again")
    with pytest.raises(Busy):
        await conversations.delete(cid, "alice")
    with pytest.raises(LookupError):
        await repo.start_turn(cid, "bob", "no")
    await database.initialize()
    turn = (await conversations.detail(cid, "alice"))["turns"][0]
    assert (
        turn["status"]
        == turn["llm_calls"][0]["status"]
        == turn["tools"][0]["status"]
        == "interrupted"
    )
    assert turn["tools"][0]["arguments"] == "{"
    assert await repo.history(cid, "alice") == []
    tid = await repo.start_turn(cid, "alice", "retry")
    await repo.finish_turn(tid, "completed")
    await repo.finish_turn(tid, "cancelled")
    assert (await conversations.detail(cid, "alice"))["turns"][-1][
        "status"
    ] == "completed"
    assert await conversations.delete(cid, "alice")
    async with database.engine.connect() as connection:
        for table in ("turns", "messages", "llm_calls", "tool_executions"):
            assert (
                await connection.execute(text(f"SELECT count(*) FROM {table}"))
            ).scalar() == 0


async def test_batch_history_detail_and_atomic_messages(database, conversations, repo):
    cid = (await conversations.create("alice", "test", "x"))["id"]
    for n in range(12):
        tid = await repo.start_turn(
            cid, "alice", json.dumps({"message": str(n), "sql": "SELECT 1"})
        )
        call = await repo.start_call(tid, "model")
        tc = {
            "id": str(n),
            "type": "function",
            "function": {"name": "test", "arguments": "{}"},
        }
        await repo.complete_llm_call(
            call, "", [tc], "completed", 1, None, "tool_calls", None
        )
        eid = await repo.start_tool(tid, tc)
        await repo.complete_tool(eid, "completed", {"ok": True, "data": n}, 1)
        await repo.complete_tool(eid, "completed", {"ok": True, "data": "duplicate"}, 1)
        await repo.finish_turn(tid, "completed")
    queries = []

    def trace(conn, cursor, statement, parameters, context, executemany):
        queries.append(statement)

    event.listen(database.engine.sync_engine, "before_cursor_execute", trace)
    try:
        detail = await conversations.detail(cid, "alice")
        assert len([q for q in queries if q.startswith("SELECT")]) == 5
        queries.clear()
        history = await repo.history(cid, "alice")
        assert len([q for q in queries if q.startswith(("SELECT", "WITH"))]) == 1
    finally:
        event.remove(database.engine.sync_engine, "before_cursor_execute", trace)
    assert (
        len(history) == 12 and json.loads(history[0][0]["content"])["message"] == "11"
    )
    assert [m["role"] for m in history[0]] == ["user", "assistant", "tool"]
    assert len(detail["turns"][0]["messages"]) == 3
    assert await repo.history(cid, "bob") == []


async def test_legacy_database_is_not_modified(tmp_path):
    path = tmp_path / "legacy.db"
    with sqlite3.connect(path) as db:
        db.execute("CREATE TABLE conversations(id TEXT PRIMARY KEY, title TEXT)")
        db.execute("INSERT INTO conversations VALUES('old','keep me')")
    database = Database(str(path))
    try:
        with pytest.raises(RuntimeError, match="DATABASE_PATH"):
            await database.initialize()
    finally:
        await database.close()
    with sqlite3.connect(path) as db:
        assert db.execute("SELECT * FROM conversations").fetchall() == [
            ("old", "keep me")
        ]


async def test_business_tables(database):
    async with database.engine.connect() as connection:
        tables = await connection.run_sync(
            lambda c: set(inspect(c).get_table_names()) - {"sqlite_sequence"}
        )
    assert tables == {
        "conversations",
        "turns",
        "messages",
        "llm_calls",
        "tool_executions",
        "llm_models",
        "rec_model_versions",
        "rec_impressions",
    }


async def test_existing_v2_database_is_compatible(tmp_path):
    path = tmp_path / "v2.db"
    with sqlite3.connect(path) as db:
        db.executescript(
            Path(__file__).with_name("fixtures").joinpath("sqlite_v2.sql").read_text()
        )
        db.execute(
            "INSERT INTO conversations(id,user_id,problem_id,title) VALUES('c','alice','x','Existing')"
        )
        db.execute(
            "INSERT INTO turns(id,conversation_id,status) VALUES('t','c','completed')"
        )
        db.execute(
            "INSERT INTO messages(turn_id,role,content) VALUES('t','user',?)",
            ('{"message":"old","sql":"SELECT 1"}',),
        )
        before = db.execute(
            "SELECT name,sql FROM sqlite_master WHERE sql IS NOT NULL ORDER BY name"
        ).fetchall()
    database = Database(str(path))
    try:
        await database.initialize()
        conversations = ConversationRepository(database.sessions)
        repo = ChatRepository(database.sessions)
        assert (await conversations.get("c", "alice"))["title"] == "Existing"
        assert (
            json.loads((await repo.history("c", "alice"))[0][0]["content"])["sql"]
            == "SELECT 1"
        )
        tid = await repo.start_turn("c", "alice", "new message")
        await repo.finish_turn(tid, "completed")
        assert len((await conversations.detail("c", "alice"))["turns"]) == 2
    finally:
        await database.close()
    with sqlite3.connect(path) as db:
        after = db.execute(
            "SELECT name,sql FROM sqlite_master WHERE sql IS NOT NULL ORDER BY name"
        ).fetchall()
    assert [row for row in after if not row[0].startswith(("rec_", "one_active_rec"))] == before
    assert {row[0] for row in after} >= {"rec_model_versions", "rec_impressions"}


async def test_concurrent_reservation_has_one_winner(conversations, repo):
    cid = (await conversations.create("alice", "test", "x"))["id"]
    results = await asyncio.gather(
        repo.start_turn(cid, "alice", "one"),
        repo.start_turn(cid, "alice", "two"),
        return_exceptions=True,
    )
    assert len([r for r in results if isinstance(r, str)]) == 1
    assert len([r for r in results if isinstance(r, Busy)]) == 1
    detail = await conversations.detail(cid, "alice")
    assert len(detail["turns"]) == 1 and len(detail["turns"][0]["messages"]) == 1


async def test_start_turn_rolls_back_on_message_failure(database, conversations, repo):
    cid = (await conversations.create("alice", "test", "x"))["id"]

    def fail(conn, cursor, statement, parameters, context, executemany):
        if statement.startswith("INSERT INTO messages"):
            raise RuntimeError("injected message failure")

    event.listen(database.engine.sync_engine, "before_cursor_execute", fail)
    try:
        with pytest.raises(RuntimeError, match="injected"):
            await repo.start_turn(cid, "alice", "will fail")
    finally:
        event.remove(database.engine.sync_engine, "before_cursor_execute", fail)
    assert (await conversations.detail(cid, "alice"))["turns"] == []
    await repo.start_turn(cid, "alice", "retry")


@pytest.mark.parametrize("kind", ["llm", "tool"])
async def test_completion_rolls_back_with_message(database, conversations, repo, kind):
    cid = (await conversations.create("alice", "test", "x"))["id"]
    tid = await repo.start_turn(cid, "alice", "hello")
    if kind == "llm":
        record_id = await repo.start_call(tid, "model")

        async def complete():
            await repo.complete_llm_call(
                record_id, "answer", None, "completed", 1, None, "stop", None
            )
    else:
        record_id = await repo.start_tool(
            tid, {"id": "tc", "function": {"name": "get_problem", "arguments": "{}"}}
        )

        async def complete():
            await repo.complete_tool(record_id, "completed", {"ok": True}, 1)

    def fail(conn, cursor, statement, parameters, context, executemany):
        if statement.startswith("INSERT INTO messages"):
            raise RuntimeError("injected message failure")

    event.listen(database.engine.sync_engine, "before_cursor_execute", fail)
    try:
        with pytest.raises(RuntimeError, match="injected"):
            await complete()
    finally:
        event.remove(database.engine.sync_engine, "before_cursor_execute", fail)
    turn = (await conversations.detail(cid, "alice"))["turns"][0]
    assert len(turn["messages"]) == 1
    assert turn["llm_calls" if kind == "llm" else "tools"][0]["status"] == "running"
    await complete()
    turn = (await conversations.detail(cid, "alice"))["turns"][0]
    assert len(turn["messages"]) == 2


async def test_relationships_do_not_implicitly_load(database, conversations):
    cid = (await conversations.create("alice", "test", "x"))["id"]
    async with database.sessions() as session:
        row = await session.get(Conversation, cid)
        with pytest.raises(InvalidRequestError, match="lazy='raise'"):
            _ = row.turns


async def test_database_constraints_and_pragmas(database, conversations, repo):
    cid = (await conversations.create("alice", "test", "x"))["id"]
    tid = await repo.start_turn(cid, "alice", "hello")
    async with database.engine.connect() as connection:
        assert (await connection.exec_driver_sql("PRAGMA foreign_keys")).scalar() == 1
        assert (
            await connection.exec_driver_sql("PRAGMA journal_mode")
        ).scalar() == "wal"
    with pytest.raises(IntegrityError):
        async with database.sessions.begin() as session:
            session.add(Turn(id="duplicate", conversation_id=cid))
    with pytest.raises(IntegrityError):
        async with database.sessions.begin() as session:
            session.add(
                LLMCall(id="negative", turn_id=tid, model="m", prompt_tokens=-1)
            )
    with pytest.raises(IntegrityError):
        async with database.sessions.begin() as session:
            session.add(Message(turn_id="missing", role="user", content="x"))


async def test_missing_required_index_is_rejected(tmp_path):
    path = tmp_path / "broken-v2.db"
    with sqlite3.connect(path) as db:
        db.executescript(
            Path(__file__).with_name("fixtures").joinpath("sqlite_v2.sql").read_text()
        )
        db.execute("DROP INDEX one_running_turn")
    database = Database(str(path))
    try:
        with pytest.raises(RuntimeError, match="Incompatible"):
            await database.initialize()
    finally:
        await database.close()


async def test_engine_disposes_connections_on_shutdown(settings, backend):
    from app.main import create_app

    closed = []
    app = create_app(settings, backend=backend)
    engine = app.state.database.engine
    event.listen(
        engine.sync_engine, "close", lambda connection, record: closed.append(True)
    )
    async with app.router.lifespan_context(app):
        await app.state.database.ready()
    assert closed and engine.pool.checkedout() == 0
