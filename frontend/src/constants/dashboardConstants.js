import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";

export const DASHBOARD_ROLES = {
    ADMIN: "admin",
    TEACHER: "teacher",
    STUDENT: "student"
};

export const DASHBOARD_CONTEST_PATHS = {
    [DASHBOARD_ROLES.ADMIN]: ADMIN_PATHS.CONTESTS,
    [DASHBOARD_ROLES.TEACHER]: TEACHER_PATHS.CONTESTS,
    [DASHBOARD_ROLES.STUDENT]: STUDENT_PATHS.CONTESTS
};

export const DASHBOARD_PROBLEM_PATHS = {
    [DASHBOARD_ROLES.ADMIN]: ADMIN_PATHS.PROBLEMS,
    [DASHBOARD_ROLES.TEACHER]: TEACHER_PATHS.PROBLEMS,
    [DASHBOARD_ROLES.STUDENT]: STUDENT_PATHS.PROBLEMS
};

export const DASHBOARD_LIST_LIMITS = {
    PROBLEMS: 5,
    TOPICS: 8
};

export const DASHBOARD_LIST_MAX_HEIGHT = 340;

export const DASHBOARD_MESSAGES = {
    LOAD_ERROR: "Không tải được dữ liệu, vui lòng thử lại sau",
    NO_CONTESTS: "Hiện chưa có kỳ thi nào đang hoặc sắp diễn ra",
    NO_RECOMMENDATIONS: "Chưa có bài tập phù hợp để gợi ý",
    NO_TOPICS: "Chưa có chủ đề nào có bài tập",
    TOPIC_WITHOUT_PROBLEMS: "Chưa có bài tập",
    NO_RECENT_PROBLEMS: "Bạn chưa biên soạn bài tập nào",
    NO_STRUGGLING: "Chưa có bài tập nào có nhiều lượt nộp sai",
    NO_ERRORS: "Chưa có lượt nộp bài lỗi nào",
    NO_SUBMISSIONS: "Chưa có lượt nộp bài trong giai đoạn này",
    NO_ROLES: "Chưa có dữ liệu vai trò"
};

export const TREND_RANGES = [
    {value: "last7Days", label: "7 ngày gần nhất", labelField: "day", sublabelField: "date"},
    {value: "last4Weeks", label: "4 tuần gần nhất", labelField: "label", sublabelField: "period"}
];

export const DIFFICULTY_LEVELS = [
    {key: "easy", label: "Dễ", color: "success"},
    {key: "medium", label: "Trung bình", color: "warning"},
    {key: "hard", label: "Khó", color: "error"}
];

export const CONTEST_STATUS_HAPPENING = "HAPPENING";
export const HEATMAP_YEAR_COUNT = 5;
export const PEAK_HOUR_LABEL_STEP = 3;
export const TREND_CHART_HEIGHT = 200;
export const PEAK_HOUR_CHART_HEIGHT = 160;