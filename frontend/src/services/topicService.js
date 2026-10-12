import {TOPIC_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getTopics = async () => {
    const {data} = await v1HttpClient.get(TOPIC_ENDPOINTS.LIST);
    return data;
};

export const createTopic = async (formData) => {
    const {data} = await v1HttpClient.post(TOPIC_ENDPOINTS.CREATE, formData);
    return data;
};

export const getTopicById = async (id) => {
    const {data} = await v1HttpClient.get(TOPIC_ENDPOINTS.DETAIL(id));
    return data;
};

export const updateTopic = async (id, formData) => {
    const {data} = await v1HttpClient.put(TOPIC_ENDPOINTS.DETAIL(id), formData);
    return data;
};

export const deleteTopic = async (id) => {
    const {data} = await v1HttpClient.delete(TOPIC_ENDPOINTS.DETAIL(id));
    return data;
};

export const getTopicProblems = async (id) => {
    try {
        const {data} = await v1HttpClient.get("/problems", {params: {topicId: id, page: 0, size: 50}});
        return data;
    } catch {
        return [];
    }
};

export const addProblemToTopic = async (topicId, problemData) => {
    const {data} = await v1HttpClient.post(TOPIC_ENDPOINTS.ADD_PROBLEM(topicId), problemData);
    return data;
};

export const removeProblemFromTopic = async (topicId, problemId) => {
    const {data} = await v1HttpClient.delete(TOPIC_ENDPOINTS.REMOVE_PROBLEM(topicId, problemId));
    return data;
};
