---
title: "Phân tích số chỗ đã đặt và danh sách chờ của chuyến bay"
slug: "phan-tich-so-cho-da-dat-va-danh-sach-cho-cua-chuyen-bay"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Flights`

| Column Name | Type |
| :--- | :--- |
| flight_id | int |
| capacity | int |

`flight_id` là cột chứa các giá trị duy nhất của bảng này.  
Mỗi dòng của bảng chứa mã chuyến bay (`flight_id`) và sức chứa tối đa của chuyến bay đó (`capacity`).

Bảng: `Passengers`

| Column Name | Type |
| :--- | :--- |
| passenger_id | int |
| flight_id | int |

`passenger_id` là cột chứa các giá trị duy nhất của bảng này.  
Mỗi dòng chứa mã hành khách (`passenger_id`) và mã chuyến bay mà họ đăng ký (`flight_id`).

Hành khách đặt vé trước cho chuyến bay. Nếu một hành khách đặt vé và chuyến bay vẫn còn chỗ trống, vé của họ sẽ được **xác nhận** (được tính vào `booked_cnt`). Nếu chuyến bay đã hết chỗ (đạt đủ sức chứa `capacity`), hành khách sẽ nằm trong **danh sách chờ** (`waitlist_cnt`).

Viết một giải pháp SQL để báo cáo số lượng hành khách đã đặt chỗ thành công (`booked_cnt`) và số lượng hành khách nằm trong danh sách chờ (`waitlist_cnt`) cho mỗi chuyến bay.

Trả về bảng kết quả được sắp xếp theo `flight_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Flights`:

| flight_id | capacity |
| :--- | :--- |
| 1 | 2 |
| 2 | 2 |
| 3 | 1 |

Bảng `Passengers`:

| passenger_id | flight_id |
| :--- | :--- |
| 101 | 1 |
| 102 | 1 |
| 103 | 1 |
| 104 | 2 |
| 105 | 2 |
| 106 | 3 |
| 107 | 3 |

#### Kết quả đầu ra (Output):

| flight_id | booked_cnt | waitlist_cnt |
| :--- | :--- | :--- |
| 1 | 2 | 1 |
| 2 | 2 | 0 |
| 3 | 1 | 1 |

#### Giải thích:

- Chuyến bay 1 có sức chứa 2 người. Có 3 hành khách đặt vé, nên chỉ có 2 người có chỗ (`booked_cnt = 2`) và 1 người vào danh sách chờ (`waitlist_cnt = 1`).
- Chuyến bay 2 có sức chứa 2 người, và đúng 2 người đặt vé, nên `booked_cnt = 2` và `waitlist_cnt = 0`.
- Chuyến bay 3 có sức chứa 1 người, có 2 người đặt vé, nên `booked_cnt = 1` và `waitlist_cnt = 1`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    f.flight_id,
    CASE
        WHEN COUNT(p.passenger_id) > f.capacity THEN f.capacity
        ELSE COUNT(p.passenger_id)
    END AS booked_cnt,
    CASE
        WHEN COUNT(p.passenger_id) > f.capacity THEN COUNT(p.passenger_id) - f.capacity
        ELSE 0
    END AS waitlist_cnt
FROM Flights f
LEFT JOIN Passengers p ON f.flight_id = p.flight_id
GROUP BY f.flight_id, f.capacity
ORDER BY f.flight_id ASC;
```

```sql:solution:mssql
SELECT
    f.[flight_id],
    CASE
        WHEN COUNT(p.[passenger_id]) > f.[capacity] THEN f.[capacity]
        ELSE COUNT(p.[passenger_id])
    END AS booked_cnt,
    CASE
        WHEN COUNT(p.[passenger_id]) > f.[capacity] THEN COUNT(p.[passenger_id]) - f.[capacity]
        ELSE 0
    END AS waitlist_cnt
FROM [Flights] f
LEFT JOIN [Passengers] p ON f.[flight_id] = p.[flight_id]
GROUP BY f.[flight_id], f.[capacity]
ORDER BY f.[flight_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Flights (
    flight_id INT,
    capacity INT
);

CREATE TABLE IF NOT EXISTS Passengers (
    passenger_id INT,
    flight_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Flights')
CREATE TABLE [Flights] (
    [flight_id] INT,
    [capacity] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Passengers')
CREATE TABLE [Passengers] (
    [passenger_id] INT,
    [flight_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (101, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (102, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (103, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (104, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (105, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (106, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (107, 3);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (101, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (102, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (103, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (104, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (105, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (106, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (107, 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 10);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 10);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 1);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 5);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 5);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 0);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (101, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (102, 1);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 0);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (101, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (102, 1);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (20, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (30, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (20, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (30, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (20, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (30, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (20, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (30, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (20, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (30, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (40, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (50, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (20, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (30, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (40, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (50, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 0);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 5);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (101, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (102, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (103, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (104, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (105, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (106, 4);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 0);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 5);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (101, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (102, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (103, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (104, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (105, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (106, 4);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1000001, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (1000002, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (999901, 1000001);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (999902, 1000001);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (999903, 1000001);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (999904, 1000002);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1000001, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1000002, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (999901, 1000001);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (999902, 1000001);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (999903, 1000001);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (999904, 1000002);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 10);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 10);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 10);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 10);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 10);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 10);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 10);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 10);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 10);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 10);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 4);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (101, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (201, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (202, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (301, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (302, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (303, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (401, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (402, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (403, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (404, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (501, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (502, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (503, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (504, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (505, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 4);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (101, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (201, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (202, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (301, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (302, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (303, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (401, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (402, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (403, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (404, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (501, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (502, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (503, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (504, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (505, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1000);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1000);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (6, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (7, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (8, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (9, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (6, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (7, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (8, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (9, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (3, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (101, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (101, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (6, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (6, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (7, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (8, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (9, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 6);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (11, 6);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (12, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (6, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (6, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (7, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (8, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (9, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 6);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (11, 6);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (12, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (6, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (7, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (8, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (9, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (10, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (20, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (30, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (40, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (50, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (6, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (7, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (8, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (9, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (10, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (20, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (30, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (40, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (50, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 5);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 5);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (6, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (7, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 5);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 5);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (6, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (7, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (6, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (7, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (8, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (9, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (6, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (7, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (8, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (9, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (10, 5);
INSERT INTO Flights (flight_id, capacity) VALUES (20, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 20);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 20);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 20);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 20);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 20);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (10, 5);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (20, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 20);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 20);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 20);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 20);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 20);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 0);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 0);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 0);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 0);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (100, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (50, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (10, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (2, 50);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (3, 50);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (4, 100);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (5, 100);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (6, 100);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (7, 100);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (100, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (50, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (10, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (2, 50);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (3, 50);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (4, 100);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (5, 100);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (6, 100);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (7, 100);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 4);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (10, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (11, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (12, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (13, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (14, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (15, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (16, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (17, 4);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 4);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (10, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (11, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (12, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (13, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (14, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (15, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (16, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (17, 4);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 4);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (6, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (7, 4);
INSERT INTO Flights (flight_id, capacity) VALUES (8, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (9, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (10, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (11, 4);
INSERT INTO Flights (flight_id, capacity) VALUES (12, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (13, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (14, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (15, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (101, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (102, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (103, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (104, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (105, 6);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (106, 7);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (107, 8);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (108, 9);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (109, 10);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (110, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (111, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (112, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (113, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (114, 5);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (115, 6);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (116, 7);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (117, 8);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (118, 9);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (119, 10);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (120, 1);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (121, 2);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (122, 3);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (123, 4);
INSERT INTO Passengers (passenger_id, flight_id) VALUES (124, 5);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 4);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (6, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (7, 4);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (8, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (9, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (10, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (11, 4);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (12, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (13, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (14, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (15, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (101, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (102, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (103, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (104, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (105, 6);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (106, 7);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (107, 8);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (108, 9);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (109, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (110, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (111, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (112, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (113, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (114, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (115, 6);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (116, 7);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (117, 8);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (118, 9);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (119, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (120, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (121, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (122, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (123, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id]) VALUES (124, 5);
```
