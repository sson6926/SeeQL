"""
Parser for SeeQL problem Markdown files (data/problems/*.md) and SQL query mutators.
"""

from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any
import uuid


def slugify(text: str) -> str:
    cleaned = re.sub(r"[^\w\s-]", "", text.lower().strip())
    cleaned = re.sub(r"[\s_-]+", "-", cleaned)
    return cleaned.strip("-") or f"problem-{uuid.uuid4().hex[:8]}"


def parse_list_field(raw_val: str) -> list[str]:
    val = raw_val.strip()
    if not val:
        return []
    if val.startswith("[") and val.endswith("]"):
        try:
            parsed = json.loads(val.replace("'", '"'))
            if isinstance(parsed, list):
                return [str(x).strip() for x in parsed if str(x).strip()]
        except Exception:
            inner = val[1:-1]
            return [s.strip().strip("\"'") for s in inner.split(",") if s.strip().strip("\"'")]
    return [s.strip().strip("\"'") for s in val.split(",") if s.strip().strip("\"'")]


def parse_problem_markdown(md_path: Path, fallback_index: int) -> dict[str, Any]:
    raw_text = md_path.read_text(encoding="utf-8")
    text = raw_text.replace("\r\n", "\n")

    meta: dict[str, Any] = {
        "title": f"Bài tập SQL {fallback_index}",
        "slug": "",
        "difficulty": "EASY",
        "question_type": "QUERY",
        "time_limit": 1000,
        "topics": ["BASIC"],
        "supported_dialects": ["MYSQL"],
    }

    body = text
    fm_match = re.match(r"^---\n([\s\S]*?)\n---\n?", text)
    if fm_match:
        body = text[fm_match.end():]
        for line in fm_match.group(1).split("\n"):
            if ":" not in line:
                continue
            k, v = line.split(":", 1)
            key = k.strip()
            val = v.strip().strip("\"'")
            if key == "title" and val:
                meta["title"] = val[:255]
            elif key == "slug" and val:
                meta["slug"] = val[:300]
            elif key == "difficulty" and val.upper() in ("EASY", "MEDIUM", "HARD"):
                meta["difficulty"] = val.upper()
            elif key in ("questionType", "type") and val.upper() in ("QUERY", "STORED_PROCEDURE"):
                meta["question_type"] = val.upper()
            elif key == "timeLimit":
                try:
                    meta["time_limit"] = max(100, min(30000, int(val)))
                except ValueError:
                    pass
            elif key in ("topics", "topic", "tags"):
                topics = [t.upper()[:100] for t in parse_list_field(v.strip()) if t.strip()]
                if topics:
                    meta["topics"] = topics
            elif key in ("supportedDialects", "dialects"):
                d_list = [d.upper() for d in parse_list_field(v.strip()) if d.upper() in ("MYSQL", "MSSQL")]
                if d_list:
                    meta["supported_dialects"] = d_list

    if not meta["slug"]:
        stem_slug = re.sub(r"^\d+-", "", md_path.stem)
        meta["slug"] = (stem_slug or slugify(meta["title"]))[:300]

    dialects_data: dict[str, dict[str, Any]] = {
        "MYSQL": {"schema": "", "solution": "", "starter": "", "testcases": []},
        "MSSQL": {"schema": "", "solution": "", "starter": "", "testcases": []},
    }

    for block_kind in ("starter", "solution", "schema"):
        pattern = re.compile(
            rf"```(?:sql:)?{block_kind}:([a-zA-Z0-9_-]+)[^\n]*\n([\s\S]*?)```",
            re.IGNORECASE,
        )
        for m in pattern.finditer(body):
            d_name = m.group(1).upper()
            sql_code = m.group(2).strip()
            if d_name in dialects_data:
                dialects_data[d_name][block_kind] = sql_code
                if d_name not in meta["supported_dialects"]:
                    meta["supported_dialects"].append(d_name)
        body = pattern.sub("", body)

        generic_pattern = re.compile(rf"```(?:sql:)?{block_kind}[^\n]*\n([\s\S]*?)```", re.IGNORECASE)
        generic_matches = [m.group(1).strip() for m in generic_pattern.finditer(body) if m.group(1).strip()]
        body = generic_pattern.sub("", body)
        if generic_matches:
            joined = "\n\n".join(generic_matches)
            for d_name in meta["supported_dialects"]:
                if d_name in dialects_data and not dialects_data[d_name][block_kind]:
                    dialects_data[d_name][block_kind] = joined

    tc_pattern = re.compile(
        r"```(?:testcase|sql:testcase):?([^:\n]*):?(sample|visible|hidden)?(?::([a-zA-Z0-9_-]+))?\n([\s\S]*?)```",
        re.IGNORECASE,
    )
    generic_tcs: list[dict[str, Any]] = []
    for m in tc_pattern.finditer(body):
        vis_tag = (m.group(2) or "").strip().lower()
        is_sample = vis_tag in ("sample", "visible", "")
        tc_dialect = (m.group(3) or "").strip().upper()
        seed_sql = (m.group(4) or "").strip()
        tc_entry = {"is_sample": is_sample, "seed_sql": seed_sql}
        if tc_dialect in dialects_data:
            dialects_data[tc_dialect]["testcases"].append(tc_entry)
            if tc_dialect not in meta["supported_dialects"]:
                meta["supported_dialects"].append(tc_dialect)
        else:
            generic_tcs.append(tc_entry)

    body = tc_pattern.sub("", body)
    body = re.sub(r"##\s*Cấu trúc bảng.*(?:\n)?", "", body, flags=re.IGNORECASE)
    body = re.sub(r"##\s*Bộ kiểm thử.*(?:\n)?", "", body, flags=re.IGNORECASE)

    for d_name in list(meta["supported_dialects"]):
        if not dialects_data[d_name]["testcases"] and generic_tcs:
            dialects_data[d_name]["testcases"] = list(generic_tcs)

    active_dialects = [
        d for d in ("MYSQL", "MSSQL")
        if d in meta["supported_dialects"]
        and dialects_data[d]["schema"]
        and dialects_data[d]["solution"]
        and dialects_data[d]["testcases"]
    ]
    if not active_dialects and dialects_data["MYSQL"]["schema"]:
        active_dialects = ["MYSQL"]

    return {
        **meta,
        "description": body.strip(),
        "active_dialects": active_dialects,
        "dialects_data": dialects_data,
    }


def build_mutated_wrong_sql(solution_sql: str, variant: int) -> str:
    sql = solution_sql.strip().rstrip(";")
    if variant % 3 == 0 and re.search(r"\bLEFT\s+JOIN\b", sql, re.IGNORECASE):
        return re.sub(r"\bLEFT\s+JOIN\b", "INNER JOIN", sql, count=1, flags=re.IGNORECASE) + ";"
    if variant % 3 == 1 and re.search(r"\bDESC\b", sql, re.IGNORECASE):
        return re.sub(r"\bDESC\b", "ASC", sql, count=1, flags=re.IGNORECASE) + ";"
    return f"SELECT * FROM (\n{sql}\n) AS sub_wrong WHERE 1 = 0;"


def build_syntax_error_sql(solution_sql: str) -> str:
    first_line = solution_sql.strip().split("\n")[0]
    return f"{first_line}\nFROM WHERE GROUP BY ;"
