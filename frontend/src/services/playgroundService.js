import {PLAYGROUND_ENDPOINTS} from "@constants/apiEndpoints.js";
import {ROOT_URL, v1HttpClient} from "@utils/http/httpClient.js";

const buildWebSocketUrl = (path) => {
    const url = new URL(`${ROOT_URL}${path}`, window.location.href);
    url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
    return url;
};

export const quoteSqlIdentifier = (name, quoteChar = '"') => {
    return `${quoteChar}${String(name).replaceAll(quoteChar, quoteChar + quoteChar)}${quoteChar}`;
};

export const getPlaygroundDefaults = async () => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.DEFAULTS);
    return data;
};

export const getPlaygroundQuota = async () => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.QUOTA);
    return data;
};

export const getPlaygroundUsage = async ({months = 6} = {}) => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.USAGE, {params: {months}});
    return data;
};

export const getPlaygroundUsageHistory = async ({page = 1, size = 10, engine = "", status = ""} = {}) => {
    const params = {page, size};
    if (engine) params.engine = engine;
    if (status) params.status = status;
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.USAGE_HISTORY, {params});
    return data;
};

export const getPlaygroundSessions = async () => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.SESSIONS);
    return Array.isArray(data?.items) ? data.items : [];
};

export const createPlaygroundSession = async (payload) => {
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.SESSIONS, payload);
    return data;
};

export const deletePlaygroundSession = async (id) => {
    await v1HttpClient.delete(PLAYGROUND_ENDPOINTS.SESSION_DETAIL(id));
};

export const downloadPlaygroundExport = async (id, fallbackFilename = "playground.db") => {
    const response = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.SESSION_EXPORT(id), {
        responseType: "blob"
    });
    const disposition = response.headers?.["content-disposition"] || "";
    const match = disposition.match(/filename="?([^";]+)"?/i);
    const link = document.createElement("a");
    link.href = URL.createObjectURL(response.data);
    link.download = match?.[1] || fallbackFilename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
};

export const connectPlaygroundSocket = async (id) => {
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.SESSION_TICKET(id));
    const ws = new WebSocket(buildWebSocketUrl(PLAYGROUND_ENDPOINTS.SESSION_WS(id)));
    ws.onopen = () => ws.send(data.ticket);
    return ws;
};

export const connectPlaygroundAdminSocket = async () => {
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.ADMIN_TICKET);
    const ws = new WebSocket(buildWebSocketUrl(PLAYGROUND_ENDPOINTS.ADMIN_WS));
    ws.onopen = () => ws.send(data.ticket);
    return ws;
};

export const updatePlaygroundAdminSettings = async (engineId, payload) => {
    await v1HttpClient.put(PLAYGROUND_ENDPOINTS.ADMIN_SETTINGS(engineId), payload);
};

export const getPlaygroundAdminQuotaPolicy = async () => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.ADMIN_QUOTA_POLICY);
    return data;
};

export const updatePlaygroundAdminQuotaPolicy = async (payload) => {
    const {data} = await v1HttpClient.put(PLAYGROUND_ENDPOINTS.ADMIN_QUOTA_POLICY, payload);
    return data;
};

export const extendPlaygroundAdminSession = async (userId, sessionId) => {
    await v1HttpClient.post(PLAYGROUND_ENDPOINTS.ADMIN_SESSION_EXTEND(userId, sessionId));
};

export const stopPlaygroundAdminSession = async (userId, sessionId) => {
    await v1HttpClient.delete(PLAYGROUND_ENDPOINTS.ADMIN_SESSION_DETAIL(userId, sessionId));
};

export const getPlaygroundAdminDatasets = async () => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.ADMIN_DATASETS);
    return data;
};

export const getPlaygroundAdminDatasetDetail = async (key) => {
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.ADMIN_DATASET_DETAIL(key));
    return data;
};

export const createPlaygroundAdminDataset = async (payload) => {
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.ADMIN_DATASETS, payload);
    return data;
};

export const updatePlaygroundAdminDataset = async (key, payload) => {
    const {data} = await v1HttpClient.put(PLAYGROUND_ENDPOINTS.ADMIN_DATASET_DETAIL(key), payload);
    return data;
};

export const togglePlaygroundAdminDatasetStatus = async (key, enabled) => {
    const {data} = await v1HttpClient.patch(PLAYGROUND_ENDPOINTS.ADMIN_DATASET_STATUS(key), {enabled});
    return data;
};

export const uploadPlaygroundAdminDatasetSql = async (key, engineId, file) => {
    const formData = new FormData();
    formData.append("file", file);
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.ADMIN_DATASET_UPLOAD(key, engineId), formData, {
        headers: {"Content-Type": "multipart/form-data"}
    });
    return data;
};

export const deletePlaygroundAdminDataset = async (key) => {
    await v1HttpClient.delete(PLAYGROUND_ENDPOINTS.ADMIN_DATASET_DETAIL(key));
};

export const resetPlaygroundAdminDatasets = async () => {
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.ADMIN_DATASETS_RESET);
    return data;
};

export const getPlaygroundAdminAudit = async ({page = 1, size = 20, action = ""} = {}) => {
    const params = {page, size};
    if (action) params.action = action;
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.ADMIN_AUDIT, {params});
    return data;
};

export const getPlaygroundAdminHistory = async ({page = 1, size = 20, engine = "", dataset = "", status = ""} = {}) => {
    const params = {page, size};
    if (engine) params.engine = engine;
    if (dataset) params.dataset = dataset;
    if (status) params.status = status;
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.ADMIN_HISTORY, {params});
    return data;
};

export const getPlaygroundSavedQueries = async ({dataset = "", engine = ""} = {}) => {
    const params = {};
    if (dataset) params.dataset = dataset;
    if (engine) params.engine = engine;
    const {data} = await v1HttpClient.get(PLAYGROUND_ENDPOINTS.SAVED_QUERIES, {params});
    return data;
};

export const createPlaygroundSavedQuery = async (payload) => {
    const {data} = await v1HttpClient.post(PLAYGROUND_ENDPOINTS.SAVED_QUERIES, payload);
    return data;
};

export const updatePlaygroundSavedQuery = async (id, payload) => {
    const {data} = await v1HttpClient.put(PLAYGROUND_ENDPOINTS.SAVED_QUERY_DETAIL(id), payload);
    return data;
};

export const deletePlaygroundSavedQuery = async (id) => {
    await v1HttpClient.delete(PLAYGROUND_ENDPOINTS.SAVED_QUERY_DETAIL(id));
};
