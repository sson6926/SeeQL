"""
Role and User seeding:
- 5 ADMINs (strictly ADMIN)
- 25 TEACHERs (strictly TEACHER)
- 50 USERs (strictly USER, registration staggered from October 3rd up to the current week)
- Every single account gets its own distinct, verified Spring Security BCrypt ($2a$10$) hash.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import random
from typing import Any

import pymysql

from bcrypt_hashes import VERIFIED_BCRYPT_HASHES_100
from minio_helper import fmt_dt
from seed_config import (
    ADMIN_ACCOUNTS,
    DEFAULT_PASSWORD_PLAIN,
    EXTRA_LEARNERS_AND_PERSONAS,
    TEACHER_ACCOUNTS,
    USER_NAMES_AND_PERSONAS,
)


def make_unique_bcrypt_hash(password: str, account_index: int) -> str:
    try:
        import bcrypt  # type: ignore
        return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt(rounds=10, prefix=b"2a")).decode("utf-8")
    except ImportError:
        if password == DEFAULT_PASSWORD_PLAIN:
            h = VERIFIED_BCRYPT_HASHES_100[account_index % len(VERIFIED_BCRYPT_HASHES_100)]
            assert h.startswith("$2a$10$") and len(h) == 60
            return h
        raise RuntimeError(
            f"Mật khẩu tùy chỉnh khác '{DEFAULT_PASSWORD_PLAIN}' cần cài gói 'bcrypt' trong môi trường chạy."
        )


def ensure_roles_and_users(
    cur: pymysql.cursors.Cursor,
    season_start: datetime,
    now: datetime,
    password: str,
) -> dict[str, Any]:
    user_total = len(USER_NAMES_AND_PERSONAS) + len(EXTRA_LEARNERS_AND_PERSONAS)
    print(f"1. Đang khởi tạo Role và tài khoản chuẩn (5 ADMIN, 25 TEACHER, {user_total} USER) từ tháng 10...")
    cur.execute("INSERT IGNORE INTO role (name) VALUES ('ADMIN'), ('TEACHER'), ('USER')")
    cur.execute("SELECT id, name FROM role")
    role_map = {str(row[1]): int(row[0]) for row in cur.fetchall()}

    cur.execute("SELECT id, email, created_at FROM users")
    existing_users = {str(r[1]).lower(): (int(r[0]), r[2]) for r in cur.fetchall()}

    total_span_days = max(14, (now - season_start).days)
    all_specs: list[dict[str, Any]] = []

    for adm in ADMIN_ACCOUNTS:
        created_dt = season_start + timedelta(days=adm["oct_offset_days"], hours=8, minutes=random.randint(5, 50))
        all_specs.append({"name": adm["name"], "email": adm["email"], "role": "ADMIN", "created_at": created_dt})

    for tch in TEACHER_ACCOUNTS:
        created_dt = season_start + timedelta(days=tch["oct_offset_days"], hours=random.randint(8, 17), minutes=random.randint(0, 59))
        all_specs.append({"name": tch["name"], "email": tch["email"], "role": "TEACHER", "created_at": created_dt})

    # Stagger 50 users from Oct 3 up to yesterday/today (last 6 users created within the last 5 days for Admin Dashboard "newThisWeek")
    for idx, (u_name, persona) in enumerate(USER_NAMES_AND_PERSONAS):
        if idx == 0:
            # Flagship user1@seeql.local registered Oct 3 so they have full Oct-Nov/Dec history
            created_dt = season_start + timedelta(days=2, hours=9, minutes=15)
        elif idx >= len(USER_NAMES_AND_PERSONAS) - 6:
            days_back = len(USER_NAMES_AND_PERSONAS) - 1 - idx
            created_dt = max(season_start + timedelta(days=3), now - timedelta(days=days_back, hours=random.randint(3, 18)))
        else:
            frac = idx / max(1, len(USER_NAMES_AND_PERSONAS) - 7)
            day_offset = min(total_span_days - 3, 2 + int(frac * (total_span_days - 6)))
            created_dt = season_start + timedelta(days=day_offset, hours=random.randint(7, 22), minutes=random.randint(0, 59))

        all_specs.append({
            "name": u_name,
            "email": f"user{idx + 1}@seeql.local",
            "role": "USER",
            "persona": persona,
            "created_at": min(created_dt, now - timedelta(hours=2)),
        })

    base_count = len(USER_NAMES_AND_PERSONAS)
    learner_span = max(1, total_span_days - 16)
    for idx, (u_name, persona) in enumerate(EXTRA_LEARNERS_AND_PERSONAS):
        day_offset = 3 + int(idx / max(1, len(EXTRA_LEARNERS_AND_PERSONAS)) * learner_span)
        created_dt = season_start + timedelta(days=day_offset, hours=random.randint(7, 22), minutes=random.randint(0, 59))
        all_specs.append({
            "name": u_name,
            "email": f"user{base_count + idx + 1}@seeql.local",
            "role": "USER",
            "persona": persona,
            "created_at": min(created_dt, now - timedelta(hours=2)),
        })

    email_to_id: dict[str, int] = {}
    email_to_created: dict[str, datetime] = {}
    created_count = 0

    for hash_idx, spec in enumerate(all_specs):
        email = spec["email"].lower()
        if email in existing_users:
            uid, db_created = existing_users[email]
            actual_created = db_created if isinstance(db_created, datetime) else spec["created_at"]
            cur.execute("UPDATE users SET name = %s WHERE id = %s AND name != %s", (spec["name"], uid, spec["name"]))
        else:
            pwd_hash = make_unique_bcrypt_hash(password, hash_idx)
            actual_created = spec["created_at"]
            cur.execute(
                """
                INSERT INTO users (name, email, password, created_at, updated_at, deleted_at)
                VALUES (%s, %s, %s, %s, %s, NULL)
                """,
                (spec["name"], email, pwd_hash, fmt_dt(actual_created), fmt_dt(actual_created)),
            )
            uid = int(cur.lastrowid)
            created_count += 1

        email_to_id[email] = uid
        email_to_created[email] = actual_created

        # Enforce clean single-role assignment for seeded accounts
        cur.execute(
            "INSERT IGNORE INTO user_role (user_id, role_id) VALUES (%s, %s)",
            (uid, role_map[spec["role"]]),
        )

    print(
        f"   -> Hoàn tất người dùng: tạo mới {created_count} tài khoản "
        f"(5 ADMIN, 25 TEACHER, {user_total} USER)."
    )
    return {
        "role_map": role_map,
        "email_to_id": email_to_id,
        "admin_ids": [email_to_id[a["email"]] for a in ADMIN_ACCOUNTS],
        "teacher_ids": [email_to_id[t["email"]] for t in TEACHER_ACCOUNTS],
        "teacher_created": {email_to_id[t["email"]]: email_to_created[t["email"]] for t in TEACHER_ACCOUNTS},
        "users": [
            {
                "email": f"user{i + 1}@seeql.local",
                "name": name,
                "persona": persona,
                "id": email_to_id[f"user{i + 1}@seeql.local"],
                "created_at": email_to_created[f"user{i + 1}@seeql.local"],
            }
            for i, (name, persona) in enumerate(USER_NAMES_AND_PERSONAS)
        ],
        "learners": [
            {
                "email": f"user{base_count + i + 1}@seeql.local",
                "name": name,
                "persona": persona,
                "id": email_to_id[f"user{base_count + i + 1}@seeql.local"],
                "created_at": email_to_created[f"user{base_count + i + 1}@seeql.local"],
            }
            for i, (name, persona) in enumerate(EXTRA_LEARNERS_AND_PERSONAS)
        ],
    }
