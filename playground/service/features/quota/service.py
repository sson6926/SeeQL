"""Quota policy management, entitled duration billing, fail-closed checks, and settlement."""
from __future__ import annotations

from collections.abc import Awaitable, Callable
import logging
import time
from typing import Any

from core.exceptions import QuotaExceededError, ServiceUnavailableError, ValidationError
from core.time_utils import to_unix
from features.engines.registry import EngineRegistry
from features.quota.repository import (
    QuotaRepository,
    compute_entitled_sec,
    period_and_reset_for,
)
from features.quota.schemas import QuotaPolicyState, QuotaPolicyUpdateRequest, UserQuotaResponse

logger = logging.getLogger(__name__)


class QuotaService:
    def __init__(self, repo: QuotaRepository, registry: EngineRegistry) -> None:
        self.repo = repo
        self.registry = registry
        self._last_known_policy = QuotaPolicyState()

    def _max_engine_min_ttl_sec(self) -> int:
        min_ttls = [spec.limitsBounds.ttl[0] for spec in self.registry.engines.values()]
        return max(min_ttls, default=5) * 60

    async def get_policy(self) -> QuotaPolicyState:
        raw = await self.repo.get_policy()
        policy = QuotaPolicyState.model_validate(raw)
        self._last_known_policy = policy
        return policy

    async def get_policy_best_effort(self) -> QuotaPolicyState:
        try:
            return await self.get_policy()
        except Exception as exc:
            logger.warning("Falling back to cached quota policy after DB error: %s", exc)
            return self._last_known_policy

    async def update_policy(
        self,
        payload: QuotaPolicyUpdateRequest,
        *,
        actor_id: int | None,
    ) -> tuple[QuotaPolicyState, QuotaPolicyState]:
        before = await self.get_policy()
        updates = payload.to_updates()
        if not updates:
            return before, before

        candidate_min = updates.get("minSessionSec", before.minSessionSec)
        required_min = self._max_engine_min_ttl_sec()
        if candidate_min < required_min:
            raise ValidationError(
                f"Thời lượng phiên tối thiểu không được nhỏ hơn {required_min // 60} phút."
            )

        saved = await self.repo.save_policy(updates, actor_id=actor_id)
        after = QuotaPolicyState.model_validate(saved)
        self._last_known_policy = after
        return before, after

    @staticmethod
    def _exempt_reason(user: dict, policy: QuotaPolicyState, monthly: dict[str, Any]) -> str | None:
        if not policy.enabled:
            return "disabled"
        roles = [str(r).strip().lower() for r in user.get("roles", [])]
        exempt_set = set(policy.exemptRoles)
        for role in roles:
            if role in exempt_set:
                return f"role:{role}"
        if monthly.get("overrideLimitSec") == -1:
            return "override:unlimited"
        return None

    async def get_user_quota(
        self,
        user: dict,
        *,
        active_session: dict | None = None,
        now: float | None = None,
    ) -> UserQuotaResponse:
        """Read-only quota snapshot (settled usage + live/unsettled usage, zero DB writes)."""
        ts = time.time() if now is None else now
        uid = int(user["id"])
        degraded = False

        try:
            policy = await self.get_policy()
            period_ym, reset_at = period_and_reset_for(ts, policy.timezone)
            monthly = await self.repo.get_user_monthly(uid, period_ym)
            unsettled_rows = await self.repo.list_unsettled_for_user(uid)
        except Exception as exc:
            logger.warning("Read-only quota query failed for user=%s: %s", uid, exc)
            policy = self._last_known_policy
            period_ym, reset_at = period_and_reset_for(ts, policy.timezone)
            monthly = {"usedSec": 0, "bonusSec": 0, "overrideLimitSec": None}
            unsettled_rows = []
            degraded = True

        active_sid = active_session.get("id") if active_session else None
        active_sec = 0
        unsettled_sec = 0
        seen_sids: set[str] = set()

        for row in unsettled_rows:
            sid = row["id"]
            seen_sids.add(sid)
            ready_at = row.get("readyAt")
            if ready_at is None:
                continue
            row_period, _ = period_and_reset_for(ready_at, policy.timezone)
            if row_period != period_ym:
                continue
            expires_at = row.get("expiresAt")
            if active_sid and sid == active_sid and active_session:
                expires_at = to_unix(active_session.get("expiresAt")) or expires_at
                sec = compute_entitled_sec(ready_at, ts, expires_at)
                active_sec = sec
                unsettled_sec += sec
            else:
                end_at = row.get("endedAt") or expires_at or ts
                unsettled_sec += compute_entitled_sec(ready_at, end_at, expires_at)

        if active_session and active_sid and active_sid not in seen_sids:
            ready_at = to_unix(active_session.get("readyAt"))
            if ready_at is not None:
                row_period, _ = period_and_reset_for(ready_at, policy.timezone)
                if row_period == period_ym:
                    expires_at = to_unix(active_session.get("expiresAt"))
                    active_sec = compute_entitled_sec(ready_at, ts, expires_at)
                    unsettled_sec += active_sec

        settled_used = int(monthly.get("usedSec") or 0)
        bonus_sec = int(monthly.get("bonusSec") or 0)
        override_limit = monthly.get("overrideLimitSec")
        limit_sec = (
            int(override_limit)
            if override_limit is not None and override_limit >= 0
            else policy.defaultMonthlyLimitSec
        )
        total_used = settled_used + unsettled_sec

        exempt_reason = self._exempt_reason(user, policy, monthly)
        unlimited = exempt_reason is not None
        remaining_sec = None if unlimited else max(0, limit_sec + bonus_sec - total_used)

        return UserQuotaResponse(
            enabled=policy.enabled,
            enforcementMode=policy.enforcementMode,
            periodYm=period_ym,
            resetAt=reset_at,
            limitSec=limit_sec,
            bonusSec=bonus_sec,
            usedSec=total_used,
            remainingSec=remaining_sec,
            unlimited=unlimited,
            exemptReason=exempt_reason,
            activeSessionSec=active_sec,
            minSessionSec=policy.minSessionSec,
            idleTimeoutSec=policy.idleTimeoutSec,
            disconnectGraceSec=policy.disconnectGraceSec,
            degraded=degraded,
        )

    async def settle_session(
        self,
        *,
        sid: str,
        user_id: int,
        end_reason: str,
        query_count: int = 0,
        ended_at: float | None = None,
        ready_at: float | None = None,
        expires_at: float | None = None,
        tz_name: str | None = None,
    ) -> bool:
        """Atomically mark a session ended (if needed) and credit monthly usage once."""
        end_ts = time.time() if ended_at is None else ended_at
        policy_tz = tz_name or self._last_known_policy.timezone

        return await self.repo.mark_ended_and_settle(
            sid=sid,
            user_id=user_id,
            end_reason=end_reason,
            query_count=query_count,
            ended_at=end_ts,
            ready_at=ready_at,
            expires_at=expires_at,
            tz_name=policy_tz,
        )

    async def settle_unsettled_for_user_unlocked(
        self,
        user_id: int,
        *,
        active_sid: str | None,
        pop_query_count: Callable[[str], Awaitable[int]],
        tz_name: str,
        now: float | None = None,
    ) -> int:
        """On-demand settlement for stale/ended unbilled sessions of a user (caller holds user lock)."""
        ts = time.time() if now is None else now
        unsettled = await self.repo.list_unsettled_for_user(user_id)
        settled_count = 0
        for row in unsettled:
            sid = row["id"]
            if active_sid and sid == active_sid:
                continue
            qcount = await pop_query_count(sid)
            end_reason = row.get("endReason") or "EXPIRED"
            ready_at = row.get("readyAt")
            expires_at = row.get("expiresAt")
            ended_at = row.get("endedAt") or expires_at or ts
            settled = await self.settle_session(
                sid=sid,
                user_id=user_id,
                end_reason=end_reason,
                query_count=qcount,
                ended_at=ended_at,
                ready_at=ready_at,
                expires_at=expires_at,
                tz_name=tz_name,
            )
            if settled:
                settled_count += 1
        return settled_count

    async def check_and_cap_ttl_unlocked(
        self,
        user: dict,
        *,
        requested_ttl_min: int,
        min_engine_ttl_min: int,
        active_sid: str | None,
        pop_query_count: Callable[[str], Awaitable[int]],
        now: float | None = None,
    ) -> tuple[int, QuotaPolicyState]:
        """Validate quota and cap session TTL (caller holds per-user lock).

        Fail-closed in hard mode: DB errors raise HTTP 503 instead of defaulting used_sec=0.
        Fail-open in soft mode: DB errors are logged and session creation proceeds.
        """
        ts = time.time() if now is None else now
        uid = int(user["id"])

        try:
            policy = await self.get_policy()
        except Exception as exc:
            cached = self._last_known_policy
            if cached.enabled and cached.enforcementMode == "hard":
                logger.error("Hard-mode quota policy read failed for user=%s: %s", uid, exc)
                raise ServiceUnavailableError(
                    "Không thể xác minh hạn mức Playground lúc này. Vui lòng thử lại sau."
                ) from exc
            logger.warning("Soft-mode quota policy read failed for user=%s: %s", uid, exc)
            return requested_ttl_min, cached

        if not policy.enabled:
            return requested_ttl_min, policy

        try:
            await self.settle_unsettled_for_user_unlocked(
                uid,
                active_sid=active_sid,
                pop_query_count=pop_query_count,
                tz_name=policy.timezone,
                now=ts,
            )
            period_ym, reset_at = period_and_reset_for(ts, policy.timezone)
            monthly = await self.repo.get_user_monthly(uid, period_ym)
        except Exception as exc:
            if policy.enforcementMode == "hard":
                logger.error("Hard-mode quota check failed for user=%s: %s", uid, exc)
                raise ServiceUnavailableError(
                    "Không thể xác minh hạn mức Playground lúc này. Vui lòng thử lại sau."
                ) from exc
            logger.warning("Soft-mode quota check failed for user=%s: %s", uid, exc)
            return requested_ttl_min, policy

        if self._exempt_reason(user, policy, monthly) is not None:
            return requested_ttl_min, policy

        if policy.enforcementMode != "hard":
            return requested_ttl_min, policy

        override_limit = monthly.get("overrideLimitSec")
        limit_sec = (
            int(override_limit)
            if override_limit is not None and override_limit >= 0
            else policy.defaultMonthlyLimitSec
        )
        bonus_sec = int(monthly.get("bonusSec") or 0)
        used_sec = int(monthly.get("usedSec") or 0)
        remaining_sec = max(0, limit_sec + bonus_sec - used_sec)
        min_required_sec = max(policy.minSessionSec, min_engine_ttl_min * 60)

        if remaining_sec < min_required_sec:
            raise QuotaExceededError(
                "Bạn đã sử dụng hết thời gian Playground cho phép trong tháng này.",
                details={
                    "periodYm": period_ym,
                    "resetAt": reset_at,
                    "limitSec": limit_sec,
                    "bonusSec": bonus_sec,
                    "usedSec": used_sec,
                    "remainingSec": remaining_sec,
                    "minSessionSec": min_required_sec,
                },
            )

        capped_ttl = min(requested_ttl_min, remaining_sec // 60)
        capped_ttl = max(min_engine_ttl_min, capped_ttl)
        return capped_ttl, policy

    async def recover_unsettled_ended(self, *, limit: int = 100) -> int:
        """Retry settlement for ended sessions whose billing previously failed."""
        policy = await self.get_policy_best_effort()
        rows = await self.repo.list_unsettled_ended(limit=limit)
        recovered = 0
        for row in rows:
            try:
                settled = await self.settle_session(
                    sid=row["id"],
                    user_id=row["userId"],
                    end_reason=row.get("endReason") or "EXPIRED",
                    query_count=0,
                    ended_at=row.get("endedAt"),
                    ready_at=row.get("readyAt"),
                    expires_at=row.get("expiresAt"),
                    tz_name=policy.timezone,
                )
                if settled:
                    recovered += 1
            except Exception as exc:
                logger.warning("Recovery settlement failed for sid=%s: %s", row["id"], exc)
        return recovered
