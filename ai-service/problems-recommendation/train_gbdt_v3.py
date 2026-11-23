"""Quy trình huấn luyện SeeQL Recommendation v3:
1. Mở rộng 1.000 hồ sơ học viên phân tầng theo 5 Persona thực tế.
2. Áp dụng Hard Negative Mining (4 loại bẫy ẩn sư phạm).
3. Huấn luyện mô hình HistGradientBoosting (State-of-the-art cho Tabular Data)
   và đối chiếu trực tiếp với Random Forest.
4. Đóng gói gbdt_recommender_v3.joblib và dataset_recommendation_v3.csv.
"""

import os
import random
import joblib
import json
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_validate
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score

SEED = 42
random.seed(SEED)
np.random.seed(SEED)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CATALOG_PATH = os.path.join(BASE_DIR, "extracted_problems_vn.json")
OUTPUT_MODEL_PATH = os.path.join(BASE_DIR, "gbdt_recommender_v3.joblib")
OUTPUT_DATASET_PATH = os.path.join(BASE_DIR, "dataset_recommendation_v3.csv")

with open(CATALOG_PATH, "r", encoding="utf-8") as f:
    catalog = json.load(f)

topic_problem_counts = {}
for p in catalog:
    for t in p.get("topics", []):
        topic_problem_counts[t] = topic_problem_counts.get(t, 0) + 1
ALL_TOPICS = sorted(list(topic_problem_counts.keys()))

FEATURES_18 = [
    "student_topic_fail_rate",
    "student_topic_coverage_ratio",
    "weak_topic_overlap_ratio",
    "days_since_last_practice_topic",
    "prerequisites_met",
    "is_in_progress",
    "problem_failed_submit_count",
    "problem_best_pass_ratio",
    "problem_run_to_submit_ratio",
    "hours_since_last_attempt_problem",
    "student_skill_score",
    "student_recent_form_rate",
    "student_topic_syntax_error_rate",
    "student_topic_timeout_rate",
    "problem_difficulty_level",
    "difficulty_gap",
    "problem_query_complexity_score",
    "problem_expected_fail_rate"
]

def bayesian_smooth_rate(fail_count, total_attempts, prior_rate, m=5.0):
    return round(float((fail_count + m * prior_rate) / (total_attempts + m)), 3)

def check_dynamic_prerequisites(student_skill_score, query_complexity_score, difficulty_level):
    max_allowed = student_skill_score * 2.85 + 1.15
    if difficulty_level == 3 and student_skill_score < 1.55:
        return 0
    return 1 if query_complexity_score <= max_allowed else 0


# ==========================================
# 1. BỘ SINH 1.000 HỌC VIÊN PHÂN TẦNG 5 PERSONA
# ==========================================
def generate_persona_student(student_id):
    persona_type = random.choices(
        ["newbie", "stuck_intermediate", "fluctuating", "advanced", "returning"],
        weights=[0.30, 0.30, 0.15, 0.15, 0.10],
        k=1
    )[0]

    if persona_type == "newbie":
        skill = round(float(np.random.uniform(1.0, 1.45)), 2)
        base_fail = round(float(np.clip(0.65 + np.random.normal(0, 0.06), 0.50, 0.85)), 3)
        recent_form = round(float(np.clip(1.0 - base_fail + np.random.normal(0, 0.08), 0.15, 0.55)), 2)
        weak_topics = set(random.sample(["JOIN", "GROUP BY", "HAVING", "SUBQUERY", "WINDOW FUNCTION"], k=random.randint(3, 5)))
        high_syntax = True
        max_days = 15

    elif persona_type == "stuck_intermediate":
        skill = round(float(np.random.uniform(1.50, 2.15)), 2)
        base_fail = round(float(np.clip(0.38 + np.random.normal(0, 0.05), 0.25, 0.52)), 3)
        recent_form = round(float(np.clip(1.0 - base_fail + np.random.normal(0, 0.08), 0.40, 0.75)), 2)
        weak_topics = set(random.sample(["JOIN", "GROUP BY", "SUBQUERY", "WINDOW FUNCTION"], k=random.randint(2, 3)))
        high_syntax = random.random() < 0.30
        max_days = 25

    elif persona_type == "fluctuating":
        skill = round(float(np.random.uniform(1.40, 2.30)), 2)
        base_fail = round(float(np.clip(0.42 + np.random.normal(0, 0.08), 0.20, 0.65)), 3)
        recent_form = round(float(np.random.uniform(0.20, 0.85)), 2)  # Phong độ nhảy thất thường
        weak_topics = set(random.sample(ALL_TOPICS, k=random.randint(2, 4)))
        high_syntax = random.random() < 0.45
        max_days = 20

    elif persona_type == "advanced":
        skill = round(float(np.random.uniform(2.25, 3.0)), 2)
        base_fail = round(float(np.clip(0.18 + np.random.normal(0, 0.04), 0.08, 0.30)), 3)
        recent_form = round(float(np.clip(1.0 - base_fail + np.random.normal(0, 0.06), 0.70, 0.96)), 2)
        weak_topics = set(random.sample(["RECURSIVE", "WINDOW FUNCTION", "CTE"], k=random.randint(1, 2))) if random.random() < 0.5 else set()
        high_syntax = False
        max_days = 30

    else:  # returning
        skill = round(float(np.random.uniform(1.30, 2.40)), 2)
        base_fail = round(float(np.clip(0.45 + np.random.normal(0, 0.07), 0.25, 0.65)), 3)
        recent_form = round(float(np.random.uniform(0.30, 0.65)), 2)
        weak_topics = set(random.sample(ALL_TOPICS, k=random.randint(2, 5)))
        high_syntax = random.random() < 0.40
        max_days = 50

    topic_stats = {}
    for t in ALL_TOPICS:
        total_p = topic_problem_counts[t]
        attempts = random.randint(0, 25) if random.random() > 0.08 else 0
        true_fail_prob = np.clip(base_fail + (0.26 if t in weak_topics else -0.12), 0.06, 0.92)
        fails = int(np.random.binomial(attempts, true_fail_prob)) if attempts > 0 else 0
        smoothed_fail = bayesian_smooth_rate(fails, attempts, base_fail, m=5.0)

        if t in weak_topics:
            coverage = round(float(np.random.uniform(0.02, 0.40)), 3)
        else:
            coverage = round(float(np.random.uniform(0.30, 0.95)), 3)

        syn_rate = round(float(np.random.uniform(0.28, 0.65) if high_syntax else np.random.uniform(0.02, 0.20)), 3)
        tim_rate = round(float(np.random.uniform(0.20, 0.55) if random.random() < 0.35 else np.random.uniform(0.01, 0.18)), 3)
        days_idle = random.randint(15, max_days) if persona_type == "returning" else random.randint(1, max_days)

        topic_stats[t] = {
            "fail_rate": smoothed_fail,
            "coverage": coverage,
            "days_Idle": days_idle,
            "syntax_rate": syn_rate,
            "timeout_rate": tim_rate,
            "is_weak": (smoothed_fail >= 0.48) or (t in weak_topics)
        }

    return {
        "student_id": student_id,
        "persona": persona_type,
        "student_skill_score": skill,
        "base_fail_prior": base_fail,
        "student_recent_form_rate": recent_form,
        "topic_stats": topic_stats
    }


# ==========================================
# 2. HÀM CHẤM ĐIỂM SƯ PHẠM + HARD NEGATIVE MINING
# ==========================================
def compute_pedagogical_utility_with_hard_negatives(feat_row):
    skill = feat_row["student_skill_score"]
    comp_score = feat_row["problem_query_complexity_score"]
    diff_lvl = feat_row["problem_difficulty_level"]
    diff_gap = feat_row["difficulty_gap"]
    recent_form = feat_row["student_recent_form_rate"]
    prereq = feat_row["prerequisites_met"]
    is_in_prog = feat_row["is_in_progress"]
    failed_submits = feat_row["problem_failed_submit_count"]
    best_pass = feat_row["problem_best_pass_ratio"]
    syn_rate = feat_row["student_topic_syntax_error_rate"]

    # --- 4 LOẠI BẪY SƯ PHẠM CỐ ĐỊNH (HARD NEGATIVES) -> GÁN NHÃN 0 DỨT KHOÁT ---
    # Bẫy 1: Thiếu kiến thức nền / Quá tầm năng lực
    if prereq == 0 or (diff_lvl == 3 and skill < 1.60) or (comp_score >= 5.5 and skill < 1.45):
        return 0

    # Bẫy 2: Ức chế quá tải do nộp sai liên tục nhiều lần mà tỷ lệ pass quá thấp
    if is_in_prog == 1 and (failed_submits >= 5 and best_pass < 0.28):
        return 0

    # Bẫy 3: Sa sút phong độ nhưng lại bị giao bài khó hơn năng lực (difficulty_gap dương)
    if recent_form < 0.35 and diff_gap > 0.15:
        return 0

    # Bẫy 4: Tỷ lệ lỗi cú pháp rất cao nhưng câu lệnh truy vấn lại quá phức tạp
    if syn_rate > 0.40 and comp_score >= 4.2:
        return 0

    # --- CHẤM ĐIỂM TIỆN ÍCH SƯ PHẠM (ZPD + KỸ NĂNG) ---
    u_topic = (
        1.10 * feat_row["weak_topic_overlap_ratio"]
        + 1.15 * feat_row["student_topic_fail_rate"]
        + 2.10 * (1.0 - feat_row["student_topic_coverage_ratio"])
    )
    days_idle = feat_row["days_since_last_practice_topic"]
    u_spaced = 0.85 if 7 <= days_idle <= 28 else (-0.25 if days_idle < 4 else 0.20)
    u_prereq = 0.80

    optimal_gap = 0.10 + 0.65 * (recent_form - 0.50)
    u_zpd = 1.15 - 1.25 * abs(diff_gap - optimal_gap) + 1.30 * (recent_form if diff_gap >= 0 else (1.0 - recent_form))

    if is_in_prog == 1:
        u_prog = (
            0.75
            + 1.15 * best_pass
            + 0.25 * min(feat_row["problem_run_to_submit_ratio"], 3.5)
            - 0.30 * max(0, failed_submits - 2)
            + (0.45 if feat_row["hours_since_last_attempt_problem"] <= 36 else -0.20)
        )
    else:
        u_prog = -0.15

    u_error_fit = (
        2.10 * syn_rate * (1.0 if comp_score <= 4.0 else -0.70)
        + 2.10 * feat_row["student_topic_timeout_rate"] * (1.0 if comp_score >= 3.2 else -0.60)
        - 0.75 * abs(feat_row["problem_expected_fail_rate"] - (0.72 - 0.12 * skill))
    )

    latent_score = u_topic + u_spaced + u_prereq + u_zpd + u_prog + u_error_fit + np.random.normal(0, 0.20)
    return 1 if latent_score >= 4.20 else 0


def build_interaction_sample(student, problem):
    t_Data = [student["topic_stats"][t] for t in problem["topics"]]
    skill = student["student_skill_score"]
    comp_score = problem["problem_query_complexity_score"]
    diff_lvl = problem["difficulty_level"]
    effective_diff = round(0.55 * diff_lvl + 0.45 * (comp_score / 3.33), 2)

    is_in_prog = 1 if random.random() < 0.30 else 0
    feat_row = {
        "student_topic_fail_rate": round(float(np.mean([d["fail_rate"] for d in t_Data])), 3),
        "student_topic_coverage_ratio": round(float(np.mean([d["coverage"] for d in t_Data])), 3),
        "weak_topic_overlap_ratio": round(float(np.mean([1.0 if d["is_weak"] else 0.0 for d in t_Data])), 3),
        "days_since_last_practice_topic": int(np.min([d["days_Idle"] for d in t_Data])),
        "prerequisites_met": check_dynamic_prerequisites(skill, comp_score, diff_lvl),
        "is_in_progress": is_in_prog,
        "problem_failed_submit_count": random.randint(1, 8) if is_in_prog else 0,
        "problem_best_pass_ratio": round(random.uniform(0.10, 0.95), 2) if is_in_prog else 0.0,
        "problem_run_to_submit_ratio": round(random.uniform(0.4, 4.5), 2) if is_in_prog else 0.0,
        "hours_since_last_attempt_problem": random.randint(1, 96) if is_in_prog else 168,
        "student_skill_score": skill,
        "student_recent_form_rate": student["student_recent_form_rate"],
        "student_topic_syntax_error_rate": round(float(np.mean([d["syntax_rate"] for d in t_Data])), 3),
        "student_topic_timeout_rate": round(float(np.mean([d["timeout_rate"] for d in t_Data])), 3),
        "problem_difficulty_level": diff_lvl,
        "difficulty_gap": round(effective_diff - skill, 2),
        "problem_query_complexity_score": comp_score,
        "problem_expected_fail_rate": problem["problem_expected_fail_rate"]
    }
    feat_row["recommended"] = compute_pedagogical_utility_with_hard_negatives(feat_row)
    return feat_row


# ==========================================
# 3. SINH 100.000 BẢN GHI DỮ LIỆU
# ==========================================
print("Bắt đầu sinh 1.000 học sinh và 100.000 mẫu dữ liệu với Hard Negative Mining...")
records = []
num_students = 1000
samples_per_student = 100

for s_id in range(1, num_students + 1):
    student_obj = generate_persona_student(s_id)
    sampled_problems = random.sample(catalog, k=min(samples_per_student, len(catalog)))
    for prob in sampled_problems:
        records.append(build_interaction_sample(student_obj, prob))

df = pd.DataFrame(records)
print(f"Tổng số bản ghi đã sinh: {len(df):,}")
dist = df["recommended"].value_counts(normalize=True).round(4)
print(f"Tỷ lệ nhãn: 0 (Không gợi ý) = {dist.get(0, 0)*100:.2f}% | 1 (Gợi ý phù hợp) = {dist.get(1, 0)*100:.2f}%")

df.to_csv(OUTPUT_DATASET_PATH, index=False, encoding="utf-8")
print(f"Đã lưu tập dữ liệu tại: {OUTPUT_DATASET_PATH}")


# ==========================================
# 4. CHIA TẬP TRAIN / TEST VÀ HUẤN LUYỆN MODEL
# ==========================================
X = df[FEATURES_18]
y = df["recommended"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=SEED, stratify=y
)
print(f"Kích thước tập Train: {X_train.shape[0]:,} mẫu | Tập Test: {X_test.shape[0]:,} mẫu")

# Huấn luyện HistGradientBoosting (LightGBM-based)
print("\nĐang huấn luyện mô hình HistGradientBoosting...")
gbdt_model = HistGradientBoostingClassifier(
    max_iter=260,
    learning_rate=0.07,
    max_depth=6,
    min_samples_leaf=35,
    l2_regularization=0.15,
    class_weight="balanced",
    random_state=SEED
)
gbdt_model.fit(X_train, y_train)

# Huấn luyện Random Forest đối chứng
print("Đang huấn luyện mô hình Random Forest đối chứng...")
rf_model = RandomForestClassifier(
    n_estimators=180,
    max_depth=11,
    min_samples_split=20,
    min_samples_leaf=8,
    class_weight="balanced_subsample",
    random_state=SEED,
    n_jobs=-1
)
rf_model.fit(X_train, y_train)


# ==========================================
# 5. ĐÁNH GIÁ VÀ SO SÁNH TRỰC DIỆN
# ==========================================
def evaluate_model(name, model, X_t, y_t):
    y_pred = model.predict(X_t)
    y_prob = model.predict_proba(X_t)[:, 1]
    
    # Đo độ phân tách xác suất (Margin): mean(prob[y=1]) - mean(prob[y=0])
    pos_mean_prob = y_prob[y_t == 1].mean()
    neg_mean_prob = y_prob[y_t == 0].mean()
    separation_margin = pos_mean_prob - neg_mean_prob

    return {
        "Model": name,
        "Accuracy": round(float(accuracy_score(y_t, y_pred)), 4),
        "Precision": round(float(precision_score(y_t, y_pred)), 4),
        "Recall": round(float(recall_score(y_t, y_pred)), 4),
        "F1": round(float(f1_score(y_t, y_pred)), 4),
        "ROC_AUC": round(float(roc_auc_score(y_t, y_prob)), 4),
        "Xác suất trung bình nhãn 1 (AC)": round(float(pos_mean_prob * 100), 1),
        "Xác suất trung bình nhãn 0 (Fail)": round(float(neg_mean_prob * 100), 1),
        "Độ phân tách (Separation)": round(float(separation_margin * 100), 1),
    }

gbdt_metrics = evaluate_model("HistGradientBoosting (v3)", gbdt_model, X_test, y_test)
rf_metrics = evaluate_model("Random Forest (v2 đối chứng)", rf_model, X_test, y_test)

comp_df = pd.DataFrame([rf_metrics, gbdt_metrics])
print("\n=== BẢNG SO SÁNH HIỆU NĂNG TRÊN TẬP TEST ĐỘC LẬP (20.000 MẪU) ===")
print(comp_df.to_string(index=False))

# Đóng gói mô hình v3
joblib.dump({
    "model": gbdt_model,
    "model_type": "HistGradientBoostingClassifier",
    "features": FEATURES_18,
    "bayesian_m": 5.0,
    "topic_problem_counts": topic_problem_counts
}, OUTPUT_MODEL_PATH)
print(f"\nĐã lưu thành công mô hình GBDT v3 tại: {OUTPUT_MODEL_PATH}")
