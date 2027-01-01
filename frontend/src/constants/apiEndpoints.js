const AUTH_API_PATH = "/auth";
const USERS_API_PATH = "/users";
const ROLES_API_PATH = "/roles";

export const AUTH_ENDPOINTS = {
    SIGN_IN: `${AUTH_API_PATH}/login`,
    SIGN_OUT: `${AUTH_API_PATH}/logout`,
    SIGN_UP: `${AUTH_API_PATH}/register`,
    REFRESH_TOKEN: `${AUTH_API_PATH}/refresh`,
    CHANGE_PASSWORD: `${AUTH_API_PATH}/me/password`,
    SESSIONS: `${AUTH_API_PATH}/sessions`,
    SESSION_DETAIL: (familyId) => `${AUTH_API_PATH}/sessions/${encodeURIComponent(familyId)}`,
    LOGOUT_OTHERS: `${AUTH_API_PATH}/logout-others`,
    LOGOUT_ALL: `${AUTH_API_PATH}/logout-all`,
};

export const USER_ENDPOINTS = {
    LIST: `${USERS_API_PATH}`,
    DETAIL: (id) => `${USERS_API_PATH}/${id}`,
    CREATE: `${USERS_API_PATH}`,
    DELETE: (id) => `${USERS_API_PATH}/${id}`,
    UPDATE: (id) => `${USERS_API_PATH}/${id}`,
    AVATAR: (id) => `${USERS_API_PATH}/${id}/avatar`,
    UPDATE_ROLE: (id) => `${USERS_API_PATH}/${id}/role`,
    ME: `${USERS_API_PATH}/me`,
    PREFERENCES: `${USERS_API_PATH}/me/preferences`,
};

export const ADMIN_STUDENT_ENDPOINTS = {
    DETAIL: (id) => `/v1/admin/students/${id}`,
    OVERVIEW: (id) => `/v1/admin/students/${id}/overview`,
    ACTIVITY: (id) => `/v1/admin/students/${id}/activity`,
    SUBMISSIONS: (id) => `/v1/admin/students/${id}/submissions`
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
};

const PROBLEMS_API_PATH = "/v1/problems";
const ADMIN_PROBLEMS_API_PATH = "/v1/admin/problems";

export const PROBLEM_ENDPOINTS = {
    LIST: `${PROBLEMS_API_PATH}`,
    DETAIL: (id) => `${PROBLEMS_API_PATH}/id/${id}`,
    BY_SLUG: (slug) => `${PROBLEMS_API_PATH}/slug/${slug}`,

    ADMIN_LIST: `${ADMIN_PROBLEMS_API_PATH}`,
    ADMIN_CREATE: `${ADMIN_PROBLEMS_API_PATH}`,
    ADMIN_DETAIL: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}`,
    ADMIN_BY_SLUG: (slug) => `${ADMIN_PROBLEMS_API_PATH}/slug/${slug}`,
    ADMIN_UPDATE: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}`,
    ADMIN_PUBLISH: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/publish`,
    ADMIN_DELETE: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}`,
    ADMIN_DIALECTS: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/dialects`,
    ADMIN_SOLUTION: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/solution`,
    ADMIN_JUDGING_CONFIGURATION: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/judging-configuration`,
    ADMIN_SCHEMA: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/schema`,
    ADMIN_SCHEMA_UPLOAD: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/schema/upload`,
    ADMIN_TESTCASES: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/testcases`,
    ADMIN_TESTCASES_UPLOAD: (id) => `${ADMIN_PROBLEMS_API_PATH}/${id}/testcases/upload`,
    ADMIN_TESTCASE_DETAIL: (id, testCaseId) => `${ADMIN_PROBLEMS_API_PATH}/${id}/testcases/${testCaseId}`,
};

const COMMENTS_API_PATH = "/v1/comments";

export const COMMENT_ENDPOINTS = {
    BY_PROBLEM: (problemId) => `${COMMENTS_API_PATH}/problems/${problemId}`,
    DETAIL: (id) => `${COMMENTS_API_PATH}/${id}`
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

const CONTESTS_API_PATH = "/v1/contests";
const ADMIN_CONTESTS_API_PATH = "/v1/admin/contests";

export const CONTEST_ENDPOINTS = {
    PUBLIC_LIST: `${CONTESTS_API_PATH}`,
    PUBLIC_DETAIL: (slug) => `${CONTESTS_API_PATH}/${slug}`,
    REGISTER: (id) => `${CONTESTS_API_PATH}/${id}/register`,
    PROBLEMS: (slug) => `${CONTESTS_API_PATH}/${slug}/problems`,
    PROBLEM_DETAIL: (slug, label) => `${CONTESTS_API_PATH}/${slug}/problems/${label}`,
    SUBMISSIONS: (slug) => `${CONTESTS_API_PATH}/${slug}/submissions`,
    SUBMISSION_DETAIL: (slug, id) => `${CONTESTS_API_PATH}/${slug}/submissions/${id}`,
    RUN: (slug, label) => `${CONTESTS_API_PATH}/${slug}/problems/${label}/run`,
    SUBMIT: (slug, label) => `${CONTESTS_API_PATH}/${slug}/problems/${label}/submit`,
    LEADERBOARD: (slug) => `${CONTESTS_API_PATH}/${slug}/leaderboard`,
    PARTICIPANTS: (slug) => `${CONTESTS_API_PATH}/${slug}/participants`,
    MY_PARTICIPANT_STATUS: (slug) => `${CONTESTS_API_PATH}/${slug}/participant-status/me`,
    EVENT_LOGS: (contestId) => `${CONTESTS_API_PATH}/${contestId}/event-logs`,
    ADMIN_LIST: `${ADMIN_CONTESTS_API_PATH}`,
    ADMIN_CREATE: `${ADMIN_CONTESTS_API_PATH}`,
    ADMIN_DETAIL: (id) => `${ADMIN_CONTESTS_API_PATH}/${id}`,
    ADMIN_UPDATE: (id) => `${ADMIN_CONTESTS_API_PATH}/${id}`,
    ADMIN_FREEZE: (id) => `${ADMIN_CONTESTS_API_PATH}/${id}/freeze`,
    ADMIN_DELETE: (id) => `${ADMIN_CONTESTS_API_PATH}/${id}`,
    ADMIN_PROBLEMS: (contestId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/problems`,
    ADMIN_ADD_PROBLEM: (contestId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/problems`,
    ADMIN_UPDATE_PROBLEM: (contestId, problemId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/problems/${problemId}`,
    ADMIN_DELETE_PROBLEM: (contestId, problemId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/problems/${problemId}`,
    ADMIN_PARTICIPANTS: (contestId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/participants`,
    ADMIN_CANDIDATES: (contestId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/candidates`,
    ADMIN_ADD_PARTICIPANTS: (contestId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/participants`,
    ADMIN_PARTICIPANT_DETAIL: (contestId, participantId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/participants/${participantId}`,
    ADMIN_DISQUALIFY_PARTICIPANT: (contestId, participantId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/participants/${participantId}/disqualify`,
    ADMIN_RESTORE_PARTICIPANT: (contestId, participantId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/participants/${participantId}/restore`,
    ADMIN_PARTICIPANT_EVENT_LOGS: (contestId, userId) => `${ADMIN_CONTESTS_API_PATH}/${contestId}/event-logs/participants/${userId}`,
};

const NOTIFICATIONS_API_PATH = "/v1/notifications";

export const NOTIFICATION_ENDPOINTS = {
    LIST: `${NOTIFICATIONS_API_PATH}`,
    UNREAD_COUNT: `${NOTIFICATIONS_API_PATH}/unread-count`,
    DETAIL: (id) => `${NOTIFICATIONS_API_PATH}/${id}`,
    MARK_READ: (id) => `${NOTIFICATIONS_API_PATH}/${id}/read`,
    MARK_UNREAD: (id) => `${NOTIFICATIONS_API_PATH}/${id}/unread`,
    READ_ALL: `${NOTIFICATIONS_API_PATH}/read-all`,
    BULK_READ: `${NOTIFICATIONS_API_PATH}/bulk-read`,
    DELETE: (id) => `${NOTIFICATIONS_API_PATH}/${id}`,
    BULK_DELETE: `${NOTIFICATIONS_API_PATH}/bulk-delete`,
    ADMIN_SEND: "/v1/admin/notifications/send"
};

const DASHBOARD_API_PATH = "/v1/dashboard";

export const DASHBOARD_ENDPOINTS = {
    ADMIN: {
        USER_STATS: `${DASHBOARD_API_PATH}/admin/user-stats`,
        ROLE_DISTRIBUTION: `${DASHBOARD_API_PATH}/admin/role-distribution`,
        DIFFICULTY_STATS: `${DASHBOARD_API_PATH}/admin/difficulty-stats`,
        CONTESTS: `${DASHBOARD_API_PATH}/admin/contests`,
        SUBMISSION_TRENDS: `${DASHBOARD_API_PATH}/admin/submission-trends`,
        PEAK_HOURS: `${DASHBOARD_API_PATH}/admin/peak-hours`
    },
    TEACHER: {
        RECENT_PROBLEMS: `${DASHBOARD_API_PATH}/teacher/recent-problems`,
        CONTESTS: `${DASHBOARD_API_PATH}/teacher/contests`,
        DIFFICULTY_STATS: `${DASHBOARD_API_PATH}/teacher/difficulty-stats`,
        SUBMISSION_ERRORS: `${DASHBOARD_API_PATH}/teacher/submission-errors`,
        STRUGGLING_PROBLEMS: `${DASHBOARD_API_PATH}/teacher/struggling-problems`,
        SUBMISSION_TRENDS: `${DASHBOARD_API_PATH}/teacher/submission-trends`
    },
    STUDENT: {
        STREAK: `${DASHBOARD_API_PATH}/student/streak`,
        RECOMMENDATIONS: `${DASHBOARD_API_PATH}/student/recommendations`,
        DIFFICULTY_PROGRESS: `${DASHBOARD_API_PATH}/student/difficulty-progress`,
        TOPIC_PROGRESS: `${DASHBOARD_API_PATH}/student/topic-progress`,
        UPCOMING_CONTESTS: `${DASHBOARD_API_PATH}/student/upcoming-contests`,
        ACTIVITY: `${DASHBOARD_API_PATH}/student/activity`
    }
};

const CONVERSATIONS_API_PATH = "/conversations";
const AI_API_PATH = "/ai";

export const AI_ENDPOINTS = {
    CHAT_STREAM: "/chat/stream",
    CONVERSATIONS: CONVERSATIONS_API_PATH,
    CONVERSATION_DETAIL: (id) => `${CONVERSATIONS_API_PATH}/${id}`,
    DIAGNOSE: `${AI_API_PATH}/diagnose`,
    RECOMMENDATIONS: `${AI_API_PATH}/recommendations`,
    MODELS: `${AI_API_PATH}/models`,
    ADMIN_MODELS: `${AI_API_PATH}/admin/models`,
    ADMIN_MODEL_DETAIL: (id) => `${AI_API_PATH}/admin/models/${id}`,
    ADMIN_MODEL_TEST: `${AI_API_PATH}/admin/models/test`,
    ADMIN_SAVED_MODEL_TEST: (id) => `${AI_API_PATH}/admin/models/${id}/test`,
    ADMIN_REC_STATUS: `${AI_API_PATH}/admin/recommendations/status`,
    ADMIN_REC_MODELS: `${AI_API_PATH}/admin/recommendations/models`,
    ADMIN_REC_TRAIN: `${AI_API_PATH}/admin/recommendations/train`,
    ADMIN_REC_ACTIVATE: (version) => `${AI_API_PATH}/admin/recommendations/models/${version}/activate`
};

const PLAYGROUND_API_PATH = "/playground";
const PLAYGROUND_SESSIONS_API_PATH = `${PLAYGROUND_API_PATH}/sessions`;
const PLAYGROUND_ADMIN_API_PATH = `${PLAYGROUND_API_PATH}/admin`;

export const PLAYGROUND_ENDPOINTS = {
    DEFAULTS: `${PLAYGROUND_API_PATH}/defaults`,
    QUOTA: `${PLAYGROUND_API_PATH}/quota`,
    USAGE: `${PLAYGROUND_API_PATH}/usage`,
    USAGE_HISTORY: `${PLAYGROUND_API_PATH}/usage/history`,
    SESSIONS: PLAYGROUND_SESSIONS_API_PATH,
    SESSION_DETAIL: (id) => `${PLAYGROUND_SESSIONS_API_PATH}/${id}`,
    SESSION_EXPORT: (id) => `${PLAYGROUND_SESSIONS_API_PATH}/${id}/export`,
    SESSION_TICKET: (id) => `${PLAYGROUND_SESSIONS_API_PATH}/${id}/ticket`,
    SESSION_WS: (id) => `${PLAYGROUND_API_PATH}/ws/${id}`,
    SAVED_QUERIES: `${PLAYGROUND_API_PATH}/saved-queries`,
    SAVED_QUERY_DETAIL: (id) => `${PLAYGROUND_API_PATH}/saved-queries/${id}`,
    ADMIN_TICKET: `${PLAYGROUND_ADMIN_API_PATH}/ticket`,
    ADMIN_WS: `${PLAYGROUND_ADMIN_API_PATH}/ws`,
    ADMIN_AUDIT: `${PLAYGROUND_ADMIN_API_PATH}/audit`,
    ADMIN_HISTORY: `${PLAYGROUND_ADMIN_API_PATH}/history`,
    ADMIN_QUOTA_POLICY: `${PLAYGROUND_ADMIN_API_PATH}/quota/policy`,
    ADMIN_SETTINGS: (engineId) => `${PLAYGROUND_ADMIN_API_PATH}/settings/${engineId}`,
    ADMIN_SESSION_DETAIL: (userId, sessionId) => `${PLAYGROUND_ADMIN_API_PATH}/sessions/${userId}/${sessionId}`,
    ADMIN_SESSION_EXTEND: (userId, sessionId) => `${PLAYGROUND_ADMIN_API_PATH}/sessions/${userId}/${sessionId}/extend`,
    ADMIN_DATASETS: `${PLAYGROUND_ADMIN_API_PATH}/datasets`,
    ADMIN_DATASET_DETAIL: (key) => `${PLAYGROUND_ADMIN_API_PATH}/datasets/${encodeURIComponent(key)}`,
    ADMIN_DATASET_STATUS: (key) => `${PLAYGROUND_ADMIN_API_PATH}/datasets/${encodeURIComponent(key)}/status`,
    ADMIN_DATASET_UPLOAD: (key, engineId) =>
        `${PLAYGROUND_ADMIN_API_PATH}/datasets/${encodeURIComponent(key)}/engines/${encodeURIComponent(engineId)}/upload`,
    ADMIN_DATASETS_RESET: `${PLAYGROUND_ADMIN_API_PATH}/datasets/reset`
};
