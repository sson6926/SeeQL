export const PLAYGROUND_DATASET_ICONS = [
    {key: "shop", label: "Cửa hàng"},
    {key: "school", label: "Trường học"},
    {key: "office", label: "Nhân sự"},
    {key: "empty", label: "Trống"},
    {key: "database", label: "Cơ sở dữ liệu"},
    {key: "code", label: "Lập trình"},
    {key: "finance", label: "Tài chính"},
    {key: "health", label: "Y tế"},
    {key: "analytics", label: "Phân tích"},
    {key: "science", label: "Khoa học"}
];

export const PLAYGROUND_DATASET_COLORS = [
    {key: "primary", label: "Xanh dương"},
    {key: "secondary", label: "Xanh ngọc"},
    {key: "success", label: "Xanh lá"},
    {key: "warning", label: "Cam"},
    {key: "error", label: "Đỏ"},
    {key: "neutral", label: "Trung tính"}
];

export const PLAYGROUND_FALLBACK_DATASET = {
    key: "empty",
    name: "Database trống",
    iconKey: "empty",
    description: "Tự tạo bảng và nhập dữ liệu",
    colorKey: "neutral",
    isSystem: true,
    engineIds: ["sqlite"]
};

export const PLAYGROUND_FALLBACK_ENGINE = {
    id: "sqlite",
    displayName: "SQLite 3",
    enabled: true,
    mode: "container",
    diskMb: 50,
    limits: {ttl: 60, capacity: 10, cpu: 25, memory: 128},
    limitsBounds: {
        ttl: [5, 240],
        capacity: [1, 50],
        cpu: [10, 100],
        memory: [128, 512]
    },
    quoteChar: '"',
    exportFormat: "db",
    exportFilename: "playground.db",
    capabilities: {export: true, diagram: true, reset: true, cancel: true}
};

export const PLAYGROUND_SESSION_STATUS = {
    READY: {label: "Đang chạy", badgeStatus: "success", chipColor: "success"},
    ENDED: {label: "Đã kết thúc", badgeStatus: "default", chipColor: "default"},
    FAILED: {label: "Lỗi", badgeStatus: "error", chipColor: "error"},
    PROVISIONING: {label: "Đang tạo", badgeStatus: "warning", chipColor: "warning"}
};

export const PLAYGROUND_END_REASONS = {
    USER_DELETED: {label: "Bạn đã xóa", color: "default"},
    EXPIRED: {label: "Hết thời hạn", color: "info"},
    IDLE_TIMEOUT: {label: "Tự dừng (nhàn rỗi)", color: "warning"},
    DISCONNECTED_TIMEOUT: {label: "Tự dừng (đóng tab)", color: "warning"},
    ADMIN_STOPPED: {label: "Quản trị viên dừng", color: "error"},
    PROVISION_FAILED: {label: "Khởi tạo thất bại", color: "error"}
};

export const PLAYGROUND_ADMIN_ACTIONS = {
    stop: "Dừng phiên",
    extend: "Gia hạn 30 phút",
    settings: "Cấu hình",
    quota_policy: "Cấu hình hạn mức",
    details: "Chi tiết phiên",
    dataset_create: "Thêm dữ liệu mẫu",
    dataset_update: "Cập nhật dữ liệu mẫu",
    dataset_delete: "Xóa dữ liệu mẫu",
    dataset_reset: "Khôi phục dữ liệu mẫu"
};

export const PLAYGROUND_ADMIN_FIELD_DEFS = [
    {key: "ttl", label: "Thời hạn (phút)", defaultMin: 5, defaultMax: 240},
    {key: "capacity", label: "Số phiên tối đa", defaultMin: 1, defaultMax: 50},
    {key: "cpu", label: "CPU (% một lõi)", defaultMin: 10, defaultMax: 100},
    {key: "memory", label: "RAM (MiB)", defaultMin: 128, defaultMax: 512}
];

export const PLAYGROUND_HISTORY_FILTERS = [
    {value: "all", label: "Tất cả"},
    {value: "success", label: "Thành công"},
    {value: "error", label: "Lỗi"}
];

export const PLAYGROUND_MAX_SQL_BYTES = 900000;
export const PLAYGROUND_MAX_FRAME_BYTES = 1000000;
export const PLAYGROUND_MAX_HISTORY_ITEMS = 15;
