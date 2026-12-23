"""
Clean, role-separated seed configurations:
- Exactly 5 ADMIN accounts (strictly ADMIN only)
- 25 TEACHER accounts (strictly TEACHER only — zero role overlap to keep Dashboards & Contests 100% clean)
- 50 USER accounts (strictly USER only, email user1@..user50@ across 5 learning personas)
"""

from __future__ import annotations

from typing import Any

DEFAULT_PASSWORD_PLAIN = "12345@Aa"
SEED_MARKER_EMAIL = "user1@seeql.local"

# 1. Exactly 5 ADMIN accounts (created Oct 1 - Oct 2)
ADMIN_ACCOUNTS: list[dict[str, Any]] = [
    {"name": "Quản trị viên Hệ thống", "email": "admin1@seeql.local", "oct_offset_days": 0},
    {"name": "Trần Minh Quản Trị", "email": "admin2@seeql.local", "oct_offset_days": 0},
    {"name": "Nguyễn Hồng Quản Trị", "email": "admin3@seeql.local", "oct_offset_days": 1},
    {"name": "Lê Quốc Quản Trị", "email": "admin4@seeql.local", "oct_offset_days": 1},
    {"name": "Phạm Thu Quản Trị", "email": "admin5@seeql.local", "oct_offset_days": 2},
]

# 2. 25 TEACHER accounts (> 20 teachers, strictly TEACHER role, created Oct 1 - Oct 5)
TEACHER_NAMES: list[str] = [
    "Nguyễn Văn An", "Bùi Văn Kiên", "Lê Thị Thu Hương", "Đỗ Quốc Khánh",
    "Phạm Thanh Tùng", "Hoàng Minh Tuấn", "Vũ Thị Lan Anh", "Đặng Quốc Việt",
    "Ngô Thanh Hải", "Trần Quang Huy", "Phan Thị Mai", "Lý Hoàng Nam",
    "Trịnh Đình Dũng", "Bùi Thu Trang", "Đỗ Văn Cường", "Nguyễn Thị Phương",
    "Lê Minh Hoàng", "Vũ Quang Vinh", "Hồ Thị Ngọc", "Mai Xuân Trường",
    "Lương Thế Vinh", "Đinh Văn Hòa", "Chu Thị Hạnh", "Tạ Minh Đức",
    "Nguyễn Quốc Thái",
]

TEACHER_ACCOUNTS: list[dict[str, Any]] = [
    {
        "name": name,
        "email": f"teacher{i + 1}@seeql.local",
        "oct_offset_days": i % 5,
    }
    for i, name in enumerate(TEACHER_NAMES)
]

# 3. 50 USER accounts (> 20 learners, strictly USER role, staggered from Oct 3 up to current week)
USER_NAMES_AND_PERSONAS: list[tuple[str, str]] = [
    ("Nguyễn Minh Khoa", "stuck_intermediate"),
    ("Trần Thị Mai", "newbie"),
    ("Lê Hoàng Long", "advanced"),
    ("Phạm Quốc Bảo", "advanced"),
    ("Vũ Hải Đăng", "stuck_intermediate"),
    ("Đỗ Mai Anh", "fluctuating"),
    ("Bùi Tấn Phát", "newbie"),
    ("Hoàng Kim Ngân", "advanced"),
    ("Đặng Văn Hùng", "returning"),
    ("Phan Gia Huy", "stuck_intermediate"),
    ("Ngô Quỳnh Trang", "fluctuating"),
    ("Dương Nhật Nam", "newbie"),
    ("Lý Thanh Tùng", "advanced"),
    ("Trương Ngọc Ánh", "stuck_intermediate"),
    ("Hồ Gia Bảo", "returning"),
    ("Đinh Phương Thảo", "fluctuating"),
    ("Võ Minh Quân", "newbie"),
    ("Mai Khánh Linh", "stuck_intermediate"),
    ("Tạ Quang Vinh", "newbie"),
    ("Lương Thu Thủy", "returning"),
    ("Chu Đức Mạnh", "newbie"),
    ("Nguyễn Thảo Vy", "fluctuating"),
    ("Phùng Tuấn Kiệt", "advanced"),
    ("Đoàn Thanh Trúc", "stuck_intermediate"),
    ("Bạch Hoàng Phúc", "newbie"),
    ("Nguyễn Tuấn Anh", "stuck_intermediate"),
    ("Trần Quốc Khánh", "advanced"),
    ("Lê Thu Hà", "fluctuating"),
    ("Phạm Minh Châu", "newbie"),
    ("Vũ Đức Thắng", "stuck_intermediate"),
    ("Đỗ Ngọc Hân", "advanced"),
    ("Bùi Quang Minh", "returning"),
    ("Hoàng Gia Hân", "newbie"),
    ("Đặng Minh Triết", "stuck_intermediate"),
    ("Phan Thanh Bình", "fluctuating"),
    ("Ngô Đức Duy", "newbie"),
    ("Dương Thu Thảo", "advanced"),
    ("Lý Minh Khang", "stuck_intermediate"),
    ("Trương Quốc Anh", "returning"),
    ("Hồ Thanh Trúc", "newbie"),
    ("Đinh Gia Huy", "fluctuating"),
    ("Võ Ngọc Mai", "stuck_intermediate"),
    ("Mai Tuấn Dũng", "newbie"),
    ("Tạ Thu Hiền", "advanced"),
    ("Lương Minh Nhật", "newbie"),
    ("Chu Khánh Huyền", "newbie"),
    ("Nguyễn Hải Nam", "fluctuating"),
    ("Trần Bảo Ngọc", "newbie"),
    ("Lê Minh Quân", "stuck_intermediate"),
    ("Phạm Gia Linh", "newbie"),
]

EXTRA_LEARNER_COUNT = 150
EXTRA_LEARNER_PERSONAS: list[str] = ["newbie", "stuck_intermediate", "fluctuating", "advanced", "returning"]
EXTRA_FAMILY_NAMES: list[str] = [
    "Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng",
    "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý", "Đinh", "Trịnh", "Mai", "Cao",
]
EXTRA_MIDDLE_NAMES: list[str] = ["Văn", "Thị", "Minh", "Thanh", "Quốc", "Ngọc", "Hoài", "Đức", "Thu", "Gia", "Bảo", "Khánh"]
EXTRA_GIVEN_NAMES: list[str] = [
    "An", "Bình", "Chi", "Dũng", "Giang", "Hà", "Hải", "Hạnh", "Hiếu", "Hòa",
    "Hưng", "Khoa", "Lan", "Linh", "Long", "Nam", "Nhung", "Phong", "Phúc", "Quang",
    "Sơn", "Tâm", "Thảo", "Trang", "Tú", "Tuấn", "Uyên", "Việt", "Xuân", "Yến",
]


def extra_learners(count: int = EXTRA_LEARNER_COUNT) -> list[tuple[str, str]]:
    learners: list[tuple[str, str]] = []
    for i in range(count):
        family = EXTRA_FAMILY_NAMES[(i * 7) % len(EXTRA_FAMILY_NAMES)]
        middle = EXTRA_MIDDLE_NAMES[(i * 5 + i // len(EXTRA_FAMILY_NAMES)) % len(EXTRA_MIDDLE_NAMES)]
        given = EXTRA_GIVEN_NAMES[(i * 11 + 3) % len(EXTRA_GIVEN_NAMES)]
        learners.append((f"{family} {middle} {given}", EXTRA_LEARNER_PERSONAS[i % len(EXTRA_LEARNER_PERSONAS)]))
    return learners


EXTRA_LEARNERS_AND_PERSONAS: list[tuple[str, str]] = extra_learners()

SYNTAX_ERROR_MESSAGES: list[str] = [
    "1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near 'FROM' at line 2",
    "1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near 'GROUP BY 1 HAVING' at line 4",
    "Incorrect syntax near the keyword 'WHERE'.",
    "1064 (42000): You have an error in your SQL syntax; check the manual that corresponds to your MySQL server version for the right syntax to use near ')' at line 3",
]

RUNTIME_SEMANTIC_ERRORS: list[str] = [
    "1054 (42S22): Unknown column 'total_amount' in 'field list'",
    "1055 (42000): Expression #1 of SELECT list is not in GROUP BY clause and contains nonaggregated column",
    "1052 (23000): Column 'id' in field list is ambiguous",
    "Only one SELECT statement is allowed",
]
