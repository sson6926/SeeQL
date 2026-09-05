import {v1HttpClient} from "@http/httpClient.js";
import {AUTH_ENDPOINTS} from "@constants/apiEndpoints.js";

export const signIn = async (formData) => {
    const {data} = await v1HttpClient.post(AUTH_ENDPOINTS.SIGN_IN, formData);
    return data;
};