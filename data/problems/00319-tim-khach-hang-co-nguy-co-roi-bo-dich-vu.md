---
title: "Tìm khách hàng có nguy cơ rời bỏ dịch vụ"
slug: "tim-khach-hang-co-nguy-co-roi-bo-dich-vu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "CASE WHEN", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `subscription_events`

| Column Name | Type |
| :--- | :--- |
| event_id | int |
| user_id | int |
| event_date | date |
| event_type | varchar |
| plan_name | varchar |
| monthly_amount | decimal |

`event_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
`event_type` có thể là `'start'`, `'upgrade'`, `'downgrade'`, hoặc `'cancel'`.  
`plan_name` có thể là `'basic'`, `'standard'`, `'premium'`, hoặc `NULL` (khi `event_type` là `'cancel'`).  
`monthly_amount` là số tiền thuê bao hàng tháng sau sự kiện đó (bằng 0 nếu là `'cancel'`).

Viết một giải pháp SQL để tìm các **khách hàng có nguy cơ rời bỏ dịch vụ (churn risk customers)** thỏa mãn ĐỒNG THỜI các điều kiện:
- Hiện tại đang có gói thuê bao hoạt động (sự kiện gần nhất của họ **không phải là** `'cancel'`).
- Đã từng thực hiện **ít nhất một lần hạ cấp gói** (`downgrade`) trong lịch sử.
- Doanh thu từ gói cước hiện tại (`current_monthly_amount`) **nhỏ hơn 50%** so với mức doanh thu cao nhất từng đạt được trong lịch sử (`max_monthly_amount`).
- Đã sử dụng dịch vụ trong khoảng thời gian **ít nhất 60 ngày** (tính từ sự kiện đầu tiên đến sự kiện gần nhất).

Trả về bảng kết quả gồm `user_id`, `current_plan`, `current_monthly_amount`, `max_monthly_amount`, `days_as_subscriber` sắp xếp theo `days_as_subscriber` giảm dần, sau đó theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ranked AS (
    SELECT 
        s.*,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_date DESC, event_id DESC) AS rn_last,
        MAX(monthly_amount) OVER (PARTITION BY user_id) AS max_amount,
        MIN(event_date) OVER (PARTITION BY user_id) AS first_date,
        MAX(event_date) OVER (PARTITION BY user_id) AS last_date,
        SUM(CASE WHEN event_type = 'downgrade' THEN 1 ELSE 0 END) OVER (PARTITION BY user_id) AS downgrade_cnt
    FROM subscription_events s
)
SELECT 
    user_id,
    plan_name AS current_plan,
    monthly_amount AS current_monthly_amount,
    max_amount AS max_monthly_amount,
    DATEDIFF(last_date, first_date) AS days_as_subscriber
FROM ranked
WHERE rn_last = 1
  AND event_type != 'cancel'
  AND downgrade_cnt >= 1
  AND monthly_amount < (max_amount * 0.50)
  AND DATEDIFF(last_date, first_date) >= 60
ORDER BY days_as_subscriber DESC, user_id ASC;
```

```sql:solution:mssql
WITH ranked AS (
    SELECT 
        s.event_id,
        s.user_id,
        s.event_date,
        s.event_type,
        s.plan_name,
        s.monthly_amount,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_date DESC, event_id DESC) AS rn_last,
        MAX(monthly_amount) OVER (PARTITION BY user_id) AS max_amount,
        MIN(event_date) OVER (PARTITION BY user_id) AS first_date,
        MAX(event_date) OVER (PARTITION BY user_id) AS last_date,
        SUM(CASE WHEN event_type = 'downgrade' THEN 1 ELSE 0 END) OVER (PARTITION BY user_id) AS downgrade_cnt
    FROM subscription_events s
)
SELECT 
    user_id,
    plan_name AS current_plan,
    monthly_amount AS current_monthly_amount,
    max_amount AS max_monthly_amount,
    DATEDIFF(day, first_date, last_date) AS days_as_subscriber
FROM ranked
WHERE rn_last = 1
  AND event_type != 'cancel'
  AND downgrade_cnt >= 1
  AND monthly_amount < (max_amount * 0.50)
  AND DATEDIFF(day, first_date, last_date) >= 60
ORDER BY days_as_subscriber DESC, user_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS subscription_events (
    event_id INT,
    user_id INT,
    event_date DATE,
    event_type VARCHAR(20),
    plan_name VARCHAR(20),
    monthly_amount DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'subscription_events')
CREATE TABLE [subscription_events] (
    [event_id] INT,
    [user_id] INT,
    [event_date] DATE,
    [event_type] VARCHAR(20),
    [plan_name] VARCHAR(20),
    [monthly_amount] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1, 501, '2024-01-01', 'start', 'premium', 29.99);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2, 501, '2024-02-15', 'downgrade', 'standard', 19.99);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (3, 501, '2024-03-20', 'downgrade', 'basic', 9.99);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (4, 502, '2024-01-10', 'start', 'standard', 19.99);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (5, 502, '2024-02-10', 'cancel', NULL, 0.00);
```

```testcase:001-sample:sample:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1, 501, '2024-01-01', 'start', 'premium', 29.99);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2, 501, '2024-02-15', 'downgrade', 'standard', 19.99);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (3, 501, '2024-03-20', 'downgrade', 'basic', 9.99);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (4, 502, '2024-01-10', 'start', 'standard', 19.99);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (5, 502, '2024-02-10', 'cancel', NULL, 0.00);
```

```testcase:002-sample:sample:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (10, 601, '2024-01-01', 'start', 'premium', 100.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (11, 601, '2024-03-15', 'downgrade', 'basic', 40.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (10, 601, '2024-01-01', 'start', 'premium', 100.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (11, 601, '2024-03-15', 'downgrade', 'basic', 40.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (401, 400, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (402, 400, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (401, 400, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (402, 400, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (501, 500, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (502, 500, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (501, 500, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (502, 500, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (601, 600, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (602, 600, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (601, 600, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (602, 600, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (701, 700, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (702, 700, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (701, 700, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (702, 700, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (801, 800, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (802, 800, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (801, 800, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (802, 800, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (901, 900, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (902, 900, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (901, 900, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (902, 900, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1001, 1000, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1002, 1000, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1001, 1000, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1002, 1000, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1101, 1100, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1102, 1100, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1101, 1100, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1102, 1100, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1201, 1200, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1202, 1200, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1201, 1200, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1202, 1200, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1301, 1300, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1302, 1300, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1301, 1300, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1302, 1300, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1401, 1400, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1402, 1400, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1401, 1400, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1402, 1400, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1501, 1500, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1502, 1500, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1501, 1500, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1502, 1500, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1601, 1600, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1602, 1600, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1601, 1600, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1602, 1600, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1701, 1700, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1702, 1700, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1701, 1700, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1702, 1700, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1801, 1800, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1802, 1800, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1801, 1800, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1802, 1800, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1901, 1900, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (1902, 1900, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1901, 1900, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (1902, 1900, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2001, 2000, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2002, 2000, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2001, 2000, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2002, 2000, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2101, 2100, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2102, 2100, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2101, 2100, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2102, 2100, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2201, 2200, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2202, 2200, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2201, 2200, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2202, 2200, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2301, 2300, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2302, 2300, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2301, 2300, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2302, 2300, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2401, 2400, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2402, 2400, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2401, 2400, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2402, 2400, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2501, 2500, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO subscription_events (event_id, user_id, event_date, event_type, plan_name, monthly_amount) VALUES (2502, 2500, '2024-03-10', 'downgrade', 'basic', 20.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2501, 2500, '2024-01-01', 'start', 'premium', 50.00);
INSERT INTO [subscription_events] ([event_id], [user_id], [event_date], [event_type], [plan_name], [monthly_amount]) VALUES (2502, 2500, '2024-03-10', 'downgrade', 'basic', 20.00);
```
