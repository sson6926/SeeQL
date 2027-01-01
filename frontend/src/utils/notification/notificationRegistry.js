import dayjs from "dayjs";
import {formatDateTime} from "@utils/date/dateHelpers.js";

export const NOTIFICATION_CATEGORY_OPTIONS = [
    {value: "", label: "Tất cả danh mục"},
    {value: "CONTEST", label: "Kỳ thi", color: "primary"},
    {value: "PROBLEM", label: "Bài tập", color: "info"},
    {value: "SUBMISSION", label: "Bài nộp", color: "success"},
    {value: "PLAYGROUND", label: "Playground", color: "warning"},
    {value: "ACCOUNT", label: "Tài khoản", color: "secondary"},
    {value: "SYSTEM", label: "Hệ thống", color: "default"}
];

export const NOTIFICATION_CATEGORY_MAP = Object.fromEntries(
    NOTIFICATION_CATEGORY_OPTIONS.filter((opt) => opt.value).map((opt) => [opt.value, opt])
);

export const NOTIFICATION_TYPE_CONFIG = {
    CONTEST_REGISTERED: {label: "Đăng ký kỳ thi", category: "CONTEST", snackbarVariant: "info", badgeColor: "info"},
    CONTEST_STARTING_SOON: {label: "Kỳ thi sắp bắt đầu", category: "CONTEST", snackbarVariant: "warning", badgeColor: "warning"},
    CONTEST_STARTED: {label: "Kỳ thi đã bắt đầu", category: "CONTEST", snackbarVariant: "info", badgeColor: "primary"},
    CONTEST_ENDED: {label: "Kỳ thi đã kết thúc", category: "CONTEST", snackbarVariant: "info", badgeColor: "default"},
    CONTEST_CANCELLED: {label: "Kỳ thi bị hủy", category: "CONTEST", snackbarVariant: "error", badgeColor: "error"},
    CONTEST_RESCHEDULED: {label: "Đổi lịch kỳ thi", category: "CONTEST", snackbarVariant: "warning", badgeColor: "warning"},
    CONTEST_RESULT_PUBLISHED: {label: "Kết quả kỳ thi", category: "CONTEST", snackbarVariant: "success", badgeColor: "success"},

    PROBLEM_PUBLISHED: {label: "Bài tập mới", category: "PROBLEM", snackbarVariant: "info", badgeColor: "info"},
    PROBLEM_PUBLISH_SUCCEEDED: {label: "Xuất bản thành công", category: "PROBLEM", snackbarVariant: "success", badgeColor: "success"},
    PROBLEM_PUBLISH_FAILED: {label: "Xuất bản thất bại", category: "PROBLEM", snackbarVariant: "error", badgeColor: "error"},
    PROBLEM_UPDATED: {label: "Cập nhật bài tập", category: "PROBLEM", snackbarVariant: "info", badgeColor: "info"},

    SUBMISSION_GRADED: {label: "Kết quả chấm bài", category: "SUBMISSION", snackbarVariant: "info", badgeColor: "info"},
    SUBMISSION_REJUDGED: {label: "Chấm lại bài nộp", category: "SUBMISSION", snackbarVariant: "warning", badgeColor: "warning"},

    PLAYGROUND_SESSION_EXPIRING: {label: "Phiên sắp hết hạn", category: "PLAYGROUND", snackbarVariant: "warning", badgeColor: "warning"},
    PLAYGROUND_SESSION_TERMINATED: {label: "Phiên đã bị dừng", category: "PLAYGROUND", snackbarVariant: "error", badgeColor: "error"},
    PLAYGROUND_QUOTA_WARNING: {label: "Sắp hết hạn mức", category: "PLAYGROUND", snackbarVariant: "warning", badgeColor: "warning"},
    PLAYGROUND_QUOTA_EXCEEDED: {label: "Hết hạn mức", category: "PLAYGROUND", snackbarVariant: "error", badgeColor: "error"},
    PLAYGROUND_QUOTA_GRANTED: {label: "Cấp thêm hạn mức", category: "PLAYGROUND", snackbarVariant: "success", badgeColor: "success"},

    ACCOUNT_NEW_LOGIN: {label: "Đăng nhập mới", category: "ACCOUNT", snackbarVariant: "warning", badgeColor: "warning"},
    ACCOUNT_PASSWORD_CHANGED: {label: "Đổi mật khẩu", category: "ACCOUNT", snackbarVariant: "info", badgeColor: "info"},
    ACCOUNT_ROLE_CHANGED: {label: "Thay đổi quyền", category: "ACCOUNT", snackbarVariant: "info", badgeColor: "secondary"},

    SYSTEM_ANNOUNCEMENT: {label: "Thông báo hệ thống", category: "SYSTEM", snackbarVariant: "info", badgeColor: "primary"},
    SYSTEM_MAINTENANCE: {label: "Bảo trì hệ thống", category: "SYSTEM", snackbarVariant: "warning", badgeColor: "warning"}
};

export const ADMIN_BROADCAST_TYPES = [
    {value: "SYSTEM_ANNOUNCEMENT", label: "Thông báo hệ thống"},
    {value: "SYSTEM_MAINTENANCE", label: "Bảo trì hệ thống"},
    {value: "CONTEST_RESCHEDULED", label: "Thay đổi lịch kỳ thi"},
    {value: "CONTEST_CANCELLED", label: "Hủy kỳ thi"},
    {value: "CONTEST_RESULT_PUBLISHED", label: "Công bố kết quả kỳ thi"},
    {value: "PROBLEM_PUBLISHED", label: "Bài tập mới được xuất bản"}
];

export const getNotificationTypeConfig = (type) => {
    return NOTIFICATION_TYPE_CONFIG[type] || {
        label: "Thông báo",
        category: "SYSTEM",
        snackbarVariant: "info",
        badgeColor: "default"
    };
};

export const getNotificationCategoryConfig = (category) => {
    return NOTIFICATION_CATEGORY_MAP[category] || {value: "SYSTEM", label: "Hệ thống", color: "default"};
};

export const getUserRolePrefix = (user) => {
    const roles = Array.isArray(user?.roles) ? user.roles.map((r) => String(r).toUpperCase()) : [];
    if (roles.includes("ADMIN") || roles.includes("ROLE_ADMIN")) return "/admin";
    if (roles.includes("TEACHER") || roles.includes("ROLE_TEACHER")) return "/teacher";
    return "/student";
};

export const resolveNotificationTarget = (notification, user) => {
    if (!notification?.targetType) return null;
    const prefix = getUserRolePrefix(user);
    const ref = notification.targetRef || (notification.targetId != null ? String(notification.targetId) : "");

    switch (notification.targetType) {
        case "CONTEST":
            if (!ref) return null;
            return {
                path: `${prefix}/contests/${ref}`,
                label: "Xem kỳ thi"
            };
        case "PROBLEM":
            if (!ref) return null;
            return {
                path: `${prefix}/problems/${ref}`,
                label: "Xem bài tập"
            };
        case "SUBMISSION":
            return {
                path: `${prefix}/submissions`,
                label: "Xem lịch sử bài nộp"
            };
        case "PLAYGROUND_SESSION":
            return {
                path: ref ? `/playground/${ref}` : "/playground",
                label: "Mở phiên Playground"
            };
        case "PLAYGROUND_USAGE":
            return {
                path: "/playground/usage",
                label: "Xem hạn mức Playground"
            };
        case "ACCOUNT":
            return {
                path: "/profile",
                label: "Xem tài khoản"
            };
        default:
            return null;
    }
};

export const formatNotificationRelativeTime = (dateString) => {
    if (!dateString) return "";
    const parsed = dayjs(dateString);
    if (!parsed.isValid()) return formatDateTime(dateString);

    const diffSeconds = Math.max(0, dayjs().diff(parsed, "second"));
    if (diffSeconds < 60) return "Vừa xong";
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `${diffMinutes} phút trước`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours} giờ trước`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return "Hôm qua";
    if (diffDays < 7) return `${diffDays} ngày trước`;
    return formatDateTime(dateString);
};
