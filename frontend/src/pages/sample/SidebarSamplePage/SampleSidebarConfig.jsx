import {Assessment, Assignment, Class, Dashboard, EmojiEvents, History, People, Settings} from "@mui/icons-material";

export const TEST_SIDEBAR_SECTIONS = [
    {
        title: "Chính",
        items: [
            {text: "Tổng quan", icon: <Dashboard/>, path: "/"},
            {text: "Bài tập", icon: <Assignment/>, path: "/sample/layout/sidebar"},
            {text: "Trình soạn thảo (Editor)", icon: <Class/>, path: "/sample/component/editor"},
            {text: "Người dùng", icon: <People/>, path: "/sample/users"}
        ]
    },
    {
        title: "Quản lý",
        items: [
            {text: "Kỳ thi", icon: <EmojiEvents/>, path: "/sample/contests"},
            {text: "Bài nộp", icon: <History/>, path: "/sample/submissions"}
        ]
    },
    {
        title: "Hệ thống",
        items: [
            {text: "Cài đặt", icon: <Settings/>, path: "/sample/settings"},
            {text: "Nhật ký hoạt động", icon: <Assessment/>, path: "/sample/audit-logs"}
        ]
    }
];

export const TEST_BREADCRUMBS = [
    {text: "Tổng quan", path: "/dashboard"},
    {text: "Bài tập", path: "/test/layout/sidebar"},
    {text: "Thêm bài tập", path: "/sample/add-problem"}
];

export const PROBLEM_CREATION_STEPS = [
    {step: 1, label: "Đề bài", desc: "Mô tả yêu cầu bài toán", active: true},
    {step: 2, label: "Cấu trúc bảng", desc: "Định nghĩa lược đồ cơ sở dữ liệu"},
    {step: 3, label: "Bộ kiểm thử", desc: "Thêm test case và kết quả mẫu"},
    {step: 4, label: "Xem lại", desc: "Kiểm tra và xuất bản"}
];
