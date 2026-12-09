from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path

import joblib
import numpy as np
import sklearn
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import (
    accuracy_score,
    average_precision_score,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score,
)

from app.features.recommendations.features import FEATURE_VERSION, FEATURES

GBDT_PARAMS = {
    "max_iter": 260,
    "learning_rate": 0.07,
    "max_depth": 6,
    "min_samples_leaf": 35,
    "l2_regularization": 0.15,
    "class_weight": "balanced",
    "random_state": 42,
}

REAL_GBDT_PARAMS = {
    **GBDT_PARAMS,
    "max_iter": 400,
    "learning_rate": 0.05,
    "max_depth": 4,
    "min_samples_leaf": 60,
    "l2_regularization": 1.0,
}


class IncompatibleModel(Exception):
    pass


@dataclass
class ModelBundle:
    model: HistGradientBoostingClassifier
    version: str
    trained_at: str
    metrics: dict = field(default_factory=dict)
    problem_fail_rates: dict[int, float] = field(default_factory=dict)
    problem_popularity: dict[int, float] = field(default_factory=dict)

    def predict(self, rows) -> np.ndarray:
        if len(rows) == 0:
            return np.empty(0)
        return self.model.decision_function(np.asarray(rows, dtype=np.float64))

    def save(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        joblib.dump(
            {
                "model": self.model,
                "model_type": type(self.model).__name__,
                "features": list(FEATURES),
                "feature_version": FEATURE_VERSION,
                "sklearn_version": sklearn.__version__,
                "version": self.version,
                "trained_at": self.trained_at,
                "metrics": self.metrics,
                "problem_fail_rates": self.problem_fail_rates,
                "problem_popularity": self.problem_popularity,
            },
            path,
        )

    @classmethod
    def load(cls, path: Path) -> "ModelBundle":
        data = joblib.load(path)
        if (
            not isinstance(data, dict)
            or tuple(data.get("features", ())) != FEATURES
            or data.get("feature_version") != FEATURE_VERSION
        ):
            raise IncompatibleModel(
                f"{path.name}: bộ đặc trưng không khớp phiên bản hiện tại"
            )
        return cls(
            model=data["model"],
            version=data["version"],
            trained_at=data["trained_at"],
            metrics=data.get("metrics") or {},
            problem_fail_rates={
                int(k): float(v)
                for k, v in (data.get("problem_fail_rates") or {}).items()
            },
            problem_popularity={
                int(k): float(v)
                for k, v in (data.get("problem_popularity") or {}).items()
            },
        )


def display_scores(logits) -> list[int]:
    values = np.asarray(logits, dtype=np.float64)
    probs = 1.0 / (1.0 + np.exp(-values))
    return [int(round(100 * float(p))) for p in probs]


def train(X, y, sample_weight=None, params=None) -> HistGradientBoostingClassifier:
    model = HistGradientBoostingClassifier(**(params or GBDT_PARAMS))
    model.fit(
        np.asarray(X, dtype=np.float64), np.asarray(y), sample_weight=sample_weight
    )
    return model


def evaluate(model, X, y) -> dict:
    y = np.asarray(y)
    if len(y) == 0:
        return {}
    prob = model.predict_proba(np.asarray(X, dtype=np.float64))[:, 1]
    pred = prob >= 0.5
    result = {
        "samples": int(len(y)),
        "positive_rate": round(float(y.mean()), 4),
        "accuracy": round(float(accuracy_score(y, pred)), 4),
        "f1": round(float(f1_score(y, pred, zero_division=0)), 4),
        "precision": round(float(precision_score(y, pred, zero_division=0)), 4),
        "recall": round(float(recall_score(y, pred, zero_division=0)), 4),
    }
    if len(set(y.tolist())) == 2:
        result["auc"] = round(float(roc_auc_score(y, prob)), 4)
        result["average_precision"] = round(float(average_precision_score(y, prob)), 4)
    return result


def new_version(now: datetime | None = None) -> str:
    now = now or datetime.now(timezone.utc)
    return now.strftime("%Y%m%d-%H%M%S")