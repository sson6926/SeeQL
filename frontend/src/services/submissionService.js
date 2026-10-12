import {SUBMISSION_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const runProblemCode = async (problemId, {sql = "", dialect = "MYSQL"}) => {
    const {data} = await v1HttpClient.post(SUBMISSION_ENDPOINTS.RUN(problemId), {sql, dialect});
    const runResponse = data?.data || data;
    if (!runResponse?.id) return data;

    for (let i = 0; i < 30; i++) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const res = await getSubmissionRunById(runResponse.id);
        const pollData = res?.data || res;
        if (pollData?.status === "COMPLETED" || pollData?.status === "FAILED") {
            return {code: 200, message: "Success", data: pollData};
        }
    }
    return data;
};

export const submitProblemCode = async (problemId, {sql = "", dialect = "MYSQL"}) => {
    const {data} = await v1HttpClient.post(SUBMISSION_ENDPOINTS.SUBMIT(problemId), {sql, dialect});
    const subResponse = data?.data || data;
    if (!subResponse?.id) return data;

    for (let i = 0; i < 30; i++) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        const res = await getSubmissionById(subResponse.id);
        const pollData = res?.data || res;
        if (pollData?.status === "COMPLETED" || pollData?.status === "FAILED") {
            return {code: 200, message: "Success", data: pollData};
        }
    }
    return data;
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
