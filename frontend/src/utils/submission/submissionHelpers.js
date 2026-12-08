export const TERMINAL_SUBMISSION_STATUSES = ["COMPLETED", "FAILED", "INTERNAL_SERVER_ERROR"];

export const pollSubmission = async (fetcher, initialData, defaultErrorMessage = "Máy chủ gặp sự cố trong quá trình thực thi.") => {
    let pollData = initialData;
    for (let i = 0; i < 30; i++) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const res = await fetcher(initialData.id);
        pollData = res?.data || res;
        if (TERMINAL_SUBMISSION_STATUSES.includes(pollData?.status)) {
            break;
        }
    }

    if (pollData?.status === "FAILED" || pollData?.status === "INTERNAL_SERVER_ERROR") {
        return {
            code: 500,
            message: "Lỗi máy chủ",
            data: {
                ...pollData,
                status: pollData.status,
                isServerError: true,
                errorMessage: pollData?.errorMessage || defaultErrorMessage
            }
        };
    }

    if (pollData?.status === "PENDING" || pollData?.status === "RUNNING") {
        return {
            code: 504,
            message: "Quá thời gian chờ phản hồi",
            data: {
                ...pollData,
                status: "FAILED",
                isServerError: true,
                errorMessage: "Quá thời gian phản hồi từ máy chủ. Vui lòng thử lại sau."
            }
        };
    }

    return {code: 200, message: "Success", data: pollData};
};

export const getVerdictTagProps = (verdict, status) => {
    const v = String(verdict || "").toUpperCase();
    const s = String(status || "").toUpperCase();

    if (v === "ACCEPTED") return {color: "success", label: "ĐẠT"};
    if (v === "WRONG_ANSWER") return {color: "error", label: "SAI KẾT QUẢ"};
    if (v === "RUNTIME_ERROR") return {color: "error", label: "LỖI THỰC THI"};
    if (v === "TIME_LIMIT_EXCEEDED") return {color: "warning", label: "QUÁ THỜI GIAN"};
    if (v === "OUTPUT_LIMIT_EXCEEDED") return {color: "warning", label: "VƯỢT MỨC ĐẦU RA"};
    if (v === "MEMORY_LIMIT_EXCEEDED") return {color: "warning", label: "QUÁ BỘ NHỚ"};
    if (v === "COMPILATION_ERROR") return {color: "error", label: "LỖI BIÊN DỊCH"};
    if (v === "FAILED" || s === "FAILED" || s === "INTERNAL_SERVER_ERROR" || v === "SERVER_ERROR") {
        return {color: "error", label: "LỖI MÁY CHỦ"};
    }
    if (s === "PENDING" || s === "RUNNING") return {color: "warning", label: "ĐANG CHẤM"};
    return {color: "error", label: "CHƯA ĐẠT"};
};
