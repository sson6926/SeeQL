const AUTH_API_PATH = "/auth";
const USERS_API_PATH = "/users";
const ROLES_API_PATH = "/roles";

export const AUTH_ENDPOINTS = {
    SIGN_IN: `${AUTH_API_PATH}/login`,
    SIGN_OUT: `${AUTH_API_PATH}/logout`,
    SIGN_UP: `${AUTH_API_PATH}/register`,
    REFRESH_TOKEN: `${AUTH_API_PATH}/refresh`,
    RESET_PASSWORD: `${AUTH_API_PATH}/forgot`,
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
};


