import {AI_REC_BOOTSTRAP_VERSION, AI_REC_EMPTY_VALUE, AI_REC_METRIC_FORMAT, AI_REC_RESULT_STATUS} from "@constants/aiConstants.js";

export const formatMetric = (value) => (typeof value === "number" ? value.toFixed(4) : AI_REC_EMPTY_VALUE);

export const formatRate = (value) => (typeof value === "number" ? `${Math.round(value * 100)}%` : AI_REC_EMPTY_VALUE);

export const formatPercent = (value) => (typeof value === "number" ? `${(value * 100).toFixed(2)}%` : AI_REC_EMPTY_VALUE);

export const formatClassificationMetric = (value, format) => (
    format === AI_REC_METRIC_FORMAT.PERCENT ? formatPercent(value) : formatMetric(value)
);

export const getTopKMetric = (metrics, key) => metrics?.ranking?.methods?.model?.[key];

export const formatCount = (value) => (typeof value === "number" ? value.toLocaleString("vi-VN") : AI_REC_EMPTY_VALUE);

export const getTestMetrics = (metrics) => metrics?.test || metrics?.bootstrap_test || null;

export const getVersionLabel = (version) => (version === AI_REC_BOOTSTRAP_VERSION ? "Mô hình khởi tạo" : version);

export const getTrainingResultBadge = (result) => {
    if (result.status === AI_REC_RESULT_STATUS.ERROR) return {color: "error", label: "Lỗi"};
    if (result.status === AI_REC_RESULT_STATUS.SKIPPED) return {color: "default", label: "Bỏ qua"};
    if (result.promote) return {color: "success", label: "Đã kích hoạt"};
    return {color: "warning", label: "Không kích hoạt"};
};

export const formatPointDiff = (value) => {
    if (typeof value !== "number") return AI_REC_EMPTY_VALUE;
    const points = value * 100;
    return `${points >= 0 ? "+" : ""}${points.toFixed(1)} điểm`;
};

export const getPopularityDiff = (metrics) => {
    const entry = metrics?.ranking?.bootstrap?.diff_vs_popularity?.model;
    if (entry) return {diff: entry.diff, ci: entry.ci95};
    const methods = metrics?.ranking?.methods;
    const model = methods?.model?.precision;
    const popularity = methods?.popularity?.precision;
    return {diff: typeof model === "number" && typeof popularity === "number" ? model - popularity : null, ci: null};
};

export const getActiveDiff = (metrics) => {
    const methods = metrics?.ranking?.methods;
    const model = methods?.model?.precision;
    const active = methods?.active?.precision;
    return typeof model === "number" && typeof active === "number" ? model - active : null;
};

export const formatInterval = (ci) => (
    Array.isArray(ci) ? `CI95 [${formatPointDiff(ci[0]).replace(" điểm", "")}; ${formatPointDiff(ci[1]).replace(" điểm", "")}]` : null
);

export const getDiffColor = (diff, ci) => {
    if (Array.isArray(ci)) {
        if (ci[0] > 0) return "success.main";
        if (ci[1] < 0) return "error.main";
        return "text.primary";
    }
    if (typeof diff !== "number") return "text.secondary";
    return diff > 0 ? "success.main" : diff < 0 ? "error.main" : "text.primary";
};
