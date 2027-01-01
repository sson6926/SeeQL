import {
    StorageOutlined, AssignmentOutlined, AutoGraphOutlined, CategoryOutlined, DashboardOutlined,
    DataUsageOutlined, EmojiEventsOutlined, HistoryOutlined, PeopleOutlined, SecurityOutlined, SettingsOutlined, SmartToyOutlined
} from "@mui/icons-material";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";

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
    PLAYGROUND_ADMIN: {
        id: "playgroundAdmin",
        label: "Phiên Playground",
        icon: <StorageOutlined />,
        subPath: "/playground"
    },
    PLAYGROUND: {
        id: "playground",
        label: "DB Playground",
        icon: <StorageOutlined />,
        path: PLAYGROUND_PATHS.ROOT,
        exact: true
    },
    PLAYGROUND_USAGE: {
        id: "playgroundUsage",
        label: "Mức sử dụng",
        icon: <DataUsageOutlined />,
        path: PLAYGROUND_PATHS.USAGE,
        exact: true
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
    AI_MODELS: {
        id: "aiModels",
        label: "Mô hình LLM",
        icon: <SmartToyOutlined />,
        subPath: "/ai-models"
    },
    AI_RECOMMENDATION: {
        id: "aiRecommendation",
        label: "Mô hình gợi ý bài",
        icon: <AutoGraphOutlined />,
        subPath: "/ai-recommendation"
    }
};
