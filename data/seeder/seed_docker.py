"""
Entrypoint orchestrator for seeding full SeeQL development & demo data (MySQL + MinIO).

Timeline anchored cleanly from October 1st up to current date (Nov/Dec).
Seeds all 323 problems in D:\\GITHUB\\SeeQL\\data\\problems by default.

Usage (from repository root):
    docker run --rm --entrypoint python --network seeql_default -v "${PWD}:/workspace" seeql-judge-worker:latest /workspace/data/script/seed_docker.py
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path
import random
import sys

from minio import Minio
import pymysql

from minio_helper import compute_season_start
from seed_config import DEFAULT_PASSWORD_PLAIN
from seed_contest_activity import contest_now, seed_contest_activity
from seed_contests import seed_contests
from seed_problems import seed_problems_and_topics
from seed_submissions import seed_submissions_and_notifications
from seed_users import ensure_roles_and_users


def parse_args() -> argparse.Namespace:
    default_problems_dir = Path(__file__).resolve().parent.parent / "problems"
    parser = argparse.ArgumentParser(description="Seed clean, full development & demo data into SeeQL MySQL + MinIO.")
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
    parser.add_argument("--problems-dir", type=Path, default=default_problems_dir)
    parser.add_argument("--problem-limit", type=int, default=0, help="0 = đẩy toàn bộ 323 bài tập trong data/problems; >0 = giới hạn số đề")
    parser.add_argument("--password", default=DEFAULT_PASSWORD_PLAIN, help="Mật khẩu chung cho các tài khoản mẫu (mặc định: 12345@Aa)")
    parser.add_argument("--reset-activity", action="store_true", help="Xóa và sinh lại lịch sử submission/notification của các user mẫu")
    parser.add_argument("--refresh-contests", action="store_true", help="Cập nhật lại giờ kỳ thi mẫu theo thời điểm chạy, sinh lại thí sinh, bài nộp và nhật ký kỳ thi; giữ nguyên dữ liệu luyện tập")
    parser.add_argument("--seed", type=int, default=42, help="Random seed cố định để dữ liệu tái lập đồng nhất")
    parser.add_argument("--contest-utc-offset", type=int, default=7, help="Múi giờ giờ kỳ thi, khớp app.contest.time-zone (mặc định UTC+7)")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    random.seed(args.seed)

    if not args.problems_dir.exists():
        print(f"[LỖI] Không tìm thấy thư mục đề bài tại: {args.problems_dir}", file=sys.stderr)
        return 1

    now = contest_now(args.contest_utc_offset)
    season_start = compute_season_start(now)

    print("=== BẮT ĐẦU KHỞI TẠO DỮ LIỆU MẪU TOÀN HỆ THỐNG SEEQL ===")
    print(f" - MySQL    : {args.db_user}@{args.db_host}:{args.db_port}/{args.db_name}")
    print(f" - MinIO    : {args.minio_endpoint} (bucket: {args.minio_bucket})")
    print(f" - Mốc TG   : {season_start.strftime('%d/%m/%Y')} -> {now.strftime('%d/%m/%Y %H:%M')} (UTC+{args.contest_utc_offset})")

    minio_client = Minio(
        args.minio_endpoint,
        access_key=args.minio_access_key,
        secret_key=args.minio_secret_key,
        secure=args.minio_secure,
    )
    if not minio_client.bucket_exists(args.minio_bucket):
        minio_client.make_bucket(args.minio_bucket)

    conn = pymysql.connect(
        host=args.db_host,
        port=args.db_port,
        user=args.db_user,
        password=args.db_password,
        database=args.db_name,
        charset="utf8mb4",
        autocommit=False,
    )

    try:
        with conn.cursor() as cur:
            cur.execute("SHOW TABLES LIKE 'users'")
            if not cur.fetchone():
                raise RuntimeError(
                    "Bảng 'users' chưa tồn tại! Hãy đảm bảo container 'backend' đã khởi động xong để Flyway tạo bảng V1-V9 trước."
                )

            users_ctx = ensure_roles_and_users(cur, season_start, now, args.password)
            conn.commit()

            catalog = seed_problems_and_topics(
                cur, minio_client, args.minio_bucket, args.problems_dir, users_ctx, season_start, now, args.problem_limit
            )
            conn.commit()

            contests = seed_contests(
                cur, users_ctx, catalog, season_start, now,
                args.reset_activity or args.refresh_contests,
            )
            conn.commit()

            seed_submissions_and_notifications(
                cur, minio_client, args.minio_bucket, users_ctx, catalog, contests, season_start, now, args.reset_activity
            )
            conn.commit()

            seed_contest_activity(cur, minio_client, args.minio_bucket, contest_now(args.contest_utc_offset))
            conn.commit()

        print("\n=== HOÀN TẤT SEED DỮ LIỆU MẪU SẠCH 100%! ===")
        print(f"Mật khẩu chung: {args.password}")
        print("  [ADMIN - 5 người]     admin1@seeql.local .. admin5@seeql.local")
        print("  [TEACHER - 25 người]  teacher1@seeql.local .. teacher25@seeql.local")
        print("  [USER - 200 người]    user1@seeql.local (Nguyễn Minh Khoa) .. user200@seeql.local")
        print("  [ĐỀ BÀI - 323 bài]    Đầy đủ cả 2 phương ngữ MYSQL & MSSQL trên MinIO")
        print(f"  [MẬT KHẨU KỲ THI]     Các kỳ thi nội bộ (PRIVATE) dùng chung mật khẩu: {args.password}")
        return 0
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    raise SystemExit(main())
