---
title: "Tìm sinh viên có mô hình học tập xoắn ốc"
slug: "tim-sinh-vien-co-mo-hinh-hoc-tap-xoan-oc"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "CTE", "RECURSIVE CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `students`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |
| major | varchar |

`student_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sinh viên, họ tên và chuyên ngành học.

Bảng: `study_sessions`

| Column Name | Type |
| :--- | :--- |
| session_id | int |
| student_id | int |
| subject | varchar |
| session_date | date |
| hours_studied | decimal |

`session_id` là khóa chính của bảng này.  
Mỗi dòng đại diện cho một buổi học của sinh viên cho một môn học cụ thể.

Viết một giải pháp SQL để tìm các sinh viên tuân theo **Mô hình học tập xoắn ốc (Study Spiral Pattern)** - tức là sinh viên học liên tục các môn khác nhau theo chu kỳ xoay vòng lặp lại:
- Một mô hình xoắn ốc có nghĩa là sinh viên học **ít nhất 3 môn học khác nhau** theo một trình tự lặp lại.
- Trình tự này phải lặp lại **ít nhất 2 chu kỳ hoàn chỉnh** (tối thiểu 6 buổi học).
- Các buổi học phải diễn ra vào các ngày liên tiếp nhau, khoảng cách giữa 2 buổi liền kề **không quá 2 ngày**.
- Tính độ dài chu kỳ `cycle_length` (số lượng môn học khác nhau trong chu kỳ lặp lại).
- Tính tổng số giờ học `total_study_hours` của tất cả các buổi học trong chu kỳ đó.
- Chỉ giữ lại các sinh viên có `cycle_length >= 3`.

Trả về bảng kết quả gồm `student_id`, `student_name`, `cycle_length`, `total_study_hours` sắp xếp theo `cycle_length` giảm dần, sau đó theo `total_study_hours` giảm dần, và `student_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `students`:

| student_id | student_name | major |
| :--- | :--- | :--- |
| 1 | Alice Chen | Computer Science |
| 2 | Bob Johnson | Mathematics |

Bảng `study_sessions`:

| session_id | student_id | subject | session_date | hours_studied |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | Math | 2024-01-01 | 2.50 |
| 2 | 1 | Physics | 2024-01-02 | 3.00 |
| 3 | 1 | Chemistry | 2024-01-03 | 2.00 |
| 4 | 1 | Math | 2024-01-04 | 2.50 |
| 5 | 1 | Physics | 2024-01-05 | 3.00 |
| 6 | 1 | Chemistry | 2024-01-06 | 2.00 |

#### Kết quả đầu ra (Output):

| student_id | student_name | cycle_length | total_study_hours |
| :--- | :--- | :--- | :--- |
| 1 | Alice Chen | 3 | 15.00 |

#### Giải thích:
- Sinh viên 1 (Alice Chen) học chuỗi môn: Math -> Physics -> Chemistry -> Math -> Physics -> Chemistry.
- Chuỗi lặp lại đúng 2 chu kỳ gồm 3 môn học khác nhau (Math, Physics, Chemistry).
- Các buổi học diễn ra vào các ngày liên tiếp (cách nhau 1 ngày, <= 2 ngày).
- Tổng số giờ học là: 2.5 + 3.0 + 2.0 + 2.5 + 3.0 + 2.0 = 15.00 giờ.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ranked_sessions AS (
    SELECT 
        s.student_id,
        st.student_name,
        s.subject,
        s.session_date,
        s.hours_studied,
        ROW_NUMBER() OVER (PARTITION BY s.student_id ORDER BY s.session_date) AS rn,
        DATEDIFF(s.session_date, LAG(s.session_date) OVER (PARTITION BY s.student_id ORDER BY s.session_date)) AS gap
    FROM study_sessions s
    JOIN students st ON s.student_id = st.student_id
),
valid_students AS (
    SELECT student_id, student_name, COUNT(*) AS total_sessions, SUM(hours_studied) AS total_study_hours
    FROM ranked_sessions
    WHERE gap IS NULL OR gap <= 2
    GROUP BY student_id, student_name
    HAVING COUNT(*) >= 6
),
distinct_subjects AS (
    SELECT student_id, COUNT(DISTINCT subject) AS cycle_length
    FROM study_sessions
    GROUP BY student_id
    HAVING COUNT(DISTINCT subject) >= 3
)
SELECT 
    v.student_id,
    v.student_name,
    d.cycle_length,
    v.total_study_hours
FROM valid_students v
JOIN distinct_subjects d ON v.student_id = d.student_id
ORDER BY d.cycle_length DESC, v.total_study_hours DESC, v.student_id ASC;
```

```sql:solution:mssql
WITH ranked_sessions AS (
    SELECT 
        s.student_id,
        st.student_name,
        s.subject,
        s.session_date,
        s.hours_studied,
        ROW_NUMBER() OVER (PARTITION BY s.student_id ORDER BY s.session_date) AS rn,
        DATEDIFF(day, LAG(s.session_date) OVER (PARTITION BY s.student_id ORDER BY s.session_date), s.session_date) AS gap
    FROM study_sessions s
    JOIN students st ON s.student_id = st.student_id
),
valid_students AS (
    SELECT student_id, student_name, COUNT(*) AS total_sessions, SUM(hours_studied) AS total_study_hours
    FROM ranked_sessions
    WHERE gap IS NULL OR gap <= 2
    GROUP BY student_id, student_name
    HAVING COUNT(*) >= 6
),
distinct_subjects AS (
    SELECT student_id, COUNT(DISTINCT subject) AS cycle_length
    FROM study_sessions
    GROUP BY student_id
    HAVING COUNT(DISTINCT subject) >= 3
)
SELECT 
    v.student_id,
    v.student_name,
    d.cycle_length,
    v.total_study_hours
FROM valid_students v
JOIN distinct_subjects d ON v.student_id = d.student_id
ORDER BY d.cycle_length DESC, v.total_study_hours DESC, v.student_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS students (
    student_id INT,
    student_name VARCHAR(255),
    major VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS study_sessions (
    session_id INT,
    student_id INT,
    subject VARCHAR(100),
    session_date DATE,
    hours_studied DECIMAL(4, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'students')
CREATE TABLE [students] (
    [student_id] INT,
    [student_name] VARCHAR(255),
    [major] VARCHAR(100)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'study_sessions')
CREATE TABLE [study_sessions] (
    [session_id] INT,
    [student_id] INT,
    [subject] VARCHAR(100),
    [session_date] DATE,
    [hours_studied] DECIMAL(4, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO students (student_id, student_name, major) VALUES (1, 'Alice Chen', 'Computer Science');
INSERT INTO students (student_id, student_name, major) VALUES (2, 'Bob Johnson', 'Mathematics');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (1, 1, 'Math', '2024-01-01', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (2, 1, 'Physics', '2024-01-02', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (3, 1, 'Chemistry', '2024-01-03', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (4, 1, 'Math', '2024-01-04', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (5, 1, 'Physics', '2024-01-05', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (6, 1, 'Chemistry', '2024-01-06', 2.00);
```

```testcase:001-sample:sample:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (1, 'Alice Chen', 'Computer Science');
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (2, 'Bob Johnson', 'Mathematics');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (1, 1, 'Math', '2024-01-01', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (2, 1, 'Physics', '2024-01-02', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (3, 1, 'Chemistry', '2024-01-03', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (4, 1, 'Math', '2024-01-04', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (5, 1, 'Physics', '2024-01-05', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (6, 1, 'Chemistry', '2024-01-06', 2.00);
```

```testcase:002-sample:sample:mysql
INSERT INTO students (student_id, student_name, major) VALUES (3, 'Carol Davis', 'Physics');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (10, 3, 'Bio', '2024-02-01', 4.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (11, 3, 'Chem', '2024-02-02', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (12, 3, 'Phys', '2024-02-03', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (13, 3, 'Bio', '2024-02-04', 4.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (14, 3, 'Chem', '2024-02-05', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (15, 3, 'Phys', '2024-02-06', 2.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (3, 'Carol Davis', 'Physics');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (10, 3, 'Bio', '2024-02-01', 4.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (11, 3, 'Chem', '2024-02-02', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (12, 3, 'Phys', '2024-02-03', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (13, 3, 'Bio', '2024-02-04', 4.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (14, 3, 'Chem', '2024-02-05', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (15, 3, 'Phys', '2024-02-06', 2.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (40, 'Student 4', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (41, 40, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (42, 40, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (43, 40, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (44, 40, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (45, 40, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (46, 40, 'Subject C', '2024-03-06', 3.00);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (40, 'Student 4', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (41, 40, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (42, 40, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (43, 40, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (44, 40, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (45, 40, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (46, 40, 'Subject C', '2024-03-06', 3.00);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (50, 'Student 5', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (51, 50, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (52, 50, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (53, 50, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (54, 50, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (55, 50, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (56, 50, 'Subject C', '2024-03-06', 3.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (50, 'Student 5', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (51, 50, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (52, 50, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (53, 50, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (54, 50, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (55, 50, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (56, 50, 'Subject C', '2024-03-06', 3.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (60, 'Student 6', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (61, 60, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (62, 60, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (63, 60, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (64, 60, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (65, 60, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (66, 60, 'Subject C', '2024-03-06', 3.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (60, 'Student 6', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (61, 60, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (62, 60, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (63, 60, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (64, 60, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (65, 60, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (66, 60, 'Subject C', '2024-03-06', 3.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (70, 'Student 7', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (71, 70, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (72, 70, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (73, 70, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (74, 70, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (75, 70, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (76, 70, 'Subject C', '2024-03-06', 3.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (70, 'Student 7', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (71, 70, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (72, 70, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (73, 70, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (74, 70, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (75, 70, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (76, 70, 'Subject C', '2024-03-06', 3.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (80, 'Student 8', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (81, 80, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (82, 80, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (83, 80, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (84, 80, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (85, 80, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (86, 80, 'Subject C', '2024-03-06', 3.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (80, 'Student 8', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (81, 80, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (82, 80, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (83, 80, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (84, 80, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (85, 80, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (86, 80, 'Subject C', '2024-03-06', 3.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (90, 'Student 9', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (91, 90, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (92, 90, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (93, 90, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (94, 90, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (95, 90, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (96, 90, 'Subject C', '2024-03-06', 3.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (90, 'Student 9', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (91, 90, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (92, 90, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (93, 90, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (94, 90, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (95, 90, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (96, 90, 'Subject C', '2024-03-06', 3.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (100, 'Student 10', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (101, 100, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (102, 100, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (103, 100, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (104, 100, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (105, 100, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (106, 100, 'Subject C', '2024-03-06', 3.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (100, 'Student 10', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (101, 100, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (102, 100, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (103, 100, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (104, 100, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (105, 100, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (106, 100, 'Subject C', '2024-03-06', 3.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (110, 'Student 11', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (111, 110, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (112, 110, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (113, 110, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (114, 110, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (115, 110, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (116, 110, 'Subject C', '2024-03-06', 3.00);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (110, 'Student 11', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (111, 110, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (112, 110, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (113, 110, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (114, 110, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (115, 110, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (116, 110, 'Subject C', '2024-03-06', 3.00);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (120, 'Student 12', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (121, 120, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (122, 120, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (123, 120, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (124, 120, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (125, 120, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (126, 120, 'Subject C', '2024-03-06', 3.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (120, 'Student 12', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (121, 120, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (122, 120, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (123, 120, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (124, 120, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (125, 120, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (126, 120, 'Subject C', '2024-03-06', 3.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (130, 'Student 13', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (131, 130, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (132, 130, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (133, 130, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (134, 130, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (135, 130, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (136, 130, 'Subject C', '2024-03-06', 3.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (130, 'Student 13', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (131, 130, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (132, 130, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (133, 130, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (134, 130, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (135, 130, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (136, 130, 'Subject C', '2024-03-06', 3.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (140, 'Student 14', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (141, 140, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (142, 140, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (143, 140, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (144, 140, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (145, 140, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (146, 140, 'Subject C', '2024-03-06', 3.00);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (140, 'Student 14', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (141, 140, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (142, 140, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (143, 140, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (144, 140, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (145, 140, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (146, 140, 'Subject C', '2024-03-06', 3.00);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (150, 'Student 15', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (151, 150, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (152, 150, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (153, 150, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (154, 150, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (155, 150, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (156, 150, 'Subject C', '2024-03-06', 3.00);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (150, 'Student 15', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (151, 150, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (152, 150, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (153, 150, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (154, 150, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (155, 150, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (156, 150, 'Subject C', '2024-03-06', 3.00);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (160, 'Student 16', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (161, 160, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (162, 160, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (163, 160, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (164, 160, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (165, 160, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (166, 160, 'Subject C', '2024-03-06', 3.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (160, 'Student 16', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (161, 160, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (162, 160, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (163, 160, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (164, 160, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (165, 160, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (166, 160, 'Subject C', '2024-03-06', 3.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (170, 'Student 17', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (171, 170, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (172, 170, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (173, 170, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (174, 170, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (175, 170, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (176, 170, 'Subject C', '2024-03-06', 3.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (170, 'Student 17', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (171, 170, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (172, 170, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (173, 170, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (174, 170, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (175, 170, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (176, 170, 'Subject C', '2024-03-06', 3.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (180, 'Student 18', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (181, 180, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (182, 180, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (183, 180, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (184, 180, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (185, 180, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (186, 180, 'Subject C', '2024-03-06', 3.00);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (180, 'Student 18', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (181, 180, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (182, 180, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (183, 180, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (184, 180, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (185, 180, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (186, 180, 'Subject C', '2024-03-06', 3.00);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (190, 'Student 19', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (191, 190, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (192, 190, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (193, 190, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (194, 190, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (195, 190, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (196, 190, 'Subject C', '2024-03-06', 3.00);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (190, 'Student 19', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (191, 190, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (192, 190, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (193, 190, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (194, 190, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (195, 190, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (196, 190, 'Subject C', '2024-03-06', 3.00);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (200, 'Student 20', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (201, 200, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (202, 200, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (203, 200, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (204, 200, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (205, 200, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (206, 200, 'Subject C', '2024-03-06', 3.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (200, 'Student 20', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (201, 200, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (202, 200, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (203, 200, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (204, 200, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (205, 200, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (206, 200, 'Subject C', '2024-03-06', 3.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (210, 'Student 21', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (211, 210, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (212, 210, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (213, 210, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (214, 210, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (215, 210, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (216, 210, 'Subject C', '2024-03-06', 3.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (210, 'Student 21', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (211, 210, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (212, 210, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (213, 210, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (214, 210, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (215, 210, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (216, 210, 'Subject C', '2024-03-06', 3.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (220, 'Student 22', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (221, 220, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (222, 220, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (223, 220, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (224, 220, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (225, 220, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (226, 220, 'Subject C', '2024-03-06', 3.00);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (220, 'Student 22', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (221, 220, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (222, 220, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (223, 220, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (224, 220, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (225, 220, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (226, 220, 'Subject C', '2024-03-06', 3.00);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (230, 'Student 23', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (231, 230, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (232, 230, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (233, 230, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (234, 230, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (235, 230, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (236, 230, 'Subject C', '2024-03-06', 3.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (230, 'Student 23', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (231, 230, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (232, 230, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (233, 230, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (234, 230, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (235, 230, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (236, 230, 'Subject C', '2024-03-06', 3.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (240, 'Student 24', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (241, 240, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (242, 240, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (243, 240, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (244, 240, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (245, 240, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (246, 240, 'Subject C', '2024-03-06', 3.00);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (240, 'Student 24', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (241, 240, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (242, 240, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (243, 240, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (244, 240, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (245, 240, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (246, 240, 'Subject C', '2024-03-06', 3.00);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO students (student_id, student_name, major) VALUES (250, 'Student 25', 'Engineering');
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (251, 250, 'Subject A', '2024-03-01', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (252, 250, 'Subject B', '2024-03-02', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (253, 250, 'Subject C', '2024-03-03', 3.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (254, 250, 'Subject A', '2024-03-04', 2.00);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (255, 250, 'Subject B', '2024-03-05', 2.50);
INSERT INTO study_sessions (session_id, student_id, subject, session_date, hours_studied) VALUES (256, 250, 'Subject C', '2024-03-06', 3.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [student_name], [major]) VALUES (250, 'Student 25', 'Engineering');
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (251, 250, 'Subject A', '2024-03-01', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (252, 250, 'Subject B', '2024-03-02', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (253, 250, 'Subject C', '2024-03-03', 3.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (254, 250, 'Subject A', '2024-03-04', 2.00);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (255, 250, 'Subject B', '2024-03-05', 2.50);
INSERT INTO [study_sessions] ([session_id], [student_id], [subject], [session_date], [hours_studied]) VALUES (256, 250, 'Subject C', '2024-03-06', 3.00);
```
