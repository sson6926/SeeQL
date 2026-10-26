import {CONTEST_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {getSubmissionById, getSubmissionRunById} from "@services/submissionService.js";

export const getPublicContests = async (params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PUBLIC_LIST, {params});
    return data;
};

export const getContestBySlug = async (slug) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PUBLIC_DETAIL(slug));
    return data;
};

export const registerContest = async (id, password) => {
    const body = password ? {password} : {};
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.REGISTER(id), body);
    return data;
};

export const unregisterContest = async (id) => {
    const {data} = await v1HttpClient.delete(CONTEST_ENDPOINTS.REGISTER(id));
    return data;
};

export const getContestProblems = async (slug) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PROBLEMS(slug));
    return data;
};

export const getContestProblem = async (slug, label) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PROBLEM_DETAIL(slug, label));
    return data;
};

export const submitContestProblem = async (slug, label, payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.SUBMIT(slug, label), payload);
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

export const runContestProblem = async (slug, label, payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.RUN(slug, label), payload);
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

export const getContestLeaderboard = async (slug) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.LEADERBOARD(slug));
    return data;
};

export const getContestParticipants = async (slug, params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PARTICIPANTS(slug), {params});
    return data;
};

export const getContestSubmissions = async (slug, params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.SUBMISSIONS(slug), {params});
    return data;
};

export const getContestSubmission = async (slug, id) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.SUBMISSION_DETAIL(slug, id));
    return data;
};

export const getAdminContests = async (params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_LIST, {params});
    return data;
};

export const createContest = async (payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.ADMIN_CREATE, payload);
    return data;
};

export const getAdminContestById = async (id) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_DETAIL(id));
    return data;
};

export const updateContest = async (id, payload) => {
    const {data} = await v1HttpClient.put(CONTEST_ENDPOINTS.ADMIN_UPDATE(id), payload);
    return data;
};

export const deleteContest = async (id) => {
    const {data} = await v1HttpClient.delete(CONTEST_ENDPOINTS.ADMIN_DELETE(id));
    return data;
};

export const getAdminContestProblems = async (contestId) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_PROBLEMS(contestId));
    return data;
};

export const addContestProblem = async (contestId, payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.ADMIN_ADD_PROBLEM(contestId), payload);
    return data;
};

export const updateContestProblem = async (contestId, contestProblemId, payload) => {
    const {data} = await v1HttpClient.put(CONTEST_ENDPOINTS.ADMIN_UPDATE_PROBLEM(contestId, contestProblemId), payload);
    return data;
};

export const deleteContestProblem = async (contestId, contestProblemId) => {
    const {data} = await v1HttpClient.delete(CONTEST_ENDPOINTS.ADMIN_DELETE_PROBLEM(contestId, contestProblemId));
    return data;
};

export const getAdminContestParticipants = async (contestId) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_PARTICIPANTS(contestId));
    return data;
};

export const addContestParticipants = async (contestId, userIds) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.ADMIN_ADD_PARTICIPANTS(contestId), {userIds});
    return data;
};

export const removeContestParticipants = async (contestId, userIds) => {
    const {data} = await v1HttpClient.delete(CONTEST_ENDPOINTS.ADMIN_PARTICIPANTS(contestId), {
        data: {userIds}
    });
    return data;
};

export const disqualifyParticipant = async (contestId, participantId) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.ADMIN_DISQUALIFY_PARTICIPANT(contestId, participantId));
    return data;
};

export const restoreParticipant = async (contestId, participantId) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.ADMIN_RESTORE_PARTICIPANT(contestId, participantId));
    return data;
};

