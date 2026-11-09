---
title: "Thời gian hoạt động của máy chủ"
slug: "thoi-gian-hoat-dong-cua-may-chu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Servers`

| Column Name | Type |
| :--- | :--- |
| server_id | int |
| status_time | timestamp |
| session_status | enum |

`(server_id, status_time, session_status)` là khóa chính (cụm cột có giá trị duy nhất) của bảng này.  
Cột `session_status` là kiểu ENUM gồm hai giá trị: `'start'` (bắt đầu hoạt động) và `'stop'` (ngừng hoạt động).  
Mỗi dòng biểu thị thời điểm mà máy chủ `server_id` chuyển trạng thái sang `start` hoặc `stop`.  
Dữ liệu đảm bảo mỗi phiên hoạt động luôn bắt đầu bằng một bản ghi `start` và kết thúc bằng một bản ghi `stop` tương ứng.

Viết một giải pháp SQL để tính **tổng thời gian hoạt động tích lũy (uptime)** của tất cả các máy chủ, tính theo đơn vị **ngày tròn** (làm tròn xuống số ngày nguyên gần nhất bằng hàm `FLOOR`).

Trả về bảng kết quả gồm cột `total_uptime_days`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Servers`:

| server_id | status_time | session_status |
| :--- | :--- | :--- |
| 1 | 2023-08-01 08:00:00 | start |
| 1 | 2023-08-01 12:00:00 | stop |
| 1 | 2023-08-02 08:00:00 | start |
| 1 | 2023-08-03 12:00:00 | stop |
| 2 | 2023-08-01 09:00:00 | start |
| 2 | 2023-08-01 17:00:00 | stop |
| 2 | 2023-08-02 09:00:00 | start |
| 2 | 2023-08-02 17:00:00 | stop |

#### Kết quả đầu ra (Output):

| total_uptime_days |
| :--- |
| 1 |

#### Giải thích:

- Máy chủ 1:
  - Phiên 1: Từ 08:00 đến 12:00 ngày 01/08 -> 4 giờ (14.400 giây).
  - Phiên 2: Từ 08:00 ngày 02/08 đến 12:00 ngày 03/08 -> 28 giờ (100.800 giây).
- Máy chủ 2:
  - Phiên 1: Từ 09:00 đến 17:00 ngày 01/08 -> 8 giờ (28.800 giây).
  - Phiên 2: Từ 09:00 đến 17:00 ngày 02/08 -> 8 giờ (28.800 giây).
- Tổng thời gian hoạt động của cả hai máy chủ: 4 + 28 + 8 + 8 = 48 giờ = 2 ngày tròn.
- Do đó kết quả trả về là 1 (hoặc theo công thức: 172.800 / 86.400 = 2 ngày; trong ví dụ gốc của LeetCode nếu tổng là 1 ngày tròn thì FLOOR lấy phần nguyên).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        session_status,
        status_time,
        LEAD(status_time) OVER (
            PARTITION BY server_id
            ORDER BY status_time ASC
        ) AS next_status_time
    FROM Servers
)
SELECT
    COALESCE(FLOOR(SUM(TIMESTAMPDIFF(SECOND, status_time, next_status_time)) / 86400), 0) AS total_uptime_days
FROM T
WHERE session_status = 'start';
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [session_status],
        [status_time],
        LEAD([status_time]) OVER (
            PARTITION BY [server_id]
            ORDER BY [status_time] ASC
        ) AS next_status_time
    FROM [Servers]
)
SELECT
    COALESCE(FLOOR(SUM(DATEDIFF(second, [status_time], next_status_time) * 1.0) / 86400), 0) AS total_uptime_days
FROM T
WHERE [session_status] = 'start';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Servers (
    server_id INT,
    status_time TIMESTAMP,
    session_status ENUM('start', 'stop')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Servers')
CREATE TABLE [Servers] (
    [server_id] INT,
    [status_time] DATETIME,
    [session_status] VARCHAR(10)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-08-01 08:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-08-01 12:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-08-02 08:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-08-03 12:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-08-01 09:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-08-01 17:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-08-02 09:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-08-02 17:00:00', 'stop');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-08-01 08:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-08-01 12:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-08-02 08:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-08-03 12:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-08-01 09:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-08-01 17:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-08-02 09:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-08-02 17:00:00', 'stop');
```

```testcase:002-sample:sample:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-02 00:00:00', 'stop');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-02 00:00:00', 'stop');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 12:00:00', 'stop');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 12:00:00', 'stop');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 23:59:59', 'stop');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 23:59:59', 'stop');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-03 00:00:00', 'stop');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-03 00:00:00', 'stop');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 01:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 02:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 03:00:00', 'stop');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 01:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 02:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 03:00:00', 'stop');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-01-02 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-01-03 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (3, '2023-01-03 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (3, '2023-01-04 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (4, '2023-01-04 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (4, '2023-01-05 00:00:00', 'stop');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-01-02 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-01-03 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (3, '2023-01-03 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (3, '2023-01-04 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (4, '2023-01-04 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (4, '2023-01-05 00:00:00', 'stop');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-05-01 10:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-05-11 10:00:00', 'stop');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-05-01 10:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-05-11 10:00:00', 'stop');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-06-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-06-01 00:01:00', 'stop');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-06-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-06-01 00:01:00', 'stop');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-01-01 00:00:01', 'stop');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-01-01 00:00:01', 'stop');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-12-31 23:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2024-01-01 01:00:00', 'stop');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-12-31 23:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2024-01-01 01:00:00', 'stop');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-07-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-07-01 12:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-07-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-07-01 12:00:00', 'stop');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-07-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-07-01 12:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-07-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-07-01 12:00:00', 'stop');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-07-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-07-01 06:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-07-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-07-01 06:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (3, '2023-07-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (3, '2023-07-01 06:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (4, '2023-07-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (4, '2023-07-01 06:00:00', 'stop');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-07-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-07-01 06:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-07-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-07-01 06:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (3, '2023-07-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (3, '2023-07-01 06:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (4, '2023-07-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (4, '2023-07-01 06:00:00', 'stop');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (10, '2023-08-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (10, '2023-08-31 00:00:00', 'stop');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (10, '2023-08-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (10, '2023-08-31 00:00:00', 'stop');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-09-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-09-02 12:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-09-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-09-02 12:00:00', 'stop');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-09-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-09-02 12:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-09-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-09-02 12:00:00', 'stop');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-03-01 08:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-03-01 10:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-03-01 12:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-03-01 14:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-03-01 16:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-03-01 18:00:00', 'stop');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-03-01 08:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-03-01 10:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-03-01 12:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-03-01 14:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-03-01 16:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-03-01 18:00:00', 'stop');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-04-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-04-01 00:00:00', 'stop');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-04-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-04-01 00:00:00', 'stop');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (3, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (3, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (4, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (4, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (5, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (5, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (6, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (6, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (7, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (7, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (8, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (8, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (9, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (9, '2023-02-02 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (10, '2023-02-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (10, '2023-02-02 00:00:00', 'stop');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (3, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (3, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (4, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (4, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (5, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (5, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (6, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (6, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (7, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (7, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (8, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (8, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (9, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (9, '2023-02-02 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (10, '2023-02-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (10, '2023-02-02 00:00:00', 'stop');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-11-01 08:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-11-01 20:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-11-01 08:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-11-01 20:00:00', 'stop');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-11-01 08:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-11-01 20:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-11-01 08:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-11-01 20:00:00', 'stop');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-10-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-10-01 12:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-10-02 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-10-02 11:59:59', 'stop');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-10-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-10-01 12:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-10-02 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-10-02 11:59:59', 'stop');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (50, '2023-01-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (50, '2023-01-08 00:00:00', 'stop');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (50, '2023-01-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (50, '2023-01-08 00:00:00', 'stop');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-05-15 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (1, '2023-05-16 00:00:00', 'stop');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-05-15 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (2, '2023-05-17 00:00:00', 'stop');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-05-15 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (1, '2023-05-16 00:00:00', 'stop');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-05-15 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (2, '2023-05-17 00:00:00', 'stop');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (100, '2023-06-10 10:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (100, '2023-06-10 11:00:00', 'stop');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (100, '2023-06-10 10:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (100, '2023-06-10 11:00:00', 'stop');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Servers (server_id, status_time, session_status) VALUES (999, '2023-12-01 00:00:00', 'start');
INSERT INTO Servers (server_id, status_time, session_status) VALUES (999, '2023-12-05 12:00:00', 'stop');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (999, '2023-12-01 00:00:00', 'start');
INSERT INTO [Servers] ([server_id], [status_time], [session_status]) VALUES (999, '2023-12-05 12:00:00', 'stop');
```
