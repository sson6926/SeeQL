import {PROBLEM_ENDPOINTS, TOPIC_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";
import {getProblemById, updateProblem} from "@services/problemService.js";

export const getTopics = async () => {
    const {data} = await v1HttpClient.get(TOPIC_ENDPOINTS.LIST);
    return data;
};

export const createTopic = async (formData) => {
    const {data} = await v1HttpClient.post(TOPIC_ENDPOINTS.CREATE, formData);
    return data;
};

export const getTopicById = async (id) => {
    const {data} = await v1HttpClient.get(TOPIC_ENDPOINTS.LIST);
    const list = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
    const found = list.find((t) => String(t.id) === String(id));
    return {code: 200, message: "Success", data: found || null};
};

export const updateTopic = async (id, formData) => {
    const {data} = await v1HttpClient.put(TOPIC_ENDPOINTS.DETAIL(id), formData);
    return data;
};

export const deleteTopic = async (id) => {
    const {data} = await v1HttpClient.delete(TOPIC_ENDPOINTS.DETAIL(id));
    return data;
};

export const getTopicProblems = async (id, params = {}, options = {}) => {
    if (options.isStudent) {
        try {
            const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.LIST, {
                params: {topicId: id, page: 0, size: 100, ...params}
            });
            return data;
        } catch {
            return [];
        }
    }

    try {
        const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.ADMIN_LIST, {
            params: {topicId: id, page: 0, size: 100, ...params}
        });
        return data;
    } catch {
        try {
            const {data} = await v1HttpClient.get(PROBLEM_ENDPOINTS.LIST, {
                params: {topicId: id, page: 0, size: 100, ...params}
            });
            return data;
        } catch {
            return [];
        }
    }
};

export const addProblemToTopic = async (topicId, problemData) => {
    const problemId = problemData?.id || problemData?.problemId;
    if (problemId) {
        try {
            const probRes = await getProblemById(problemId);
            const prob = probRes?.data || probRes;
            const currentTopicIds = prob?.topics?.map((t) => t.id) || prob?.topicIds || [];
            const nextTopicIds = Array.from(new Set([...currentTopicIds, Number(topicId)]));
            return await updateProblem(problemId, {topicIds: nextTopicIds});
        } catch {
            return {code: 400, message: "Failed to link problem with topic"};
        }
    }
    return {code: 400, message: "Problem ID is required"};
};

export const removeProblemFromTopic = async (topicId, problemId) => {
    try {
        const probRes = await getProblemById(problemId);
        const prob = probRes?.data || probRes;
        const currentTopicIds = prob?.topics?.map((t) => t.id) || prob?.topicIds || [];
        const nextTopicIds = currentTopicIds.filter((tId) => String(tId) !== String(topicId));
        return await updateProblem(problemId, {topicIds: nextTopicIds});
    } catch {
        return {code: 200, message: "Success"};
    }
};
