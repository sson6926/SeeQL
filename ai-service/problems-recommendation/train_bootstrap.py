import argparse
import json
import sys
from pathlib import Path

import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from app.features.recommendations.bootstrap import build_bootstrap_dataset  # noqa: E402
from app.features.recommendations.catalog import (  # noqa: E402
    ASSETS,
    PROBLEMS_META_PATH,
    make_problem,
    topic_counts,
)
from app.features.recommendations.features import ALL_FEATURES, FEATURES  # noqa: E402
from app.features.recommendations.model import (  # noqa: E402
    ModelBundle,
    evaluate,
    select_columns,
    train,
)

CATALOG_PATH = Path(__file__).parent / "extracted_problems_vn.json"
BOOTSTRAP_PATH = ASSETS / "gbdt_bootstrap.joblib"
SEED = 42


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--students", type=int, default=1000)
    parser.add_argument("--samples", type=int, default=100)
    parser.add_argument(
        "--csv", action="store_true", help="ghi thêm dataset_bootstrap.csv"
    )
    args = parser.parse_args()

    raw = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    meta = {
        p["slug"]: {
            "complexity": p["problem_query_complexity_score"],
            "expected_fail_rate": p["problem_expected_fail_rate"],
        }
        for p in raw
    }
    ASSETS.mkdir(parents=True, exist_ok=True)
    PROBLEMS_META_PATH.write_text(
        json.dumps(meta, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8"
    )
    catalog = [
        make_problem(
            id=p["problem_id"],
            slug=p["slug"],
            title=p["title"],
            difficulty=p["difficulty"],
            topics=p["topics"],
            meta=meta[p["slug"]],
        )
        for p in raw
    ]
    counts = topic_counts(catalog)
    print(f"{len(catalog)} bài, {len(counts)} nhóm chủ đề: {sorted(counts)}")

    X, y, _ = build_bootstrap_dataset(
        catalog, counts, args.students, args.samples, SEED
    )
    print(f"{len(y):,} mẫu, tỉ lệ nhãn 1 = {y.mean() * 100:.2f}%")
    if args.csv:
        out = Path(__file__).parent / "dataset_bootstrap.csv"
        header = ",".join((*ALL_FEATURES, "recommended"))
        np.savetxt(
            out,
            np.column_stack([X, y]),
            delimiter=",",
            header=header,
            comments="",
            fmt="%.4f",
        )
        print(f"Đã ghi {out.name}")

    X = select_columns(X, FEATURES)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=SEED, stratify=y
    )
    gbdt = train(X_train, y_train)
    rf = RandomForestClassifier(
        n_estimators=180,
        max_depth=11,
        min_samples_split=20,
        min_samples_leaf=8,
        class_weight="balanced_subsample",
        random_state=SEED,
        n_jobs=-1,
    ).fit(X_train, y_train)

    gbdt_metrics = evaluate(gbdt, X_test, y_test)
    print("Random Forest (đối chứng):", evaluate(rf, X_test, y_test))
    print("HistGradientBoosting     :", gbdt_metrics)

    final = train(X, y)
    ModelBundle(
        model=final,
        version="bootstrap",
        trained_at="bootstrap",
        metrics={"bootstrap_test": gbdt_metrics},
    ).save(BOOTSTRAP_PATH)
    print(f"Đã lưu {BOOTSTRAP_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()