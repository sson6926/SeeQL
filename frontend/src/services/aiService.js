import {AI_ENDPOINTS} from "@constants/apiEndpoints.js";
import {ROOT_URL, v1HttpClient} from "@utils/http/httpClient.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {isTokenExpired} from "@utils/auth/jwtHelper.js";
import {readSseStream} from "@utils/ai/aiHelpers.js";

export const getConversations = async (problemId) => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.CONVERSATIONS, {params: {problem_id: problemId}});
    return data;
};

export const getConversationDetail = async (id) => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.CONVERSATION_DETAIL(id));
    return data;
};

export const createConversation = async (payload) => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.CONVERSATIONS, payload);
    return data;
};

export const renameConversation = async (id, title) => {
    const {data} = await v1HttpClient.patch(AI_ENDPOINTS.CONVERSATION_DETAIL(id), {title});
    return data;
};

export const deleteConversation = async (id) => {
    await v1HttpClient.delete(AI_ENDPOINTS.CONVERSATION_DETAIL(id));
};

export const diagnoseSql = async (payload) => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.DIAGNOSE, payload);
    return data;
};

export const getRecommendations = async (limit) => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.RECOMMENDATIONS, {params: {limit}});
    return data;
};

export const getModels = async () => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.MODELS);
    return data.items;
};

export const getAdminModels = async () => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.ADMIN_MODELS);
    return data.items;
};

export const createModel = async (payload) => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.ADMIN_MODELS, payload);
    return data;
};

export const updateModel = async (id, payload) => {
    const {data} = await v1HttpClient.patch(AI_ENDPOINTS.ADMIN_MODEL_DETAIL(id), payload);
    return data;
};

export const deleteModel = async (id) => {
    await v1HttpClient.delete(AI_ENDPOINTS.ADMIN_MODEL_DETAIL(id));
};

export const testModelPayload = async (payload) => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.ADMIN_MODEL_TEST, payload);
    return data;
};

export const testSavedModel = async (id) => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.ADMIN_SAVED_MODEL_TEST(id));
    return data;
};

export const getRecStatus = async () => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.ADMIN_REC_STATUS);
    return data;
};

export const getRecModels = async () => {
    const {data} = await v1HttpClient.get(AI_ENDPOINTS.ADMIN_REC_MODELS);
    return data.items;
};

export const trainRecModel = async () => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.ADMIN_REC_TRAIN);
    return data;
};

export const activateRecModel = async (version) => {
    const {data} = await v1HttpClient.post(AI_ENDPOINTS.ADMIN_REC_ACTIVATE(version));
    return data;
};

const getAccessToken = async (forceRefresh) => {
    const {token, refreshAuth} = useAuthStore.getState();
    if (forceRefresh || (token && isTokenExpired(token))) return refreshAuth();
    return token;
};

const postChatStream = (payload, token, signal) => fetch(`${ROOT_URL}${AI_ENDPOINTS.CHAT_STREAM}`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        ...(token ? {Authorization: `Bearer ${token}`} : {})
    },
    body: JSON.stringify(payload),
    credentials: "include",
    signal
});

export const streamChat = async (payload, {signal, onEvent}) => {
    let response = await postChatStream(payload, await getAccessToken(false), signal);
    if (response.status === 401) {
        response = await postChatStream(payload, await getAccessToken(true), signal);
    }
    if (!response.ok) {
        const body = await response.json().catch(() => null);
        const error = new Error(`Chat stream failed with status ${response.status}`);
        error.response = {status: response.status, data: body};
        throw error;
    }
    await readSseStream(response.body, onEvent);
};