export const getVerdictTagProps = (verdict, status) => {
    const v = String(verdict || "").toUpperCase();
    const s = String(status || "").toUpperCase();

    if (v === "ACCEPTED") return {color: "success", label: "ĐẠT"};
    if (v === "WRONG_ANSWER") return {color: "error", label: "SAI KẾT QUẢ"};
    if (v === "RUNTIME_ERROR") return {color: "error", label: "LỖI THỰC THI"};
    if (v === "TIME_LIMIT_EXCEEDED") return {color: "warning", label: "QUÁ THỜI GIAN"};
    if (v === "MEMORY_LIMIT_EXCEEDED") return {color: "warning", label: "QUÁ BỘ NHỚ"};
    if (v === "COMPILATION_ERROR") return {color: "error", label: "LỖI BIÊN DỊCH"};
    if (v === "FAILED" || s === "FAILED" || v === "SERVER_ERROR") return {color: "error", label: "LỖI MÁY CHỦ"};
    if (s === "PENDING" || s === "RUNNING") return {color: "warning", label: "ĐANG CHẤM"};
    return {color: "error", label: "CHƯA ĐẠT"};
};
