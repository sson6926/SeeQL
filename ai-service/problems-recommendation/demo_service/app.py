import os
import json
import math
import joblib
import numpy as np
import pandas as pd
from typing import Dict, List, Any, Optional
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH_V3 = os.path.join(BASE_DIR, "gbdt_recommender_v3.joblib")
MODEL_PATH_V2 = os.path.join(BASE_DIR, "rf_recommender_v2.joblib")
MODEL_PATH = MODEL_PATH_V3 if os.path.exists(MODEL_PATH_V3) else MODEL_PATH_V2
PROBLEMS_PATH = os.path.join(BASE_DIR, "extracted_problems_vn.json")

app = FastAPI(title="SeeQL Recommendation Demo Service", version="1.0.0")

# Load model and problem catalog once on startup
print(f"Loading recommendation model from: {MODEL_PATH}")
model_data = joblib.load(MODEL_PATH)
rec_model = model_data["model"]
model_type = type(rec_model).__name__
print(f"Loaded model architecture: {model_type}")
features_list = model_data["features"]
bayesian_m = model_data.get("bayesian_m", 5.0)
topic_problem_counts = model_data.get("topic_problem_counts", {})

print(f"Loading problem catalog from: {PROBLEMS_PATH}")
with open(PROBLEMS_PATH, "r", encoding="utf-8") as f:
    catalog = json.load(f)

if not topic_problem_counts:
    for p in catalog:
        for t in p.get("topics", []):
            topic_problem_counts[t] = topic_problem_counts.get(t, 0) + 1


def bayesian_smooth_rate(fail_count: int, total_attempts: int, prior_rate: float, m: float = 5.0) -> float:
    return round(float((fail_count + m * prior_rate) / (total_attempts + m)), 3)


def check_dynamic_prerequisites(student_skill_score: float, query_complexity_score: float, difficulty_level: int) -> int:
    max_allowed = student_skill_score * 2.85 + 1.15
    if difficulty_level == 3 and student_skill_score < 1.55:
        return 0
    return 1 if query_complexity_score <= max_allowed else 0


def aggregate_inference_topic_metrics(p_topics: List[str], t_history: Dict[str, Any], prior_fail: float) -> Dict[str, Any]:
    fail_rates, cov_ratios, weak_flags, days_list, syn_rates, tim_rates = [], [], [], [], [], []
    for t in p_topics:
        if t in t_history:
            st = t_history[t]
            sm_fail = bayesian_smooth_rate(st.get("fails", 0), st.get("attempts", 0), prior_fail, m=5.0)
            cov = round(st.get("solved", 0) / max(1, topic_problem_counts.get(t, 10)), 3)
            fail_rates.append(sm_fail)
            cov_ratios.append(cov)
            weak_flags.append(1.0 if sm_fail >= 0.50 else 0.0)
            days_list.append(st.get("days_idle", 14))
            syn_rates.append(st.get("syntax_rate", 0.1))
            tim_rates.append(st.get("timeout_rate", 0.05))
        else:
            sm_fail = bayesian_smooth_rate(0, 0, prior_fail, m=5.0)
            fail_rates.append(sm_fail)
            cov_ratios.append(0.0)
            weak_flags.append(1.0 if sm_fail >= 0.50 else 0.0)
            days_list.append(14)
            syn_rates.append(round(prior_fail * 0.25, 3))
            tim_rates.append(round(prior_fail * 0.15, 3))

    return {
        "student_topic_fail_rate": round(float(np.mean(fail_rates)), 3) if fail_rates else prior_fail,
        "student_topic_coverage_ratio": round(float(np.mean(cov_ratios)), 3) if cov_ratios else 0.0,
        "weak_topic_overlap_ratio": round(float(np.mean(weak_flags)), 3) if weak_flags else 0.0,
        "days_since_last_practice_topic": int(np.min(days_list)) if days_list else 14,
        "student_topic_syntax_error_rate": round(float(np.mean(syn_rates)), 3) if syn_rates else 0.0,
        "student_topic_timeout_rate": round(float(np.mean(tim_rates)), 3) if tim_rates else 0.0,
    }


def build_inference_features(student_profile: Dict[str, Any], candidate_problems: List[Dict[str, Any]]) -> pd.DataFrame:
    rows = []
    skill = student_profile.get("student_skill_score", 1.5)
    prior_fail = student_profile.get("base_fail_prior", 0.4)
    recent_form = student_profile.get("student_recent_form_rate", 0.6)
    t_history = student_profile.get("topic_stats", {})
    p_attempts = student_profile.get("problem_attempts", {})
    solved_ids = set(student_profile.get("solved_problem_ids", []))

    for p in candidate_problems:
        pid = p["problem_id"]
        if pid in solved_ids:
            continue

        t_metrics = aggregate_inference_topic_metrics(p.get("topics", []), t_history, prior_fail)
        comp_score = p.get("problem_query_complexity_score", 3.0)
        diff_lvl = p.get("difficulty_level", 1)
        effective_diff = round(0.55 * diff_lvl + 0.45 * (comp_score / 3.33), 2)
        p_state = p_attempts.get(str(pid)) or p_attempts.get(pid)

        rows.append({
            "problem_meta": p,
            **t_metrics,
            "prerequisites_met": check_dynamic_prerequisites(skill, comp_score, diff_lvl),
            "is_in_progress": 1 if p_state else 0,
            "problem_failed_submit_count": p_state.get("failed_submits", 0) if p_state else 0,
            "problem_best_pass_ratio": p_state.get("best_pass_ratio", 0.0) if p_state else 0.0,
            "problem_run_to_submit_ratio": p_state.get("run_to_submit_ratio", 0.0) if p_state else 0.0,
            "hours_since_last_attempt_problem": p_state.get("hours_ago", 168) if p_state else 168,
            "student_skill_score": skill,
            "student_recent_form_rate": recent_form,
            "problem_difficulty_level": diff_lvl,
            "difficulty_gap": round(effective_diff - skill, 2),
            "problem_query_complexity_score": comp_score,
            "problem_expected_fail_rate": p.get("problem_expected_fail_rate", 0.5)
        })
    return pd.DataFrame(rows)


def determine_pedagogical_role(row: pd.Series) -> tuple:
    """Tự động xác định lý do / vai trò sư phạm phù hợp nhất dựa trên đặc trưng thực tế của bài tập."""
    if row["is_in_progress"] == 1:
        return (
            "Hoàn thành bài tập đang làm dở",
            "Giải quyết dứt điểm bài tập đã từng thử sức và đạt tỷ lệ vượt testcase khả quan gần đây."
        )
    if row["weak_topic_overlap_ratio"] >= 0.5 and row["prerequisites_met"] == 1:
        return (
            "Khắc phục điểm yếu trọng tâm",
            "Tập trung cải thiện chủ đề học viên đang gặp khó khăn nhiều nhất nhưng vẫn vừa sức."
        )
    if row["student_topic_fail_rate"] >= 0.45 and row["difficulty_gap"] <= 0.4:
        return (
            "Bổ trợ kỹ năng chủ đề yếu",
            "Củng cố kỹ năng nền tảng của chủ đề yếu với bài toán có độ khó cân bằng hơn."
        )
    if row["days_since_last_practice_topic"] >= 10:
        return (
            "Ôn tập ngắt quãng chống quên",
            "Kích hoạt lại trí nhớ dài hạn cho chủ đề đã trên 10 ngày học viên chưa làm bài."
        )
    if 0.1 <= row["difficulty_gap"] <= 0.65 and row["prerequisites_met"] == 1:
        return (
            "Thử thách nâng tầm năng lực",
            "Bài tập có độ khó cao hơn một nấc để học viên bứt phá khi đang có phong độ tốt."
        )
    return (
        "Gợi ý phù hợp tối ưu",
        "Bài tập có điểm số phù hợp tổng thể cao nhất với năng lực và phong độ hiện tại."
    )


def calculate_realistic_fit_score(row: pd.Series, raw_prob: float) -> float:
    """Tính điểm phù hợp sư phạm thực tế (Realistic Fit Score), chuẩn hóa trong khoảng 50.0 - 95.8 điểm.
    
    Kết hợp:
    1. Xác suất GBDT được làm mềm nhiệt độ (Temperature Scaling T=2.0) để loại bỏ bão hòa 100%.
    2. Hàm suy giảm liên tục ZPD Gaussian Decay quanh độ lệch độ khó tối ưu.
    3. Động lực học tập (Bài dở, Chủ đề yếu, Chống quên, Thử thách học sinh giỏi).
    """
    eps = 1e-4
    p = np.clip(raw_prob, eps, 1.0 - eps)
    z = np.log(p / (1.0 - p))
    p_soft = 1.0 / (1.0 + np.exp(-z / 2.0))

    gap = float(row.get("difficulty_gap", 0.0))
    skill = float(row.get("student_skill_score", 1.5))
    diff_lvl = int(row.get("problem_difficulty_level", 1))
    prereq = int(row.get("prerequisites_met", 1))
    in_prog = int(row.get("is_in_progress", 0))
    best_pass = float(row.get("problem_best_pass_ratio", 0.0))
    weak_overlap = float(row.get("weak_topic_overlap_ratio", 0.0))
    days_idle = int(row.get("days_since_last_practice_topic", 14))

    # a. ZPD Continuous Decay (Hàm Gauss mượt mà: đỉnh tại gap = -0.05)
    zpd_factor = math.exp(-((gap + 0.05) ** 2) / (2.0 * (0.38 ** 2)))

    # b. Kiến thức nền tảng
    prereq_factor = 1.0 if prereq == 1 else 0.25

    # c. Trọng số mục tiêu sư phạm
    driver_scores = []
    if in_prog == 1:
        driver_scores.append(0.65 + 0.35 * min(1.0, best_pass))
    if weak_overlap > 0.0:
        driver_scores.append(0.60 + 0.40 * min(1.0, weak_overlap))
    if days_idle >= 7:
        driver_scores.append(0.55 + 0.45 * min(1.0, days_idle / 28.0))
    if skill >= 2.1 and diff_lvl == 3 and -0.2 <= gap <= 0.4:
        driver_scores.append(0.85 + 0.15 * zpd_factor)

    driver_score = max(driver_scores) if driver_scores else 0.60
    pedagogy_component = 0.50 * zpd_factor + 0.25 * prereq_factor + 0.25 * driver_score

    # Kết hợp: 55% ML làm mềm nhiệt độ + 45% Sư phạm liên tục
    raw_fit = 0.55 * p_soft + 0.45 * pedagogy_component
    calibrated_score = 50.0 + 45.5 * (raw_fit ** 1.2)
    return round(float(np.clip(calibrated_score, 40.0, 95.8)), 1)


def recommend_top5_highest(student_profile: Dict[str, Any], candidate_problems: List[Dict[str, Any]], top_k: int = 5) -> List[Dict[str, Any]]:
    """Gợi ý Top 5 bài tập có điểm match_score cao nhất trong các bài học viên CHƯA AC.
    
    Không ép buộc slot cố định để tránh tình trạng bài điểm thấp (<= 50) bị kéo vào Top 5.
    Mỗi bài trong Top 5 vẫn được tự động gắn nhãn vai trò sư phạm dựa trên đặc trưng thực tế.
    """
    inf_df = build_inference_features(student_profile, candidate_problems)
    if inf_df.empty:
        return []

    probs = rec_model.predict_proba(inf_df[features_list])[:, 1]
    
    scores = []
    for idx, (_, row) in enumerate(inf_df.iterrows()):
        sc = calculate_realistic_fit_score(row, probs[idx])
        scores.append(sc)
    
    inf_df["match_score"] = scores
    
    # Lấy thẳng top_k bài có điểm cao nhất
    top_df = inf_df.sort_values("match_score", ascending=False).head(top_k).reset_index(drop=True)

    selected = []
    for _, row in top_df.iterrows():
        pid = row["problem_meta"]["problem_id"]
        role_name, role_desc = determine_pedagogical_role(row)
        selected.append({
            "role_name": role_name,
            "role_description": role_desc,
            "match_score": float(row["match_score"]),
            "problem": {
                "id": pid,
                "title": row["problem_meta"]["title"],
                "slug": row["problem_meta"]["slug"],
                "difficulty": row["problem_meta"]["difficulty"],
                "difficulty_level": row["problem_meta"]["difficulty_level"],
                "topics": row["problem_meta"]["topics"],
                "query_complexity_score": row["problem_meta"]["problem_query_complexity_score"],
                "expected_fail_rate": row["problem_meta"]["problem_expected_fail_rate"],
            },
            "features_snapshot": {
                "difficulty_gap": float(row["difficulty_gap"]),
                "prerequisites_met": int(row["prerequisites_met"]),
                "is_in_progress": int(row["is_in_progress"]),
                "days_since_last_practice": int(row["days_since_last_practice_topic"]),
                "weak_topic_overlap_ratio": float(row["weak_topic_overlap_ratio"]),
            }
        })

    return selected


# Alias tương thích ngược để không làm hỏng các lời gọi cũ
recommend_top5_balanced = recommend_top5_highest


class StudentProfileRequest(BaseModel):
    name: Optional[str] = "Học viên SeeQL"
    student_skill_score: float = Field(..., ge=1.0, le=3.0, description="Điểm năng lực hiện tại (1.0 đến 3.0)")
    base_fail_prior: float = Field(..., ge=0.0, le=1.0, description="Tỷ lệ nộp sai trung bình chung")
    student_recent_form_rate: float = Field(..., ge=0.0, le=1.0, description="Phong độ 10 lần nộp gần nhất")
    solved_problem_ids: List[int] = Field(default_factory=list, description="Danh sách ID các bài đã hoàn thành")
    topic_stats: Dict[str, Any] = Field(default_factory=dict, description="Thống kê theo từng chủ đề")
    problem_attempts: Dict[str, Any] = Field(default_factory=dict, description="Các bài tập đang làm dở")


VIETNAMESE_NAMES = [
    "Nguyễn Minh Khoa", "Trần Thu Hà", "Lê Hoàng Long", "Phạm Quốc Bảo", 
    "Vũ Hải Đăng", "Đỗ Mai Anh", "Bùi Tấn Phát", "Hoàng Kim Ngân", 
    "Đặng Văn Hùng", "Phan Gia Huy", "Ngô Quỳnh Trang", "Dương Nhật Nam"
]


@app.get("/api/generate-random-student")
def generate_random_student():
    """Tạo ngẫu nhiên một hồ sơ học viên chân thực với đầy đủ chỉ số để người dùng thử nghiệm."""
    import random
    name = random.choice(VIETNAMESE_NAMES) + f" (#{random.randint(100, 999)})"
    skill_score = round(float(np.random.choice(
        [np.random.uniform(1.0, 1.65), np.random.uniform(1.65, 2.35), np.random.uniform(2.35, 3.0)],
        p=[0.40, 0.38, 0.22]
    )), 2)
    base_fail_prior = round(float(np.clip(0.78 - 0.21 * skill_score + np.random.normal(0, 0.05), 0.12, 0.82)), 3)
    recent_form = round(float(np.clip(1.0 - base_fail_prior + np.random.normal(0, 0.10), 0.10, 0.95)), 2)

    all_topics = sorted(list(topic_problem_counts.keys()))
    weak_count = random.randint(2, min(5, len(all_topics)))
    weak_topics = set(random.sample(all_topics, k=weak_count))

    topic_stats = {}
    for t in all_topics:
        total_p = topic_problem_counts[t]
        attempts = random.randint(0, 20) if random.random() > 0.10 else 0
        true_prob = np.clip(base_fail_prior + (0.24 if t in weak_topics else -0.10), 0.08, 0.92)
        fails = int(np.random.binomial(attempts, true_prob)) if attempts > 0 else 0
        solved_cnt = min(total_p, max(0, int((attempts - fails) * random.uniform(0.5, 0.9))))
        topic_stats[t] = {
            "fails": fails,
            "attempts": attempts,
            "solved": solved_cnt,
            "days_idle": random.randint(1, 35),
            "syntax_rate": round(float(np.random.uniform(0.20, 0.55) if random.random() < 0.4 else np.random.uniform(0.02, 0.20)), 3),
            "timeout_rate": round(float(np.random.uniform(0.18, 0.50) if random.random() < 0.35 else np.random.uniform(0.01, 0.15)), 3)
        }

    # Sinh danh sách bài đã giải
    max_solved = max(1, int(len(catalog) * (0.05 + 0.25 * (skill_score - 1.0))))
    solved_sample_size = min(max_solved, random.randint(2, 25))
    solved_problem_ids = sorted(random.sample([p["problem_id"] for p in catalog], k=solved_sample_size))

    # Sinh 1 hoặc 2 bài đang làm dở
    available_for_in_progress = [p["problem_id"] for p in catalog if p["problem_id"] not in solved_problem_ids]
    problem_attempts = {}
    if available_for_in_progress and random.random() > 0.15:
        in_prog_count = random.choice([1, 2])
        chosen_ids = random.sample(available_for_in_progress, k=min(in_prog_count, len(available_for_in_progress)))
        for pid in chosen_ids:
            problem_attempts[str(pid)] = {
                "failed_submits": random.randint(1, 6),
                "best_pass_ratio": round(random.uniform(0.20, 0.95), 2),
                "run_to_submit_ratio": round(random.uniform(0.5, 4.0), 2),
                "hours_ago": random.randint(2, 96)
            }

    return {
        "status": "success",
        "data": {
            "name": name,
            "student_skill_score": skill_score,
            "base_fail_prior": base_fail_prior,
            "student_recent_form_rate": recent_form,
            "solved_problem_ids": solved_problem_ids,
            "topic_stats": topic_stats,
            "problem_attempts": problem_attempts
        }
    }


@app.get("/api/sample-students")
def get_sample_students():
    """Cung cấp các mẫu học viên thực tế với các tình huống học tập khác nhau để thử nghiệm nhanh."""
    return [
        {
            "id": "preset_1",
            "title": "Học viên khá đang yếu JOIN và có bài làm dở",
            "description": "Năng lực 1.85, nộp sai nhiều ở chủ đề JOIN (75%), đang có 2 bài làm dở đạt 85% testcase.",
            "data": {
                "name": "Nguyễn Minh Khoa",
                "student_skill_score": 1.85,
                "base_fail_prior": 0.38,
                "student_recent_form_rate": 0.65,
                "solved_problem_ids": [1, 2, 3],
                "topic_stats": {
                    "JOIN": {"fails": 9, "attempts": 12, "solved": 2, "days_idle": 6, "syntax_rate": 0.32, "timeout_rate": 0.25},
                    "GROUP BY": {"fails": 6, "attempts": 10, "solved": 3, "days_idle": 15, "syntax_rate": 0.28, "timeout_rate": 0.15},
                    "BASIC": {"fails": 1, "attempts": 10, "solved": 8, "days_idle": 18, "syntax_rate": 0.08, "timeout_rate": 0.02},
                    "FILTERING": {"fails": 2, "attempts": 9, "solved": 6, "days_idle": 12, "syntax_rate": 0.10, "timeout_rate": 0.04}
                },
                "problem_attempts": {
                    "11": {"failed_submits": 2, "best_pass_ratio": 0.85, "run_to_submit_ratio": 2.5, "hours_ago": 12},
                    "12": {"failed_submits": 3, "best_pass_ratio": 0.70, "run_to_submit_ratio": 1.8, "hours_ago": 24}
                }
            }
        },
        {
            "id": "preset_2",
            "title": "Học viên mới bắt đầu (Trình độ cơ bản)",
            "description": "Năng lực 1.15, tỷ lệ sai chung 65%, mới học lệnh lọc cơ bản, chưa tiếp cận các bài khó.",
            "data": {
                "name": "Trần Thị Mai",
                "student_skill_score": 1.15,
                "base_fail_prior": 0.65,
                "student_recent_form_rate": 0.40,
                "solved_problem_ids": [1],
                "topic_stats": {
                    "BASIC": {"fails": 4, "attempts": 10, "solved": 3, "days_idle": 2, "syntax_rate": 0.40, "timeout_rate": 0.05},
                    "FILTERING": {"fails": 7, "attempts": 10, "solved": 2, "days_idle": 3, "syntax_rate": 0.35, "timeout_rate": 0.05}
                },
                "problem_attempts": {
                    "4": {"failed_submits": 1, "best_pass_ratio": 0.50, "run_to_submit_ratio": 3.0, "hours_ago": 8}
                }
            }
        },
        {
            "id": "preset_3",
            "title": "Học viên giỏi phong độ cao cần thử thách",
            "description": "Năng lực 2.65, tỷ lệ sai chỉ 18%, phong độ 90%, đã giải xong hầu hết bài cơ bản và trung bình.",
            "data": {
                "name": "Lê Hoàng Long",
                "student_skill_score": 2.65,
                "base_fail_prior": 0.18,
                "student_recent_form_rate": 0.90,
                "solved_problem_ids": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
                "topic_stats": {
                    "JOIN": {"fails": 1, "attempts": 15, "solved": 12, "days_idle": 8, "syntax_rate": 0.05, "timeout_rate": 0.05},
                    "GROUP BY": {"fails": 2, "attempts": 14, "solved": 11, "days_idle": 5, "syntax_rate": 0.08, "timeout_rate": 0.04},
                    "WINDOW FUNCTION": {"fails": 3, "attempts": 8, "solved": 4, "days_idle": 4, "syntax_rate": 0.20, "timeout_rate": 0.15},
                    "SUBQUERY": {"fails": 2, "attempts": 10, "solved": 7, "days_idle": 14, "syntax_rate": 0.10, "timeout_rate": 0.08}
                },
                "problem_attempts": {}
            }
        }
    ]


@app.post("/api/recommend")
def get_recommendations(profile: StudentProfileRequest):
    """Tính toán 18 đặc trưng và trả về 5 bài tập gợi ý tối ưu nhất."""
    try:
        recommendations = recommend_top5_balanced(profile.model_dump(), catalog)
        return {
            "status": "success",
            "student_name": profile.name,
            "student_skill_score": profile.student_skill_score,
            "total_candidates_evaluated": len(catalog) - len(profile.solved_problem_ids),
            "recommendations": recommendations
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


static_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "static")
if os.path.exists(static_dir):
    app.mount("/static", StaticFiles(directory=static_dir), name="static")


@app.get("/")
def serve_index():
    index_path = os.path.join(static_dir, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return JSONResponse({"message": "SeeQL Recommendation API is running. Open /docs for Swagger UI."})


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
