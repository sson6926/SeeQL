---
title: "Các cặp khóa học phổ biến nhất"
slug: "cac-cap-khoa-hoc-pho-bien-nhat"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SELF JOIN", "GROUP BY", "WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `course_completions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| course_id | int |
| course_name | varchar |
| completion_date | date |
| course_rating | int |

`(user_id, course_id)` là khóa chính của bảng này.  
Mỗi dòng đại diện cho một khóa học mà học viên đã hoàn thành kèm theo điểm đánh giá của học viên đó (thang điểm 1 đến 5).

Viết một giải pháp SQL để xác định **lộ trình phát triển kỹ năng (skill mastery pathways)** bằng cách phân tích chuỗi khóa học hoàn thành giữa các học viên xuất sắc:
- Chỉ xét những **học viên xuất sắc** (người đã hoàn thành **ít nhất 5 khóa học** và có điểm đánh giá trung bình $\ge 4.0$).
- Với mỗi học viên xuất sắc, xác định chuỗi các khóa học họ đã hoàn thành theo trình tự thời gian.
- Tìm tất cả các **cặp khóa học hoàn thành liền kề** (`Khóa học A -> Khóa học B`) mà học viên đó đã học.
- Đếm tần suất xuất hiện `pair_frequency` của từng cặp khóa học liền kề.

Trả về kết quả gồm `first_course`, `second_course`, `pair_frequency` sắp xếp theo `pair_frequency` giảm dần, sau đó theo `first_course` tăng dần và `second_course` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH top_students AS (
    SELECT user_id
    FROM course_completions
    GROUP BY user_id
    HAVING COUNT(*) >= 5 AND AVG(course_rating) >= 4.0
),
ranked_courses AS (
    SELECT 
        c.user_id,
        c.course_name AS first_course,
        LEAD(c.course_name) OVER (PARTITION BY c.user_id ORDER BY c.completion_date, c.course_id) AS second_course
    FROM course_completions c
    JOIN top_students t ON c.user_id = t.user_id
)
SELECT 
    first_course,
    second_course,
    COUNT(*) AS pair_frequency
FROM ranked_courses
WHERE second_course IS NOT NULL
GROUP BY first_course, second_course
ORDER BY pair_frequency DESC, first_course ASC, second_course ASC;
```

```sql:solution:mssql
WITH top_students AS (
    SELECT user_id
    FROM course_completions
    GROUP BY user_id
    HAVING COUNT(*) >= 5 AND AVG(CAST(course_rating AS FLOAT)) >= 4.0
),
ranked_courses AS (
    SELECT 
        c.user_id,
        c.course_name AS first_course,
        LEAD(c.course_name) OVER (PARTITION BY c.user_id ORDER BY c.completion_date, c.course_id) AS second_course
    FROM course_completions c
    JOIN top_students t ON c.user_id = t.user_id
)
SELECT 
    first_course,
    second_course,
    COUNT(*) AS pair_frequency
FROM ranked_courses
WHERE second_course IS NOT NULL
GROUP BY first_course, second_course
ORDER BY pair_frequency DESC, first_course ASC, second_course ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS course_completions (
    user_id INT,
    course_id INT,
    course_name VARCHAR(100),
    completion_date DATE,
    course_rating INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'course_completions')
CREATE TABLE [course_completions] (
    [user_id] INT,
    [course_id] INT,
    [course_name] VARCHAR(100),
    [completion_date] DATE,
    [course_rating] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (1, 101, 'Python Basics', '2024-01-05', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (1, 102, 'SQL Fundamentals', '2024-02-10', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (1, 103, 'JavaScript', '2024-03-15', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (1, 104, 'Data Structures', '2024-04-20', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (1, 105, 'Algorithms', '2024-05-25', 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (1, 101, 'Python Basics', '2024-01-05', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (1, 102, 'SQL Fundamentals', '2024-02-10', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (1, 103, 'JavaScript', '2024-03-15', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (1, 104, 'Data Structures', '2024-04-20', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (1, 105, 'Algorithms', '2024-05-25', 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (2, 101, 'Python Basics', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (2, 102, 'SQL Fundamentals', '2024-02-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (2, 103, 'JavaScript', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (2, 104, 'Data Structures', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (2, 105, 'Algorithms', '2024-05-01', 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (2, 101, 'Python Basics', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (2, 102, 'SQL Fundamentals', '2024-02-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (2, 103, 'JavaScript', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (2, 104, 'Data Structures', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (2, 105, 'Algorithms', '2024-05-01', 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (40, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (40, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (40, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (40, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (40, 5, 'Course E', '2024-05-01', 4);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (40, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (40, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (40, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (40, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (40, 5, 'Course E', '2024-05-01', 4);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (50, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (50, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (50, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (50, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (50, 5, 'Course E', '2024-05-01', 4);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (50, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (50, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (50, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (50, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (50, 5, 'Course E', '2024-05-01', 4);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (60, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (60, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (60, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (60, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (60, 5, 'Course E', '2024-05-01', 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (60, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (60, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (60, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (60, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (60, 5, 'Course E', '2024-05-01', 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (70, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (70, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (70, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (70, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (70, 5, 'Course E', '2024-05-01', 4);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (70, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (70, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (70, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (70, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (70, 5, 'Course E', '2024-05-01', 4);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (80, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (80, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (80, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (80, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (80, 5, 'Course E', '2024-05-01', 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (80, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (80, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (80, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (80, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (80, 5, 'Course E', '2024-05-01', 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (90, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (90, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (90, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (90, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (90, 5, 'Course E', '2024-05-01', 4);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (90, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (90, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (90, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (90, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (90, 5, 'Course E', '2024-05-01', 4);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (100, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (100, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (100, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (100, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (100, 5, 'Course E', '2024-05-01', 4);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (100, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (100, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (100, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (100, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (100, 5, 'Course E', '2024-05-01', 4);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (110, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (110, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (110, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (110, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (110, 5, 'Course E', '2024-05-01', 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (110, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (110, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (110, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (110, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (110, 5, 'Course E', '2024-05-01', 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (120, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (120, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (120, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (120, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (120, 5, 'Course E', '2024-05-01', 4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (120, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (120, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (120, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (120, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (120, 5, 'Course E', '2024-05-01', 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (130, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (130, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (130, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (130, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (130, 5, 'Course E', '2024-05-01', 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (130, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (130, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (130, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (130, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (130, 5, 'Course E', '2024-05-01', 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (140, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (140, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (140, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (140, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (140, 5, 'Course E', '2024-05-01', 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (140, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (140, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (140, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (140, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (140, 5, 'Course E', '2024-05-01', 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (150, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (150, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (150, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (150, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (150, 5, 'Course E', '2024-05-01', 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (150, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (150, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (150, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (150, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (150, 5, 'Course E', '2024-05-01', 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (160, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (160, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (160, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (160, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (160, 5, 'Course E', '2024-05-01', 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (160, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (160, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (160, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (160, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (160, 5, 'Course E', '2024-05-01', 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (170, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (170, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (170, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (170, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (170, 5, 'Course E', '2024-05-01', 4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (170, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (170, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (170, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (170, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (170, 5, 'Course E', '2024-05-01', 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (180, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (180, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (180, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (180, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (180, 5, 'Course E', '2024-05-01', 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (180, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (180, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (180, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (180, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (180, 5, 'Course E', '2024-05-01', 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (190, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (190, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (190, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (190, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (190, 5, 'Course E', '2024-05-01', 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (190, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (190, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (190, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (190, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (190, 5, 'Course E', '2024-05-01', 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (200, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (200, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (200, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (200, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (200, 5, 'Course E', '2024-05-01', 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (200, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (200, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (200, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (200, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (200, 5, 'Course E', '2024-05-01', 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (210, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (210, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (210, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (210, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (210, 5, 'Course E', '2024-05-01', 4);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (210, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (210, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (210, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (210, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (210, 5, 'Course E', '2024-05-01', 4);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (220, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (220, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (220, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (220, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (220, 5, 'Course E', '2024-05-01', 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (220, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (220, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (220, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (220, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (220, 5, 'Course E', '2024-05-01', 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (230, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (230, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (230, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (230, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (230, 5, 'Course E', '2024-05-01', 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (230, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (230, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (230, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (230, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (230, 5, 'Course E', '2024-05-01', 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (240, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (240, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (240, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (240, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (240, 5, 'Course E', '2024-05-01', 4);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (240, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (240, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (240, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (240, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (240, 5, 'Course E', '2024-05-01', 4);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (250, 1, 'Course A', '2024-01-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (250, 2, 'Course B', '2024-02-01', 4);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (250, 3, 'Course C', '2024-03-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (250, 4, 'Course D', '2024-04-01', 5);
INSERT INTO course_completions (user_id, course_id, course_name, completion_date, course_rating) VALUES (250, 5, 'Course E', '2024-05-01', 4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (250, 1, 'Course A', '2024-01-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (250, 2, 'Course B', '2024-02-01', 4);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (250, 3, 'Course C', '2024-03-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (250, 4, 'Course D', '2024-04-01', 5);
INSERT INTO [course_completions] ([user_id], [course_id], [course_name], [completion_date], [course_rating]) VALUES (250, 5, 'Course E', '2024-05-01', 4);
```
