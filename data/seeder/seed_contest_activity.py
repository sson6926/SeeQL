"""
Bổ sung lịch sử làm bài và nhật ký giám sát cho các kỳ thi đã có trong CSDL.

- Kỳ thi đã kết thúc hoặc đang diễn ra (theo giờ kỳ thi, mặc định UTC+7 như app.contest.time-zone) mà chưa có lượt nộp nào:
  sinh chuỗi RUN -> SUBMIT trong giờ thi (đến thời điểm hiện tại) cho các thí sinh, kèm contest_problem_result.
  Mọi mốc thời gian ghi theo giờ Việt Nam như backend (app.time-zone).
- Kỳ thi đã kết thúc hoặc đang diễn ra mà chưa có nhật ký giám sát nào: sinh vi phạm
  (TAB_HIDDEN, FULLSCREEN_EXIT, BLOCKED_SHORTCUT, CONTEXT_MENU) giống hệt dữ liệu FE gửi lên.
Chạy lại nhiều lần không sinh trùng vì kỳ thi nào đã có dữ liệu thì bỏ qua.

Chạy riêng trên CSDL đã seed (từ thư mục gốc repo):
    docker run --rm --entrypoint python --network seeql_default -v "${PWD}:/workspace" seeql-judge-worker:latest /workspace/data/seeder/seed_contest_activity.py
"""

from __future__ import annotations

import argparse
from datetime import datetime, timedelta, timezone
import os
import random
from typing import Any
import uuid

from minio import Minio
import pymysql

from markdown_parser import build_mutated_wrong_sql, build_syntax_error_sql
from minio_helper import fmt_dt, upload_objects_parallel
from seed_config import RUNTIME_SEMANTIC_ERRORS, SYNTAX_ERROR_MESSAGES, USER_NAMES_AND_PERSONAS

SKILL_BY_PERSONA = {"advanced": 0.88, "stuck_intermediate": 0.62, "fluctuating": 0.55, "returning": 0.48, "newbie": 0.35}

# Trùng với CONTEST_EVENT_TYPES và câu cảnh báo trong frontend/src/hooks/contest/useContestProctoring.js
EVENT_TYPES: list[tuple[str, str, float]] = [
    ("TAB_HIDDEN", "Phát hiện bạn rời khỏi màn hình làm bài. Vui lòng tập trung làm bài thi.", 0.55),
    ("FULLSCREEN_EXIT", "Phát hiện bạn thoát chế độ toàn màn hình trong thời gian thi.", 0.2),
    ("CONTEXT_MENU", "Không được phép sử dụng chuột phải trong thời gian thi.", 0.15),
    ("BLOCKED_SHORTCUT", "Tổ hợp phím này bị vô hiệu hóa trong thời gian thi.", 0.1),
]
BLOCKED_SHORTCUTS = ["F12", "Ctrl+Shift+I", "Ctrl+Shift+J", "Ctrl+Shift+C", "Ctrl+U", "Ctrl+S"]
EVENT_DUPLICATE_WINDOW_SECONDS = 5


def contest_now(utc_offset_hours: int) -> datetime:
    return datetime.now(timezone(timedelta(hours=utc_offset_hours))).replace(tzinfo=None)


def persona_of(email: str) -> str:
    local = email.split("@", 1)[0]
    if local.startswith("user") and local[4:].isdigit():
        idx = int(local[4:]) - 1
        if 0 <= idx < len(USER_NAMES_AND_PERSONAS):
            return USER_NAMES_AND_PERSONAS[idx][1]
    return "fluctuating"


def _load_problem(cur: pymysql.cursors.Cursor, minio_client: Minio, bucket: str, problem_id: int, cache: dict[int, dict[str, Any]]) -> dict[str, Any]:
    if problem_id in cache:
        return cache[problem_id]
    cur.execute("SELECT id, dialect, solution_query_key FROM problem_dialect WHERE problem_id = %s AND is_active = 1", (problem_id,))
    dialects: dict[str, dict[str, Any]] = {}
    for d_id, d_name, sol_key in cur.fetchall():
        cur.execute(
            "SELECT COUNT(*), COALESCE(SUM(CASE WHEN is_sample = 1 THEN 1 ELSE 0 END), 0) FROM test_case WHERE dialect_id = %s",
            (d_id,),
        )
        tot_tc, samp_tc = cur.fetchone()
        solution = "SELECT 1;"
        try:
            resp = minio_client.get_object(bucket, sol_key)
            solution = resp.read().decode("utf-8") or solution
            resp.close()
            resp.release_conn()
        except Exception:
            pass
        dialects[str(d_name)] = {"total": max(1, int(tot_tc or 1)), "sample": max(1, int(samp_tc or 1)), "solution": solution}
    cache[problem_id] = {"id": problem_id, "dialects": dialects or {"MYSQL": {"total": 5, "sample": 2, "solution": "SELECT 1;"}}}
    return cache[problem_id]


def _build_submission(stu: dict[str, Any], prob: dict[str, Any], cp_id: int, kind: str, verdict: str, at: datetime,
                      window_end: datetime, uploads: list[tuple[str, str]]) -> tuple[tuple[Any, ...], int, int, datetime]:
    default_dialect = "MYSQL" if "MYSQL" in prob["dialects"] else next(iter(prob["dialects"]))
    dialect = "MSSQL" if ("MSSQL" in prob["dialects"] and random.random() < 0.28) else default_dialect
    d = prob["dialects"][dialect]
    total = d["sample"] if kind == "RUN" else d["total"]
    base_sol = d["solution"]
    error_msg = None
    if verdict == "ACCEPTED":
        passed, sql_text, exec_ms = total, base_sol, random.randint(15, 175)
    elif verdict == "WRONG_ANSWER":
        passed = random.randint(0, max(0, total - 1))
        sql_text, exec_ms = build_mutated_wrong_sql(base_sol, passed + stu["id"]), random.randint(22, 260)
    elif verdict == "RUNTIME_ERROR":
        passed, exec_ms = 0, random.randint(5, 42)
        if random.random() < 0.65:
            sql_text, error_msg = build_syntax_error_sql(base_sol), random.choice(SYNTAX_ERROR_MESSAGES)
        else:
            sql_text, error_msg = f"SELECT unknown_col FROM ({base_sol.rstrip(';')}) t;", random.choice(RUNTIME_SEMANTIC_ERRORS)
    else:
        passed, exec_ms = random.randint(0, max(0, total // 2)), 1000
        sql_text = f"-- Truy vấn tích Descartes chưa tối ưu gây quá thời gian\n{base_sol}"

    folder = "runs" if kind == "RUN" else "submissions"
    sql_key = f"judge/{folder}/{uuid.uuid4()}/query.sql"
    uploads.append((sql_key, sql_text))
    finished = min(window_end, at + timedelta(milliseconds=exec_ms + random.randint(100, 600)))
    row = (
        stu["id"], prob["id"], cp_id, sql_key, dialect, "COMPLETED", verdict,
        f"192.168.10.{10 + (stu['id'] % 220)}", fmt_dt(at), fmt_dt(finished),
        exec_ms, kind, passed, total, error_msg, None, fmt_dt(at),
    )
    return row, passed, total, finished


def _seed_contest_submissions(cur, minio_client, bucket, contest, participants, problem_cache, sub_rows, cpr_rows, uploads) -> int:
    c_id, start, end = contest["id"], contest["start_time"], contest["end_time"]
    cur.execute("SELECT COUNT(*) FROM submission s JOIN contest_problem cp ON cp.id = s.contest_problem_id WHERE cp.contest_id = %s", (c_id,))
    if int(cur.fetchone()[0]) > 0:
        return 0
    cur.execute("SELECT id, problem_id, point FROM contest_problem WHERE contest_id = %s ORDER BY label", (c_id,))
    cps = [{"id": int(r[0]), "problem": _load_problem(cur, minio_client, bucket, int(r[1]), problem_cache), "point": int(r[2] or 0)} for r in cur.fetchall()]
    if not cps:
        return 0

    seeded_users = 0
    for stu in participants:
        # Thí sinh bị hủy quyền thi chỉ kịp làm trong nửa đầu giờ thi
        stu_end = start + (end - start) / 2 if stu["status"] == "DISQUALIFIED" else end
        span = max(120, int((stu_end - start).total_seconds()) - 120)
        skill = SKILL_BY_PERSONA.get(stu["persona"], 0.5)
        made_any = False
        for cp_idx, cp in enumerate(cps):
            if random.random() > (skill + 0.26 - 0.08 * cp_idx):
                continue
            attempts = random.randint(1, 3)
            moments = sorted(start + timedelta(seconds=60 + random.randint(0, span)) for _ in range(attempts))
            best, accepted, count, last_at = 0, False, 0, None
            for att, sub_at in enumerate(moments):
                if att == 0 and random.random() < 0.5:
                    run_at = max(start + timedelta(seconds=20), sub_at - timedelta(seconds=45))
                    row, *_ = _build_submission(stu, cp["problem"], cp["id"], "RUN", "ACCEPTED", run_at, stu_end, uploads)
                    sub_rows.append(row)
                will_ac = att == attempts - 1 and random.random() < (skill - 0.06 * cp_idx)
                verdict = "ACCEPTED" if will_ac else random.choice(["WRONG_ANSWER", "WRONG_ANSWER", "RUNTIME_ERROR", "TIME_LIMIT_EXCEEDED"])
                row, passed, total, fin = _build_submission(stu, cp["problem"], cp["id"], "SUBMIT", verdict, sub_at, stu_end, uploads)
                sub_rows.append(row)
                count += 1
                last_at = fin if last_at is None else max(last_at, fin)
                score = cp["point"] if verdict == "ACCEPTED" else (passed * cp["point"]) // total if total else 0
                best, accepted = max(best, score), accepted or verdict == "ACCEPTED"
            cpr_rows.append((cp["id"], stu["id"], 1 if accepted else 0, best, count, fmt_dt(last_at), fmt_dt(last_at), fmt_dt(last_at)))
            made_any = True
        seeded_users += 1 if made_any else 0
    return seeded_users


def _seed_contest_event_logs(cur, contest, participants, window_end, log_rows) -> int:
    c_id, start = contest["id"], contest["start_time"]
    cur.execute("SELECT COUNT(*) FROM contest_event_log WHERE contest_id = %s", (c_id,))
    if int(cur.fetchone()[0]) > 0:
        return 0
    span = int((window_end - start).total_seconds()) - 60
    if span <= 60:
        return 0

    logged_users = 0
    for stu in participants:
        if stu["status"] == "DISQUALIFIED":
            n_logs = random.randint(8, 15)
        else:
            roll = random.random()
            n_logs = 0 if roll < 0.55 else random.randint(1, 3) if roll < 0.85 else random.randint(4, 8)
        if n_logs == 0:
            continue
        last_by_type: dict[str, datetime] = {}
        moments = sorted(start + timedelta(seconds=30 + random.randint(0, span)) for _ in range(n_logs))
        for at in moments:
            e_type, message, _ = random.choices(EVENT_TYPES, weights=[w for *_, w in EVENT_TYPES], k=1)[0]
            prev = last_by_type.get(e_type)
            if prev and (at - prev).total_seconds() < EVENT_DUPLICATE_WINDOW_SECONDS:
                continue
            last_by_type[e_type] = at
            if e_type == "BLOCKED_SHORTCUT":
                message = f"{message} Phím: {random.choice(BLOCKED_SHORTCUTS)}"
            log_rows.append((stu["id"], c_id, e_type, message, fmt_dt(at)))
        logged_users += 1
    return logged_users


def seed_contest_activity(cur: pymysql.cursors.Cursor, minio_client: Minio, bucket: str, now: datetime) -> None:
    print(f"5. Đang bổ sung lịch sử làm bài và nhật ký giám sát cho kỳ thi (giờ kỳ thi hiện tại: {now.strftime('%d/%m/%Y %H:%M')})...")
    cur.execute(
        "SELECT id, title, start_time, end_time FROM contest WHERE deleted_at IS NULL AND status <> 'CANCELLED' AND start_time < %s ORDER BY start_time",
        (fmt_dt(now),),
    )
    contests = [{"id": int(r[0]), "title": str(r[1]), "start_time": r[2], "end_time": r[3]} for r in cur.fetchall()]
    cur.execute("SHOW TABLES LIKE 'contest_event_log'")
    has_event_log = cur.fetchone() is not None
    if not has_event_log:
        print("   [CẢNH BÁO] Chưa có bảng contest_event_log (backend chưa chạy Flyway V11), bỏ qua nhật ký giám sát.")

    problem_cache: dict[int, dict[str, Any]] = {}
    sub_rows: list[tuple[Any, ...]] = []
    cpr_rows: list[tuple[Any, ...]] = []
    log_rows: list[tuple[Any, ...]] = []
    uploads: list[tuple[str, str]] = []
    for contest in contests:
        cur.execute(
            "SELECT u.id, u.email, cp.status FROM contest_participant cp JOIN users u ON u.id = cp.user_id WHERE cp.contest_id = %s ORDER BY u.id",
            (contest["id"],),
        )
        participants = [{"id": int(r[0]), "persona": persona_of(str(r[1])), "status": str(r[2])} for r in cur.fetchall()]
        ended = contest["end_time"] <= now
        window = contest if ended else {**contest, "end_time": now - timedelta(minutes=2)}
        n_sub = (
            _seed_contest_submissions(cur, minio_client, bucket, window, participants, problem_cache, sub_rows, cpr_rows, uploads)
            if window["end_time"] - window["start_time"] >= timedelta(minutes=10)
            else 0
        )
        n_log = _seed_contest_event_logs(cur, contest, participants, min(contest["end_time"], now - timedelta(minutes=1)), log_rows) if has_event_log else 0
        if n_sub or n_log:
            state = "đã kết thúc" if ended else "đang diễn ra"
            print(f"   - [{state}] {contest['title']}: +{n_sub} thí sinh có bài nộp, +{n_log} thí sinh có nhật ký giám sát")

    if uploads:
        print(f"   -> Đang tải {len(uploads)} tệp query.sql lên MinIO...")
        upload_objects_parallel(minio_client, bucket, uploads, workers=10)
    if sub_rows:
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
            sub_rows,
        )
    if cpr_rows:
        cur.executemany(
            """
            INSERT INTO contest_problem_result (
                contest_problem_id, user_id, accepted, best_score, attempt_count, last_submit_at, created_at, updated_at
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            ON DUPLICATE KEY UPDATE accepted = VALUES(accepted), best_score = VALUES(best_score),
                attempt_count = VALUES(attempt_count), last_submit_at = VALUES(last_submit_at), updated_at = VALUES(updated_at)
            """,
            cpr_rows,
        )
    if log_rows:
        cur.executemany(
            "INSERT INTO contest_event_log (user_id, contest_id, type, message, created_at) VALUES (%s, %s, %s, %s, %s)",
            log_rows,
        )
    print(f"   -> Hoàn tất: +{len(sub_rows)} lượt RUN/SUBMIT, +{len(cpr_rows)} dòng điểm kỳ thi, +{len(log_rows)} nhật ký giám sát.")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Bổ sung lịch sử làm bài và nhật ký giám sát cho các kỳ thi SeeQL.")
    parser.add_argument("--db-host", default=os.getenv("SEED_DB_HOST", "mysql"))
    parser.add_argument("--db-port", type=int, default=int(os.getenv("SEED_DB_PORT", "3306")))
    parser.add_argument("--db-user", default=os.getenv("SEED_DB_USER", "root"))
    parser.add_argument("--db-password", default=os.getenv("SEED_DB_PASSWORD", "root"))
    parser.add_argument("--db-name", default=os.getenv("SEED_DB_NAME", "seeql"))
    parser.add_argument("--minio-endpoint", default=os.getenv("SEED_MINIO_ENDPOINT", "minio:9000"))
    parser.add_argument("--minio-access-key", default=os.getenv("SEED_MINIO_ACCESS_KEY", "admin"))
    parser.add_argument("--minio-secret-key", default=os.getenv("SEED_MINIO_SECRET_KEY", "admin123"))
    parser.add_argument("--minio-bucket", default=os.getenv("SEED_MINIO_BUCKET", "seeql"))
    parser.add_argument("--minio-secure", action="store_true", default=False)
    parser.add_argument("--contest-utc-offset", type=int, default=7, help="Múi giờ lưu giờ kỳ thi, khớp app.contest.time-zone (mặc định UTC+7)")
    parser.add_argument("--seed", type=int, default=42)
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    random.seed(args.seed)
    minio_client = Minio(args.minio_endpoint, access_key=args.minio_access_key, secret_key=args.minio_secret_key, secure=args.minio_secure)
    conn = pymysql.connect(
        host=args.db_host, port=args.db_port, user=args.db_user, password=args.db_password,
        database=args.db_name, charset="utf8mb4", autocommit=False,
    )
    try:
        with conn.cursor() as cur:
            seed_contest_activity(cur, minio_client, args.minio_bucket, contest_now(args.contest_utc_offset))
        conn.commit()
        return 0
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    raise SystemExit(main())
