---
title: "Số lần tài xế làm hành khách"
slug: "so-lan-tai-xe-lam-hanh-khach"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["LEFT JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Rides`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| driver_id | int |
| passenger_id | int |

`ride_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã chuyến đi `ride_id`, mã tài xế lái xe `driver_id` và mã hành khách trên chuyến xe `passenger_id`.  
Tài xế và hành khách không bao giờ là cùng một người trong một chuyến đi (tức là `driver_id != passenger_id`).

Viết một giải pháp SQL để báo cáo số lần mà **mỗi tài xế** (`driver_id`) từng đóng vai trò là hành khách (`passenger_id`).  
Nếu một tài xế chưa từng làm hành khách trong bất kỳ chuyến đi nào, số lần là `0`.  
Bảng kết quả phải bao gồm tất cả các tài xế xuất hiện trong bảng `Rides`.

Trả về bảng kết quả gồm hai cột `driver_id` và `cnt` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Rides`:

| ride_id | driver_id | passenger_id |
| :--- | :--- | :--- |
| 1 | 7 | 1 |
| 2 | 7 | 2 |
| 3 | 11 | 1 |
| 4 | 11 | 7 |
| 5 | 11 | 7 |
| 6 | 11 | 3 |

#### Kết quả đầu ra (Output):

| driver_id | cnt |
| :--- | :--- |
| 7 | 2 |
| 11 | 0 |

#### Giải thích:

- Các tài xế xuất hiện trong bảng là 7 và 11.
- Tài xế 7: Xuất hiện trong cột `passenger_id` ở các chuyến đi có mã 4 và 5 (tổng cộng 2 lần làm hành khách). Do đó `cnt = 2`.
- Tài xế 11: Không xuất hiện lần nào trong cột `passenger_id`. Do đó `cnt = 0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Drivers AS (
    SELECT DISTINCT driver_id FROM Rides
)
SELECT
    d.driver_id,
    COUNT(r.ride_id) AS cnt
FROM Drivers d
LEFT JOIN Rides r ON d.driver_id = r.passenger_id
GROUP BY d.driver_id;
```

```sql:solution:mssql
WITH Drivers AS (
    SELECT DISTINCT [driver_id] FROM [Rides]
)
SELECT
    d.[driver_id],
    COUNT(r.[ride_id]) AS cnt
FROM Drivers d
LEFT JOIN [Rides] r ON d.[driver_id] = r.[passenger_id]
GROUP BY d.[driver_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Rides (
    ride_id INT,
    driver_id INT,
    passenger_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Rides')
CREATE TABLE [Rides] (
    [ride_id] INT,
    [driver_id] INT,
    [passenger_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 7, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 7, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 11, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 11, 7);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 11, 7);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (6, 11, 3);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 7, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 7, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 11, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 11, 7);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 11, 7);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (6, 11, 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 2, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 2, 1);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 10, 20);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 10, 20);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 2, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 1, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 2, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 1, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 5, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 5, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 5, 3);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 5, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 5, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 5, 3);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 100);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 1, 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 100);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 1, 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 2, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 3, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 2, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 3, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 10, 99);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 20, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 20, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 30, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 40, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (6, 50, 10);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 10, 99);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 20, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 20, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 30, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 40, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (6, 50, 10);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1000000, 999999, 888888);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1000001, 888888, 999999);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1000000, 999999, 888888);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1000001, 888888, 999999);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 2, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 3, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 4, 10);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 2, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 3, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 4, 10);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 30, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 10, 20);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (8, 20, 30);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 30, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 10, 20);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (8, 20, 30);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 1, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 1, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 2, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 3, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 1, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 1, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 2, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 3, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 0, 99);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 1, 99);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 2, 99);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 3, 99);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 4, 99);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (6, 99, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (7, 99, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (8, 99, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (9, 99, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (10, 99, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (11, 99, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (12, 99, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (13, 99, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (14, 99, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (15, 99, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 0, 99);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 1, 99);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 2, 99);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 3, 99);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 4, 99);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (6, 99, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (7, 99, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (8, 99, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (9, 99, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (10, 99, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (11, 99, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (12, 99, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (13, 99, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (14, 99, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (15, 99, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 100, 200);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 200, 300);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 100, 200);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 200, 300);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (999, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (999, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 77, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 77, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 77, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 77, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 77, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 77, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 77, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 77, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 77, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 77, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 88, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 1, 88);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 2, 88);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 3, 88);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 4, 88);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 88, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 1, 88);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 2, 88);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 3, 88);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 4, 88);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 2, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 2, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 10, 50);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 50, 100);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 100, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 10, 50);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 50, 100);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 100, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 2, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 3, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 4, 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 2, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 3, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 4, 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 1, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 2, 99);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 1, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 2, 99);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, 0, 1);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, 0, 2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (3, 0, 3);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (4, 0, 4);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (5, 1, 0);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (6, 2, 0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, 0, 1);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, 0, 2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (3, 0, 3);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (4, 0, 4);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (5, 1, 0);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (6, 2, 0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (1, -1, -2);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (2, -2, -1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (1, -1, -2);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (2, -2, -1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (101, 10, 20);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (102, 10, 30);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (103, 20, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (104, 20, 40);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (105, 30, 10);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (106, 30, 20);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (107, 40, 50);
INSERT INTO Rides (ride_id, driver_id, passenger_id) VALUES (108, 50, 10);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (101, 10, 20);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (102, 10, 30);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (103, 20, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (104, 20, 40);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (105, 30, 10);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (106, 30, 20);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (107, 40, 50);
INSERT INTO [Rides] ([ride_id], [driver_id], [passenger_id]) VALUES (108, 50, 10);
```
