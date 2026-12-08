export const CONTEST_STATUS = {
    UPCOMING: "UPCOMING",
    ONGOING: "ONGOING",
    ENDED: "ENDED",
    CANCELLED: "CANCELLED"
};

export const CONTEST_MODE = {
    ICPC: "ICPC",
    IOI: "IOI"
};

export const CONTEST_VISIBILITY = {
    PUBLIC: "PUBLIC",
    PRIVATE: "PRIVATE"
};

export const CONTEST_TABS = {
    PROBLEMS: "problems",
    LEADERBOARD: "leaderboard",
    PARTICIPANTS: "participants",
    SUBMISSIONS: "submissions",
    RULES: "rules"
};

export const DEFAULT_CONTEST_DURATION_MINUTES = 90;

export const CONTEST_STATUS_META = {
    [CONTEST_STATUS.ONGOING]: {label: "ĐANG DIỄN RA", color: "success", badgeStatus: "success", timerLabel: "Thời gian còn lại"},
    [CONTEST_STATUS.UPCOMING]: {label: "SẮP DIỄN RA", color: "info", badgeStatus: "info", timerLabel: "Bắt đầu sau"},
    [CONTEST_STATUS.ENDED]: {label: "ĐÃ KẾT THÚC", color: "default", badgeStatus: "inactive", timerLabel: "Kết quả chung cuộc"},
    [CONTEST_STATUS.CANCELLED]: {label: "ĐÃ HỦY", color: "error", badgeStatus: "error", timerLabel: "Trạng thái"}
};

export const CONTEST_EVENT_TYPES = {
    TAB_HIDDEN: "TAB_HIDDEN",
    FULLSCREEN_EXIT: "FULLSCREEN_EXIT",
    BLOCKED_SHORTCUT: "BLOCKED_SHORTCUT",
    CONTEXT_MENU: "CONTEXT_MENU"
};

export const CONTEST_EVENT_LOG_TYPE_LABELS = {
    [CONTEST_EVENT_TYPES.TAB_HIDDEN]: "Rời khỏi màn hình làm bài",
    [CONTEST_EVENT_TYPES.FULLSCREEN_EXIT]: "Thoát chế độ toàn màn hình",
    [CONTEST_EVENT_TYPES.BLOCKED_SHORTCUT]: "Dùng phím tắt bị chặn",
    [CONTEST_EVENT_TYPES.CONTEXT_MENU]: "Bấm chuột phải"
};

export const CONTEST_EVENT_LOG_THROTTLE_MS = 5000;

export const CONTEST_EVENT_LOG_POLL_MS = 5000;

export const getContestModeLabel = (mode) => {
    if (mode === CONTEST_MODE.IOI || mode === "FINAL_EXAM") return "Thông thường";
    return "ICPC";
};
