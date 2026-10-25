import {NOTIFICATION_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getNotifications = async (params = {}) => {
    const {data} = await v1HttpClient.get(NOTIFICATION_ENDPOINTS.LIST, {params});
    return data;
};

export const markNotificationRead = async (id) => {
    const {data} = await v1HttpClient.patch(NOTIFICATION_ENDPOINTS.MARK_READ(id));
    return data;
};
