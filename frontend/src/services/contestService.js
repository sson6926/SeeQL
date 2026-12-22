import {CONTEST_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {getSubmissionById, getSubmissionRunById} from "@services/submissionService.js";
import {pollSubmission} from "@utils/submission/submissionHelpers.js";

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

export const getContestProblem = async (slug, label, dialect) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PROBLEM_DETAIL(slug, label), {
        params: dialect ? {dialect} : undefined
    });
    return data;
};

export const submitContestProblem = async (slug, label, payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.SUBMIT(slug, label), payload);
    const subResponse = data?.data || data;
    if (!subResponse?.id) return data;
    return pollSubmission(getSubmissionById, subResponse, "Máy chủ gặp sự cố trong quá trình chấm bài.");
};

export const runContestProblem = async (slug, label, payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.RUN(slug, label), payload);
    const runResponse = data?.data || data;
    if (!runResponse?.id) return data;
    return pollSubmission(getSubmissionRunById, runResponse, "Máy chủ gặp sự cố trong quá trình thực thi.");
};

export const getContestLeaderboard = async (slug, params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.LEADERBOARD(slug), {params});
    return data;
};

export const getContestParticipants = async (slug, params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.PARTICIPANTS(slug), {params});
    return data;
};

export const getMyParticipantStatus = async (slug) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.MY_PARTICIPANT_STATUS(slug));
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

export const freezeContest = async (id, frozen = true) => {
    const {data} = await v1HttpClient.patch(CONTEST_ENDPOINTS.ADMIN_FREEZE(id), null, {params: {frozen}});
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

export const getAdminContestCandidates = async (contestId, params = {}) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_CANDIDATES(contestId), {params});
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

export const getAdminContestParticipant = async (contestId, participantId) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_PARTICIPANT_DETAIL(contestId, participantId));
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

export const logContestEvent = async (contestId, payload) => {
    const {data} = await v1HttpClient.post(CONTEST_ENDPOINTS.EVENT_LOGS(contestId), payload);
    return data;
};

export const getParticipantEventLogs = async (contestId, userId) => {
    const {data} = await v1HttpClient.get(CONTEST_ENDPOINTS.ADMIN_PARTICIPANT_EVENT_LOGS(contestId, userId));
    return data;
};

