import {NOTIFICATION_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getNotifications = async (params = {}) => {
    const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== "")
    );
    const {data} = await v1HttpClient.get(NOTIFICATION_ENDPOINTS.LIST, {params: cleanParams});
    return data;
};

export const getUnreadNotificationCount = async () => {
    const {data} = await v1HttpClient.get(NOTIFICATION_ENDPOINTS.UNREAD_COUNT);
    return data;
};

export const getNotificationById = async (id) => {
    const {data} = await v1HttpClient.get(NOTIFICATION_ENDPOINTS.DETAIL(id));
    return data;
};

export const markNotificationRead = async (id) => {
    const {data} = await v1HttpClient.patch(NOTIFICATION_ENDPOINTS.MARK_READ(id));
    return data;
};

export const markNotificationUnread = async (id) => {
    const {data} = await v1HttpClient.patch(NOTIFICATION_ENDPOINTS.MARK_UNREAD(id));
    return data;
};

export const markAllNotificationsRead = async () => {
    const {data} = await v1HttpClient.post(NOTIFICATION_ENDPOINTS.READ_ALL);
    return data;
};

export const bulkMarkNotificationsRead = async (ids) => {
    const {data} = await v1HttpClient.post(NOTIFICATION_ENDPOINTS.BULK_READ, {ids});
    return data;
};

export const deleteNotification = async (id) => {
    const {data} = await v1HttpClient.delete(NOTIFICATION_ENDPOINTS.DELETE(id));
    return data;
};

export const bulkDeleteNotifications = async (ids) => {
    const {data} = await v1HttpClient.post(NOTIFICATION_ENDPOINTS.BULK_DELETE, {ids});
    return data;
};

export const sendAdminNotification = async (payload) => {
    const {data} = await v1HttpClient.post(NOTIFICATION_ENDPOINTS.ADMIN_SEND, payload);
    return data;
};
