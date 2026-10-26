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
    const {data} = await v1HttpClient.get(ROLE_ENDPOINTS.LIST);
    const list = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
    const found = list.find((r) => String(r.id) === String(id));
    return {code: 200, message: "Success", data: found || null};
};

export const updateRole = async (id, formData) => {
    const {data} = await v1HttpClient.put(ROLE_ENDPOINTS.UPDATE(id), formData);
    return data;
};

export const deleteRole = async (id) => {
    const {data} = await v1HttpClient.delete(ROLE_ENDPOINTS.DELETE(id));
    return data;
};
