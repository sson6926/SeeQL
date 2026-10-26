import {USER_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getUsers = async (params = {}) => {
    const {data} = await v1HttpClient.get(USER_ENDPOINTS.LIST, {params});
    return data;
};

export const getUserById = async (id) => {
    const {data} = await v1HttpClient.get(USER_ENDPOINTS.LIST, {params: {page: 0, size: 100}});
    const users = data?.data?.content || data?.content || (Array.isArray(data?.data) ? data.data : []);
    const found = users.find((u) => String(u.id) === String(id));
    return {code: 200, message: "Success", data: found || null};
};

export const getMe = async () => {
    const {data} = await v1HttpClient.get(USER_ENDPOINTS.ME);
    return data;
};

export const createUser = async (formData) => {
    const {data} = await v1HttpClient.post(USER_ENDPOINTS.CREATE, formData);
    return data;
};

export const updateUser = async (id, formData) => {
    const {data} = await v1HttpClient.patch(USER_ENDPOINTS.UPDATE(id), formData);
    return data;
};

export const updateUserRoles = async (id, roleIds) => {
    const ids = Array.isArray(roleIds)
        ? roleIds.map(Number)
        : (typeof roleIds === "object" && roleIds !== null ? [Number(roleIds.roleId ?? roleIds.id)] : [Number(roleIds)]);
    const payload = {roleIds: ids};
    const {data} = await v1HttpClient.put(USER_ENDPOINTS.UPDATE_ROLE(id), payload);
    return data;
};

export const assignUserRole = async (id, roleId) => {
    return updateUserRoles(id, roleId);
};

export const deleteUser = async (id) => {
    const {data} = await v1HttpClient.delete(USER_ENDPOINTS.DELETE(id));
    return data;
};