const AUTH_API_PATH = `/auth`;

export const AUTH_ENDPOINTS = {
    SIGN_IN: `${AUTH_API_PATH}/login`,
    SIGN_OUT: `${AUTH_API_PATH}/logout`,
    SIGN_UP: `${AUTH_API_PATH}/register`,
    REFRESH_TOKEN: `${AUTH_API_PATH}/refresh`,
    RESET_PASSWORD: `${AUTH_API_PATH}/forgot`,
    ME: `${AUTH_API_PATH}/me`,
};

