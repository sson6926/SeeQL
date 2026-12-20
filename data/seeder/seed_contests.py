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
from seed_config import DEFAULT_PASSWORD_PLAIN


def seed_contests(
    cur: pymysql.cursors.Cursor,
    users_ctx: dict[str, Any],
    catalog: list[dict[str, Any]],
    season_start: datetime,
    now: datetime,
    refresh: bool = False,
) -> list[dict[str, Any]]:
    print("3. Đang khởi tạo 20 Kỳ thi mẫu (đủ trạng thái, IOI & ICPC, PUBLIC & PRIVATE, nhiều giảng viên)...")
    published_probs = [p for p in catalog if p["status"] == "PUBLISHED"]
    easy_p = [p for p in published_probs if p["difficulty"] == "EASY"]
    med_p = [p for p in published_probs if p["difficulty"] == "MEDIUM"]
    hard_p = [p for p in published_probs if p["difficulty"] == "HARD"]
    private_p = [p for p in published_probs if p["visibility"] == "PRIVATE"]

    def pick_set(offset: int, full_range: bool = False) -> list[tuple[str, dict[str, Any], int]]:
        pool: list[tuple[str, dict[str, Any], int]] = []
        if full_range:
            choices = [
                ("A", easy_p[offset % len(easy_p)] if easy_p else published_probs[0], 100),
                ("B", easy_p[(offset + 3) % len(easy_p)] if len(easy_p) > 3 else published_probs[1 % len(published_probs)], 120),
                ("C", med_p[offset % len(med_p)] if med_p else published_probs[2 % len(published_probs)], 200),
                ("D", med_p[(offset + 4) % len(med_p)] if len(med_p) > 4 else published_probs[3 % len(published_probs)], 250),
                ("E", private_p[offset % len(private_p)] if private_p else med_p[(offset + 6) % len(med_p)], 300),
                ("F", hard_p[offset % len(hard_p)] if hard_p else published_probs[-1], 400),
                ("G", hard_p[(offset + 2) % len(hard_p)] if len(hard_p) > 2 else published_probs[-1], 500),
            ]
        else:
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
    admin_id_2 = users_ctx["admin_ids"][1] if len(users_ctx["admin_ids"]) > 1 else admin_id
    pure_users = users_ctx["users"]

    oct_contest_start = max(season_start + timedelta(days=20, hours=13), min(now - timedelta(days=22), season_start + timedelta(days=24, hours=13)))
    nov_contest_start = max(oct_contest_start + timedelta(days=8), now - timedelta(days=11, hours=3))

    contest_specs = [
        # --- 5 ENDED CONTESTS ---
        {
            "title": "Kiểm tra thường xuyên truy vấn SQL tháng 10",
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
            "title": "Olympic truy vấn SQL mùa thu",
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
            "problems": pick_set(2, full_range=True),
            "max_participants": 34,
            "disqualified_slot": 18,
        },
        {
            "title": "Kiểm tra thực hành tuần 6 môn cơ sở dữ liệu",
            "slug": "kiem-tra-thuc-hanh-tuan-6-mon-csdl",
            "description": "Bài thực hành tổng hợp truy vấn lồng nhau và xử lý dữ liệu đa bảng cho sinh viên năm hai.",
            "mode": "IOI",
            "status": "ENDED",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": nov_contest_start + timedelta(days=2),
            "end_time": nov_contest_start + timedelta(days=2, hours=2),
            "freeze_time": nov_contest_start + timedelta(days=2, hours=1, minutes=40),
            "created_by": t_ids[2],
            "problems": pick_set(4),
            "max_participants": 24,
            "disqualified_slot": 0,
        },
        {
            "title": "Thử thách tối ưu câu lệnh SQL nâng cao",
            "slug": "thu-thach-toi-uu-cau-lenh-sql-nang-cao",
            "description": "Cuộc thi rèn luyện tư duy tối ưu truy vấn và xử lý tập dữ liệu lớn theo thể thức ICPC.",
            "mode": "ICPC",
            "status": "ENDED",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": nov_contest_start + timedelta(days=4),
            "end_time": nov_contest_start + timedelta(days=4, hours=4),
            "freeze_time": nov_contest_start + timedelta(days=4, hours=3, minutes=30),
            "created_by": t_ids[3],
            "problems": pick_set(6),
            "max_participants": 30,
            "disqualified_slot": 12,
        },
        {
            "title": "Đánh giá năng lực SQL giữa học kỳ lớp đại trà",
            "slug": "danh-gia-nang-luc-sql-giua-hoc-ky-lop-dai-tra",
            "description": "Kỳ kiểm tra đánh giá kết quả học tập giữa kỳ trên hai phương ngữ MySQL và SQL Server.",
            "mode": "IOI",
            "status": "ENDED",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now - timedelta(days=4, hours=5),
            "end_time": now - timedelta(days=4, hours=2),
            "freeze_time": now - timedelta(days=4, hours=2, minutes=30),
            "created_by": t_ids[4],
            "problems": pick_set(8),
            "max_participants": 32,
            "disqualified_slot": None,
        },
        # --- 6 ONGOING CONTESTS (từ vài tiếng đến vài ngày) ---
        {
            "title": "Kiểm tra nhanh truy vấn SQL cuối buổi thực hành",
            "slug": "kiem-tra-nhanh-truy-van-sql-cuoi-buoi",
            "description": "Bài kiểm tra ngắn kéo dài 4 tiếng giúp sinh viên ôn tập nhanh trước khi kết thúc ca thực hành.",
            "mode": "IOI",
            "status": "ONGOING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now - timedelta(hours=1),
            "end_time": now + timedelta(hours=3),
            "freeze_time": now + timedelta(hours=2, minutes=30),
            "created_by": t_ids[5],
            "problems": pick_set(10),
            "max_participants": 28,
            "disqualified_slot": None,
        },
        {
            "title": "Phòng luyện thi tốc độ SQL trong ngày",
            "slug": "phong-luyen-thi-toc-do-sql-trong-ngay",
            "description": "Phòng thi tốc độ kéo dài 8 tiếng theo thể thức ICPC với các bài tập chọn lọc.",
            "mode": "ICPC",
            "status": "ONGOING",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": now - timedelta(hours=2),
            "end_time": now + timedelta(hours=6),
            "freeze_time": now + timedelta(hours=5),
            "created_by": t_ids[6],
            "problems": pick_set(12),
            "max_participants": 24,
            "disqualified_slot": 0,
        },
        {
            "title": "Kiểm tra giữa kỳ hệ quản trị CSDL",
            "slug": "kiem-tra-giua-ky-he-qtcsdl",
            "description": "Bài kiểm tra thực hành chấm điểm từng phần theo thể thức thông thường trên hai phương ngữ MySQL 8.4 và SQL Server 2022.",
            "mode": "IOI",
            "status": "ONGOING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now - timedelta(hours=5),
            "end_time": now + timedelta(days=2),
            "freeze_time": now + timedelta(days=1, hours=21),
            "created_by": t_ids[0],
            "problems": pick_set(14, full_range=True),
            "max_participants": 36,
            "disqualified_slot": 22,
        },
        {
            "title": "Đấu trường truy vấn nâng cao lớp chuyên đề",
            "slug": "dau-truong-truy-van-nang-cao-lop-chuyen-de",
            "description": "Phòng thi chuyên sâu dành cho lớp thực hành nâng cao với đầy đủ bài tập từ dễ đến khó.",
            "mode": "ICPC",
            "status": "ONGOING",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": now - timedelta(hours=3),
            "end_time": now + timedelta(days=3),
            "freeze_time": now + timedelta(days=2, hours=22),
            "created_by": t_ids[7],
            "problems": pick_set(16, full_range=True),
            "max_participants": 22,
            "disqualified_slot": 5,
        },
        {
            "title": "Tuần lễ thực hành tổng hợp SQL ứng dụng",
            "slug": "tuan-le-thuc-hanh-tong-hop-sql-ung-dung",
            "description": "Kỳ luyện tập mở kéo dài nhiều ngày giúp học viên củng cố toàn diện kỹ năng truy vấn thực tế.",
            "mode": "IOI",
            "status": "ONGOING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now - timedelta(days=1),
            "end_time": now + timedelta(days=5),
            "freeze_time": now + timedelta(days=4, hours=18),
            "created_by": t_ids[8],
            "problems": pick_set(18),
            "max_participants": 40,
            "disqualified_slot": None,
        },
        {
            "title": "Giải đấu SQL mở rộng toàn khoa công nghệ thông tin",
            "slug": "giai-dau-sql-mo-rong-toan-khoa-cntt",
            "description": "Giải đấu quy mô lớn theo thể thức ICPC với bộ đề phân tầng từ cơ bản đến nâng cao.",
            "mode": "ICPC",
            "status": "ONGOING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now - timedelta(hours=10),
            "end_time": now + timedelta(days=6),
            "freeze_time": now + timedelta(days=5, hours=18),
            "created_by": admin_id,
            "problems": pick_set(20, full_range=True),
            "max_participants": 42,
            "disqualified_slot": 15,
        },
        # --- 6 UPCOMING CONTESTS (1 ngày, 1 tuần, 1 tháng) ---
        {
            "title": "Thi thử cuối học phần cơ sở dữ liệu",
            "slug": "thi-thu-cuoi-hoc-phan-csdl",
            "description": "Kỳ thi thử chuẩn bị cho kỳ thi kết thúc học phần, mở đăng ký tự do cho toàn bộ học viên.",
            "mode": "IOI",
            "status": "UPCOMING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now + timedelta(days=1),
            "end_time": now + timedelta(days=1, hours=2),
            "freeze_time": now + timedelta(days=1, hours=1, minutes=40),
            "created_by": t_ids[9],
            "problems": pick_set(22),
            "max_participants": 26,
            "disqualified_slot": None,
        },
        {
            "title": "Vòng khởi động lập trình SQL ngày mai",
            "slug": "vong-khoi-dong-lap-trinh-sql-ngay-mai",
            "description": "Kỳ thi khởi động theo thể thức ICPC diễn ra sau 1 ngày, phù hợp cho sinh viên rèn tốc độ.",
            "mode": "ICPC",
            "status": "UPCOMING",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": now + timedelta(days=1, hours=3),
            "end_time": now + timedelta(days=1, hours=7),
            "freeze_time": now + timedelta(days=1, hours=6, minutes=30),
            "created_by": t_ids[10],
            "problems": pick_set(24),
            "max_participants": 20,
            "disqualified_slot": None,
        },
        {
            "title": "Vòng loại Data Analytics SQL Challenge",
            "slug": "vong-loai-data-analytics-sql-challenge",
            "description": "Kỳ thi tuyển chọn đội tuyển phân tích dữ liệu nội bộ theo danh sách thí sinh được duyệt.",
            "mode": "ICPC",
            "status": "UPCOMING",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": now + timedelta(days=7),
            "end_time": now + timedelta(days=7, hours=3),
            "freeze_time": now + timedelta(days=7, hours=2, minutes=30),
            "created_by": admin_id_2,
            "problems": pick_set(26, full_range=True),
            "max_participants": 18,
            "disqualified_slot": None,
        },
        {
            "title": "Kỳ kiểm tra định kỳ tuần tới môn SQL nâng cao",
            "slug": "ky-kiem-tra-dinh-ky-tuan-toi-sql-nang-cao",
            "description": "Bài kiểm tra chấm điểm từng phần kéo dài 2 ngày bắt đầu sau 1 tuần.",
            "mode": "IOI",
            "status": "UPCOMING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now + timedelta(days=7, hours=2),
            "end_time": now + timedelta(days=9, hours=2),
            "freeze_time": now + timedelta(days=8, hours=20),
            "created_by": t_ids[11],
            "problems": pick_set(28),
            "max_participants": 30,
            "disqualified_slot": None,
        },
        {
            "title": "Kỳ thi học kỳ chính thức môn cơ sở dữ liệu",
            "slug": "ky-thi-hoc-ky-chinh-thuc-mon-csdl",
            "description": "Kỳ thi kết thúc học phần dự kiến tổ chức sau 1 tháng với cấu trúc đề chuẩn.",
            "mode": "IOI",
            "status": "UPCOMING",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": now + timedelta(days=30),
            "end_time": now + timedelta(days=30, hours=3),
            "freeze_time": now + timedelta(days=30, hours=2, minutes=30),
            "created_by": t_ids[12],
            "problems": pick_set(30, full_range=True),
            "max_participants": 35,
            "disqualified_slot": None,
        },
        {
            "title": "Giải vô địch truy vấn SQL mùa xuân",
            "slug": "giai-vo-dich-truy-van-sql-mua-xuan",
            "description": "Giải đấu lớn đầu năm mới theo thể thức ICPC diễn ra sau 1 tháng.",
            "mode": "ICPC",
            "status": "UPCOMING",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now + timedelta(days=30, hours=4),
            "end_time": now + timedelta(days=33, hours=4),
            "freeze_time": now + timedelta(days=32, hours=22),
            "created_by": t_ids[13],
            "problems": pick_set(32, full_range=True),
            "max_participants": 38,
            "disqualified_slot": None,
        },
        # --- 3 CANCELLED CONTESTS ---
        {
            "title": "Kỳ thi bổ sung chuyên đề tối ưu chỉ mục",
            "slug": "ky-thi-bo-sung-chuyen-de-toi-uu-chi-muc",
            "description": "Kỳ thi chuyên đề đã được tạm hủy để điều chỉnh lại lịch tổ chức của bộ môn.",
            "mode": "ICPC",
            "status": "CANCELLED",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now + timedelta(days=3),
            "end_time": now + timedelta(days=3, hours=3),
            "freeze_time": now + timedelta(days=3, hours=2, minutes=30),
            "created_by": t_ids[14],
            "problems": pick_set(34),
            "max_participants": 16,
            "disqualified_slot": None,
        },
        {
            "title": "Bài kiểm tra thực hành lớp liên kết buổi tối",
            "slug": "bai-kiem-tra-thuc-hanh-lop-lien-ket-buoi-toi",
            "description": "Phòng thi nội bộ đã hủy do trùng lịch bảo trì hệ thống thực hành.",
            "mode": "IOI",
            "status": "CANCELLED",
            "visibility": "PRIVATE",
            "password": DEFAULT_PASSWORD_PLAIN,
            "start_time": now + timedelta(days=5),
            "end_time": now + timedelta(days=5, hours=2),
            "freeze_time": None,
            "created_by": t_ids[15] if len(t_ids) > 15 else t_ids[1],
            "problems": pick_set(36),
            "max_participants": 14,
            "disqualified_slot": None,
        },
        {
            "title": "Giao lưu lập trình truy vấn SQL liên trường",
            "slug": "giao-luu-lap-trinh-truy-van-sql-lien-truong",
            "description": "Sự kiện giao lưu đã hủy để chuyển sang đợt thi chính thức vào tháng sau.",
            "mode": "ICPC",
            "status": "CANCELLED",
            "visibility": "PUBLIC",
            "password": None,
            "start_time": now + timedelta(days=10),
            "end_time": now + timedelta(days=10, hours=4),
            "freeze_time": now + timedelta(days=10, hours=3, minutes=30),
            "created_by": admin_id,
            "problems": pick_set(38),
            "max_participants": 20,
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
            if refresh:
                cur.execute(
                    """
                    UPDATE contest
                    SET status = %s, start_time = %s, end_time = %s, freeze_time = %s,
                        created_at = %s, updated_at = %s
                    WHERE id = %s
                    """,
                    (
                        spec["status"], fmt_dt(spec["start_time"]), fmt_dt(spec["end_time"]),
                        fmt_dt(spec["freeze_time"]) if spec["freeze_time"] else None,
                        fmt_dt(created_at), fmt_dt(created_at), c_id,
                    ),
                )
                cur.execute("SHOW TABLES LIKE 'contest_event_log'")
                if cur.fetchone():
                    cur.execute("DELETE FROM contest_event_log WHERE contest_id = %s", (c_id,))
                cur.execute(
                    "DELETE r FROM contest_problem_result r JOIN contest_problem cp ON cp.id = r.contest_problem_id WHERE cp.contest_id = %s",
                    (c_id,),
                )
                cur.execute(
                    "DELETE s FROM submission s JOIN contest_problem cp ON cp.id = s.contest_problem_id WHERE cp.contest_id = %s",
                    (c_id,),
                )
                cur.execute("DELETE FROM contest_participant WHERE contest_id = %s", (c_id,))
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
