---
title: "Thời gian làm việc và số tác vụ đồng thời của nhân viên"
slug: "thoi-gian-lam-viec-va-so-tac-vu-dong-thoi-cua-nhan-vien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Tasks`

| Column Name | Type |
| :--- | :--- |
| task_id | int |
| employee_id | int |
| start_time | datetime |
| end_time | datetime |

`(task_id, employee_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã tác vụ `task_id`, mã nhân viên thực hiện `employee_id`, thời điểm bắt đầu `start_time` và thời điểm kết thúc `end_time` của tác vụ.

Viết một giải pháp SQL để tính cho **mỗi nhân viên**:
- `total_task_hours`: **Tổng thời gian thực tế** mà nhân viên đã làm việc (hợp nhất các khoảng thời gian bị trùng lặp giữa các tác vụ), được **làm tròn xuống** số giờ nguyên gần nhất (`FLOOR`).
- `max_concurrent_tasks`: **Số lượng tác vụ đồng thời tối đa** mà nhân viên đó xử lý tại bất kỳ thời điểm nào.

Trả về bảng kết quả gồm các cột `employee_id`, `total_task_hours`, `max_concurrent_tasks`, sắp xếp theo `employee_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tasks`:

| task_id | employee_id | start_time | end_time |
| :--- | :--- | :--- | :--- |
| 1 | 1001 | 2023-05-01 08:00:00 | 2023-05-01 09:00:00 |
| 2 | 1001 | 2023-05-01 08:30:00 | 2023-05-01 10:30:00 |
| 3 | 1001 | 2023-05-01 11:00:00 | 2023-05-01 12:00:00 |
| 7 | 1001 | 2023-05-01 13:00:00 | 2023-05-01 15:30:00 |
| 4 | 1002 | 2023-05-01 09:00:00 | 2023-05-01 10:00:00 |
| 5 | 1002 | 2023-05-01 09:30:00 | 2023-05-01 11:30:00 |
| 6 | 1003 | 2023-05-01 14:00:00 | 2023-05-01 16:00:00 |

#### Kết quả đầu ra (Output):

| employee_id | total_task_hours | max_concurrent_tasks |
| :--- | :--- | :--- |
| 1001 | 6 | 2 |
| 1002 | 2 | 2 |
| 1003 | 2 | 1 |

#### Giải thích:

- Nhân viên 1001:
  - Tác vụ 1 và 2 gối nhau từ 08:30 đến 09:00 (khoảng hợp nhất là 08:00 - 10:30: 150 phút).
  - Tác vụ 3: 11:00 - 12:00: 60 phút.
  - Tác vụ 7: 13:00 - 15:30: 150 phút.
  - Tổng thời gian: 150 + 60 + 150 = 360 phút = 6 giờ. Số tác vụ đồng thời tối đa là 2.
- Nhân viên 1002:
  - Tác vụ 4 (09:00 - 10:00) và tác vụ 5 (09:30 - 11:30) gối nhau.
  - Khoảng hợp nhất là 09:00 - 11:30: 150 phút = 2 giờ 30 phút -> làm tròn xuống 2 giờ. Số tác vụ đồng thời tối đa là 2.
- Nhân viên 1003:
  - Tác vụ 6: 14:00 - 16:00: 120 phút = 2 giờ. Tối đa 1 tác vụ tại một thời điểm.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT DISTINCT employee_id, start_time AS st FROM Tasks
    UNION DISTINCT
    SELECT DISTINCT employee_id, end_time AS st FROM Tasks
),
P AS (
    SELECT
        employee_id,
        st,
        LEAD(st) OVER (PARTITION BY employee_id ORDER BY st) AS ed
    FROM T
),
S AS (
    SELECT
        p.employee_id,
        p.st,
        p.ed,
        COUNT(1) AS concurrent_count
    FROM P p
    JOIN Tasks t
        ON p.employee_id = t.employee_id
        AND p.st >= t.start_time
        AND p.ed <= t.end_time
    GROUP BY p.employee_id, p.st, p.ed
)
SELECT
    employee_id,
    FLOOR(SUM(TIMESTAMPDIFF(SECOND, st, ed)) / 3600) AS total_task_hours,
    MAX(concurrent_count) AS max_concurrent_tasks
FROM S
GROUP BY employee_id
ORDER BY employee_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT DISTINCT [employee_id], [start_time] AS st FROM [Tasks]
    UNION
    SELECT DISTINCT [employee_id], [end_time] AS st FROM [Tasks]
),
P AS (
    SELECT
        [employee_id],
        st,
        LEAD(st) OVER (PARTITION BY [employee_id] ORDER BY st) AS ed
    FROM T
),
S AS (
    SELECT
        p.[employee_id],
        p.st,
        p.ed,
        COUNT(1) AS concurrent_count
    FROM P p
    JOIN [Tasks] t
        ON p.[employee_id] = t.[employee_id]
        AND p.st >= t.[start_time]
        AND p.ed <= t.[end_time]
    GROUP BY p.[employee_id], p.st, p.ed
)
SELECT
    [employee_id],
    FLOOR(SUM(DATEDIFF(second, st, ed) * 1.0) / 3600) AS total_task_hours,
    MAX(concurrent_count) AS max_concurrent_tasks
FROM S
GROUP BY [employee_id]
ORDER BY [employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tasks (
    task_id INT,
    employee_id INT,
    start_time DATETIME,
    end_time DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tasks')
CREATE TABLE [Tasks] (
    [task_id] INT,
    [employee_id] INT,
    [start_time] DATETIME,
    [end_time] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 1001, '2023-05-01 08:00:00', '2023-05-01 09:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 1001, '2023-05-01 08:30:00', '2023-05-01 10:30:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 1001, '2023-05-01 11:00:00', '2023-05-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (7, 1001, '2023-05-01 13:00:00', '2023-05-01 15:30:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (4, 1002, '2023-05-01 09:00:00', '2023-05-01 10:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (5, 1002, '2023-05-01 09:30:00', '2023-05-01 11:30:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (6, 1003, '2023-05-01 14:00:00', '2023-05-01 16:00:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 1001, '2023-05-01 08:00:00', '2023-05-01 09:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 1001, '2023-05-01 08:30:00', '2023-05-01 10:30:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 1001, '2023-05-01 11:00:00', '2023-05-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (7, 1001, '2023-05-01 13:00:00', '2023-05-01 15:30:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (4, 1002, '2023-05-01 09:00:00', '2023-05-01 10:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (5, 1002, '2023-05-01 09:30:00', '2023-05-01 11:30:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (6, 1003, '2023-05-01 14:00:00', '2023-05-01 16:00:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 1, '2023-01-01 09:00:00', '2023-01-01 17:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 1, '2023-01-01 09:00:00', '2023-01-01 17:00:00');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 10, '2023-01-01 10:00:00', '2023-01-01 10:30:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 10, '2023-01-01 10:00:00', '2023-01-01 10:30:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 20, '2023-01-01 10:00:00', '2023-01-01 11:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 20, '2023-01-01 10:00:00', '2023-01-01 11:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 20, '2023-01-01 10:00:00', '2023-01-01 11:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 20, '2023-01-01 10:00:00', '2023-01-01 11:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 30, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 30, '2023-01-01 10:30:00', '2023-01-01 11:30:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 30, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 30, '2023-01-01 10:30:00', '2023-01-01 11:30:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 40, '2023-01-01 08:00:00', '2023-01-01 09:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 40, '2023-01-01 09:00:00', '2023-01-01 10:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 40, '2023-01-01 08:00:00', '2023-01-01 09:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 40, '2023-01-01 09:00:00', '2023-01-01 10:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 50, '2023-01-01 08:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 50, '2023-01-01 09:00:00', '2023-01-01 11:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 50, '2023-01-01 09:30:00', '2023-01-01 10:30:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 50, '2023-01-01 08:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 50, '2023-01-01 09:00:00', '2023-01-01 11:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 50, '2023-01-01 09:30:00', '2023-01-01 10:30:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 60, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 60, '2023-01-01 12:00:00', '2023-01-01 14:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 60, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 60, '2023-01-01 12:00:00', '2023-01-01 14:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 70, '2023-01-01 01:00:00', '2023-01-01 02:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 70, '2023-01-01 02:00:00', '2023-01-01 03:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 70, '2023-01-01 03:00:00', '2023-01-01 04:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (4, 70, '2023-01-01 04:00:00', '2023-01-01 05:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (5, 70, '2023-01-01 05:00:00', '2023-01-01 06:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (6, 70, '2023-01-01 06:00:00', '2023-01-01 07:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (7, 70, '2023-01-01 07:00:00', '2023-01-01 08:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (8, 70, '2023-01-01 08:00:00', '2023-01-01 09:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 70, '2023-01-01 01:00:00', '2023-01-01 02:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 70, '2023-01-01 02:00:00', '2023-01-01 03:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 70, '2023-01-01 03:00:00', '2023-01-01 04:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (4, 70, '2023-01-01 04:00:00', '2023-01-01 05:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (5, 70, '2023-01-01 05:00:00', '2023-01-01 06:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (6, 70, '2023-01-01 06:00:00', '2023-01-01 07:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (7, 70, '2023-01-01 07:00:00', '2023-01-01 08:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (8, 70, '2023-01-01 08:00:00', '2023-01-01 09:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (4, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (5, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (4, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (5, 80, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 91, '2023-01-01 08:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 92, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 91, '2023-01-01 08:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 92, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 100, '2023-01-01 00:00:00', '2023-01-02 00:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 100, '2023-01-01 00:00:00', '2023-01-02 00:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 101, '2023-01-01 00:00:00', '2023-01-01 00:59:59');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 101, '2023-01-01 00:00:00', '2023-01-01 00:59:59');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 102, '2023-01-01 00:00:00', '2023-01-01 01:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 102, '2023-01-01 00:00:00', '2023-01-01 01:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 103, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 103, '2023-01-01 09:00:00', '2023-01-01 11:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 103, '2023-01-01 10:30:00', '2023-01-01 12:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 103, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 103, '2023-01-01 09:00:00', '2023-01-01 11:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 103, '2023-01-01 10:30:00', '2023-01-01 12:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (8, 110, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (10, 110, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (12, 110, '2023-01-01 12:00:00', '2023-01-01 14:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (14, 110, '2023-01-01 14:00:00', '2023-01-01 16:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (8, 110, '2023-01-01 08:00:00', '2023-01-01 10:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (10, 110, '2023-01-01 10:00:00', '2023-01-01 12:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (12, 110, '2023-01-01 12:00:00', '2023-01-01 14:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (14, 110, '2023-01-01 14:00:00', '2023-01-01 16:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 121, '2023-02-01 11:00:00', '2023-02-01 13:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 122, '2023-02-01 12:00:00', '2023-02-01 14:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 120, '2023-02-01 13:00:00', '2023-02-01 15:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (4, 121, '2023-02-01 14:00:00', '2023-02-01 16:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (5, 122, '2023-02-01 15:00:00', '2023-02-01 17:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (6, 120, '2023-02-01 16:00:00', '2023-02-01 18:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (7, 121, '2023-02-01 17:00:00', '2023-02-01 19:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (8, 122, '2023-02-01 18:00:00', '2023-02-01 20:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (9, 120, '2023-02-01 19:00:00', '2023-02-01 21:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 121, '2023-02-01 11:00:00', '2023-02-01 13:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 122, '2023-02-01 12:00:00', '2023-02-01 14:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 120, '2023-02-01 13:00:00', '2023-02-01 15:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (4, 121, '2023-02-01 14:00:00', '2023-02-01 16:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (5, 122, '2023-02-01 15:00:00', '2023-02-01 17:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (6, 120, '2023-02-01 16:00:00', '2023-02-01 18:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (7, 121, '2023-02-01 17:00:00', '2023-02-01 19:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (8, 122, '2023-02-01 18:00:00', '2023-02-01 20:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (9, 120, '2023-02-01 19:00:00', '2023-02-01 21:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 201, '2023-03-01 09:00:00', '2023-03-01 11:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 201, '2023-03-01 09:00:00', '2023-03-01 13:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 201, '2023-03-01 09:00:00', '2023-03-01 11:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 201, '2023-03-01 09:00:00', '2023-03-01 13:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 202, '2023-03-01 09:00:00', '2023-03-01 13:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 202, '2023-03-01 11:00:00', '2023-03-01 13:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 202, '2023-03-01 09:00:00', '2023-03-01 13:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 202, '2023-03-01 11:00:00', '2023-03-01 13:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 301, '2023-04-01 08:00:00', '2023-04-01 18:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 301, '2023-04-01 10:00:00', '2023-04-01 11:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 301, '2023-04-01 14:00:00', '2023-04-01 15:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 301, '2023-04-01 08:00:00', '2023-04-01 18:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 301, '2023-04-01 10:00:00', '2023-04-01 11:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 301, '2023-04-01 14:00:00', '2023-04-01 15:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 401, '2023-05-01 08:15:00', '2023-05-01 09:45:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 401, '2023-05-01 09:30:00', '2023-05-01 11:15:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 401, '2023-05-01 08:15:00', '2023-05-01 09:45:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 401, '2023-05-01 09:30:00', '2023-05-01 11:15:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 501, '2023-06-01 12:00:00', '2023-06-01 13:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 501, '2023-06-01 12:00:00', '2023-06-01 13:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (1, 601, '2023-07-01 00:00:00', '2023-07-01 10:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (2, 601, '2023-07-01 01:00:00', '2023-07-01 02:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (3, 601, '2023-07-01 03:00:00', '2023-07-01 04:00:00');
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (4, 601, '2023-07-01 05:00:00', '2023-07-01 06:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (1, 601, '2023-07-01 00:00:00', '2023-07-01 10:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (2, 601, '2023-07-01 01:00:00', '2023-07-01 02:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (3, 601, '2023-07-01 03:00:00', '2023-07-01 04:00:00');
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (4, 601, '2023-07-01 05:00:00', '2023-07-01 06:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tasks (task_id, employee_id, start_time, end_time) VALUES (999, 999, '2023-12-31 22:00:00', '2024-01-01 02:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tasks] ([task_id], [employee_id], [start_time], [end_time]) VALUES (999, 999, '2023-12-31 22:00:00', '2024-01-01 02:00:00');
```
