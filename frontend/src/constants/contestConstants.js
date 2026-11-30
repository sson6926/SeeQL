export const CONTEST_STATUS = {
    UPCOMING: "UPCOMING",
    ONGOING: "ONGOING",
    FINISHED: "FINISHED",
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
    [CONTEST_STATUS.FINISHED]: {label: "ĐÃ KẾT THÚC", color: "default", badgeStatus: "inactive", timerLabel: "Kết quả chung cuộc"},
    [CONTEST_STATUS.CANCELLED]: {label: "ĐÃ HỦY", color: "error", badgeStatus: "error", timerLabel: "Trạng thái"}
};

export const getContestModeLabel = (mode) => {
    if (mode === CONTEST_MODE.IOI || mode === "FINAL_EXAM") return "Thông thường";
    return "ICPC";
};
