import asyncio
from functools import wraps
from pathlib import Path

from anyio import CancelScope
from sqlalchemy import CheckConstraint, event, inspect, select, update
from sqlalchemy.engine import URL
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine

from app.infrastructure.database.models import (
    NOW,
    Base,
    Conversation,
    LLMCall,
    ToolExecution,
    Turn,
)


class Busy(Exception):
    pass


def normalize_sql(value):
    return "".join(str(value).split())


def settled_write(method):
    """Finish commit/rollback before propagating cancellation to chat cleanup.

    aiosqlite queues SQL in its worker. Abandoning a commit could let it finish
    after finish_turn(). Keep cancellation shielding at the persistence boundary.
    """

    @wraps(method)
    async def wrapped(*args, **kwargs):
        task = asyncio.create_task(method(*args, **kwargs))
        try:
            return await asyncio.shield(task)
        except asyncio.CancelledError:
            with CancelScope(shield=True):
                while not task.done():
                    try:
                        await asyncio.shield(task)
                    except asyncio.CancelledError:
                        continue
                    except Exception:
                        break
                if not task.cancelled():
                    task.exception()  # retrieve failure without replacing cancellation
            raise

    return wrapped


class Database:
    """One-process SQLite persistence; no session is shared across requests."""

    def __init__(self, path):
        self.path = path
        url = URL.create("sqlite+aiosqlite", database=path)
        self.engine = create_async_engine(url, connect_args={"timeout": 5})
        self.sessions = async_sessionmaker(self.engine, expire_on_commit=False)

        @event.listens_for(self.engine.sync_engine, "connect")
        def configure(connection, _):
            # SQLAlchemy owns BEGIN, including SELECT snapshots and transactional DDL.
            connection.isolation_level = None
            cursor = connection.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()

        @event.listens_for(self.engine.sync_engine, "begin")
        def begin(connection):
            # Write repositories opt in before their first statement.
            mode = connection.get_execution_options().get(
                "sqlite_begin_mode", "DEFERRED"
            )
            connection.exec_driver_sql(
                "BEGIN IMMEDIATE" if mode == "IMMEDIATE" else "BEGIN"
            )

    @staticmethod
    def _validate(connection):
        inspector = inspect(connection)
        tables = set(inspector.get_table_names()) - {"sqlite_sequence"}
        expected = Base.metadata.tables
        message = "Incompatible AI database. Set DATABASE_PATH to a new file; existing data was not reset."
        if tables != set(expected):
            raise RuntimeError(message)
        for name, table in expected.items():
            columns = {c["name"]: c for c in inspector.get_columns(name)}
            if set(columns) != set(table.columns.keys()):
                raise RuntimeError(message)
            if inspector.get_pk_constraint(name)["constrained_columns"] != [
                c.name for c in table.primary_key
            ]:
                raise RuntimeError(message)
            for column in table.columns:
                actual = columns[column.name]
                if not isinstance(actual["type"], type(column.type)):
                    raise RuntimeError(message)
                # Legacy SQLite TEXT PRIMARY KEY permits NULL in PRAGMA metadata.
                if not column.primary_key and actual["nullable"] != column.nullable:
                    raise RuntimeError(message)
            # SQLite's PRAGMA reports inline ON DELETE clauses reliably; SQLAlchemy
            # reflection can omit options for the compact pre-ORM DDL.
            foreign_keys = {
                ((f["from"],), f["table"], (f["to"],), f["on_delete"])
                for f in connection.exec_driver_sql(
                    f"PRAGMA foreign_key_list('{name}')"
                ).mappings()
            }
            expected_fks = {
                (
                    tuple(c.parent.name for c in fk.elements),
                    fk.referred_table.name,
                    tuple(c.column.name for c in fk.elements),
                    fk.ondelete,
                )
                for fk in table.foreign_key_constraints
            }
            if foreign_keys != expected_fks:
                raise RuntimeError(message)
            checks = {
                normalize_sql(c["sqltext"])
                for c in inspector.get_check_constraints(name)
            }
            if checks != {
                normalize_sql(c.sqltext)
                for c in table.constraints
                if isinstance(c, CheckConstraint)
            }:
                raise RuntimeError(message)
            indexes = {i["name"]: i for i in inspector.get_indexes(name)}
            for index in table.indexes:
                actual = indexes.get(index.name)
                if actual is None or bool(actual["unique"]) != index.unique:
                    raise RuntimeError(message)
                # Compare SQLite index layout without relying on SQL string formatting.
                layout = (
                    connection.exec_driver_sql(f"PRAGMA index_xinfo('{index.name}')")
                    .mappings()
                    .all()
                )
                actual_columns = [r["name"] for r in layout if r["key"]]
                expected_columns = [
                    getattr(e, "name", str(e).split()[0]) for e in index.expressions
                ]
                if actual_columns != expected_columns:
                    raise RuntimeError(message)
                where = actual.get("dialect_options", {}).get("sqlite_where")
                expected_where = index.dialect_options["sqlite"].get("where")
                if normalize_sql(where if where is not None else "") != normalize_sql(
                    expected_where if expected_where is not None else ""
                ):
                    raise RuntimeError(message)

    async def ready(self):
        async with self.engine.connect() as connection:
            await connection.run_sync(self._validate)

    async def initialize(self):
        Path(self.path).parent.mkdir(parents=True, exist_ok=True)
        async with self.engine.begin() as connection:
            tables = await connection.run_sync(lambda c: inspect(c).get_table_names())
            existing = set(tables) - {"sqlite_sequence"}
            if not existing:
                await connection.run_sync(Base.metadata.create_all)
            elif "llm_models" not in existing and existing == set(
                Base.metadata.tables
            ) - {"llm_models"}:
                await connection.run_sync(
                    lambda c: Base.metadata.tables["llm_models"].create(
                        c, checkfirst=True
                    )
                )
            await connection.run_sync(self._validate)
        # WAL must be configured outside a transaction.
        async with self.engine.connect() as connection:
            raw = await connection.get_raw_connection()
            cursor = await raw.driver_connection.execute("PRAGMA journal_mode=WAL")
            await cursor.close()
        await self.recover()

    @settled_write
    async def recover(self):
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            running = select(Turn.conversation_id).where(Turn.status == "running")
            await session.execute(
                update(Conversation)
                .where(Conversation.id.in_(running))
                .values(updated_at=NOW)
            )
            await session.execute(
                update(Turn)
                .where(Turn.status == "running")
                .values(
                    status="interrupted",
                    error_code="service_restarted",
                    finished_at=NOW,
                )
            )
            await session.execute(
                update(LLMCall)
                .where(LLMCall.status == "running")
                .values(status="interrupted", error_code="service_restarted")
            )
            await session.execute(
                update(ToolExecution)
                .where(ToolExecution.status == "running")
                .values(status="interrupted")
            )

    async def close(self):
        with CancelScope(shield=True):
            await self.engine.dispose()
