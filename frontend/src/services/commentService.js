import {COMMENT_ENDPOINTS} from "@constants/apiEndpoints.js";
import {v1HttpClient} from "@utils/http/httpClient.js";

export const getProblemComments = async (problemId, page, signal) => {
    const {data} = await v1HttpClient.get(COMMENT_ENDPOINTS.BY_PROBLEM(problemId), {params: {page}, signal});
    return data.data;
};

export const createProblemComment = (problemId, content) =>
    v1HttpClient.post(COMMENT_ENDPOINTS.BY_PROBLEM(problemId), {content});

export const updateProblemComment = (id, content) =>
    v1HttpClient.put(COMMENT_ENDPOINTS.DETAIL(id), {content});

export const deleteProblemComment = (id) => v1HttpClient.delete(COMMENT_ENDPOINTS.DETAIL(id));
