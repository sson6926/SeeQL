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