import axios from "axios";
import {useAuthStore} from "@stores/useAuthStore.js";
import {AUTH_ENDPOINTS} from "@constants/apiEndpoints.js";
import {isTokenExpired} from "@utils/auth/jwtHelper.js";

export const ROOT_URL = import.meta.env.VITE_BASE_API_URL || "/api";

export const createHttpClient = (baseURL) => {
    const client = axios.create({baseURL, withCredentials: true});

    client.interceptors.request.use(
        async (config) => {
            const isAuthEndpoint = config.url?.includes(AUTH_ENDPOINTS.REFRESH_TOKEN) ||
                                  config.url?.includes(AUTH_ENDPOINTS.SIGN_IN) ||
                                  config.url?.includes(AUTH_ENDPOINTS.SIGN_UP);

            let token = useAuthStore.getState().token;

            if (token && !isAuthEndpoint && isTokenExpired(token)) {
                token = await useAuthStore.getState().refreshAuth();
            }

            if (token && !isAuthEndpoint) {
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
                originalRequest._retry = true;

                const newToken = await useAuthStore.getState().refreshAuth();

                if (newToken) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                    return client(originalRequest);
                }

                return Promise.reject(error);
            }

            return Promise.reject(error);
        }
    );

    return client;
};

export const v1HttpClient = createHttpClient(`${ROOT_URL}`);
