---
title: "Chuyến đi và người dùng"
slug: "chuyen-di-va-nguoi-dung"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "CONDITIONAL"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Trips`

| Column Name | Type |
| :--- | :--- |
| id | int |
| client_id | int |
| driver_id | int |
| city_id | int |
| status | varchar |
| request_at | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`client_id` và `driver_id` là khóa ngoại tham chiếu đến `users_id` trong bảng `Users`.  
`status` có các giá trị: `'completed'`, `'cancelled_by_driver'`, `'cancelled_by_client'`.

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| users_id | int |
| banned | varchar |
| role | varchar |

`users_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`banned` có các giá trị `'Yes'` hoặc `'No'`.  
`role` có các giá trị `'client'`, `'driver'`, `'partner'`.

Tỷ lệ hủy chuyến (**cancellation rate**) được tính bằng số chuyến đi bị hủy (bởi hành khách hoặc tài xế) giữa các người dùng không bị cấm (**cả hành khách lẫn tài xế đều không bị cấm `banned = 'No'`**), chia cho tổng số chuyến đi của những người dùng không bị cấm trong ngày đó.

Viết câu lệnh SQL để tìm tỷ lệ hủy chuyến của các yêu cầu có cả hành khách và tài xế không bị cấm trong mỗi ngày từ ngày `"2013-10-01"` đến `"2013-10-03"`. Làm tròn `Cancellation Rate` đến **hai chữ số thập phân**.

Trả về bảng kết quả gồm cột `Day` và cột `Cancellation Rate` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Trips`:

| id | client_id | driver_id | city_id | status | request_at |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 10 | 1 | completed | 2013-10-01 |
| 2 | 2 | 11 | 1 | cancelled_by_driver | 2013-10-01 |
| 3 | 3 | 12 | 6 | completed | 2013-10-01 |
| 4 | 4 | 13 | 6 | cancelled_by_client | 2013-10-01 |
| 5 | 1 | 10 | 1 | completed | 2013-10-02 |
| 6 | 2 | 11 | 6 | completed | 2013-10-02 |
| 7 | 3 | 12 | 6 | completed | 2013-10-02 |
| 8 | 2 | 12 | 12 | completed | 2013-10-03 |
| 9 | 3 | 10 | 12 | completed | 2013-10-03 |
| 10 | 4 | 13 | 12 | cancelled_by_driver | 2013-10-03 |

Bảng `Users`:

| users_id | banned | role |
| :--- | :--- | :--- |
| 1 | No | client |
| 2 | Yes | client |
| 3 | No | client |
| 4 | No | client |
| 10 | No | driver |
| 11 | No | driver |
| 12 | No | driver |
| 13 | No | driver |

#### Kết quả đầu ra (Output):

| Day | Cancellation Rate |
| :--- | :--- |
| 2013-10-01 | 0.33 |
| 2013-10-02 | 0.00 |
| 2013-10-03 | 0.50 |

#### Giải thích:

- Ngày 2013-10-01: Có 4 yêu cầu, trong đó chuyến 2 có client 2 bị cấm nên bị loại. Còn lại 3 yêu cầu (chuyến 1, 3, 4), trong đó chuyến 4 bị hủy -> Tỷ lệ = 1/3 = 0.33.
- Ngày 2013-10-02: Có 3 yêu cầu, chuyến 6 bị loại do client 2 bị cấm. Còn lại 2 yêu cầu (1, 3) đều hoàn thành -> Tỷ lệ = 0/2 = 0.00.
- Ngày 2013-10-03: Có 3 yêu cầu, chuyến 8 bị loại do client 2 bị cấm. Còn lại 2 yêu cầu (9, 10), trong đó chuyến 10 bị hủy -> Tỷ lệ = 1/2 = 0.50.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    t.request_at AS Day,
    ROUND(SUM(CASE WHEN t.status != 'completed' THEN 1 ELSE 0 END) / COUNT(*), 2) AS 'Cancellation Rate'
FROM Trips t
JOIN Users c ON t.client_id = c.users_id AND c.banned = 'No'
JOIN Users d ON t.driver_id = d.users_id AND d.banned = 'No'
WHERE t.request_at BETWEEN '2013-10-01' AND '2013-10-03'
GROUP BY t.request_at;
```

```sql:solution:mssql
SELECT
    t.[request_at] AS [Day],
    CAST(ROUND(1.0 * SUM(CASE WHEN t.[status] != 'completed' THEN 1 ELSE 0 END) / COUNT(*), 2) AS DECIMAL(3, 2)) AS [Cancellation Rate]
FROM [Trips] t
JOIN [Users] c ON t.[client_id] = c.[users_id] AND c.[banned] = 'No'
JOIN [Users] d ON t.[driver_id] = d.[users_id] AND d.[banned] = 'No'
WHERE t.[request_at] BETWEEN '2013-10-01' AND '2013-10-03'
GROUP BY t.[request_at];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Trips (id INT, client_id INT, driver_id INT, city_id INT, status VARCHAR(50), request_at VARCHAR(50));
CREATE TABLE IF NOT EXISTS Users (users_id INT, banned VARCHAR(50), role VARCHAR(50));
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Trips')
CREATE TABLE [Trips] (
    [id] INT,
    [client_id] INT,
    [driver_id] INT,
    [city_id] INT,
    [status] VARCHAR(50),
    [request_at] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [users_id] INT,
    [banned] VARCHAR(50),
    [role] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 12, 6, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 4, 13, 6, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 1, 10, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 2, 11, 6, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 3, 12, 6, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 2, 12, 12, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 10, 12, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 4, 13, 12, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (4, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (13, 'No', 'driver');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 12, 6, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 4, 13, 6, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 1, 10, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 2, 11, 6, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 3, 12, 6, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 2, 12, 12, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 10, 12, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 4, 13, 12, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (4, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (13, 'No', 'driver');
```

```testcase:002-sample:sample:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 1, 10, 1, 'completed', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 1, 10, 1, 'completed', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
```

```testcase:003-sample:sample:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 1, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 1, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'Yes', 'driver');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'Yes', 'driver');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 11, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 12, 1, 'completed', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 11, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 10, 1, 'completed', '2013-09-30');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 10, 1, 'completed', '2013-09-30');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 2, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 3, 12, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 3, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 2, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 3, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 2, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 3, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 3, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 2, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 3, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 2, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 12, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 3, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 1, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 2, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 3, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 3, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (21, 2, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (22, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (23, 2, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (24, 3, 10, 1, 'completed', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 2, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 12, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 3, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 1, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 2, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 3, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 3, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (21, 2, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (22, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (23, 2, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (24, 3, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 1, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 2, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 3, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (21, 2, 11, 1, 'completed', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'Yes', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'Yes', 'driver');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 1, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 2, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 3, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (21, 2, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'Yes', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'Yes', 'driver');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 3, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 1, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 1, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 3, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 2, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 1, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 2, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 1, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 2, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 3, 12, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 3, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 3, 10, 1, 'completed', '2013-10-04');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 3, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 1, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 1, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 3, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 2, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 1, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 2, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 1, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 2, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 3, 12, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 3, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 3, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 3, 12, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 2, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 1, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 3, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 3, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 2, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 3, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 2, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 3, 12, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 2, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 1, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 3, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 3, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 2, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 3, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 2, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 1, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 2, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 1, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 1, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 1, 10, 1, 'completed', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'Yes', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 1, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 2, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 1, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 1, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 1, 10, 1, 'completed', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'Yes', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 3, 10, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 3, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 2, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 2, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'Yes', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'Yes', 'driver');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 3, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 3, 10, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 3, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 1, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 2, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 2, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'Yes', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'Yes', 'driver');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 3, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 1, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 2, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 2, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 1, 12, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 2, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 1, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 1, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 3, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 3, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (21, 1, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (22, 1, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'Yes', 'driver');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 3, 11, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 1, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 2, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 2, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 1, 12, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 2, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 1, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 1, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 3, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 3, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (21, 1, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (22, 1, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'Yes', 'driver');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 3, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 1, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 2, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 3, 12, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'Yes', 'driver');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 3, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 1, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 2, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 3, 12, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'Yes', 'driver');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 2, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 3, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 1, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'Yes', 'driver');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 2, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 3, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 1, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 1, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'Yes', 'driver');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 3, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 3, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 3, 12, 1, 'completed', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 3, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 3, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 1, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 3, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 2, 10, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 2, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 2, 12, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 3, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 2, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 2, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 1, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 3, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 2, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 2, 10, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 2, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 3, 12, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 11, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 2, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 3, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 2, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 2, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 1, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 3, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 2, 11, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 1, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 3, 11, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 2, 12, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (21, 2, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'Yes', 'driver');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 2, 10, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 2, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 2, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 1, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 11, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 1, 10, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 2, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 3, 11, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 3, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 1, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 2, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 2, 12, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (21, 2, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'Yes', 'driver');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 1, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 1, 11, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 2, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 10, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 2, 12, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 3, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 1, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 3, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 1, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 3, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (21, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (22, 1, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'Yes', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 12, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 1, 12, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 3, 10, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 1, 11, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 2, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 10, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 2, 12, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 2, 12, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 1, 11, 1, 'completed', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 3, 12, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 1, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 1, 10, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 3, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 1, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 3, 12, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (21, 3, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (22, 1, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'Yes', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (1, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (2, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (3, 2, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (4, 2, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (5, 3, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (6, 3, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (7, 1, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (8, 3, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (9, 3, 11, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (10, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (11, 1, 11, 1, 'completed', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (12, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (13, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (14, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (15, 2, 11, 1, 'completed', '2013-10-03');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (16, 2, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (17, 2, 12, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (18, 2, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (19, 2, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (20, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO Trips (id, client_id, driver_id, city_id, status, request_at) VALUES (21, 3, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO Users (users_id, banned, role) VALUES (1, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (2, 'Yes', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (3, 'No', 'client');
INSERT INTO Users (users_id, banned, role) VALUES (10, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (11, 'No', 'driver');
INSERT INTO Users (users_id, banned, role) VALUES (12, 'No', 'driver');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (1, 1, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (2, 2, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (3, 2, 11, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (4, 2, 10, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (5, 3, 12, 1, 'cancelled_by_client', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (6, 3, 12, 1, 'cancelled_by_driver', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (7, 1, 11, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (8, 3, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (9, 3, 11, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (10, 1, 10, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (11, 1, 11, 1, 'completed', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (12, 1, 10, 1, 'cancelled_by_driver', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (13, 3, 11, 1, 'cancelled_by_client', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (14, 2, 10, 1, 'cancelled_by_client', '2013-10-02');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (15, 2, 11, 1, 'completed', '2013-10-03');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (16, 2, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (17, 2, 12, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (18, 2, 10, 1, 'cancelled_by_driver', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (19, 2, 12, 1, 'cancelled_by_driver', '2013-10-01');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (20, 3, 11, 1, 'completed', '2013-10-04');
INSERT INTO [Trips] ([id], [client_id], [driver_id], [city_id], [status], [request_at]) VALUES (21, 3, 10, 1, 'cancelled_by_client', '2013-10-03');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (1, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (2, 'Yes', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (3, 'No', 'client');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (10, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (11, 'No', 'driver');
INSERT INTO [Users] ([users_id], [banned], [role]) VALUES (12, 'No', 'driver');
```
