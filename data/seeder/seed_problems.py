"""
Seeds all 323 SQL problems from D:\\GITHUB\\SeeQL\\data\\problems into MySQL and MinIO.
Guarantees causal timestamps (October 4 - October 12, always >= author.created_at)
and distributes ownership cleanly across all 25 TEACHER accounts.
"""

from __future__ import annotations

from datetime import datetime, timedelta
from pathlib import Path
from typing import Any

from minio import Minio
import pymysql

from markdown_parser import parse_problem_markdown
from minio_helper import fmt_dt, upload_objects_parallel


def _load_existing_problem_record(
    cur: pymysql.cursors.Cursor,
    prob_id: int,
    idx: int,
    slug: str,
    diff: str,
    status: str,
    visibility: str,
    created_at: datetime,
    item: dict[str, Any],
) -> dict[str, Any]:
    cur.execute(
        "SELECT dialect, id FROM problem_dialect WHERE problem_id = %s AND is_active = 1",
        (prob_id,),
    )
    d_rows = {str(r[0]): int(r[1]) for r in cur.fetchall()}
    tc_counts: dict[str, tuple[int, int]] = {}
    for d_name, d_id in d_rows.items():
        cur.execute(
            """
            SELECT COUNT(*), COALESCE(SUM(CASE WHEN is_sample = 1 THEN 1 ELSE 0 END), 0)
            FROM test_case WHERE dialect_id = %s
            """,
            (d_id,),
        )
        tot_tc, samp_tc = cur.fetchone()
        tc_counts[d_name] = (int(tot_tc or 1), int(samp_tc or 1))

    return {
        "id": prob_id,
        "index": idx + 1,
        "title": item["title"],
        "slug": slug,
        "difficulty": diff,
        "status": status,
        "visibility": visibility,
        "created_at": created_at,
        "topics": item["topics"],
        "dialects": list(d_rows.keys()) or ["MYSQL"],
        "solutions": {
            d: item["dialects_data"][d]["solution"] or "SELECT 1;"
            for d in ("MYSQL", "MSSQL")
        },
        "tc_counts": tc_counts or {"MYSQL": (5, 2)},
    }


def seed_problems_and_topics(
    cur: pymysql.cursors.Cursor,
    minio_client: Minio,
    bucket: str,
    problems_dir: Path,
    users_ctx: dict[str, Any],
    season_start: datetime,
    now: datetime,
    problem_limit: int,
) -> list[dict[str, Any]]:
    md_files = sorted(problems_dir.glob("*.md"))
    if problem_limit > 0:
        md_files = md_files[:problem_limit]

    print(f"2. Đang đọc toàn bộ {len(md_files)} tệp đề bài từ '{problems_dir}'...")
    parsed_list = [parse_problem_markdown(p, idx + 1) for idx, p in enumerate(md_files)]

    topic_created = season_start + timedelta(days=1, hours=8)
    for t_name in sorted({t for item in parsed_list for t in item["topics"] if t}):
        cur.execute(
            "INSERT IGNORE INTO topic (name, created_at, updated_at) VALUES (%s, %s, %s)",
            (t_name, fmt_dt(topic_created), fmt_dt(topic_created)),
        )
    cur.execute("SELECT id, name FROM topic")
    topic_map = {str(row[1]).upper(): int(row[0]) for row in cur.fetchall()}

    cur.execute("SELECT slug, id, difficulty, status, visibility, created_at FROM problem")
    existing_problems = {
        str(r[0]): (int(r[1]), str(r[2]), str(r[3]), str(r[4]), r[5] if isinstance(r[5], datetime) else season_start + timedelta(days=5))
        for r in cur.fetchall()
    }

    t_ids = users_ctx["teacher_ids"]
    t_created_map = users_ctx["teacher_created"]
    # Weight lead teachers slightly higher while giving all 25 teachers authored problems
    authors_pool = t_ids[:5] * 3 + t_ids

    minio_uploads: list[tuple[str, str]] = []
    catalog_records: list[dict[str, Any]] = []
    inserted_problems = 0
    used_slugs = set(existing_problems.keys())
    total_files = len(parsed_list)

    for idx, item in enumerate(parsed_list):
        base_slug = item["slug"]
        if base_slug in existing_problems:
            prob_id, diff, status, visibility, p_created = existing_problems[base_slug]
            catalog_records.append(
                _load_existing_problem_record(cur, prob_id, idx, base_slug, diff, status, visibility, p_created, item)
            )
            continue

        slug = f"{base_slug}-{idx + 1}"[:300] if base_slug in used_slugs else base_slug
        used_slugs.add(slug)

        # Balanced distribution across all 323 problems (~65% PUBLISHED+PUBLIC, ~15% PUBLISHED+PRIVATE, ~10% DRAFT, ~10% ARCHIVED)
        slot = idx % 20
        if slot in (3, 11, 17):
            status, visibility = "PUBLISHED", "PRIVATE"
        elif slot in (7, 15):
            status = "DRAFT"
            visibility = "PRIVATE" if (idx // 20) % 2 == 0 else "PUBLIC"
        elif slot in (9, 19):
            status = "ARCHIVED"
            visibility = "PUBLIC" if (idx // 20) % 2 == 0 else "PRIVATE"
        else:
            status, visibility = "PUBLISHED", "PUBLIC"

        author_id = authors_pool[idx % len(authors_pool)]
        author_dt = t_created_map.get(author_id, season_start + timedelta(days=2))
        # Author problems between Oct 4 and Oct 12 (strictly after author account creation, before student rush)
        prob_created = max(
            author_dt + timedelta(hours=4),
            season_start + timedelta(days=3 + (idx % 9), hours=8 + (idx % 12), minutes=(idx * 7) % 60),
        )
        prob_created = min(prob_created, now - timedelta(days=2))
        prob_updated = min(now - timedelta(hours=6), prob_created + timedelta(hours=3))

        cur.execute(
            """
            INSERT INTO problem (
                title, slug, content_key, question_type, difficulty,
                status, visibility, time_limit_ms, created_by, created_at, updated_at, deleted_at
            )
            VALUES (%s, %s, NULL, %s, %s, %s, %s, %s, %s, %s, %s, NULL)
            """,
            (
                item["title"], slug, item["question_type"], item["difficulty"],
                status, visibility, item["time_limit"], author_id,
                fmt_dt(prob_created), fmt_dt(prob_updated),
            ),
        )
        prob_id = int(cur.lastrowid)
        content_key = f"problems/{prob_id}/content.txt"
        cur.execute("UPDATE problem SET content_key = %s WHERE id = %s", (content_key, prob_id))
        minio_uploads.append((content_key, item["description"]))

        for t_name in item["topics"]:
            t_id = topic_map.get(t_name.upper())
            if t_id:
                cur.execute("INSERT IGNORE INTO problem_topic (problem_id, topic_id) VALUES (%s, %s)", (prob_id, t_id))

        tc_counts: dict[str, tuple[int, int]] = {}
        for d_name in item["active_dialects"]:
            d_lower = d_name.lower()
            d_payload = item["dialects_data"][d_name]
            schema_key = f"problems/{prob_id}/dialects/{d_lower}/schema.sql"
            solution_key = f"problems/{prob_id}/dialects/{d_lower}/solution.sql"

            cur.execute(
                """
                INSERT INTO problem_dialect (
                    problem_id, dialect, schema_content_key, solution_query_key, is_active, created_at, updated_at
                )
                VALUES (%s, %s, %s, %s, 1, %s, %s)
                """,
                (prob_id, d_name, schema_key, solution_key, fmt_dt(prob_created), fmt_dt(prob_created)),
            )
            dialect_id = int(cur.lastrowid)
            minio_uploads.append((schema_key, d_payload["schema"]))
            minio_uploads.append((solution_key, d_payload["solution"]))

            sample_cnt = 0
            for order_idx, tc in enumerate(d_payload["testcases"]):
                is_sample = bool(tc["is_sample"])
                if is_sample:
                    sample_cnt += 1
                cur.execute(
                    """
                    INSERT INTO test_case (
                        problem_id, dialect_id, seed_data_key, is_sample, order_index, created_at, updated_at
                    )
                    VALUES (%s, %s, NULL, %s, %s, %s, %s)
                    """,
                    (prob_id, dialect_id, 1 if is_sample else 0, order_idx, fmt_dt(prob_created), fmt_dt(prob_created)),
                )
                tc_id = int(cur.lastrowid)
                seed_key = f"problems/{prob_id}/dialects/{d_lower}/testcases/{tc_id}/seed.txt"
                cur.execute("UPDATE test_case SET seed_data_key = %s WHERE id = %s", (seed_key, tc_id))
                minio_uploads.append((seed_key, tc["seed_sql"]))

            tc_counts[d_name] = (max(1, len(d_payload["testcases"])), max(1, sample_cnt))

        catalog_records.append({
            "id": prob_id,
            "index": idx + 1,
            "title": item["title"],
            "slug": slug,
            "difficulty": item["difficulty"],
            "status": status,
            "visibility": visibility,
            "created_at": prob_created,
            "topics": item["topics"],
            "dialects": list(item["active_dialects"]),
            "solutions": {d: item["dialects_data"][d]["solution"] or "SELECT 1;" for d in ("MYSQL", "MSSQL")},
            "tc_counts": tc_counts,
        })
        inserted_problems += 1

    print(f"   -> Đã chèn mới {inserted_problems} bài tập vào MySQL. Đang tải {len(minio_uploads)} tệp đề bài lên MinIO...")
    upload_objects_parallel(minio_client, bucket, minio_uploads, workers=10)
    return catalog_records
