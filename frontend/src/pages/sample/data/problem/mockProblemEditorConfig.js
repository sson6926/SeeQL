import {PROBLEM_STATUS} from "@constants/problemConstants.js";

export const PROBLEM_CREATION_STEPS = [
    {step: 1, label: "Đề bài", desc: "Mô tả yêu cầu bài toán", active: true},
    {step: 2, label: "Cấu trúc bảng", desc: "Định nghĩa lược đồ cơ sở dữ liệu"},
    {step: 3, label: "Bộ kiểm thử", desc: "Thêm test case và kết quả mẫu"},
    {step: 4, label: "Xem lại", desc: "Kiểm tra và xuất bản"}
];

export const PROBLEM_DIFFICULTIES = [
    {value: "", label: "Chọn độ khó"},
    {value: "EASY", label: "DỄ"},
    {value: "MEDIUM", label: "TRUNG BÌNH"},
    {value: "HARD", label: "KHÓ"}
];

export const PROBLEM_STATUSES = [
    {value: PROBLEM_STATUS.DRAFT, label: "BẢN NHÁP"},
    {value: PROBLEM_STATUS.PUBLISHED, label: "ĐÃ XUẤT BẢN"}
];

export const PROBLEM_TOPICS = [
    {value: "", label: "Chọn chủ đề"},
    {value: "BASIC_SELECT", label: "Truy vấn SQL Select cơ bản"},
    {value: "JOINS", label: "Kết nối bảng (Joins)"},
    {value: "AGGREGATES", label: "Hàm tổng hợp (Aggregates & Group By)"},
    {value: "SUBQUERIES", label: "Truy vấn con (Subqueries)"},
    {value: "WINDOW_FUNCTIONS", label: "Hàm cửa sổ (Window Functions)"}
];

export const POPULAR_PROBLEM_TAGS = [
    "SQL",
    "Select",
    "Join",
    "Left Join",
    "Inner Join",
    "Group By",
    "Having",
    "Order By",
    "Subquery",
    "Window Function",
    "Relational Database",
    "Primary Key",
    "Foreign Key",
    "Aggregate",
    "LeetCode",
    "String Function",
    "Date Function",
    "Case When"
];
