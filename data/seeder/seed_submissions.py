"""
Seeds diverse, strictly causal RUN & SUBMIT histories from October 1st to now,
synchronized ContestProblemResult rows, and Contest Notifications.

Anti-dirty-data invariants enforced on every single row:
1. Only pure USER accounts submit; only PUBLISHED problems are submitted.
2. max(user.created_at, problem.created_at) < submitted_at < finished_at <= now.
3. error_message is populated ONLY when verdict == 'RUNTIME_ERROR' (matching JudgeResultService).
4. passed_count == total_count iff verdict == 'ACCEPTED'; 0 <= passed_count < total_count otherwise.
5. Every sql_query_key points to a real uploaded object in MinIO.
"""

from __future__ import annotations

from datetime import datetime, timedelta
import math
import random
from typing import Any
import uuid

from minio import Minio
import pymysql

from markdown_parser import build_mutated_wrong_sql, build_syntax_error_sql
from minio_helper import fmt_dt, upload_objects_parallel
from seed_config import RUNTIME_SEMANTIC_ERRORS, SEED_MARKER_EMAIL, SYNTAX_ERROR_MESSAGES


def seed_submissions_and_notifications(
    cur: pymysql.cursors.Cursor,
    minio_client: Minio,
    bucket: str,
    users_ctx: dict[str, Any],
    catalog: list[dict[str, Any]],
    contests: list[dict[str, Any]],
    season_start: datetime,
    now: datetime,
    reset_activity: bool,
) -> None:
    flagship_id = users_ctx["email_to_id"][SEED_MARKER_EMAIL]
    cur.execute("SELECT COUNT(*) FROM submission WHERE user_id = %s", (flagship_id,))
    existing_sub_cnt = int(cur.fetchone()[0])
    pure_users = users_ctx["users"]
    learners = users_ctx.get("learners", [])

    if existing_sub_cnt > 0 and not reset_activity:
        print(
            f"4. Phát hiện '{SEED_MARKER_EMAIL}' đã có {existing_sub_cnt} lượt nộp. "
            "Bỏ qua sinh lặp lịch sử submission/notification (dùng --reset-activity nếu muốn làm mới)."
        )
        return

    if reset_activity:
        print("4. Đang làm mới dữ liệu hoạt động mẫu (--reset-activity)...")
        sample_ids = [u["id"] for u in pure_users + learners]
        placeholders = ",".join(["%s"] * len(sample_ids))
        cur.execute(f"DELETE FROM contest_problem_result WHERE user_id IN ({placeholders})", sample_ids)
        cur.execute(f"DELETE FROM submission WHERE user_id IN ({placeholders})", sample_ids)
        cur.execute(f"DELETE FROM notification WHERE user_id IN ({placeholders})", sample_ids)

    print("4. Đang sinh lịch sử RUN & SUBMIT đa dạng (từ tháng 10 đến nay), điểm Contest và Thông báo...")
    public_probs = [p for p in catalog if p["status"] == "PUBLISHED" and p["visibility"] == "PUBLIC"]
    easy_probs = [p for p in public_probs if p["difficulty"] == "EASY"]
    med_probs = [p for p in public_probs if p["difficulty"] == "MEDIUM"]
    hard_probs = [p for p in public_probs if p["difficulty"] == "HARD"]
    join_probs = [p for p in public_probs if any("JOIN" in t for t in p["topics"])]

    submission_rows: list[tuple[Any, ...]] = []
    minio_sql_uploads: list[tuple[str, str]] = []

    def add_submission(
        user_obj: dict[str, Any],
        prob: dict[str, Any],
        kind: str,
        dialect: str,
        verdict: str,
        proposed_at: datetime,
        contest_problem_id: int | None = None,
        forced_pass_ratio: float | None = None,
    ) -> tuple[int, int, datetime]:
        # Enforce strict causal ordering: never before user creation or problem creation, never in the future
        min_valid_dt = max(user_obj["created_at"], prob["created_at"]) + timedelta(minutes=20)
        max_valid_dt = now - timedelta(minutes=2)
        submitted_at = max(min_valid_dt, min(proposed_at, max_valid_dt))

        d_use = dialect if dialect in prob["dialects"] else prob["dialects"][0]
        tot_tc, samp_tc = prob["tc_counts"].get(d_use, (6, 2))
        total_count = max(1, samp_tc if kind == "RUN" else tot_tc)
        base_sol = prob["solutions"].get(d_use) or "SELECT 1;"
        error_msg: str | None = None

        if verdict == "ACCEPTED":
            passed_count, sql_text, exec_ms = total_count, base_sol, random.randint(15, 175)
        elif verdict == "WRONG_ANSWER":
            max_wrong = max(0, total_count - 1)
            passed_count = (
                max(0, min(max_wrong, round(total_count * forced_pass_ratio)))
                if forced_pass_ratio is not None
                else random.randint(0, max_wrong)
            )
            sql_text = build_mutated_wrong_sql(base_sol, passed_count + user_obj["id"])
            exec_ms = random.randint(22, 260)
        elif verdict == "RUNTIME_ERROR":
            passed_count, exec_ms = 0, random.randint(5, 42)
            if random.random() < 0.65:
                sql_text = build_syntax_error_sql(base_sol)
                error_msg = random.choice(SYNTAX_ERROR_MESSAGES)
            else:
                sql_text = f"SELECT unknown_col FROM ({base_sol.rstrip(';')}) t;"
                error_msg = random.choice(RUNTIME_SEMANTIC_ERRORS)
        elif verdict == "TIME_LIMIT_EXCEEDED":
            passed_count = random.randint(0, max(0, total_count // 2))
            exec_ms = 1000
            sql_text = f"-- Truy vấn tích Descartes chưa tối ưu gây quá thời gian\n{base_sol}"
        else:  # OUTPUT_LIMIT_EXCEEDED
            passed_count, exec_ms = 0, random.randint(75, 340)
            sql_text = f"-- Truy vấn vượt giới hạn số dòng đầu ra\n{base_sol}"

        folder = "runs" if kind == "RUN" else "submissions"
        sql_key = f"judge/{folder}/{uuid.uuid4()}/query.sql"
        minio_sql_uploads.append((sql_key, sql_text))
        finished_at = min(now - timedelta(seconds=5), submitted_at + timedelta(milliseconds=exec_ms + random.randint(100, 600)))

        submission_rows.append((
            user_obj["id"], prob["id"], contest_problem_id, sql_key, d_use, "COMPLETED", verdict,
            f"192.168.10.{10 + (user_obj['id'] % 220)}", fmt_dt(submitted_at), fmt_dt(finished_at),
            exec_ms, kind, passed_count, total_count, error_msg, None, fmt_dt(submitted_at),
        ))
        return passed_count, total_count, finished_at

    hours_pop = list(range(24))
    hour_weights = [1, 1, 0, 0, 0, 1, 2, 4, 9, 12, 11, 7, 5, 9, 15, 16, 12, 8, 7, 14, 22, 24, 15, 6]

    def sample_session_time(earliest: datetime, latest: datetime, bias_recent: bool = False) -> datetime:
        if earliest >= latest:
            return earliest
        total_days = max(0, (latest.date() - earliest.date()).days)
        if bias_recent and total_days > 24 and random.random() < 0.58:
            day_offset = random.randint(total_days - 24, total_days)
        else:
            day_offset = random.randint(0, total_days)
        base_day = datetime.combine(earliest.date() + timedelta(days=day_offset), datetime.min.time())
        hr = random.choices(hours_pop, weights=hour_weights, k=1)[0]
        cand = base_day + timedelta(hours=hr, minutes=random.randint(0, 58), seconds=random.randint(0, 59))
        return max(earliest, min(cand, latest))

    def simulate_realistic_attempt_chain(
        user_obj: dict[str, Any],
        prob: dict[str, Any],
        session_end: datetime,
        dialect: str,
        final_verdict: str,
        forced_pass_ratio: float | None = None,
    ) -> None:
        """Simulate realistic learner workflow: 1-3 quick RUNs / trial SUBMITs leading to final_verdict."""
        n_runs = random.choices([0, 1, 2, 3], weights=[0.15, 0.45, 0.28, 0.12], k=1)[0]
        cursor_dt = session_end - timedelta(minutes=3 * (n_runs + 1))
        for r_i in range(n_runs):
            run_verdict = (
                "RUNTIME_ERROR" if (r_i == 0 and random.random() < 0.30)
                else ("WRONG_ANSWER" if random.random() < 0.45 else "ACCEPTED")
            )
            add_submission(user_obj, prob, "RUN", dialect, run_verdict, cursor_dt)
            cursor_dt += timedelta(minutes=random.randint(1, 3), seconds=random.randint(10, 45))

        if final_verdict == "ACCEPTED" and random.random() < 0.35:
            pre_v = random.choice(["WRONG_ANSWER", "RUNTIME_ERROR"])
            add_submission(user_obj, prob, "SUBMIT", dialect, pre_v, session_end - timedelta(minutes=2), forced_pass_ratio=0.5)

        add_submission(user_obj, prob, "SUBMIT", dialect, final_verdict, session_end, forced_pass_ratio=forced_pass_ratio)

    # A) Flagship user1@seeql.local (continuous 10-day streak + Oct/Nov heatmap + weak JOIN + 4 in-progress problems)
    u1 = pure_users[0]
    u1_solved_pool = easy_probs[:14] + med_probs[:8]
    max_oct_days_back = max(12, (now.date() - (season_start + timedelta(days=5)).date()).days)
    older_days = sorted(random.sample(range(10, max_oct_days_back + 1), k=min(22, max(1, max_oct_days_back - 9))))
    active_days_u1 = list(range(0, 10)) + older_days

    for idx_d, d_back in enumerate(active_days_u1):
        prob = u1_solved_pool[idx_d % len(u1_solved_pool)]
        day_dt = (now - timedelta(days=d_back)).replace(hour=random.choice([9, 14, 15, 20, 21]), minute=random.randint(5, 50))
        dialect = "MSSQL" if idx_d % 3 == 2 else "MYSQL"
        simulate_realistic_attempt_chain(u1, prob, day_dt, dialect, "ACCEPTED")

    u1_solved_ids = {p["id"] for p in u1_solved_pool}
    for j_idx, j_prob in enumerate([p for p in join_probs if p["id"] not in u1_solved_ids][:4]):
        base_dt = now - timedelta(days=j_idx + 1, hours=random.randint(2, 8))
        add_submission(u1, j_prob, "RUN", "MYSQL", "RUNTIME_ERROR", base_dt - timedelta(minutes=16))
        add_submission(u1, j_prob, "SUBMIT", "MYSQL", "RUNTIME_ERROR", base_dt - timedelta(minutes=11))
        add_submission(u1, j_prob, "RUN", "MYSQL", "ACCEPTED", base_dt - timedelta(minutes=7))
        add_submission(u1, j_prob, "SUBMIT", "MYSQL", "WRONG_ANSWER", base_dt - timedelta(minutes=3), forced_pass_ratio=0.82 if j_idx < 2 else 0.68)

    # B) Remaining 49 pure USER accounts across October -> Now
    level_of = {"EASY": 1, "MEDIUM": 2, "HARD": 3}
    weak_topic_sets = [
        {"JOIN", "LEFT JOIN", "SELF JOIN"},
        {"GROUP BY", "AGGREGATION", "HAVING"},
        {"WINDOW FUNCTION", "RANK", "DENSE RANK"},
        {"SUBQUERY"},
        {"CASE WHEN", "CONDITIONAL"},
    ]
    persona_cfg = {
        "newbie": {"probs": easy_probs[:35] + med_probs[:10], "skill": 1.0, "sessions": (32, 64)},
        "stuck_intermediate": {"probs": easy_probs[:30] + med_probs[:40], "skill": 1.7, "sessions": (56, 96)},
        "fluctuating": {"probs": easy_probs[:25] + med_probs[:35] + hard_probs[:12], "skill": 1.8, "sessions": (48, 88)},
        "advanced": {"probs": easy_probs[:25] + med_probs[:50] + hard_probs[:35], "skill": 2.6, "sessions": (80, 128)},
        "returning": {"probs": easy_probs[:25] + med_probs[:25], "skill": 1.6, "sessions": (40, 72)},
    }
    failure_verdicts = ["WRONG_ANSWER", "RUNTIME_ERROR", "TIME_LIMIT_EXCEEDED", "OUTPUT_LIMIT_EXCEEDED"]
    failure_weights = [0.50, 0.28, 0.14, 0.08]
    max_skill = 3.2

    for stu in pure_users[1:] + learners:
        cfg = persona_cfg[stu["persona"]]
        pool = cfg["probs"] if cfg["probs"] else public_probs
        weak_topics = set().union(*random.sample(weak_topic_sets, k=random.randint(1, 2)))
        earliest = max(stu["created_at"] + timedelta(hours=2), season_start + timedelta(days=5))
        latest = (now - timedelta(days=12)) if stu["persona"] == "returning" else (now - timedelta(minutes=15))
        if earliest >= latest:
            latest = now - timedelta(minutes=10)

        session_times = sorted(
            sample_session_time(earliest, latest, bias_recent=(stu["persona"] != "returning"))
            for _ in range(random.randint(*cfg["sessions"]))
        )
        solved_ids: set[int] = set()
        for n_done, sess_dt in enumerate(session_times):
            skill = min(max_skill, cfg["skill"] + 0.04 * n_done)
            available = [p for p in pool if p["created_at"] + timedelta(hours=2) <= sess_dt]
            if not available:
                continue
            candidates = [p for p in available if p["id"] not in solved_ids] or available
            weights = [math.exp(-2.5 * abs(level_of[p["difficulty"]] - skill - 0.3)) for p in candidates]
            prob = random.choices(candidates, weights=weights, k=1)[0]
            dialect = "MSSQL" if ("MSSQL" in prob["dialects"] and random.random() < 0.32) else "MYSQL"

            weak_penalty = 0.8 if weak_topics & {t.upper() for t in prob["topics"]} else 0.0
            margin = 2.2 * (skill - level_of[prob["difficulty"]]) + 0.6 - weak_penalty
            p_accept = 1 / (1 + math.exp(-margin))
            verdict = (
                "ACCEPTED" if random.random() < p_accept
                else random.choices(failure_verdicts, weights=failure_weights, k=1)[0]
            )
            simulate_realistic_attempt_chain(stu, prob, sess_dt, dialect, verdict)
            if verdict == "ACCEPTED":
                solved_ids.add(prob["id"])

    # C) Contest submissions & synchronized ContestProblemResult (ENDED + ONGOING contests)
    cpr_records: dict[tuple[int, int], dict[str, Any]] = {}
    for contest in contests:
        if contest["status"] not in ("ENDED", "ONGOING"):
            continue
        c_start = contest["start_time"]
        c_end = min(now - timedelta(minutes=3), contest["end_time"])
        span_sec = max(300, int((c_end - c_start).total_seconds()))

        for stu in contest["participants"]:
            skill_f = {"advanced": 0.88, "stuck_intermediate": 0.62, "fluctuating": 0.55, "returning": 0.48, "newbie": 0.35}.get(stu["persona"], 0.5)
            for cp_idx, cp in enumerate(contest["contest_problems"]):
                if random.random() > (skill_f + 0.26 - 0.08 * cp_idx):
                    continue
                attempts = random.randint(1, 3)
                moments = sorted(c_start + timedelta(seconds=random.randint(60, span_sec)) for _ in range(attempts))
                for att, sub_dt in enumerate(moments):
                    dialect = "MSSQL" if ("MSSQL" in cp["problem"]["dialects"] and random.random() < 0.28) else "MYSQL"
                    if att == 0 and random.random() < 0.5:
                        add_submission(stu, cp["problem"], "RUN", dialect, "ACCEPTED", sub_dt - timedelta(seconds=45), contest_problem_id=cp["contest_problem_id"])

                    will_ac = (att == attempts - 1) and (random.random() < (skill_f - 0.06 * cp_idx))
                    verdict = "ACCEPTED" if will_ac else random.choice(["WRONG_ANSWER", "WRONG_ANSWER", "RUNTIME_ERROR", "TIME_LIMIT_EXCEEDED"])
                    passed_cnt, total_cnt, fin_dt = add_submission(
                        stu, cp["problem"], "SUBMIT", dialect, verdict, sub_dt,
                        contest_problem_id=cp["contest_problem_id"],
                        forced_pass_ratio=random.uniform(0.25, 0.85) if verdict == "WRONG_ANSWER" else None,
                    )
                    st = cpr_records.setdefault((cp["contest_problem_id"], stu["id"]), {"accepted": False, "best_score": 0, "attempt_count": 0, "last_submit_at": fin_dt})
                    st["attempt_count"] += 1
                    st["last_submit_at"] = max(st["last_submit_at"], fin_dt)
                    if verdict == "ACCEPTED":
                        st["accepted"] = True
                        st["best_score"] = max(st["best_score"], cp["point"])
                    elif total_cnt > 0:
                        st["best_score"] = max(st["best_score"], (passed_cnt * cp["point"]) // total_cnt)

    print(f"   -> Đang tải {len(minio_sql_uploads)} tệp query.sql lịch sử RUN & SUBMIT lên MinIO...")
    upload_objects_parallel(minio_client, bucket, minio_sql_uploads, workers=10)

    cur.executemany(
        """
        INSERT INTO submission (
            user_id, problem_id, contest_problem_id, sql_query_key, dialect,
            status, verdict, ip_address, submitted_at, finished_at,
            execution_time_ms, kind, passed_count, total_count, error_message,
            judge_job_payload, published_at
        )
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """,
        submission_rows,
    )

    if cpr_records:
        cur.executemany(
            """
            INSERT INTO contest_problem_result (
                contest_problem_id, user_id, accepted, best_score,
                attempt_count, last_submit_at, created_at, updated_at
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            """,
            [
                (cp_id, u_id, 1 if st["accepted"] else 0, st["best_score"], st["attempt_count"], fmt_dt(st["last_submit_at"]), fmt_dt(st["last_submit_at"]), fmt_dt(st["last_submit_at"]))
                for (cp_id, u_id), st in cpr_records.items()
            ],
        )

    notif_rows: list[tuple[Any, ...]] = []
    for c_obj in contests:
        for idx_p, stu in enumerate(c_obj["participants"]):
            if c_obj["status"] == "ONGOING":
                n_type = "CONTEST_STARTING_SOON"
                n_title = "Kỳ thi sắp bắt đầu"
                msg = f"Kỳ thi \"{c_obj['title']}\" đang diễn ra! Hãy vào phòng thi hoàn thành bài làm của bạn."
                is_read = (0 if idx_p < 8 else 1)
                n_time = max(stu["created_at"], c_obj["start_time"] - timedelta(minutes=5))
            elif c_obj["status"] == "UPCOMING":
                n_type = "CONTEST_REGISTERED"
                n_title = "Đăng ký kỳ thi thành công"
                msg = f"Bạn đã đăng ký thành công kỳ thi \"{c_obj['title']}\". Vui lòng theo dõi lịch thi."
                is_read = (0 if idx_p < 5 else 1)
                n_time = max(stu["created_at"], now - timedelta(hours=random.randint(1, 24)))
            else:
                n_type = "CONTEST_ENDED"
                n_title = "Kỳ thi đã kết thúc"
                msg = f"Kỳ thi \"{c_obj['title']}\" đã kết thúc. Bảng xếp hạng chính thức đã sẵn sàng."
                is_read = 1
                n_time = c_obj["end_time"] + timedelta(minutes=10)
            read_at = fmt_dt(n_time) if is_read else None
            dedup_key = f"{n_type}:{c_obj['id']}"
            notif_rows.append((
                stu["id"],
                n_type,
                n_title,
                msg,
                "CONTEST",
                c_obj["id"],
                c_obj.get("slug"),
                dedup_key,
                read_at,
                fmt_dt(n_time),
                fmt_dt(n_time),
            ))

    cur.executemany(
        "INSERT IGNORE INTO notification (user_id, type, title, message, target_type, target_id, target_ref, dedup_key, read_at, created_at, updated_at) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)",
        notif_rows,
    )
    print(f"   -> Hoàn tất sạch sẽ: {len(submission_rows)} lượt RUN/SUBMIT, {len(cpr_records)} dòng điểm kỳ thi, {len(notif_rows)} thông báo.")
