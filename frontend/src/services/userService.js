import {ADMIN_STUDENT_ENDPOINTS, USER_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getUsers = async (params = {}) => {
    const {data} = await v1HttpClient.get(USER_ENDPOINTS.LIST, {params});
    return data;
};

export const getMe = async () => {
    const {data} = await v1HttpClient.get(USER_ENDPOINTS.ME);
    return data;
};

export const getMyPreferences = async () => {
    const {data} = await v1HttpClient.get(USER_ENDPOINTS.PREFERENCES);
    return data;
};

export const updateMyPreferences = async (payload) => {
    const {data} = await v1HttpClient.patch(USER_ENDPOINTS.PREFERENCES, payload);
    return data;
};

export const getAdminStudent = async (id) => {
    const {data} = await v1HttpClient.get(ADMIN_STUDENT_ENDPOINTS.DETAIL(id));
    return data.data;
};

export const getAdminStudentOverview = async (id) => {
    const {data} = await v1HttpClient.get(ADMIN_STUDENT_ENDPOINTS.OVERVIEW(id));
    return data.data;
};

export const getAdminStudentActivity = async (id, year) => {
    const {data} = await v1HttpClient.get(ADMIN_STUDENT_ENDPOINTS.ACTIVITY(id), {params: {year}});
    return data.data;
};

export const getAdminStudentSubmissions = async (id, params) => {
    const {data} = await v1HttpClient.get(ADMIN_STUDENT_ENDPOINTS.SUBMISSIONS(id), {params});
    return data.data;
};

export const createUser = async (formData) => {
    const {data} = await v1HttpClient.post(USER_ENDPOINTS.CREATE, formData);
    return data;
};

export const updateUser = async (id, formData) => {
    const {data} = await v1HttpClient.patch(USER_ENDPOINTS.UPDATE(id), formData);
    return data;
};

export const uploadUserAvatar = async (id, file) => {
    const formData = new FormData();
    formData.append("file", file);
    const {data} = await v1HttpClient.post(USER_ENDPOINTS.AVATAR(id), formData);
    return data;
};

export const deleteUserAvatar = async (id) => {
    const {data} = await v1HttpClient.delete(USER_ENDPOINTS.AVATAR(id));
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
