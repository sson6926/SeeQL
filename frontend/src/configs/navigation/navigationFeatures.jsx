import {
    AssessmentOutlined, AssignmentOutlined, CategoryOutlined, DashboardOutlined,
    EmojiEventsOutlined, HistoryOutlined, PeopleOutlined, SecurityOutlined, SettingsOutlined
} from "@mui/icons-material";

export const NAVIGATION_FEATURES = {
    DASHBOARD: {
        id: "dashboard",
        label: "Tổng quan",
        icon: <DashboardOutlined />,
        subPath: "/dashboard"
    },
    USERS: {
        id: "users",
        label: "Danh sách người dùng",
        icon: <PeopleOutlined />,
        subPath: "/users"
    },
    ROLES: {
        id: "roles",
        label: "Quản lý vai trò",
        icon: <SecurityOutlined />,
        subPath: "/roles"
    },
    PROBLEMS: {
        id: "problems",
        label: "Danh sách bài tập",
        icon: <AssignmentOutlined />,
        subPath: "/problems"
    },
    TOPICS: {
        id: "topics",
        label: "Danh sách chủ đề",
        icon: <CategoryOutlined />,
        subPath: "/topics"
    },
    CONTESTS: {
        id: "contests",
        label: "Danh sách kỳ thi",
        icon: <EmojiEventsOutlined />,
        subPath: "/contests"
    },
    SUBMISSIONS: {
        id: "submissions",
        label: "Danh sách bài nộp",
        icon: <HistoryOutlined />,
        subPath: "/submissions"
    },
    SETTINGS: {
        id: "settings",
        label: "Cài đặt hệ thống",
        icon: <SettingsOutlined />,
        subPath: "/settings"
    },
    AUDIT_LOGS: {
        id: "audit-logs",
        label: "Nhật ký hoạt động",
        icon: <AssessmentOutlined />,
        subPath: "/audit-logs"
    }
};
