import axios from "axios";
import {useAuthStore} from "@stores/useAuthStore.js";

const ROOT_URL = import.meta.env.VITE_BASE_API_URL;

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

    return client;
};

export const v1HttpClient = createHttpClient(`${ROOT_URL}`);

