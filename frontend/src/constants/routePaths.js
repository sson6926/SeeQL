const AUTH_UI_PATH = "/auth";
const ERROR_UI_PATH = "/error";
const ADMIN_UI_PATH = "/admin";
const TEACHER_UI_PATH = "/teacher";
const STUDENT_UI_PATH = "/student";

export const ROOT_PATH = "/";

export const PROFILE_PATH = "/profile";

const PLAYGROUND_UI_PATH = "/playground";

export const PLAYGROUND_PATHS = {
    ROOT: PLAYGROUND_UI_PATH,
    USAGE: `${PLAYGROUND_UI_PATH}/usage`,
    SESSION: `${PLAYGROUND_UI_PATH}/:id?`,
    DETAIL: (id) => `${PLAYGROUND_UI_PATH}/${id}`
};

export const AUTH_PATHS = {
    SIGN_IN: `${AUTH_UI_PATH}/sign-in`,
    SIGN_OUT: `${AUTH_UI_PATH}/sign-out`,
    SIGN_UP: `${AUTH_UI_PATH}/sign-up`,
    FORGOT_PASSWORD: `${AUTH_UI_PATH}/forgot`
};

export const ERROR_PATHS = {
    403: `${ERROR_UI_PATH}/403`,
    404: `${ERROR_UI_PATH}/404`,
    500: `${ERROR_UI_PATH}/500`,
    MAINTENANCE: `${ERROR_UI_PATH}/maintenance`
};

export const ADMIN_PATHS = {
    DASHBOARD: `${ADMIN_UI_PATH}/dashboard`,
    TOPICS: `${ADMIN_UI_PATH}/topics`,
    TOPICS_DETAIL: `${ADMIN_UI_PATH}/topics/:id`,
    PROBLEMS: `${ADMIN_UI_PATH}/problems`,
    PROBLEMS_ARCHIVE: `${ADMIN_UI_PATH}/problems/archive`,
    PROBLEMS_CREATE: `${ADMIN_UI_PATH}/problems/create`,
    PROBLEMS_DETAIL: `${ADMIN_UI_PATH}/problems/:slug`,
    PROBLEMS_EDIT: `${ADMIN_UI_PATH}/problems/:slug/edit`,
    USERS: `${ADMIN_UI_PATH}/users`,
    USERS_DETAIL: `${ADMIN_UI_PATH}/users/:id`,
    ROLES: `${ADMIN_UI_PATH}/roles`,
    CONTESTS: `${ADMIN_UI_PATH}/contests`,
    CONTESTS_DETAIL: `${ADMIN_UI_PATH}/contests/:id`,
    CONTESTS_PROBLEMS_MANAGE: `${ADMIN_UI_PATH}/contests/:id/problems/manage`,
    CONTESTS_PARTICIPANTS_MANAGE: `${ADMIN_UI_PATH}/contests/:id/participants/manage`,
    CONTESTS_PARTICIPANT_LOGS: `${ADMIN_UI_PATH}/contests/:id/participants/:participantId/logs`,
    CONTESTS_PROBLEMS_VIEW: `${ADMIN_UI_PATH}/contests/:contestSlug/problems/:problemLabel`,
    SUBMISSIONS: `${ADMIN_UI_PATH}/submissions`,
    SETTINGS: `${ADMIN_UI_PATH}/settings`,
    AI_MODELS: `${ADMIN_UI_PATH}/ai-models`,
    AI_RECOMMENDATION: `${ADMIN_UI_PATH}/ai-recommendation`,
    PLAYGROUND: `${ADMIN_UI_PATH}/playground`,
    PLAYGROUND_DATASETS_CREATE: `${ADMIN_UI_PATH}/playground/datasets/create`,
    PLAYGROUND_DATASETS_EDIT: `${ADMIN_UI_PATH}/playground/datasets/:key/edit`,
    PLAYGROUND_DATASET_EDIT_PATH: (key) => `${ADMIN_UI_PATH}/playground/datasets/${encodeURIComponent(key)}/edit`
};

export const TEACHER_PATHS = {
    DASHBOARD: `${TEACHER_UI_PATH}/dashboard`,
    PROBLEMS: `${TEACHER_UI_PATH}/problems`,
    PROBLEMS_ARCHIVE: `${TEACHER_UI_PATH}/problems/archive`,
    PROBLEMS_CREATE: `${TEACHER_UI_PATH}/problems/create`,
    PROBLEMS_DETAIL: `${TEACHER_UI_PATH}/problems/:slug`,
    PROBLEMS_EDIT: `${TEACHER_UI_PATH}/problems/:slug/edit`,
    TOPICS: `${TEACHER_UI_PATH}/topics`,
    TOPICS_DETAIL: `${TEACHER_UI_PATH}/topics/:id`,
    CONTESTS: `${TEACHER_UI_PATH}/contests`,
    CONTESTS_DETAIL: `${TEACHER_UI_PATH}/contests/:id`,
    CONTESTS_PROBLEMS_MANAGE: `${TEACHER_UI_PATH}/contests/:id/problems/manage`,
    CONTESTS_PARTICIPANTS_MANAGE: `${TEACHER_UI_PATH}/contests/:id/participants/manage`,
    CONTESTS_PARTICIPANT_LOGS: `${TEACHER_UI_PATH}/contests/:id/participants/:participantId/logs`,
    CONTESTS_PROBLEMS_VIEW: `${TEACHER_UI_PATH}/contests/:contestSlug/problems/:problemLabel`,
    SUBMISSIONS: `${TEACHER_UI_PATH}/submissions`
};

export const STUDENT_PATHS = {
    DASHBOARD: `${STUDENT_UI_PATH}/dashboard`,
    PROBLEMS: `${STUDENT_UI_PATH}/problems`,
    PROBLEMS_DETAIL: `${STUDENT_UI_PATH}/problems/:slug`,
    TOPICS: `${STUDENT_UI_PATH}/topics`,
    TOPICS_DETAIL: `${STUDENT_UI_PATH}/topics/:id`,
    CONTESTS: `${STUDENT_UI_PATH}/contests`,
    CONTESTS_DETAIL: `${STUDENT_UI_PATH}/contests/:id`,
    CONTESTS_ARENA: `${STUDENT_UI_PATH}/contests/:contestSlug/problems/:problemLabel`,
    SUBMISSIONS: `${STUDENT_UI_PATH}/submissions`
};