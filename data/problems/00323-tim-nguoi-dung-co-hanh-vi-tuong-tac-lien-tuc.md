---
title: "Tìm người dùng có hành vi tương tác liên tục"
slug: "tim-nguoi-dung-co-hanh-vi-tuong-tac-lien-tuc"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME", "ISLANDS AND GAPS"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `activity`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| action_date | date |
| action | varchar |

`(user_id, action_date, action)` là khóa chính của bảng này.  
Mỗi dòng đại diện cho một người dùng thực hiện một hành động cụ thể vào một ngày nhất định.

Viết một giải pháp SQL để xác định những **người dùng có hành vi tương tác bền vững, ổn định (behaviorally stable users)**:
- Người dùng được coi là ổn định nếu có một chuỗi gồm **ít nhất 5 ngày liên tiếp** thỏa mãn:
  1. Người dùng chỉ thực hiện **đúng 1 hành động duy nhất mỗi ngày** trong suốt chuỗi ngày đó.
  2. Hành động được thực hiện là **hoàn toàn giống nhau** ở tất cả các ngày liên tiếp đó.
- Nếu một người dùng có nhiều chuỗi ngày hợp lệ, chỉ lấy chuỗi có độ dài lớn nhất `max(streak_length)`.

Trả về kết quả gồm `user_id`, `action`, `streak_length`, `start_date`, `end_date` sắp xếp theo `streak_length` giảm dần, sau đó theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH daily_actions AS (
    SELECT user_id, action_date, MIN(action) AS action, COUNT(*) AS act_count
    FROM activity
    GROUP BY user_id, action_date
    HAVING COUNT(*) = 1
),
grouped_streaks AS (
    SELECT 
        user_id,
        action,
        action_date,
        DATE_SUB(action_date, INTERVAL ROW_NUMBER() OVER (PARTITION BY user_id, action ORDER BY action_date) DAY) AS grp
    FROM daily_actions
),
streak_summaries AS (
    SELECT 
        user_id,
        action,
        COUNT(*) AS streak_length,
        MIN(action_date) AS start_date,
        MAX(action_date) AS end_date,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY COUNT(*) DESC, MIN(action_date) ASC) AS rn
    FROM grouped_streaks
    GROUP BY user_id, action, grp
    HAVING COUNT(*) >= 5
)
SELECT 
    user_id,
    action,
    streak_length,
    start_date,
    end_date
FROM streak_summaries
WHERE rn = 1
ORDER BY streak_length DESC, user_id ASC;
```

```sql:solution:mssql
WITH daily_actions AS (
    SELECT user_id, action_date, MIN(action) AS action, COUNT(*) AS act_count
    FROM activity
    GROUP BY user_id, action_date
    HAVING COUNT(*) = 1
),
grouped_streaks AS (
    SELECT 
        user_id,
        action,
        action_date,
        DATEADD(day, -ROW_NUMBER() OVER (PARTITION BY user_id, action ORDER BY action_date), action_date) AS grp
    FROM daily_actions
),
streak_summaries AS (
    SELECT 
        user_id,
        action,
        COUNT(*) AS streak_length,
        MIN(action_date) AS start_date,
        MAX(action_date) AS end_date,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY COUNT(*) DESC, MIN(action_date) ASC) AS rn
    FROM grouped_streaks
    GROUP BY user_id, action, grp
    HAVING COUNT(*) >= 5
)
SELECT 
    user_id,
    action,
    streak_length,
    start_date,
    end_date
FROM streak_summaries
WHERE rn = 1
ORDER BY streak_length DESC, user_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS activity (
    user_id INT,
    action_date DATE,
    action VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'activity')
CREATE TABLE [activity] (
    [user_id] INT,
    [action_date] DATE,
    [action] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (1, '2024-01-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (1, '2024-01-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (1, '2024-01-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (1, '2024-01-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (1, '2024-01-05', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (1, '2024-01-06', 'logout');
```

```testcase:001-sample:sample:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (1, '2024-01-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (1, '2024-01-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (1, '2024-01-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (1, '2024-01-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (1, '2024-01-05', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (1, '2024-01-06', 'logout');
```

```testcase:002-sample:sample:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (2, '2024-02-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (2, '2024-02-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (2, '2024-02-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (2, '2024-02-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (2, '2024-02-05', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (2, '2024-02-06', 'post');
```

```testcase:002-sample:sample:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (2, '2024-02-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (2, '2024-02-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (2, '2024-02-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (2, '2024-02-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (2, '2024-02-05', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (2, '2024-02-06', 'post');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (40, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (40, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (40, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (40, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (40, '2024-03-05', 'login');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (40, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (40, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (40, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (40, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (40, '2024-03-05', 'login');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (50, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (50, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (50, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (50, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (50, '2024-03-05', 'post');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (50, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (50, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (50, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (50, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (50, '2024-03-05', 'post');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (60, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (60, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (60, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (60, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (60, '2024-03-05', 'login');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (60, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (60, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (60, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (60, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (60, '2024-03-05', 'login');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (70, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (70, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (70, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (70, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (70, '2024-03-05', 'post');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (70, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (70, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (70, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (70, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (70, '2024-03-05', 'post');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (80, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (80, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (80, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (80, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (80, '2024-03-05', 'login');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (80, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (80, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (80, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (80, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (80, '2024-03-05', 'login');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (90, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (90, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (90, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (90, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (90, '2024-03-05', 'post');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (90, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (90, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (90, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (90, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (90, '2024-03-05', 'post');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (100, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (100, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (100, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (100, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (100, '2024-03-05', 'login');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (100, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (100, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (100, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (100, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (100, '2024-03-05', 'login');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (110, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (110, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (110, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (110, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (110, '2024-03-05', 'post');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (110, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (110, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (110, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (110, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (110, '2024-03-05', 'post');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (120, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (120, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (120, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (120, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (120, '2024-03-05', 'login');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (120, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (120, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (120, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (120, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (120, '2024-03-05', 'login');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (130, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (130, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (130, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (130, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (130, '2024-03-05', 'post');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (130, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (130, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (130, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (130, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (130, '2024-03-05', 'post');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (140, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (140, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (140, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (140, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (140, '2024-03-05', 'login');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (140, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (140, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (140, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (140, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (140, '2024-03-05', 'login');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (150, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (150, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (150, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (150, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (150, '2024-03-05', 'post');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (150, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (150, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (150, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (150, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (150, '2024-03-05', 'post');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (160, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (160, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (160, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (160, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (160, '2024-03-05', 'login');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (160, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (160, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (160, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (160, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (160, '2024-03-05', 'login');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (170, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (170, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (170, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (170, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (170, '2024-03-05', 'post');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (170, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (170, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (170, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (170, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (170, '2024-03-05', 'post');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (180, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (180, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (180, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (180, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (180, '2024-03-05', 'login');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (180, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (180, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (180, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (180, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (180, '2024-03-05', 'login');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (190, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (190, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (190, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (190, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (190, '2024-03-05', 'post');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (190, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (190, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (190, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (190, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (190, '2024-03-05', 'post');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (200, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (200, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (200, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (200, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (200, '2024-03-05', 'login');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (200, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (200, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (200, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (200, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (200, '2024-03-05', 'login');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (210, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (210, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (210, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (210, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (210, '2024-03-05', 'post');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (210, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (210, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (210, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (210, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (210, '2024-03-05', 'post');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (220, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (220, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (220, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (220, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (220, '2024-03-05', 'login');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (220, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (220, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (220, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (220, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (220, '2024-03-05', 'login');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (230, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (230, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (230, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (230, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (230, '2024-03-05', 'post');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (230, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (230, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (230, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (230, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (230, '2024-03-05', 'post');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (240, '2024-03-01', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (240, '2024-03-02', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (240, '2024-03-03', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (240, '2024-03-04', 'login');
INSERT INTO activity (user_id, action_date, action) VALUES (240, '2024-03-05', 'login');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (240, '2024-03-01', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (240, '2024-03-02', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (240, '2024-03-03', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (240, '2024-03-04', 'login');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (240, '2024-03-05', 'login');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO activity (user_id, action_date, action) VALUES (250, '2024-03-01', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (250, '2024-03-02', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (250, '2024-03-03', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (250, '2024-03-04', 'post');
INSERT INTO activity (user_id, action_date, action) VALUES (250, '2024-03-05', 'post');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (250, '2024-03-01', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (250, '2024-03-02', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (250, '2024-03-03', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (250, '2024-03-04', 'post');
INSERT INTO [activity] ([user_id], [action_date], [action]) VALUES (250, '2024-03-05', 'post');
```
