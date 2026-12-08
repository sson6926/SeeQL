from uuid import uuid4

from sqlalchemy import delete, or_, select, update

from app.infrastructure.database.models import NOW, LLMModel
from app.infrastructure.database.session import settled_write


def _to_dict(row: LLMModel) -> dict:
    data = row.as_dict()
    data["include_usage"] = bool(data["include_usage"])
    data["is_active"] = bool(data["is_active"])
    data["is_default"] = bool(data["is_default"])
    return data


class ModelRepository:
    def __init__(self, sessions):
        self.sessions = sessions

    async def list_all(self) -> list[dict]:
        async with self.sessions() as session:
            rows = (
                await session.scalars(
                    select(LLMModel).order_by(
                        LLMModel.is_default.desc(), LLMModel.created_at.asc()
                    )
                )
            ).all()
            return [_to_dict(r) for r in rows]

    async def list_active(self) -> list[dict]:
        async with self.sessions() as session:
            rows = (
                await session.scalars(
                    select(LLMModel)
                    .where(LLMModel.is_active == 1)
                    .order_by(LLMModel.is_default.desc(), LLMModel.created_at.asc())
                )
            ).all()
            return [_to_dict(r) for r in rows]

    async def get(self, id: str) -> dict | None:
        async with self.sessions() as session:
            row = await session.get(LLMModel, id)
            return _to_dict(row) if row is not None else None

    async def get_default(self) -> dict | None:
        async with self.sessions() as session:
            row = await session.scalar(
                select(LLMModel).where(
                    LLMModel.is_default == 1, LLMModel.is_active == 1
                )
            )
            return _to_dict(row) if row is not None else None

    async def get_active(self, identifier: str) -> dict | None:
        async with self.sessions() as session:
            row = await session.scalar(
                select(LLMModel)
                .where(
                    LLMModel.is_active == 1,
                    or_(LLMModel.id == identifier, LLMModel.model_id == identifier),
                )
                .order_by(LLMModel.is_default.desc())
            )
            return _to_dict(row) if row is not None else None

    @settled_write
    async def create(self, data: dict) -> dict:
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            if data.get("is_default"):
                await session.execute(update(LLMModel).values(is_default=0))
            row = LLMModel(
                id=str(uuid4()),
                name=data["name"],
                model_id=data["model_id"],
                base_url=data["base_url"],
                api_key=data["api_key"],
                token_parameter=data["token_parameter"],
                include_usage=int(bool(data["include_usage"])),
                is_active=int(bool(data["is_active"])),
                is_default=int(bool(data["is_default"])),
            )
            session.add(row)
            await session.flush()
            await session.refresh(row)
            return _to_dict(row)

    @settled_write
    async def update(self, id: str, patch: dict) -> dict | None:
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            row = await session.get(LLMModel, id)
            if row is None:
                return None
            if patch.get("is_default"):
                await session.execute(
                    update(LLMModel).where(LLMModel.id != id).values(is_default=0)
                )
            values = {}
            for key, val in patch.items():
                if key in ("include_usage", "is_active", "is_default"):
                    values[key] = int(bool(val))
                else:
                    values[key] = val
            values["updated_at"] = NOW
            await session.execute(
                update(LLMModel).where(LLMModel.id == id).values(**values)
            )
            await session.refresh(row)
            return _to_dict(row)

    @settled_write
    async def delete(self, id: str) -> bool:
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            res = await session.execute(delete(LLMModel).where(LLMModel.id == id))
            return res.rowcount > 0
