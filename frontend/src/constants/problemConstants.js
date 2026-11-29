export const PROBLEM_STATUS = {
    DRAFT: "DRAFT",
    PUBLISHED: "PUBLISHED",
    ARCHIVED: "ARCHIVED"
};

export const PROBLEM_VISIBILITY = {
    PUBLIC: "PUBLIC",
    PRIVATE: "PRIVATE"
};

export const VISIBILITY_OPTIONS = [
    {value: PROBLEM_VISIBILITY.PUBLIC, label: "CÔNG KHAI"},
    {value: PROBLEM_VISIBILITY.PRIVATE, label: "CHỈ CHO KỲ THI"}
];

const VISIBILITY_MAP = {
    [PROBLEM_VISIBILITY.PUBLIC]: {label: "CÔNG KHAI", textLabel: "Công khai", color: "success"},
    [PROBLEM_VISIBILITY.PRIVATE]: {label: "CHỈ CHO KỲ THI", textLabel: "Chỉ cho kỳ thi", color: "warning"}
};

export const getVisibilityTagProps = (vis) => {
    return VISIBILITY_MAP[vis] || VISIBILITY_MAP[PROBLEM_VISIBILITY.PUBLIC];
};

export const PROBLEM_DIFFICULTY_FILTER_OPTIONS = [
    {value: "", label: "Tất cả độ khó"},
    {value: "EASY", label: "Dễ"},
    {value: "MEDIUM", label: "Trung bình"},
    {value: "HARD", label: "Khó"}
];

export const PROBLEM_STATUS_FILTER_OPTIONS = [
    {value: "", label: "Tất cả trạng thái"},
    {value: PROBLEM_STATUS.PUBLISHED, label: "Đã xuất bản"},
    {value: PROBLEM_STATUS.DRAFT, label: "Bản nháp"}
];

export const PROBLEM_VISIBILITY_FILTER_OPTIONS = [
    {value: "", label: "Tất cả chế độ hiển thị"},
    {value: PROBLEM_VISIBILITY.PUBLIC, label: "Công khai"},
    {value: PROBLEM_VISIBILITY.PRIVATE, label: "Chỉ cho kỳ thi"}
];

export const DIFFICULTY_WEIGHT = {
    EASY: 1,
    MEDIUM: 2,
    HARD: 3
};

export const DEFAULT_PROBLEM_LIMITS = {
    TIME_LIMIT: 1000
};

export const AVAILABLE_DIALECTS = [
    {value: "MYSQL", label: "MySQL"},
    {value: "MSSQL", label: "SQL Server"}
];

export const PROBLEM_CREATION_STEPS = [
    {step: 1, label: "Đề bài", desc: "Mô tả yêu cầu bài toán", active: true},
    {step: 2, label: "Cấu trúc bảng", desc: "Định nghĩa lược đồ cơ sở dữ liệu"},
    {step: 3, label: "Bộ kiểm thử", desc: "Thêm test case và kết quả mẫu"},
    {step: 4, label: "Xem lại", desc: "Kiểm tra và xuất bản"}
];

export const getDialectLabel = (dialect) => {
    if (!dialect) return "Chưa xác định";
    const found = AVAILABLE_DIALECTS.find((item) => item.value.toUpperCase() === String(dialect).toUpperCase());
    return found ? found.label : dialect;
};
