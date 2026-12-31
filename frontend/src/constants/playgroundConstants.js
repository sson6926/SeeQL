export const PLAYGROUND_TEMPLATES = [
    {
        key: "shop",
        name: "Cửa hàng",
        iconKey: "shop",
        description: "Khách hàng, sản phẩm và đơn hàng",
        colorKey: "primary"
    },
    {
        key: "school",
        name: "Trường học",
        iconKey: "school",
        description: "Sinh viên, học phần và điểm thi",
        colorKey: "secondary"
    },
    {
        key: "office",
        name: "Nhân sự",
        iconKey: "office",
        description: "Phòng ban, nhân viên và tiền lương",
        colorKey: "success"
    },
    {
        key: "empty",
        name: "Database trống",
        iconKey: "empty",
        description: "Tự tạo bảng và nhập dữ liệu",
        colorKey: "neutral"
    }
];

export const PLAYGROUND_SQL_EXAMPLES = {
    shop: `SELECT o.id, c.name, p.name AS product,
       p.price * o.quantity AS total, o.status
FROM orders AS o
JOIN customers AS c ON c.id = o.customer_id
JOIN products AS p ON p.id = o.product_id
ORDER BY total DESC;`,
    office: `SELECT e.name, d.name AS department, e.salary
FROM employees AS e
JOIN departments AS d ON d.id = e.department_id
ORDER BY salary DESC;`,
    school: `SELECT s.name, c.title, g.score
FROM grades AS g
JOIN students AS s ON g.student_id = s.id
JOIN courses AS c ON g.course_id = c.id
ORDER BY g.score DESC;`,
    empty: `SELECT sqlite_version() AS version;`
};

export const PLAYGROUND_FALLBACK_ENGINE = {
    id: "sqlite",
    displayName: "SQLite 3",
    diskMb: 50,
    datasets: PLAYGROUND_TEMPLATES.map((t) => t.key),
    limits: {ttl: 60},
    limitsBounds: {
        ttl: [5, 240],
        capacity: [1, 50],
        cpu: [10, 100],
        memory: [128, 512]
    },
    quoteChar: '"',
    exportFormat: "db",
    exportFilename: "playground.db",
    examples: PLAYGROUND_SQL_EXAMPLES,
    capabilities: {export: true, diagram: true, reset: true, cancel: true}
};

export const PLAYGROUND_SESSION_STATUS = {
    READY: {label: "Đang chạy", badgeStatus: "success", chipColor: "success"},
    FAILED: {label: "Lỗi", badgeStatus: "error", chipColor: "error"},
    PROVISIONING: {label: "Đang tạo", badgeStatus: "warning", chipColor: "warning"}
};

export const PLAYGROUND_ADMIN_ACTIONS = {
    stop: "Dừng phiên",
    extend: "Gia hạn 30 phút",
    settings: "Cấu hình",
    details: "Chi tiết phiên"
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
