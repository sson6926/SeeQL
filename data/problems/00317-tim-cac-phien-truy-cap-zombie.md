---
title: "Tìm các phiên truy cập zombie"
slug: "tim-cac-phien-truy-cap-zombie"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `app_events`

| Column Name | Type |
| :--- | :--- |
| event_id | int |
| user_id | int |
| event_timestamp | datetime |
| event_type | varchar |
| session_id | varchar |
| event_value | int |

`event_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
`event_type` có thể là `'app_open'`, `'click'`, `'scroll'`, `'purchase'`, hoặc `'app_close'`.  
`session_id` là mã định danh nhóm các sự kiện trong cùng một phiên người dùng.  
`event_value` biểu thị: với `'purchase'` là số tiền chi tiêu, với `'scroll'` là số điểm ảnh đã cuộn trang, với các sự kiện khác là `NULL`.

Viết một giải pháp SQL để xác định các **phiên truy cập zombie (zombie sessions)** - các phiên mà người dùng có vẻ đang hoạt động nhưng lại có hành vi bất thường:
- Thời lượng phiên (`TIMESTAMPDIFF(MINUTE, min_time, max_time)`) **lớn hơn 30 phút**.
- Có **ít nhất 5 sự kiện cuộn trang** (`scroll`).
- Tỷ lệ số lượt nhấp chuột trên số lượt cuộn trang (`click_count / scroll_count`) **nhỏ hơn 0.20**.
- **Không có bất kỳ sự kiện mua hàng** (`purchase`) nào trong phiên.

Trả về kết quả gồm `session_id`, `user_id`, `duration_minutes`, `scroll_count` sắp xếp theo `scroll_count` giảm dần, sau đó theo `session_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT 
    session_id,
    user_id,
    TIMESTAMPDIFF(MINUTE, MIN(event_timestamp), MAX(event_timestamp)) AS duration_minutes,
    SUM(CASE WHEN event_type = 'scroll' THEN 1 ELSE 0 END) AS scroll_count
FROM app_events
GROUP BY session_id, user_id
HAVING TIMESTAMPDIFF(MINUTE, MIN(event_timestamp), MAX(event_timestamp)) > 30
   AND SUM(CASE WHEN event_type = 'scroll' THEN 1 ELSE 0 END) >= 5
   AND (SUM(CASE WHEN event_type = 'click' THEN 1.0 ELSE 0 END) / SUM(CASE WHEN event_type = 'scroll' THEN 1.0 ELSE 0 END)) < 0.20
   AND SUM(CASE WHEN event_type = 'purchase' THEN 1 ELSE 0 END) = 0
ORDER BY scroll_count DESC, session_id ASC;
```

```sql:solution:mssql
SELECT 
    session_id,
    user_id,
    DATEDIFF(minute, MIN(event_timestamp), MAX(event_timestamp)) AS duration_minutes,
    SUM(CASE WHEN event_type = 'scroll' THEN 1 ELSE 0 END) AS scroll_count
FROM app_events
GROUP BY session_id, user_id
HAVING DATEDIFF(minute, MIN(event_timestamp), MAX(event_timestamp)) > 30
   AND SUM(CASE WHEN event_type = 'scroll' THEN 1 ELSE 0 END) >= 5
   AND (CAST(SUM(CASE WHEN event_type = 'click' THEN 1.0 ELSE 0 END) AS FLOAT) / SUM(CASE WHEN event_type = 'scroll' THEN 1.0 ELSE 0 END)) < 0.20
   AND SUM(CASE WHEN event_type = 'purchase' THEN 1 ELSE 0 END) = 0
ORDER BY scroll_count DESC, session_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS app_events (
    event_id INT,
    user_id INT,
    event_timestamp DATETIME,
    event_type VARCHAR(20),
    session_id VARCHAR(10),
    event_value INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'app_events')
CREATE TABLE [app_events] (
    [event_id] INT,
    [user_id] INT,
    [event_timestamp] DATETIME,
    [event_type] VARCHAR(20),
    [session_id] VARCHAR(10),
    [event_value] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (1, 201, '2024-03-01 10:00:00', 'app_open', 'S001', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (2, 201, '2024-03-01 10:05:00', 'scroll', 'S001', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (3, 201, '2024-03-01 10:10:00', 'scroll', 'S001', 750);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (4, 201, '2024-03-01 10:15:00', 'scroll', 'S001', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (5, 201, '2024-03-01 10:20:00', 'scroll', 'S001', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (6, 201, '2024-03-01 10:25:00', 'scroll', 'S001', 800);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (7, 201, '2024-03-01 10:35:00', 'app_close', 'S001', NULL);
```

```testcase:001-sample:sample:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (1, 201, '2024-03-01 10:00:00', 'app_open', 'S001', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (2, 201, '2024-03-01 10:05:00', 'scroll', 'S001', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (3, 201, '2024-03-01 10:10:00', 'scroll', 'S001', 750);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (4, 201, '2024-03-01 10:15:00', 'scroll', 'S001', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (5, 201, '2024-03-01 10:20:00', 'scroll', 'S001', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (6, 201, '2024-03-01 10:25:00', 'scroll', 'S001', 800);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (7, 201, '2024-03-01 10:35:00', 'app_close', 'S001', NULL);
```

```testcase:002-sample:sample:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (10, 202, '2024-03-02 14:00:00', 'app_open', 'S002', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (11, 202, '2024-03-02 14:10:00', 'click', 'S002', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (12, 202, '2024-03-02 14:20:00', 'purchase', 'S002', 50);
```

```testcase:002-sample:sample:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (10, 202, '2024-03-02 14:00:00', 'app_open', 'S002', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (11, 202, '2024-03-02 14:10:00', 'click', 'S002', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (12, 202, '2024-03-02 14:20:00', 'purchase', 'S002', 50);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (41, 40, '2024-03-05 08:00:00', 'app_open', 'S004', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (42, 40, '2024-03-05 08:05:00', 'scroll', 'S004', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (43, 40, '2024-03-05 08:10:00', 'scroll', 'S004', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (44, 40, '2024-03-05 08:15:00', 'scroll', 'S004', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (45, 40, '2024-03-05 08:20:00', 'scroll', 'S004', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (46, 40, '2024-03-05 08:25:00', 'scroll', 'S004', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (47, 40, '2024-03-05 08:40:00', 'app_close', 'S004', NULL);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (41, 40, '2024-03-05 08:00:00', 'app_open', 'S004', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (42, 40, '2024-03-05 08:05:00', 'scroll', 'S004', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (43, 40, '2024-03-05 08:10:00', 'scroll', 'S004', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (44, 40, '2024-03-05 08:15:00', 'scroll', 'S004', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (45, 40, '2024-03-05 08:20:00', 'scroll', 'S004', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (46, 40, '2024-03-05 08:25:00', 'scroll', 'S004', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (47, 40, '2024-03-05 08:40:00', 'app_close', 'S004', NULL);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (51, 50, '2024-03-05 08:00:00', 'app_open', 'S005', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (52, 50, '2024-03-05 08:05:00', 'scroll', 'S005', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (53, 50, '2024-03-05 08:10:00', 'scroll', 'S005', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (54, 50, '2024-03-05 08:15:00', 'scroll', 'S005', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (55, 50, '2024-03-05 08:20:00', 'scroll', 'S005', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (56, 50, '2024-03-05 08:25:00', 'scroll', 'S005', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (57, 50, '2024-03-05 08:40:00', 'app_close', 'S005', NULL);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (51, 50, '2024-03-05 08:00:00', 'app_open', 'S005', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (52, 50, '2024-03-05 08:05:00', 'scroll', 'S005', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (53, 50, '2024-03-05 08:10:00', 'scroll', 'S005', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (54, 50, '2024-03-05 08:15:00', 'scroll', 'S005', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (55, 50, '2024-03-05 08:20:00', 'scroll', 'S005', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (56, 50, '2024-03-05 08:25:00', 'scroll', 'S005', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (57, 50, '2024-03-05 08:40:00', 'app_close', 'S005', NULL);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (61, 60, '2024-03-05 08:00:00', 'app_open', 'S006', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (62, 60, '2024-03-05 08:05:00', 'scroll', 'S006', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (63, 60, '2024-03-05 08:10:00', 'scroll', 'S006', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (64, 60, '2024-03-05 08:15:00', 'scroll', 'S006', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (65, 60, '2024-03-05 08:20:00', 'scroll', 'S006', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (66, 60, '2024-03-05 08:25:00', 'scroll', 'S006', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (67, 60, '2024-03-05 08:40:00', 'app_close', 'S006', NULL);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (61, 60, '2024-03-05 08:00:00', 'app_open', 'S006', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (62, 60, '2024-03-05 08:05:00', 'scroll', 'S006', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (63, 60, '2024-03-05 08:10:00', 'scroll', 'S006', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (64, 60, '2024-03-05 08:15:00', 'scroll', 'S006', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (65, 60, '2024-03-05 08:20:00', 'scroll', 'S006', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (66, 60, '2024-03-05 08:25:00', 'scroll', 'S006', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (67, 60, '2024-03-05 08:40:00', 'app_close', 'S006', NULL);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (71, 70, '2024-03-05 08:00:00', 'app_open', 'S007', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (72, 70, '2024-03-05 08:05:00', 'scroll', 'S007', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (73, 70, '2024-03-05 08:10:00', 'scroll', 'S007', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (74, 70, '2024-03-05 08:15:00', 'scroll', 'S007', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (75, 70, '2024-03-05 08:20:00', 'scroll', 'S007', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (76, 70, '2024-03-05 08:25:00', 'scroll', 'S007', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (77, 70, '2024-03-05 08:40:00', 'app_close', 'S007', NULL);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (71, 70, '2024-03-05 08:00:00', 'app_open', 'S007', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (72, 70, '2024-03-05 08:05:00', 'scroll', 'S007', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (73, 70, '2024-03-05 08:10:00', 'scroll', 'S007', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (74, 70, '2024-03-05 08:15:00', 'scroll', 'S007', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (75, 70, '2024-03-05 08:20:00', 'scroll', 'S007', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (76, 70, '2024-03-05 08:25:00', 'scroll', 'S007', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (77, 70, '2024-03-05 08:40:00', 'app_close', 'S007', NULL);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (81, 80, '2024-03-05 08:00:00', 'app_open', 'S008', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (82, 80, '2024-03-05 08:05:00', 'scroll', 'S008', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (83, 80, '2024-03-05 08:10:00', 'scroll', 'S008', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (84, 80, '2024-03-05 08:15:00', 'scroll', 'S008', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (85, 80, '2024-03-05 08:20:00', 'scroll', 'S008', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (86, 80, '2024-03-05 08:25:00', 'scroll', 'S008', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (87, 80, '2024-03-05 08:40:00', 'app_close', 'S008', NULL);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (81, 80, '2024-03-05 08:00:00', 'app_open', 'S008', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (82, 80, '2024-03-05 08:05:00', 'scroll', 'S008', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (83, 80, '2024-03-05 08:10:00', 'scroll', 'S008', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (84, 80, '2024-03-05 08:15:00', 'scroll', 'S008', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (85, 80, '2024-03-05 08:20:00', 'scroll', 'S008', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (86, 80, '2024-03-05 08:25:00', 'scroll', 'S008', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (87, 80, '2024-03-05 08:40:00', 'app_close', 'S008', NULL);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (91, 90, '2024-03-05 08:00:00', 'app_open', 'S009', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (92, 90, '2024-03-05 08:05:00', 'scroll', 'S009', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (93, 90, '2024-03-05 08:10:00', 'scroll', 'S009', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (94, 90, '2024-03-05 08:15:00', 'scroll', 'S009', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (95, 90, '2024-03-05 08:20:00', 'scroll', 'S009', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (96, 90, '2024-03-05 08:25:00', 'scroll', 'S009', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (97, 90, '2024-03-05 08:40:00', 'app_close', 'S009', NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (91, 90, '2024-03-05 08:00:00', 'app_open', 'S009', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (92, 90, '2024-03-05 08:05:00', 'scroll', 'S009', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (93, 90, '2024-03-05 08:10:00', 'scroll', 'S009', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (94, 90, '2024-03-05 08:15:00', 'scroll', 'S009', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (95, 90, '2024-03-05 08:20:00', 'scroll', 'S009', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (96, 90, '2024-03-05 08:25:00', 'scroll', 'S009', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (97, 90, '2024-03-05 08:40:00', 'app_close', 'S009', NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (101, 100, '2024-03-05 08:00:00', 'app_open', 'S010', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (102, 100, '2024-03-05 08:05:00', 'scroll', 'S010', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (103, 100, '2024-03-05 08:10:00', 'scroll', 'S010', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (104, 100, '2024-03-05 08:15:00', 'scroll', 'S010', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (105, 100, '2024-03-05 08:20:00', 'scroll', 'S010', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (106, 100, '2024-03-05 08:25:00', 'scroll', 'S010', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (107, 100, '2024-03-05 08:40:00', 'app_close', 'S010', NULL);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (101, 100, '2024-03-05 08:00:00', 'app_open', 'S010', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (102, 100, '2024-03-05 08:05:00', 'scroll', 'S010', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (103, 100, '2024-03-05 08:10:00', 'scroll', 'S010', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (104, 100, '2024-03-05 08:15:00', 'scroll', 'S010', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (105, 100, '2024-03-05 08:20:00', 'scroll', 'S010', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (106, 100, '2024-03-05 08:25:00', 'scroll', 'S010', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (107, 100, '2024-03-05 08:40:00', 'app_close', 'S010', NULL);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (111, 110, '2024-03-05 08:00:00', 'app_open', 'S011', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (112, 110, '2024-03-05 08:05:00', 'scroll', 'S011', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (113, 110, '2024-03-05 08:10:00', 'scroll', 'S011', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (114, 110, '2024-03-05 08:15:00', 'scroll', 'S011', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (115, 110, '2024-03-05 08:20:00', 'scroll', 'S011', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (116, 110, '2024-03-05 08:25:00', 'scroll', 'S011', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (117, 110, '2024-03-05 08:40:00', 'app_close', 'S011', NULL);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (111, 110, '2024-03-05 08:00:00', 'app_open', 'S011', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (112, 110, '2024-03-05 08:05:00', 'scroll', 'S011', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (113, 110, '2024-03-05 08:10:00', 'scroll', 'S011', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (114, 110, '2024-03-05 08:15:00', 'scroll', 'S011', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (115, 110, '2024-03-05 08:20:00', 'scroll', 'S011', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (116, 110, '2024-03-05 08:25:00', 'scroll', 'S011', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (117, 110, '2024-03-05 08:40:00', 'app_close', 'S011', NULL);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (121, 120, '2024-03-05 08:00:00', 'app_open', 'S012', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (122, 120, '2024-03-05 08:05:00', 'scroll', 'S012', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (123, 120, '2024-03-05 08:10:00', 'scroll', 'S012', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (124, 120, '2024-03-05 08:15:00', 'scroll', 'S012', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (125, 120, '2024-03-05 08:20:00', 'scroll', 'S012', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (126, 120, '2024-03-05 08:25:00', 'scroll', 'S012', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (127, 120, '2024-03-05 08:40:00', 'app_close', 'S012', NULL);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (121, 120, '2024-03-05 08:00:00', 'app_open', 'S012', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (122, 120, '2024-03-05 08:05:00', 'scroll', 'S012', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (123, 120, '2024-03-05 08:10:00', 'scroll', 'S012', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (124, 120, '2024-03-05 08:15:00', 'scroll', 'S012', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (125, 120, '2024-03-05 08:20:00', 'scroll', 'S012', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (126, 120, '2024-03-05 08:25:00', 'scroll', 'S012', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (127, 120, '2024-03-05 08:40:00', 'app_close', 'S012', NULL);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (131, 130, '2024-03-05 08:00:00', 'app_open', 'S013', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (132, 130, '2024-03-05 08:05:00', 'scroll', 'S013', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (133, 130, '2024-03-05 08:10:00', 'scroll', 'S013', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (134, 130, '2024-03-05 08:15:00', 'scroll', 'S013', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (135, 130, '2024-03-05 08:20:00', 'scroll', 'S013', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (136, 130, '2024-03-05 08:25:00', 'scroll', 'S013', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (137, 130, '2024-03-05 08:40:00', 'app_close', 'S013', NULL);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (131, 130, '2024-03-05 08:00:00', 'app_open', 'S013', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (132, 130, '2024-03-05 08:05:00', 'scroll', 'S013', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (133, 130, '2024-03-05 08:10:00', 'scroll', 'S013', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (134, 130, '2024-03-05 08:15:00', 'scroll', 'S013', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (135, 130, '2024-03-05 08:20:00', 'scroll', 'S013', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (136, 130, '2024-03-05 08:25:00', 'scroll', 'S013', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (137, 130, '2024-03-05 08:40:00', 'app_close', 'S013', NULL);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (141, 140, '2024-03-05 08:00:00', 'app_open', 'S014', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (142, 140, '2024-03-05 08:05:00', 'scroll', 'S014', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (143, 140, '2024-03-05 08:10:00', 'scroll', 'S014', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (144, 140, '2024-03-05 08:15:00', 'scroll', 'S014', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (145, 140, '2024-03-05 08:20:00', 'scroll', 'S014', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (146, 140, '2024-03-05 08:25:00', 'scroll', 'S014', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (147, 140, '2024-03-05 08:40:00', 'app_close', 'S014', NULL);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (141, 140, '2024-03-05 08:00:00', 'app_open', 'S014', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (142, 140, '2024-03-05 08:05:00', 'scroll', 'S014', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (143, 140, '2024-03-05 08:10:00', 'scroll', 'S014', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (144, 140, '2024-03-05 08:15:00', 'scroll', 'S014', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (145, 140, '2024-03-05 08:20:00', 'scroll', 'S014', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (146, 140, '2024-03-05 08:25:00', 'scroll', 'S014', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (147, 140, '2024-03-05 08:40:00', 'app_close', 'S014', NULL);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (151, 150, '2024-03-05 08:00:00', 'app_open', 'S015', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (152, 150, '2024-03-05 08:05:00', 'scroll', 'S015', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (153, 150, '2024-03-05 08:10:00', 'scroll', 'S015', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (154, 150, '2024-03-05 08:15:00', 'scroll', 'S015', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (155, 150, '2024-03-05 08:20:00', 'scroll', 'S015', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (156, 150, '2024-03-05 08:25:00', 'scroll', 'S015', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (157, 150, '2024-03-05 08:40:00', 'app_close', 'S015', NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (151, 150, '2024-03-05 08:00:00', 'app_open', 'S015', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (152, 150, '2024-03-05 08:05:00', 'scroll', 'S015', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (153, 150, '2024-03-05 08:10:00', 'scroll', 'S015', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (154, 150, '2024-03-05 08:15:00', 'scroll', 'S015', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (155, 150, '2024-03-05 08:20:00', 'scroll', 'S015', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (156, 150, '2024-03-05 08:25:00', 'scroll', 'S015', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (157, 150, '2024-03-05 08:40:00', 'app_close', 'S015', NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (161, 160, '2024-03-05 08:00:00', 'app_open', 'S016', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (162, 160, '2024-03-05 08:05:00', 'scroll', 'S016', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (163, 160, '2024-03-05 08:10:00', 'scroll', 'S016', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (164, 160, '2024-03-05 08:15:00', 'scroll', 'S016', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (165, 160, '2024-03-05 08:20:00', 'scroll', 'S016', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (166, 160, '2024-03-05 08:25:00', 'scroll', 'S016', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (167, 160, '2024-03-05 08:40:00', 'app_close', 'S016', NULL);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (161, 160, '2024-03-05 08:00:00', 'app_open', 'S016', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (162, 160, '2024-03-05 08:05:00', 'scroll', 'S016', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (163, 160, '2024-03-05 08:10:00', 'scroll', 'S016', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (164, 160, '2024-03-05 08:15:00', 'scroll', 'S016', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (165, 160, '2024-03-05 08:20:00', 'scroll', 'S016', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (166, 160, '2024-03-05 08:25:00', 'scroll', 'S016', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (167, 160, '2024-03-05 08:40:00', 'app_close', 'S016', NULL);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (171, 170, '2024-03-05 08:00:00', 'app_open', 'S017', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (172, 170, '2024-03-05 08:05:00', 'scroll', 'S017', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (173, 170, '2024-03-05 08:10:00', 'scroll', 'S017', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (174, 170, '2024-03-05 08:15:00', 'scroll', 'S017', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (175, 170, '2024-03-05 08:20:00', 'scroll', 'S017', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (176, 170, '2024-03-05 08:25:00', 'scroll', 'S017', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (177, 170, '2024-03-05 08:40:00', 'app_close', 'S017', NULL);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (171, 170, '2024-03-05 08:00:00', 'app_open', 'S017', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (172, 170, '2024-03-05 08:05:00', 'scroll', 'S017', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (173, 170, '2024-03-05 08:10:00', 'scroll', 'S017', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (174, 170, '2024-03-05 08:15:00', 'scroll', 'S017', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (175, 170, '2024-03-05 08:20:00', 'scroll', 'S017', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (176, 170, '2024-03-05 08:25:00', 'scroll', 'S017', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (177, 170, '2024-03-05 08:40:00', 'app_close', 'S017', NULL);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (181, 180, '2024-03-05 08:00:00', 'app_open', 'S018', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (182, 180, '2024-03-05 08:05:00', 'scroll', 'S018', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (183, 180, '2024-03-05 08:10:00', 'scroll', 'S018', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (184, 180, '2024-03-05 08:15:00', 'scroll', 'S018', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (185, 180, '2024-03-05 08:20:00', 'scroll', 'S018', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (186, 180, '2024-03-05 08:25:00', 'scroll', 'S018', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (187, 180, '2024-03-05 08:40:00', 'app_close', 'S018', NULL);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (181, 180, '2024-03-05 08:00:00', 'app_open', 'S018', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (182, 180, '2024-03-05 08:05:00', 'scroll', 'S018', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (183, 180, '2024-03-05 08:10:00', 'scroll', 'S018', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (184, 180, '2024-03-05 08:15:00', 'scroll', 'S018', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (185, 180, '2024-03-05 08:20:00', 'scroll', 'S018', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (186, 180, '2024-03-05 08:25:00', 'scroll', 'S018', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (187, 180, '2024-03-05 08:40:00', 'app_close', 'S018', NULL);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (191, 190, '2024-03-05 08:00:00', 'app_open', 'S019', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (192, 190, '2024-03-05 08:05:00', 'scroll', 'S019', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (193, 190, '2024-03-05 08:10:00', 'scroll', 'S019', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (194, 190, '2024-03-05 08:15:00', 'scroll', 'S019', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (195, 190, '2024-03-05 08:20:00', 'scroll', 'S019', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (196, 190, '2024-03-05 08:25:00', 'scroll', 'S019', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (197, 190, '2024-03-05 08:40:00', 'app_close', 'S019', NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (191, 190, '2024-03-05 08:00:00', 'app_open', 'S019', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (192, 190, '2024-03-05 08:05:00', 'scroll', 'S019', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (193, 190, '2024-03-05 08:10:00', 'scroll', 'S019', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (194, 190, '2024-03-05 08:15:00', 'scroll', 'S019', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (195, 190, '2024-03-05 08:20:00', 'scroll', 'S019', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (196, 190, '2024-03-05 08:25:00', 'scroll', 'S019', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (197, 190, '2024-03-05 08:40:00', 'app_close', 'S019', NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (201, 200, '2024-03-05 08:00:00', 'app_open', 'S020', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (202, 200, '2024-03-05 08:05:00', 'scroll', 'S020', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (203, 200, '2024-03-05 08:10:00', 'scroll', 'S020', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (204, 200, '2024-03-05 08:15:00', 'scroll', 'S020', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (205, 200, '2024-03-05 08:20:00', 'scroll', 'S020', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (206, 200, '2024-03-05 08:25:00', 'scroll', 'S020', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (207, 200, '2024-03-05 08:40:00', 'app_close', 'S020', NULL);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (201, 200, '2024-03-05 08:00:00', 'app_open', 'S020', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (202, 200, '2024-03-05 08:05:00', 'scroll', 'S020', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (203, 200, '2024-03-05 08:10:00', 'scroll', 'S020', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (204, 200, '2024-03-05 08:15:00', 'scroll', 'S020', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (205, 200, '2024-03-05 08:20:00', 'scroll', 'S020', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (206, 200, '2024-03-05 08:25:00', 'scroll', 'S020', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (207, 200, '2024-03-05 08:40:00', 'app_close', 'S020', NULL);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (211, 210, '2024-03-05 08:00:00', 'app_open', 'S021', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (212, 210, '2024-03-05 08:05:00', 'scroll', 'S021', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (213, 210, '2024-03-05 08:10:00', 'scroll', 'S021', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (214, 210, '2024-03-05 08:15:00', 'scroll', 'S021', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (215, 210, '2024-03-05 08:20:00', 'scroll', 'S021', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (216, 210, '2024-03-05 08:25:00', 'scroll', 'S021', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (217, 210, '2024-03-05 08:40:00', 'app_close', 'S021', NULL);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (211, 210, '2024-03-05 08:00:00', 'app_open', 'S021', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (212, 210, '2024-03-05 08:05:00', 'scroll', 'S021', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (213, 210, '2024-03-05 08:10:00', 'scroll', 'S021', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (214, 210, '2024-03-05 08:15:00', 'scroll', 'S021', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (215, 210, '2024-03-05 08:20:00', 'scroll', 'S021', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (216, 210, '2024-03-05 08:25:00', 'scroll', 'S021', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (217, 210, '2024-03-05 08:40:00', 'app_close', 'S021', NULL);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (221, 220, '2024-03-05 08:00:00', 'app_open', 'S022', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (222, 220, '2024-03-05 08:05:00', 'scroll', 'S022', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (223, 220, '2024-03-05 08:10:00', 'scroll', 'S022', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (224, 220, '2024-03-05 08:15:00', 'scroll', 'S022', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (225, 220, '2024-03-05 08:20:00', 'scroll', 'S022', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (226, 220, '2024-03-05 08:25:00', 'scroll', 'S022', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (227, 220, '2024-03-05 08:40:00', 'app_close', 'S022', NULL);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (221, 220, '2024-03-05 08:00:00', 'app_open', 'S022', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (222, 220, '2024-03-05 08:05:00', 'scroll', 'S022', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (223, 220, '2024-03-05 08:10:00', 'scroll', 'S022', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (224, 220, '2024-03-05 08:15:00', 'scroll', 'S022', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (225, 220, '2024-03-05 08:20:00', 'scroll', 'S022', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (226, 220, '2024-03-05 08:25:00', 'scroll', 'S022', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (227, 220, '2024-03-05 08:40:00', 'app_close', 'S022', NULL);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (231, 230, '2024-03-05 08:00:00', 'app_open', 'S023', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (232, 230, '2024-03-05 08:05:00', 'scroll', 'S023', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (233, 230, '2024-03-05 08:10:00', 'scroll', 'S023', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (234, 230, '2024-03-05 08:15:00', 'scroll', 'S023', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (235, 230, '2024-03-05 08:20:00', 'scroll', 'S023', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (236, 230, '2024-03-05 08:25:00', 'scroll', 'S023', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (237, 230, '2024-03-05 08:40:00', 'app_close', 'S023', NULL);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (231, 230, '2024-03-05 08:00:00', 'app_open', 'S023', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (232, 230, '2024-03-05 08:05:00', 'scroll', 'S023', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (233, 230, '2024-03-05 08:10:00', 'scroll', 'S023', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (234, 230, '2024-03-05 08:15:00', 'scroll', 'S023', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (235, 230, '2024-03-05 08:20:00', 'scroll', 'S023', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (236, 230, '2024-03-05 08:25:00', 'scroll', 'S023', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (237, 230, '2024-03-05 08:40:00', 'app_close', 'S023', NULL);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (241, 240, '2024-03-05 08:00:00', 'app_open', 'S024', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (242, 240, '2024-03-05 08:05:00', 'scroll', 'S024', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (243, 240, '2024-03-05 08:10:00', 'scroll', 'S024', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (244, 240, '2024-03-05 08:15:00', 'scroll', 'S024', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (245, 240, '2024-03-05 08:20:00', 'scroll', 'S024', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (246, 240, '2024-03-05 08:25:00', 'scroll', 'S024', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (247, 240, '2024-03-05 08:40:00', 'app_close', 'S024', NULL);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (241, 240, '2024-03-05 08:00:00', 'app_open', 'S024', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (242, 240, '2024-03-05 08:05:00', 'scroll', 'S024', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (243, 240, '2024-03-05 08:10:00', 'scroll', 'S024', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (244, 240, '2024-03-05 08:15:00', 'scroll', 'S024', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (245, 240, '2024-03-05 08:20:00', 'scroll', 'S024', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (246, 240, '2024-03-05 08:25:00', 'scroll', 'S024', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (247, 240, '2024-03-05 08:40:00', 'app_close', 'S024', NULL);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (251, 250, '2024-03-05 08:00:00', 'app_open', 'S025', NULL);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (252, 250, '2024-03-05 08:05:00', 'scroll', 'S025', 300);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (253, 250, '2024-03-05 08:10:00', 'scroll', 'S025', 400);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (254, 250, '2024-03-05 08:15:00', 'scroll', 'S025', 500);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (255, 250, '2024-03-05 08:20:00', 'scroll', 'S025', 600);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (256, 250, '2024-03-05 08:25:00', 'scroll', 'S025', 700);
INSERT INTO app_events (event_id, user_id, event_timestamp, event_type, session_id, event_value) VALUES (257, 250, '2024-03-05 08:40:00', 'app_close', 'S025', NULL);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (251, 250, '2024-03-05 08:00:00', 'app_open', 'S025', NULL);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (252, 250, '2024-03-05 08:05:00', 'scroll', 'S025', 300);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (253, 250, '2024-03-05 08:10:00', 'scroll', 'S025', 400);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (254, 250, '2024-03-05 08:15:00', 'scroll', 'S025', 500);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (255, 250, '2024-03-05 08:20:00', 'scroll', 'S025', 600);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (256, 250, '2024-03-05 08:25:00', 'scroll', 'S025', 700);
INSERT INTO [app_events] ([event_id], [user_id], [event_timestamp], [event_type], [session_id], [event_value]) VALUES (257, 250, '2024-03-05 08:40:00', 'app_close', 'S025', NULL);
```
