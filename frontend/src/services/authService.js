import {AUTH_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const login = async (formData) => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.SIGN_IN, formData);
    return data;
};

export const refreshToken = async () => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.REFRESH_TOKEN);
    return data;
};

export const register = async (formData) => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.SIGN_UP, formData);
    return data;
};

export const logout = async () => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.SIGN_OUT);
    return data;
};

export const changePassword = async (payload) => {
    const {data} = await v1HttpClient.put(AUTH_ENDPOINTS.CHANGE_PASSWORD, payload);
    return data;
};

export const getSessions = async () => {
    const {data} = await v1HttpClient.get(AUTH_ENDPOINTS.SESSIONS);
    return data;
};

export const revokeSession = async (familyId) => {
    const {data} = await v1HttpClient.delete(AUTH_ENDPOINTS.SESSION_DETAIL(familyId));
    return data;
};

export const logoutOtherSessions = async () => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.LOGOUT_OTHERS);
    return data;
};

export const logoutAllSessions = async () => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.LOGOUT_ALL);
    return data;
};
