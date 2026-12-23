import json
from datetime import datetime, timedelta, timezone

from sqlalchemy import delete, select, update

from app.infrastructure.database.models import RecImpression, RecModelVersion
from app.infrastructure.database.session import settled_write

IMPRESSION_DEDUP = timedelta(hours=24)


def _iso(value: datetime) -> str:
    return value.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")[:-4] + "Z"


def parse_time(value: str) -> datetime:
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def _version_dict(row: RecModelVersion) -> dict:
    data = row.as_dict()
    data["metrics"] = json.loads(data["metrics"] or "{}")
    data["is_active"] = bool(data["is_active"])
    return data


class RecommendationRepository:
    def __init__(self, sessions):
        self.sessions = sessions

    async def list_versions(self) -> list[dict]:
        async with self.sessions() as session:
            rows = await session.scalars(
                select(RecModelVersion).order_by(RecModelVersion.version.desc())
            )
            return [_version_dict(r) for r in rows]

    async def active_version(self) -> dict | None:
        async with self.sessions() as session:
            row = await session.scalar(
                select(RecModelVersion).where(RecModelVersion.is_active == 1)
            )
            return _version_dict(row) if row else None

    async def get_version(self, version: str) -> dict | None:
        async with self.sessions() as session:
            row = await session.get(RecModelVersion, version)
            return _version_dict(row) if row else None

    @settled_write
    async def add_version(
        self,
        version: str,
        file_name: str,
        real_samples: int,
        synthetic_samples: int,
        metrics: dict,
        note: str | None,
        activate: bool,
    ) -> None:
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            if activate:
                await session.execute(update(RecModelVersion).values(is_active=0))
            session.add(
                RecModelVersion(
                    version=version,
                    file_name=file_name,
                    real_samples=real_samples,
                    synthetic_samples=synthetic_samples,
                    metrics=json.dumps(metrics, ensure_ascii=False),
                    note=note,
                    is_active=1 if activate else 0,
                )
            )

    @settled_write
    async def activate(self, version: str) -> bool:
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            if await session.get(RecModelVersion, version) is None:
                return False
            await session.execute(update(RecModelVersion).values(is_active=0))
            await session.execute(
                update(RecModelVersion)
                .where(RecModelVersion.version == version)
                .values(is_active=1)
            )
            return True

    @settled_write
    async def deactivate_all(self) -> None:
        async with self.sessions.begin() as session:
            await session.execute(update(RecModelVersion).values(is_active=0))

    @settled_write
    async def prune(self, keep: int) -> list[str]:
        async with self.sessions.begin() as session:
            rows = list(
                await session.scalars(
                    select(RecModelVersion).order_by(RecModelVersion.version.desc())
                )
            )
            old = [r for r in rows[keep:] if not r.is_active]
            if old:
                await session.execute(
                    delete(RecModelVersion).where(
                        RecModelVersion.version.in_([r.version for r in old])
                    )
                )
            return [r.file_name for r in old]

    @settled_write
    async def add_impressions(
        self, user_id: str, items: list[dict], model_version: str, now: datetime
    ) -> int:
        if not items:
            return 0
        since = _iso(now - IMPRESSION_DEDUP)
        async with self.sessions.begin() as session:
            await session.connection(
                execution_options={"sqlite_begin_mode": "IMMEDIATE"}
            )
            recent = set(
                await session.scalars(
                    select(RecImpression.problem_id).where(
                        RecImpression.user_id == user_id,
                        RecImpression.problem_id.in_([i["problemId"] for i in items]),
                        RecImpression.created_at >= since,
                    )
                )
            )
            added = 0
            for rank, item in enumerate(items, start=1):
                if item["problemId"] in recent:
                    continue
                session.add(
                    RecImpression(
                        user_id=user_id,
                        problem_id=item["problemId"],
                        model_version=model_version,
                        rank=rank,
                        score=item["score"] / 100,
                        created_at=_iso(now),
                    )
                )
                added += 1
            return added

    async def list_impressions(self) -> list[dict]:
        async with self.sessions() as session:
            rows = await session.scalars(
                select(RecImpression).order_by(RecImpression.id)
            )
            return [r.as_dict() for r in rows]