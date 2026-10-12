const AUTH_API_PATH = "/auth";
const USERS_API_PATH = "/users";
const ROLES_API_PATH = "/roles";

export const AUTH_ENDPOINTS = {
    SIGN_IN: `${AUTH_API_PATH}/login`,
    SIGN_OUT: `${AUTH_API_PATH}/logout`,
    SIGN_UP: `${AUTH_API_PATH}/register`,
    REFRESH_TOKEN: `${AUTH_API_PATH}/refresh`,
    RESET_PASSWORD: `${AUTH_API_PATH}/forgot`,
    CHANGE_PASSWORD: `${AUTH_API_PATH}/me/password`,
    ME: `${AUTH_API_PATH}/me`,
};

export const USER_ENDPOINTS = {
    LIST: `${USERS_API_PATH}`,
    DETAIL: (id) => `${USERS_API_PATH}/${id}`,
    CREATE: `${USERS_API_PATH}`,
    DELETE: (id) => `${USERS_API_PATH}/${id}`,
    UPDATE: (id) => `${USERS_API_PATH}/${id}`,
    UPDATE_ROLE: (id) => `${USERS_API_PATH}/${id}/role`,
    ME: `${USERS_API_PATH}/me`,
};

export const ROLE_ENDPOINTS = {
    LIST: `${ROLES_API_PATH}`,
    CREATE: `${ROLES_API_PATH}`,
    DETAIL: (id) => `${ROLES_API_PATH}/${id}`,
    UPDATE: (id) => `${ROLES_API_PATH}/${id}`,
    DELETE: (id) => `${ROLES_API_PATH}/${id}`,
};

const TOPICS_API_PATH = "/topics";

export const TOPIC_ENDPOINTS = {
    LIST: `${TOPICS_API_PATH}`,
    CREATE: `${TOPICS_API_PATH}`,
    DETAIL: (id) => `${TOPICS_API_PATH}/${id}`,
    PROBLEMS: (id) => `${TOPICS_API_PATH}/${id}/problems`,
    ADD_PROBLEM: (id) => `${TOPICS_API_PATH}/${id}/problems`,
    REMOVE_PROBLEM: (topicId, problemId) => `${TOPICS_API_PATH}/${topicId}/problems/${problemId}`,
};

const PROBLEMS_API_PATH = "/problems";

export const PROBLEM_ENDPOINTS = {
    LIST: `${PROBLEMS_API_PATH}`,
    CREATE: `${PROBLEMS_API_PATH}`,
    DETAIL: (id) => `${PROBLEMS_API_PATH}/${id}`,
    BY_SLUG: (slug) => `${PROBLEMS_API_PATH}/slug/${slug}`,
    UPDATE: (id) => `${PROBLEMS_API_PATH}/${id}`,
    DELETE: (id) => `${PROBLEMS_API_PATH}/${id}`,
    SOLUTION: (id) => `${PROBLEMS_API_PATH}/${id}/solution`,
    SCHEMAS: (problemId) => `${PROBLEMS_API_PATH}/${problemId}/schemas`,
    DELETE_SCHEMA: (problemId) => `${PROBLEMS_API_PATH}/${problemId}/schemas`,
    TESTCASES: (problemId) => `${PROBLEMS_API_PATH}/${problemId}/testcases`,
    TESTCASE_DETAIL: (problemId, id) => `${PROBLEMS_API_PATH}/${problemId}/testcases/${id}`,
};

const SUBMISSIONS_API_PATH = "/v1/submissions";

export const SUBMISSION_ENDPOINTS = {
    RUN: (problemId) => `${SUBMISSIONS_API_PATH}/problems/${problemId}/runs`,
    SUBMIT: (problemId) => `${SUBMISSIONS_API_PATH}/problems/${problemId}`,
    LIST: `${SUBMISSIONS_API_PATH}`,
    DETAIL: (id) => `${SUBMISSIONS_API_PATH}/${id}`,
    RUNS_LIST: `${SUBMISSIONS_API_PATH}/runs`,
    RUN_DETAIL: (id) => `${SUBMISSIONS_API_PATH}/runs/${id}`,
};


