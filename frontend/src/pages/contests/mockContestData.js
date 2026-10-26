export const MOCK_CONTESTS = [
    {
        id: 1,
        title: "SeeQL Arena - SQL Championship 2026 (Mùa 1)",
        description: "Kỳ thi xếp hạng kỹ năng tối ưu hóa truy vấn SQL, thiết kế lược đồ quan hệ và phân tích dữ liệu lớn.",
        status: "ONGOING",
        scoringType: "ICPC",
        participationType: "OPEN",
        startTime: "2026-10-12T14:00:00",
        endTime: "2026-10-12T18:00:00",
        durationMinutes: 240,
        totalParticipants: 128,
        problems: [
            {
                code: "A",
                id: 101,
                title: "Tìm khách hàng có tổng chi tiêu cao nhất quý 4",
                difficulty: "EASY",
                score: 100,
                solvedCount: 94,
                submissionCount: 142,
                userStatus: "ACCEPTED"
            },
            {
                code: "B",
                id: 102,
                title: "Xác định sản phẩm có tỷ lệ hoàn hàng tăng đột biến",
                difficulty: "MEDIUM",
                score: 200,
                solvedCount: 68,
                submissionCount: 189,
                userStatus: "ACCEPTED"
            },
            {
                code: "C",
                id: 103,
                title: "Phân tích đường dẫn chuyển đổi mua sắm đa điểm chạm",
                difficulty: "MEDIUM",
                score: 250,
                solvedCount: 42,
                submissionCount: 130,
                userStatus: "ATTEMPTED"
            },
            {
                code: "D",
                id: 104,
                title: "Tối ưu hóa cây phân cấp danh mục đệ quy CTE",
                difficulty: "HARD",
                score: 350,
                solvedCount: 19,
                submissionCount: 88,
                userStatus: "UNSOLVED"
            },
            {
                code: "E",
                id: 105,
                title: "Dò tìm giao dịch gian lận tài chính thời gian thực",
                difficulty: "HARD",
                score: 400,
                solvedCount: 8,
                submissionCount: 64,
                userStatus: "UNSOLVED"
            }
        ]
    },
    {
        id: 2,
        title: "Thi Kết Thúc Học Phần: Hệ Quản Trị CSDL Nâng Cao (Nhóm 02)",
        description: "Kỳ thi chính thức đánh giá kết thúc học phần môn Hệ quản trị CSDL nâng cao theo hình thức kỳ thi kín. Thí sinh phải được giảng viên thêm vào danh sách dự thi mới có quyền làm bài.",
        status: "ONGOING",
        scoringType: "FINAL_EXAM",
        participationType: "ASSIGNED",
        assignedBy: "TS. Nguyễn Hoàng Long",
        isStudentEnrolled: true,
        startTime: "2026-10-12T15:30:00",
        endTime: "2026-10-12T17:00:00",
        durationMinutes: 90,
        totalParticipants: 42,
        problems: [
            {
                code: "A",
                id: 211,
                title: "Tối ưu câu lệnh JOIN đa bảng trên hệ thống phân tán",
                difficulty: "EASY",
                score: 300,
                solvedCount: 38,
                submissionCount: 45,
                userStatus: "ACCEPTED"
            },
            {
                code: "B",
                id: 212,
                title: "Thiết kế chỉ mục B-Tree và Partitioning theo ngày",
                difficulty: "MEDIUM",
                score: 350,
                solvedCount: 29,
                submissionCount: 52,
                userStatus: "ACCEPTED"
            },
            {
                code: "C",
                id: 213,
                title: "Khử Deadlock và cô lập Transaction trong mua vé",
                difficulty: "HARD",
                score: 350,
                solvedCount: 14,
                submissionCount: 36,
                userStatus: "ATTEMPTED"
            }
        ]
    },
    {
        id: 3,
        title: "SeeQL Cup - Hackathon Tối ưu Truy vấn SQL 2026",
        description: "Thử thách chuyên sâu về xử lý dữ liệu giao dịch hàng triệu bản ghi, tối ưu hóa chỉ mục (Indexes) và truy vấn song song.",
        status: "UPCOMING",
        scoringType: "ICPC",
        participationType: "OPEN",
        startTime: "2026-10-18T09:00:00",
        endTime: "2026-10-18T12:00:00",
        durationMinutes: 180,
        totalParticipants: 85,
        problems: [
            {
                code: "A",
                id: 301,
                title: "Tối ưu câu lệnh JOIN đa bảng trên cụm phân tán",
                difficulty: "EASY",
                score: 100,
                solvedCount: 0,
                submissionCount: 0,
                userStatus: "UNSOLVED"
            },
            {
                code: "B",
                id: 302,
                title: "Đánh chỉ mục phức hợp B-Tree và Partitioning theo ngày",
                difficulty: "MEDIUM",
                score: 200,
                solvedCount: 0,
                submissionCount: 0,
                userStatus: "UNSOLVED"
            },
            {
                code: "C",
                id: 303,
                title: "Tránh Full Table Scan trong truy vấn lọc bất đồng bộ",
                difficulty: "MEDIUM",
                score: 250,
                solvedCount: 0,
                submissionCount: 0,
                userStatus: "UNSOLVED"
            },
            {
                code: "D",
                id: 304,
                title: "Khử Deadlock và cô lập Transaction trong mua vé",
                difficulty: "HARD",
                score: 450,
                solvedCount: 0,
                submissionCount: 0,
                userStatus: "UNSOLVED"
            }
        ]
    },
    {
        id: 4,
        title: "Kiểm Tra Cuối Học Phần: Thiết Kế & Khai Thác CSDL (Nhóm 04)",
        description: "Kỳ thi đánh giá học phần đã bị hủy bỏ theo thông báo của ban tổ chức.",
        status: "CANCELLED",
        scoringType: "FINAL_EXAM",
        participationType: "ASSIGNED",
        assignedBy: "ThS. Đỗ Thu Hà",
        startTime: "2026-10-12T10:00:00",
        endTime: "2026-10-12T11:30:00",
        durationMinutes: 90,
        totalParticipants: 38,
        problems: [
            {
                code: "A",
                id: 401,
                title: "Chuẩn hóa lược đồ cơ sở dữ liệu sang dạng chuẩn 3NF",
                difficulty: "MEDIUM",
                score: 500,
                solvedCount: 0,
                submissionCount: 0,
                userStatus: "UNSOLVED"
            },
            {
                code: "B",
                id: 402,
                title: "Thiết kế trigger kiểm tra tính toàn vẹn dữ liệu đơn hàng",
                difficulty: "HARD",
                score: 500,
                solvedCount: 0,
                submissionCount: 0,
                userStatus: "UNSOLVED"
            }
        ]
    },
    {
        id: 5,
        title: "SeeQL Spring Contest 2026 - Thử thách CTE & Lược đồ Dữ liệu",
        description: "Kỳ thi mở màn năm học với các bài toán phân tích chuỗi thời gian, báo cáo tài chính đa chiều và chuẩn hóa lược đồ 3NF.",
        status: "FINISHED",
        scoringType: "ICPC",
        participationType: "OPEN",
        startTime: "2026-09-20T08:00:00",
        endTime: "2026-09-20T11:00:00",
        durationMinutes: 180,
        totalParticipants: 210,
        problems: [
            {
                code: "A",
                id: 501,
                title: "Tính toán số dư lũy kế tài khoản bằng Window Functions",
                difficulty: "EASY",
                score: 100,
                solvedCount: 188,
                submissionCount: 240,
                userStatus: "ACCEPTED"
            },
            {
                code: "B",
                id: 502,
                title: "Tìm chuỗi ngày đăng nhập liên tiếp dài nhất",
                difficulty: "MEDIUM",
                score: 200,
                solvedCount: 142,
                submissionCount: 295,
                userStatus: "ACCEPTED"
            },
            {
                code: "C",
                id: 503,
                title: "Xây dựng ma trận tương quan giỏ hàng (Market Basket)",
                difficulty: "HARD",
                score: 300,
                solvedCount: 65,
                submissionCount: 180,
                userStatus: "ACCEPTED"
            }
        ]
    }
];

export const MOCK_CONTEST = MOCK_CONTESTS[0];

export const getContestById = (id) => {
    const found = MOCK_CONTESTS.find((c) => String(c.id) === String(id));
    return found || MOCK_CONTESTS[0];
};

export const MOCK_LEADERBOARDS = {
    1: [
        {
            rank: 1,
            username: "nguyen_van_a",
            fullName: "Nguyễn Văn An",
            avatar: "",
            score: 1300,
            solvedCount: 5,
            penaltyTime: 245,
            problemScores: {
                A: {status: "ACCEPTED", time: 14, attempts: 1},
                B: {status: "ACCEPTED", time: 38, attempts: 1},
                C: {status: "ACCEPTED", time: 72, attempts: 2},
                D: {status: "ACCEPTED", time: 135, attempts: 1},
                E: {status: "ACCEPTED", time: 186, attempts: 3}
            }
        },
        {
            rank: 2,
            username: "tran_thao_my",
            fullName: "Trần Thảo My",
            avatar: "",
            score: 1000,
            solvedCount: 4,
            penaltyTime: 310,
            problemScores: {
                A: {status: "ACCEPTED", time: 18, attempts: 1},
                B: {status: "ACCEPTED", time: 45, attempts: 1},
                C: {status: "ACCEPTED", time: 95, attempts: 3},
                D: {status: "ACCEPTED", time: 152, attempts: 2},
                E: {status: "ATTEMPTED", time: 0, attempts: 4}
            }
        },
        {
            rank: 3,
            username: "le_hoang_nam",
            fullName: "Lê Hoàng Nam",
            avatar: "",
            score: 900,
            solvedCount: 4,
            penaltyTime: 340,
            problemScores: {
                A: {status: "ACCEPTED", time: 22, attempts: 1},
                B: {status: "ACCEPTED", time: 54, attempts: 2},
                C: {status: "ACCEPTED", time: 88, attempts: 1},
                D: {status: "ACCEPTED", time: 176, attempts: 1},
                E: {status: "UNSOLVED", time: 0, attempts: 0}
            }
        },
        {
            rank: 4,
            username: "pham_duc_thang",
            fullName: "Phạm Đức Thắng",
            avatar: "",
            score: 550,
            solvedCount: 3,
            penaltyTime: 185,
            problemScores: {
                A: {status: "ACCEPTED", time: 12, attempts: 1},
                B: {status: "ACCEPTED", time: 42, attempts: 1},
                C: {status: "ACCEPTED", time: 131, attempts: 2},
                D: {status: "UNSOLVED", time: 0, attempts: 0},
                E: {status: "UNSOLVED", time: 0, attempts: 0}
            }
        },
        {
            rank: 5,
            username: "hoang_minh_quan",
            fullName: "Hoàng Minh Quân (Bạn)",
            avatar: "",
            score: 300,
            solvedCount: 2,
            penaltyTime: 120,
            isCurrentStudent: true,
            problemScores: {
                A: {status: "ACCEPTED", time: 30, attempts: 1},
                B: {status: "ACCEPTED", time: 90, attempts: 2},
                C: {status: "ATTEMPTED", time: 0, attempts: 2},
                D: {status: "UNSOLVED", time: 0, attempts: 0},
                E: {status: "UNSOLVED", time: 0, attempts: 0}
            }
        }
    ],
    2: [
        {
            rank: 1,
            username: "nguyen_thuy_trang",
            fullName: "Nguyễn Thùy Trang",
            avatar: "",
            score: 950,
            solvedCount: 3,
            penaltyTime: 75,
            problemScores: {
                A: {status: "ACCEPTED", time: 18, attempts: 1},
                B: {status: "ACCEPTED", time: 25, attempts: 1},
                C: {status: "ACCEPTED", time: 32, attempts: 1}
            }
        },
        {
            rank: 2,
            username: "hoang_minh_quan",
            fullName: "Hoàng Minh Quân (Bạn)",
            avatar: "",
            score: 900,
            solvedCount: 3,
            penaltyTime: 92,
            isCurrentStudent: true,
            problemScores: {
                A: {status: "ACCEPTED", time: 20, attempts: 1},
                B: {status: "ACCEPTED", time: 34, attempts: 1},
                C: {status: "ACCEPTED", time: 38, attempts: 2}
            }
        },
        {
            rank: 3,
            username: "le_bao_anh",
            fullName: "Lê Bảo Anh",
            avatar: "",
            score: 650,
            solvedCount: 2,
            penaltyTime: 48,
            problemScores: {
                A: {status: "ACCEPTED", time: 16, attempts: 1},
                B: {status: "ACCEPTED", time: 32, attempts: 1},
                C: {status: "UNSOLVED", time: 0, attempts: 0}
            }
        },
        {
            rank: 4,
            username: "vu_dinh_trong",
            fullName: "Vũ Đình Trọng",
            avatar: "",
            score: 300,
            solvedCount: 1,
            penaltyTime: 22,
            problemScores: {
                A: {status: "ACCEPTED", time: 22, attempts: 1},
                B: {status: "ATTEMPTED", time: 0, attempts: 2},
                C: {status: "UNSOLVED", time: 0, attempts: 0}
            }
        }
    ],
    3: [
        {
            rank: 1,
            username: "vu_thi_mai",
            fullName: "Vũ Thị Mai (Đã đăng ký)",
            score: 0,
            solvedCount: 0,
            penaltyTime: 0,
            problemScores: {}
        },
        {
            rank: 2,
            username: "hoang_minh_quan",
            fullName: "Hoàng Minh Quân (Bạn - Đã đăng ký)",
            isCurrentStudent: true,
            score: 0,
            solvedCount: 0,
            penaltyTime: 0,
            problemScores: {}
        },
        {
            rank: 3,
            username: "dang_tuan_anh",
            fullName: "Đặng Tuấn Anh (Đã đăng ký)",
            score: 0,
            solvedCount: 0,
            penaltyTime: 0,
            problemScores: {}
        }
    ],
    4: [
        {
            rank: 1,
            username: "sinh_vien_01",
            fullName: "Sinh viên trong danh sách lớp",
            score: 0,
            solvedCount: 0,
            penaltyTime: 0,
            problemScores: {}
        }
    ],
    5: [
        {
            rank: 1,
            username: "bui_xuan_bach",
            fullName: "Bùi Xuân Bách",
            score: 600,
            solvedCount: 3,
            penaltyTime: 115,
            problemScores: {
                A: {status: "ACCEPTED", time: 15, attempts: 1},
                B: {status: "ACCEPTED", time: 35, attempts: 1},
                C: {status: "ACCEPTED", time: 65, attempts: 1}
            }
        },
        {
            rank: 2,
            username: "nguyen_thi_hang",
            fullName: "Nguyễn Thị Hằng",
            score: 600,
            solvedCount: 3,
            penaltyTime: 142,
            problemScores: {
                A: {status: "ACCEPTED", time: 20, attempts: 1},
                B: {status: "ACCEPTED", time: 42, attempts: 2},
                C: {status: "ACCEPTED", time: 60, attempts: 1}
            }
        },
        {
            rank: 3,
            username: "hoang_minh_quan",
            fullName: "Hoàng Minh Quân (Bạn)",
            isCurrentStudent: true,
            score: 600,
            solvedCount: 3,
            penaltyTime: 180,
            problemScores: {
                A: {status: "ACCEPTED", time: 25, attempts: 1},
                B: {status: "ACCEPTED", time: 55, attempts: 1},
                C: {status: "ACCEPTED", time: 100, attempts: 2}
            }
        }
    ]
};

export const MOCK_LEADERBOARD = MOCK_LEADERBOARDS[1];
