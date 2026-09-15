import {
    Assessment,
    Assignment,
    Category,
    Dashboard,
    EmojiEvents,
    History,
    People,
    Security,
    Settings
} from "@mui/icons-material";

export const NAVIGATION_FEATURES = {
    DASHBOARD: {
        id: "dashboard",
        label: "Tổng quan",
        icon: <Dashboard/>,
        subPath: "/dashboard"
    },
    USERS: {
        id: "users",
        label: "Danh sách người dùng",
        icon: <People/>,
        subPath: "/users"
    },
    ROLES: {
        id: "roles",
        label: "Quản lý vai trò",
        icon: <Security/>,
        subPath: "/roles"
    },
    PROBLEMS: {
        id: "problems",
        label: "Danh sách bài tập",
        icon: <Assignment/>,
        subPath: "/problems"
    },
    TOPICS: {
        id: "topics",
        label: "Danh sách chủ đề",
        icon: <Category/>,
        subPath: "/topics"
    },
    CONTESTS: {
        id: "contests",
        label: "Danh sách kỳ thi",
        icon: <EmojiEvents/>,
        subPath: "/contests"
    },
    SUBMISSIONS: {
        id: "submissions",
        label: "Danh sách bài nộp",
        icon: <History/>,
        subPath: "/submissions"
    },
    SETTINGS: {
        id: "settings",
        label: "Cài đặt hệ thống",
        icon: <Settings/>,
        subPath: "/settings"
    },
    AUDIT_LOGS: {
        id: "audit-logs",
        label: "Nhật ký hoạt động",
        icon: <Assessment/>,
        subPath: "/audit-logs"
    }
};
