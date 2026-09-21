import {ROLE_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getRoles = async () => {
    const {data} = await v1HttpClient.get(ROLE_ENDPOINTS.LIST);
    return data;
};

export const createRole = async (formData) => {
    const {data} = await v1HttpClient.post(ROLE_ENDPOINTS.CREATE, formData);
    return data;
};

export const getRoleById = async (id) => {
    const {data} = await v1HttpClient.get(ROLE_ENDPOINTS.DETAIL(id));
    return data;
};
