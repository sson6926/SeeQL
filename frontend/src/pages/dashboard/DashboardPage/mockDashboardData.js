export const generateHeatmapData = (year = 2026) => {
    const weeks = [];
    const jan1 = new Date(year, 0, 1);
    const startOffset = (jan1.getDay() + 6) % 7;
    const startDate = new Date(year, 0, 1 - startOffset);
    const dec31 = new Date(year, 11, 31);
    const now = new Date();
    const isCurrentYear = year === now.getFullYear();

    let currentDate = new Date(startDate);
    while (true) {
        const days = [];
        for (let d = 0; d < 7; d++) {
            const dayNum = currentDate.getDate();
            const monthNum = currentDate.getMonth() + 1;
            const yearNum = currentDate.getFullYear();
            const formattedDate = `${dayNum < 10 ? `0${dayNum}` : dayNum}/${monthNum < 10 ? `0${monthNum}` : monthNum}/${yearNum}`;

            const inYear = yearNum === year;
            const isFuture = isCurrentYear && currentDate > now;
            let count = 0;
            let level = 0;

            if (inYear && !isFuture) {
                const pseudoRandom = (monthNum * 31 + dayNum * 17 + (year % 10) * 23 + (d % 3) * 19) % 100;
                if (pseudoRandom > 75) {
                    count = (pseudoRandom % 4) + 5;
                    level = 4;
                } else if (pseudoRandom > 55) {
                    count = (pseudoRandom % 3) + 3;
                    level = 3;
                } else if (pseudoRandom > 35) {
                    count = (pseudoRandom % 2) + 2;
                    level = 2;
                } else if (pseudoRandom > 18) {
                    count = 1;
                    level = 1;
                }
            }

            days.push({
                date: formattedDate,
                count,
                level,
                inYear
            });
            currentDate.setDate(currentDate.getDate() + 1);
        }
        weeks.push(days);
        if (currentDate > dec31) {
            break;
        }
    }
    return weeks;
};

export const studentMockData = {
    heatmapWeeks: generateHeatmapData(2026),
    heatmapDataByYear: {
        2026: generateHeatmapData(2026),
        2025: generateHeatmapData(2025),
        2024: generateHeatmapData(2024),
        2023: generateHeatmapData(2023),
        2022: generateHeatmapData(2022)
    },
    topicProgress: [
        {id: 1, title: "Phép kết hợp bảng JOIN", solved: 18, total: 20},
        {id: 2, title: "Hàm gom nhóm GROUP BY", solved: 12, total: 15},
        {id: 3, title: "Truy vấn con lồng SUBQUERY", solved: 6, total: 12}
    ],
    streak: {
        currentStreak: 12,
        longestStreak: 28,
        totalSolved: 142
    },
    difficultyStats: {
        easy: {solved: 78, total: 100, percentage: 78},
        medium: {solved: 48, total: 80, percentage: 60},
        hard: {solved: 16, total: 40, percentage: 40}
    },
    upcomingContests: [
        {
            id: 1,
            title: "Kiểm tra Thực hành Cơ sở dữ liệu Lớp D21",
            status: "HAPPENING",
            statusLabel: "Đang diễn ra",
            timeInfo: "Còn 45 phút",
            duration: "90 phút",
            participantsCount: 52
        },
        {
            id: 2,
            title: "Kỳ thi SQL Cơ bản Tháng 11",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "14:00 ngày 15/11/2026",
            duration: "90 phút",
            participantsCount: 128
        },
        {
            id: 3,
            title: "Thử thách Truy vấn Nâng cao Khóa 21",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "09:00 ngày 20/11/2026",
            duration: "120 phút",
            participantsCount: 86
        },
        {
            id: 4,
            title: "Đấu trường SQL Tối ưu hóa Hiệu năng",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "19:30 ngày 25/11/2026",
            duration: "60 phút",
            participantsCount: 95
        },
        {
            id: 5,
            title: "Olympic Cơ sở dữ liệu Sinh viên 2026",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "14:00 ngày 05/12/2026",
            duration: "180 phút",
            participantsCount: 210
        }
    ],
    recommendedProblems: [
        {
            id: 1,
            title: "Truy vấn danh sách đơn hàng tồn đọng",
            difficulty: "MEDIUM",
            topic: "Truy vấn lồng",
            solves: 320
        },
        {
            id: 2,
            title: "Xếp hạng doanh thu theo từng chi nhánh",
            difficulty: "HARD",
            topic: "Hàm phân tích",
            solves: 145
        },
        {
            id: 3,
            title: "Lọc khách hàng mới trong quý 3",
            difficulty: "EASY",
            topic: "Phép kết hợp",
            solves: 512
        },
        {
            id: 4,
            title: "Tính giá trị giỏ hàng trung bình theo tháng",
            difficulty: "MEDIUM",
            topic: "Hàm gom nhóm",
            solves: 248
        },
        {
            id: 5,
            title: "Tìm nhân viên có doanh số cao nhất mỗi phòng",
            difficulty: "HARD",
            topic: "Hàm cửa sổ",
            solves: 98
        },
        {
            id: 6,
            title: "Kiểm tra sản phẩm chưa từng được đặt hàng",
            difficulty: "EASY",
            topic: "Phép kết hợp ngoại",
            solves: 430
        }
    ]
};

export const teacherMockData = {
    contests: [
        {
            id: 1,
            title: "Kiểm tra Thực hành Cơ sở dữ liệu Lớp D21",
            status: "HAPPENING",
            statusLabel: "Đang diễn ra",
            timeInfo: "Còn 45 phút",
            duration: "90 phút",
            submittedCount: 48,
            totalStudents: 52,
            participantsCount: 52
        },
        {
            id: 2,
            title: "Thi Giữa kỳ Tối ưu hóa Truy vấn",
            status: "HAPPENING",
            statusLabel: "Đang diễn ra",
            timeInfo: "Còn 1 ngày",
            duration: "120 phút",
            submittedCount: 65,
            totalStudents: 70,
            participantsCount: 70
        },
        {
            id: 3,
            title: "Đấu trường SQL Cuối kỳ Khóa 2026",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "14:00 ngày 18/11/2026",
            duration: "90 phút",
            submittedCount: 0,
            totalStudents: 110,
            participantsCount: 110
        },
        {
            id: 4,
            title: "Kiểm tra định kỳ Đại số quan hệ Lớp D20",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "09:00 ngày 22/11/2026",
            duration: "60 phút",
            submittedCount: 0,
            totalStudents: 45,
            participantsCount: 45
        },
        {
            id: 5,
            title: "Olympic Hệ thống thông tin Mở rộng",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "14:00 ngày 30/11/2026",
            duration: "180 phút",
            submittedCount: 0,
            totalStudents: 160,
            participantsCount: 160
        }
    ],
    difficultyStats: {
        easy: {solved: 42, total: 50, percentage: 84},
        medium: {solved: 28, total: 40, percentage: 70},
        hard: {solved: 12, total: 30, percentage: 40}
    },
    topicDistribution: [
        {id: 1, title: "Phép kết hợp bảng JOIN", count: 14, percentage: 39},
        {id: 2, title: "Hàm gom nhóm GROUP BY", count: 10, percentage: 28},
        {id: 3, title: "Truy vấn con lồng SUBQUERY", count: 8, percentage: 22},
        {id: 4, title: "Truy vấn cơ bản SELECT", count: 4, percentage: 11}
    ],
    submissionErrors: [
        {
            key: "wa",
            label: "Sai kết quả đầu ra",
            sublabel: "Wrong Answer",
            count: 468,
            percentage: 42,
            tagColor: "error"
        },
        {
            key: "syntax",
            label: "Lỗi cú pháp SQL",
            sublabel: "Syntax Error",
            count: 312,
            percentage: 28,
            tagColor: "warning"
        },
        {
            key: "tle",
            label: "Vượt quá thời gian thực thi",
            sublabel: "Time Limit Exceeded",
            count: 201,
            percentage: 18,
            tagColor: "info"
        },
        {
            key: "re",
            label: "Lỗi thời gian chạy",
            sublabel: "Runtime Error",
            count: 134,
            percentage: 12,
            tagColor: "default"
        }
    ],
    recentProblems: [
        {
            id: 1,
            title: "Phân tích doanh số theo quý với lệnh nhóm",
            difficulty: "MEDIUM",
            topic: "Hàm gom nhóm",
            status: "PUBLISHED",
            statusLabel: "Đã xuất bản",
            updatedAt: "06/11/2026"
        },
        {
            id: 2,
            title: "Thiết kế chỉ mục bảng giao dịch tài chính",
            difficulty: "HARD",
            topic: "Tối ưu hóa chỉ mục",
            status: "DRAFT",
            statusLabel: "Bản nháp",
            updatedAt: "04/11/2026"
        },
        {
            id: 3,
            title: "Truy vấn nhân viên có thu nhập cao thứ hai",
            difficulty: "EASY",
            topic: "Truy vấn lồng",
            status: "PUBLISHED",
            statusLabel: "Đã xuất bản",
            updatedAt: "01/11/2026"
        },
        {
            id: 4,
            title: "Tối ưu hóa truy vấn kết hợp nhiều bảng",
            difficulty: "HARD",
            topic: "Phép kết hợp",
            status: "PUBLISHED",
            statusLabel: "Đã xuất bản",
            updatedAt: "28/10/2026"
        },
        {
            id: 5,
            title: "Lọc bản ghi trùng lặp trong hóa đơn",
            difficulty: "MEDIUM",
            topic: "Hàm cửa sổ",
            status: "DRAFT",
            statusLabel: "Bản nháp",
            updatedAt: "25/10/2026"
        }
    ],
    strugglingProblems: [
        {
            id: 1,
            title: "Tính điểm tích lũy và xếp hạng sinh viên",
            difficulty: "HARD",
            topic: "Hàm cửa sổ",
            passRate: 24,
            totalSubmissions: 145,
            failedCount: 110,
            commonError: "Sai kết quả logic RANK()"
        },
        {
            id: 2,
            title: "Xử lý đệ quy bảng phân cấp nhân viên",
            difficulty: "HARD",
            topic: "Truy vấn đệ quy CTE",
            passRate: 31,
            totalSubmissions: 98,
            failedCount: 68,
            commonError: "Quá thời gian lặp vô hạn"
        },
        {
            id: 3,
            title: "Lọc khách hàng không phát sinh đơn hàng quý 4",
            difficulty: "MEDIUM",
            topic: "Phép kết hợp ngoại",
            passRate: 38,
            totalSubmissions: 220,
            failedCount: 136,
            commonError: "Bỏ sót điều kiện giá trị NULL"
        },
        {
            id: 4,
            title: "Gom nhóm doanh thu theo danh mục và chi nhánh",
            difficulty: "MEDIUM",
            topic: "Hàm gom nhóm",
            passRate: 42,
            totalSubmissions: 180,
            failedCount: 104,
            commonError: "Thiếu trường trong mệnh đề GROUP BY"
        },
        {
            id: 5,
            title: "Tìm hóa đơn có tổng tiền lớn nhất từng ngày",
            difficulty: "EASY",
            topic: "Truy vấn con tương quan",
            passRate: 45,
            totalSubmissions: 310,
            failedCount: 170,
            commonError: "Lỗi cú pháp toán tử so sánh"
        }
    ],
    submissionTrends: {
        last7Days: [
            {day: "T2", date: "02/11", submissions: 145, accepted: 98, errorCount: 47},
            {day: "T3", date: "03/11", submissions: 182, accepted: 132, errorCount: 50},
            {day: "T4", date: "04/11", submissions: 240, accepted: 168, errorCount: 72},
            {day: "T5", date: "05/11", submissions: 198, accepted: 142, errorCount: 56},
            {day: "T6", date: "06/11", submissions: 220, accepted: 156, errorCount: 64},
            {day: "T7", date: "07/11", submissions: 110, accepted: 75, errorCount: 35},
            {day: "CN", date: "08/11", submissions: 85, accepted: 55, errorCount: 30}
        ],
        last4Weeks: [
            {label: "Tuần 1", period: "12/10 - 18/10", submissions: 860, accepted: 580, errorCount: 280},
            {label: "Tuần 2", period: "19/10 - 25/10", submissions: 1120, accepted: 790, errorCount: 330},
            {label: "Tuần 3", period: "26/10 - 01/11", submissions: 1340, accepted: 940, errorCount: 400},
            {label: "Tuần 4", period: "02/11 - 08/11", submissions: 1180, accepted: 826, errorCount: 354}
        ]
    }
};

export const adminMockData = {
    userManagementStats: {
        totalUsers: 1450,
        newThisWeek: 68,
        activeLearners: 985,
        contestParticipants: 760
    },
    userRoleDistribution: [
        {role: "Học viên", roleKey: "USER", count: 1280, percentage: 88},
        {role: "Giảng viên", roleKey: "TEACHER", count: 145, percentage: 10},
        {role: "Quản trị viên", roleKey: "ADMIN", count: 25, percentage: 2}
    ],
    recentAuditLogs: [
        {
            id: 1,
            action: "Phân quyền Giảng viên",
            target: "Tài khoản tran.an@seeql.edu.vn",
            actor: "Quản trị viên Trưởng",
            time: "10 phút trước",
            badgeColor: "warning"
        },
        {
            id: 2,
            action: "Xuất bản bài tập mới",
            target: "Bài tập Phép nối nhiều bảng nâng cao",
            actor: "GV. Lê Hoàng Minh",
            time: "35 phút trước",
            badgeColor: "success"
        },
        {
            id: 3,
            action: "Khởi tạo kỳ thi học phần",
            target: "Kỳ thi SQL Cơ bản Tháng 11",
            actor: "GV. Nguyễn Thu Hà",
            time: "2 giờ trước",
            badgeColor: "primary"
        },
        {
            id: 4,
            action: "Đồng bộ ngân hàng bài tập",
            target: "Kho đề thi và bài tập thực hành kỳ mới",
            actor: "Hệ thống tự động",
            time: "4 giờ trước",
            badgeColor: "info"
        },
        {
            id: 5,
            action: "Sao lưu cơ sở dữ liệu định kỳ",
            target: "Bản sao lưu nén seeql-backup-daily.sql.gz",
            actor: "Hệ thống tự động",
            time: "7 giờ trước",
            badgeColor: "default"
        }
    ],
    submissionTrends: {
        last7Days: [
            {day: "T2", date: "02/11", submissions: 1420, accepted: 1050, errorCount: 370},
            {day: "T3", date: "03/11", submissions: 1680, accepted: 1240, errorCount: 440},
            {day: "T4", date: "04/11", submissions: 2150, accepted: 1620, errorCount: 530},
            {day: "T5", date: "05/11", submissions: 1890, accepted: 1410, errorCount: 480},
            {day: "T6", date: "06/11", submissions: 1950, accepted: 1490, errorCount: 460},
            {day: "T7", date: "07/11", submissions: 1240, accepted: 920, errorCount: 320},
            {day: "CN", date: "08/11", submissions: 980, accepted: 710, errorCount: 270}
        ],
        last4Weeks: [
            {label: "Tuần 1", period: "12/10 - 18/10", submissions: 7800, accepted: 5700, errorCount: 2100},
            {label: "Tuần 2", period: "19/10 - 25/10", submissions: 9200, accepted: 6850, errorCount: 2350},
            {label: "Tuần 3", period: "26/10 - 01/11", submissions: 11310, accepted: 8440, errorCount: 2870},
            {label: "Tuần 4", period: "02/11 - 08/11", submissions: 10450, accepted: 7800, errorCount: 2650}
        ]
    },
    peakHours: [
        {hour: "08:00", submissions: 420, percentage: 34},
        {hour: "10:00", submissions: 980, percentage: 78},
        {hour: "14:00", submissions: 1250, percentage: 100},
        {hour: "16:00", submissions: 1110, percentage: 89},
        {hour: "20:00", submissions: 920, percentage: 74},
        {hour: "22:00", submissions: 540, percentage: 43}
    ],
    difficultyStats: {
        easy: {solved: 154, total: 180, percentage: 86},
        medium: {solved: 96, total: 120, percentage: 80},
        hard: {solved: 42, total: 60, percentage: 70}
    },
    systemContests: [
        {
            id: 1,
            title: "Kiểm tra Thực hành Cơ sở dữ liệu Khóa D21",
            status: "HAPPENING",
            statusLabel: "Đang diễn ra",
            timeInfo: "Còn 1 giờ",
            duration: "90 phút",
            submittedCount: 185,
            totalStudents: 200,
            participantsCount: 200
        },
        {
            id: 2,
            title: "Thi Giữa kỳ Tối ưu hóa Truy vấn Khóa D20",
            status: "HAPPENING",
            statusLabel: "Đang diễn ra",
            timeInfo: "Còn 2 ngày",
            duration: "120 phút",
            submittedCount: 142,
            totalStudents: 160,
            participantsCount: 160
        },
        {
            id: 3,
            title: "Đấu trường SQL Cơ bản Tháng 11 Toàn trường",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "14:00 ngày 15/11/2026",
            duration: "90 phút",
            submittedCount: 0,
            totalStudents: 320,
            participantsCount: 320
        },
        {
            id: 4,
            title: "Olympic Cơ sở dữ liệu Sinh viên 2026",
            status: "UPCOMING",
            statusLabel: "Sắp diễn ra",
            timeInfo: "09:00 ngày 25/11/2026",
            duration: "180 phút",
            submittedCount: 0,
            totalStudents: 450,
            participantsCount: 450
        }
    ]
};