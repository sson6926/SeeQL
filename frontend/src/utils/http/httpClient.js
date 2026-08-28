import axios from "axios";

const ROOT_URL = import.meta.env.VITE_BASE_API_URL;

export const createHttpClient = (baseURL) => {
    const client = axios.create({baseURL, withCredentials: true,});

    return client;
};

export const v1HttpClient = createHttpClient(`${ROOT_URL}`);
