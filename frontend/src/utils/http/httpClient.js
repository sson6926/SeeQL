import axios from "axios";
import {useAuthStore} from "@stores/useAuthStore.js";
import {AUTH_ENDPOINTS} from "@constants/apiEndpoints.js";
import {extractUserFromToken} from "@utils/auth/jwtHelper.js";

const ROOT_URL = import.meta.env.VITE_BASE_API_URL;

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

export const createHttpClient = (baseURL) => {
    const client = axios.create({baseURL, withCredentials: true});

    client.interceptors.request.use(
        (config) => {
            const token = useAuthStore.getState().token;
            if (token && !config.headers.Authorization) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => Promise.reject(error)
    );

    client.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;

            if (!error.response || !originalRequest) {
                return Promise.reject(error);
            }

            const status = error.response.status;
            const isAuthEndpoint = originalRequest.url?.includes(AUTH_ENDPOINTS.REFRESH_TOKEN) ||
                                  originalRequest.url?.includes(AUTH_ENDPOINTS.SIGN_IN) ||
                                  originalRequest.url?.includes(AUTH_ENDPOINTS.SIGN_UP);

            if (status === 401 && !originalRequest._retry && !isAuthEndpoint) {
                if (isRefreshing) {
                    return new Promise((resolve, reject) => {
                        failedQueue.push({resolve, reject});
                    })
                        .then((token) => {
                            originalRequest.headers.Authorization = `Bearer ${token}`;
                            return client(originalRequest);
                        })
                        .catch((err) => Promise.reject(err));
                }

                originalRequest._retry = true;
                isRefreshing = true;

                try {
                    const response = await axios.post(
                        `${ROOT_URL}${AUTH_ENDPOINTS.REFRESH_TOKEN}`,
                        {},
                        {withCredentials: true}
                    );

                    const authData = response?.data?.data;
                    const newToken = authData?.accessToken || authData?.token || (typeof authData === "string" ? authData : null);

                    if (newToken) {
                        const extracted = extractUserFromToken(newToken);
                        useAuthStore.setState((state) => ({
                            token: newToken,
                            user: extracted ? {...(state.user || {}), ...extracted} : state.user,
                            isInitialized: true
                        }));

                        processQueue(null, newToken);

                        originalRequest.headers.Authorization = `Bearer ${newToken}`;
                        return client(originalRequest);
                    } else {
                        throw new Error("No token returned from refresh API");
                    }
                } catch (refreshError) {
                    processQueue(refreshError, null);
                    useAuthStore.getState().clearAuth();
                    return Promise.reject(refreshError);
                } finally {
                    isRefreshing = false;
                }
            }

            return Promise.reject(error);
        }
    );

    return client;
};

export const v1HttpClient = createHttpClient(`${ROOT_URL}`);

