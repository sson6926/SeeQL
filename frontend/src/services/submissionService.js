import {SUBMISSION_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const runProblemCode = async (problemId, {sql = "", dialect = "MYSQL"}) => {
    const {data} = await v1HttpClient.post(SUBMISSION_ENDPOINTS.RUN(problemId), {sql, dialect});
    const runResponse = data?.data || data;
    if (!runResponse?.id) return data;

    let pollData = runResponse;
    for (let i = 0; i < 30; i++) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const res = await getSubmissionRunById(runResponse.id);
        pollData = res?.data || res;
        if (pollData?.status === "COMPLETED" || pollData?.status === "FAILED") {
            break;
        }
    }

    if (pollData?.status === "FAILED") {
        return {
            code: 500,
            message: "Lỗi máy chủ",
            data: {
                ...pollData,
                status: "FAILED",
                isServerError: true,
                errorMessage: pollData?.errorMessage || "Máy chủ gặp sự cố trong quá trình thực thi."
            }
        };
    }

    if (pollData?.status === "PENDING") {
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

export const submitProblemCode = async (problemId, {sql = "", dialect = "MYSQL"}) => {
    const {data} = await v1HttpClient.post(SUBMISSION_ENDPOINTS.SUBMIT(problemId), {sql, dialect});
    const subResponse = data?.data || data;
    if (!subResponse?.id) return data;

    let pollData = subResponse;
    for (let i = 0; i < 30; i++) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const res = await getSubmissionById(subResponse.id);
        pollData = res?.data || res;
        if (pollData?.status === "COMPLETED" || pollData?.status === "FAILED") {
            break;
        }
    }

    if (pollData?.status === "FAILED") {
        return {
            code: 500,
            message: "Lỗi máy chủ",
            data: {
                ...pollData,
                status: "FAILED",
                isServerError: true,
                errorMessage: pollData?.errorMessage || "Máy chủ gặp sự cố trong quá trình chấm bài."
            }
        };
    }

    if (pollData?.status === "PENDING") {
        return {
            code: 504,
            message: "Quá thời gian chờ phản hồi",
            data: {
                ...pollData,
                status: "FAILED",
                isServerError: true,
                errorMessage: "Quá thời gian phản hồi từ máy chủ chấm bài. Vui lòng thử lại sau."
            }
        };
    }

    return {code: 200, message: "Success", data: pollData};
};

export const getSubmissions = async (params = {}) => {
    const {data} = await v1HttpClient.get(SUBMISSION_ENDPOINTS.LIST, {params});
    return data;
};

export const getSubmissionById = async (id) => {
    const {data} = await v1HttpClient.get(SUBMISSION_ENDPOINTS.DETAIL(id));
    return data;
};

export const getSubmissionRuns = async (params = {}) => {
    const {data} = await v1HttpClient.get(SUBMISSION_ENDPOINTS.RUNS_LIST, {params});
    return data;
};

export const getSubmissionRunById = async (id) => {
    const {data} = await v1HttpClient.get(SUBMISSION_ENDPOINTS.RUN_DETAIL(id));
    return data;
};
