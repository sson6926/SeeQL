"""
Seeds 6 Contests from mid-October through December:
- 2 ENDED contests (late October & mid-November)
- 2 ONGOING contests (currently active for Arena & Supervisor views)
- 2 UPCOMING contests (next week)
Strictly enforces:
  1. Only PUBLISHED problems are attached to contests.
  2. Only pure USER accounts participate (and only users whose created_at < contest.start_time).
  3. contest.created_at < registration.created_at < contest.start_time < contest.end_time.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import random
from typing import Any

import pymysql

from minio_helper import fmt_dt


def seed_contests(
    cur: pymysql.cursors.Cursor,
    users_ctx: dict[str, Any],
    catalog: list[dict[str, Any]],
    season_start: datetime,
    now: datetime,
) -> list[dict[str, Any]]:
    print("3. Đang khởi tạo 6 Kỳ thi mẫu (từ tháng 10 đến hiện tại, IOI & ICPC, PUBLIC & PRIVATE)...")
    published_probs = [p for p in catalog if p["status"] == "PUBLISHED"]
    easy_p = [p for p in published_probs if p["difficulty"] == "EASY"]
    med_p = [p for p in published_probs if p["difficulty"] == "MEDIUM"]
    hard_p = [p for p in published_probs if p["difficulty"] == "HARD"]
    private_p = [p for p in published_probs if p["visibility"] == "PRIVATE"]

    def pick_set(offset: int) -> list[tuple[str, dict[str, Any], int]]:
        pool: list[tuple[str, dict[str, Any], int]] = []
        choices = [
            ("A", easy_p[offset % len(easy_p)] if easy_p else published_probs[0], 100),
            ("B", easy_p[(offset + 5) % len(easy_p)] if len(easy_p) > 5 else published_probs[1 % len(published_probs)], 150),
            ("C", med_p[offset % len(med_p)] if med_p else published_probs[2 % len(published_probs)], 250),
            ("D", private_p[offset % len(private_p)] if private_p else med_p[(offset + 4) % len(med_p)], 300),
            ("E", hard_p[offset % len(hard_p)] if hard_p else published_probs[-1], 400),
        ]
        seen_ids: set[int] = set()
        for label, p_obj, pts in choices:
            if p_obj["id"] not in seen_ids:
                seen_ids.add(p_obj["id"])
                pool.append((label, p_obj, pts))
        return pool

    t_ids = users_ctx["teacher_ids"]
    admin_id = users_ctx["admin_ids"][0]
    pure_users = users_ctx["users"]

    oct_contest_start = max(season_start + timedelta(days=22, hours=13), min(now - timedelta(days=20), season_start + timedelta(days=25, hours=13)))
    nov_contest_start = max(oct_contest_start + timedelta(days=10), now - timedelta(days=9, hours=3))

    contest_specs = [
        {
            "title": "Kiểm tra Thường xuyên Truy vấn SQL Tháng 10",
            "slug": "kiem-tra-thuong-xuyen-truy-van-sql-thang-10",
            "description": "Bài kiểm tra đánh giá kỹ năng SELECT, lọc dữ liệu, JOIN và gom nhóm cơ bản đầu học kỳ.",
            "mode": "IOI",
            "status": "ENDED",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": oct_contest_start,
            "end_time": oct_contest_start + timedelta(hours=2, minutes=30),
            "freeze_time": oct_contest_start + timedelta(hours=2),
            "created_by": t_ids[0],
            "problems": pick_set(0),
            "max_participants": 28,
            "disqualified_slot": None,
        },
        {
            "title": "Olympic Truy vấn SQL Mùa Thu",
            "slug": "olympic-truy-van-sql-mua-thu",
            "description": "Kỳ thi tổng hợp kỹ năng truy vấn cơ sở dữ liệu quan hệ với các chủ đề JOIN, Subquery, CTE và Window Function.",
            "mode": "ICPC",
            "status": "ENDED",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": nov_contest_start,
            "end_time": nov_contest_start + timedelta(hours=3),
            "freeze_time": nov_contest_start + timedelta(hours=2, minutes=30),
            "created_by": t_ids[1],
            "problems": pick_set(2),
            "max_participants": 34,
            "disqualified_slot": 18,
        },
        {
            "title": "Kiểm tra Giữa kỳ Hệ Quản trị CSDL",
            "slug": "kiem-tra-giua-ky-he-qtcsdl",
            "description": "Bài kiểm tra thực hành chấm điểm từng phần theo thể thức IOI trên hai phương ngữ MySQL 8.4 và SQL Server 2022.",
            "mode": "IOI",
            "status": "ONGOING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now - timedelta(hours=5),
            "end_time": now + timedelta(days=5),
            "freeze_time": now + timedelta(days=4, hours=22),
            "created_by": t_ids[0],
            "problems": pick_set(4),
            "max_participants": 36,
            "disqualified_slot": 22,
        },
        {
            "title": "Đấu trường Truy vấn Nâng cao Lớp Chuyên đề",
            "slug": "dau-truong-truy-van-nang-cao-lop-chuyen-de",
            "description": "Phòng thi chuyên sâu dành cho lớp thực hành nâng cao (yêu cầu mật khẩu tham gia).",
            "mode": "ICPC",
            "status": "ONGOING",
            "visibility": "PRIVATE",
            "password": "SEEQL2026",
            "start_time": now - timedelta(hours=3),
            "end_time": now + timedelta(days=3),
            "freeze_time": now + timedelta(days=2, hours=22),
            "created_by": t_ids[2],
            "problems": pick_set(6),
            "max_participants": 22,
            "disqualified_slot": None,
        },
        {
            "title": "Thi thử Cuối học phần Cơ sở dữ liệu",
            "slug": "thi-thu-cuoi-hoc-phan-csdl",
            "description": "Kỳ thi thử chuẩn bị cho kỳ thi kết thúc học phần, mở đăng ký tự do cho toàn bộ học viên.",
            "mode": "IOI",
            "status": "UPCOMING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now + timedelta(days=2),
            "end_time": now + timedelta(days=2, hours=2),
            "freeze_time": now + timedelta(days=2, hours=1, minutes=40),
            "created_by": t_ids[1],
            "problems": pick_set(8),
            "max_participants": 26,
            "disqualified_slot": None,
        },
        {
            "title": "Vòng loại Data Analytics SQL Challenge",
            "slug": "vong-loai-data-analytics-sql-challenge",
            "description": "Kỳ thi tuyển chọn đội tuyển phân tích dữ liệu nội bộ theo danh sách thí sinh được duyệt.",
            "mode": "ICPC",
            "status": "UPCOMING",
            "visibility": "PRIVATE",
            "password": "PTIT2026",
            "start_time": now + timedelta(days=6),
            "end_time": now + timedelta(days=6, hours=3),
            "freeze_time": now + timedelta(days=6, hours=2, minutes=30),
            "created_by": admin_id,
            "problems": pick_set(10),
            "max_participants": 18,
            "disqualified_slot": None,
        },
    ]

    cur.execute("SELECT slug, id FROM contest")
    existing_contests = {str(r[0]): int(r[1]) for r in cur.fetchall()}

    seeded_contests: list[dict[str, Any]] = []
    for spec in contest_specs:
        slug = spec["slug"]
        created_at = max(season_start + timedelta(days=6), spec["start_time"] - timedelta(days=5))
        created_at = min(created_at, now - timedelta(hours=6))

        if slug in existing_contests:
            c_id = existing_contests[slug]
        else:
            cur.execute(
                """
                INSERT INTO contest (
                    title, slug, description, mode, status, visibility, password,
                    start_time, end_time, freeze_time, created_by, created_at, updated_at, deleted_at
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, NULL)
                """,
                (
                    spec["title"], slug, spec["description"], spec["mode"], spec["status"],
                    spec["visibility"], spec["password"], fmt_dt(spec["start_time"]),
                    fmt_dt(spec["end_time"]), fmt_dt(spec["freeze_time"]) if spec["freeze_time"] else None,
                    spec["created_by"], fmt_dt(created_at), fmt_dt(created_at),
                ),
            )
            c_id = int(cur.lastrowid)

        cp_list: list[dict[str, Any]] = []
        for label, p_obj, pts in spec["problems"]:
            cur.execute(
                """
                INSERT IGNORE INTO contest_problem (contest_id, problem_id, label, point, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s, %s)
                """,
                (c_id, p_obj["id"], label, pts, fmt_dt(created_at), fmt_dt(created_at)),
            )
            cur.execute("SELECT id, point FROM contest_problem WHERE contest_id = %s AND problem_id = %s", (c_id, p_obj["id"]))
            cp_row = cur.fetchone()
            if cp_row:
                cp_list.append({"contest_problem_id": int(cp_row[0]), "point": int(cp_row[1]), "label": label, "problem": p_obj})

        # Only register users whose account already existed before contest start (and before now)
        cutoff = min(now - timedelta(minutes=15), spec["start_time"] - timedelta(minutes=10))
        eligible_users = [u for u in pure_users if u["created_at"] < cutoff][: spec["max_participants"]]

        participant_users: list[dict[str, Any]] = []
        for slot_idx, stu in enumerate(eligible_users):
            p_status = "DISQUALIFIED" if spec["disqualified_slot"] == slot_idx else "REGISTERED"
            earliest_reg = max(created_at + timedelta(minutes=15), stu["created_at"] + timedelta(minutes=15))
            latest_reg = max(earliest_reg + timedelta(minutes=5), cutoff)
            reg_span = max(1, int((latest_reg - earliest_reg).total_seconds()))
            reg_time = earliest_reg + timedelta(seconds=random.randint(0, reg_span))

            cur.execute(
                """
                INSERT IGNORE INTO contest_participant (contest_id, user_id, status, created_at, updated_at)
                VALUES (%s, %s, %s, %s, %s)
                """,
                (c_id, stu["id"], p_status, fmt_dt(reg_time), fmt_dt(reg_time)),
            )
            if p_status == "REGISTERED":
                participant_users.append(stu)

        seeded_contests.append({
            "id": c_id,
            "title": spec["title"],
            "slug": slug,
            "mode": spec["mode"],
            "status": spec["status"],
            "start_time": spec["start_time"],
            "end_time": spec["end_time"],
            "contest_problems": cp_list,
            "participants": participant_users,
        })

    print(f"   -> Đã chuẩn bị xong {len(seeded_contests)} kỳ thi mẫu (100% thí sinh là role USER hợp lệ thời gian).")
    return seeded_contests
