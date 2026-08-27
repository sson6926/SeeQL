const AUTH_UI_PATH = `/auth`;
const ERROR_UI_PATH = `/error`;

export const ROOT_PATH = "/";

export const AUTH_PATHS = {
    SIGN_IN: `${AUTH_UI_PATH}/sign-in`,
    SIGN_OUT: `${AUTH_UI_PATH}/sign-out`,
    SIGN_UP: `${AUTH_UI_PATH}/sign-up`,
    FORGOT_PASSWORD: `${AUTH_UI_PATH}/forgot`,
}

export const ERROR_PATHS = {
    403: `${ERROR_UI_PATH}/403`,
    404: `${ERROR_UI_PATH}/404`,
    500: `${ERROR_UI_PATH}/500`,
}