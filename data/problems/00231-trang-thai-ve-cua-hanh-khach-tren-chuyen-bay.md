---
title: "Trạng thái vé của hành khách trên chuyến bay"
slug: "trang-thai-ve-cua-hanh-khach-tren-chuyen-bay"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "CASE WHEN"]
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
| booking_time | datetime |

`passenger_id` là cột chứa các giá trị duy nhất của bảng này.  
Cột `booking_time` chứa các giá trị duy nhất.  
Mỗi dòng chứa mã hành khách (`passenger_id`), mã chuyến bay (`flight_id`) và thời điểm đặt vé (`booking_time`).

Hành khách đặt vé cho chuyến bay trước thời gian khởi hành. Nếu hành khách đặt vé và chuyến bay vẫn còn chỗ trống tính theo thứ tự thời gian đặt vé (`booking_time`), vé của họ sẽ được **xác nhận** (`Confirmed`). Ngược lại, nếu chuyến bay đã hết chỗ (số người đặt trước đó đã đủ `capacity`), hành khách sẽ rơi vào **danh sách chờ** (`Waitlist`).

Viết một giải pháp SQL để xác định trạng thái vé hiện tại (`Status`) của từng hành khách.

Trả về bảng kết quả gồm `passenger_id` và `Status`, được sắp xếp theo `passenger_id` theo **thứ tự tăng dần**.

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

| passenger_id | flight_id | booking_time |
| :--- | :--- | :--- |
| 101 | 1 | 2023-07-10 16:30:00 |
| 102 | 1 | 2023-07-10 17:45:00 |
| 103 | 1 | 2023-07-10 12:00:00 |
| 104 | 2 | 2023-07-05 13:23:00 |
| 105 | 2 | 2023-07-05 09:00:00 |
| 106 | 3 | 2023-07-08 11:10:00 |
| 107 | 3 | 2023-07-08 09:10:00 |

#### Kết quả đầu ra (Output):

| passenger_id | Status |
| :--- | :--- |
| 101 | Confirmed |
| 102 | Waitlist |
| 103 | Confirmed |
| 104 | Confirmed |
| 105 | Confirmed |
| 106 | Waitlist |
| 107 | Confirmed |

#### Giải thích:

- Chuyến bay 1 có sức chứa 2 người: Hành khách 103 đặt lúc 12:00:00 (thứ 1 -> Confirmed), hành khách 101 đặt lúc 16:30:00 (thứ 2 -> Confirmed), hành khách 102 đặt lúc 17:45:00 (thứ 3 -> Waitlist).
- Chuyến bay 2 có sức chứa 2 người: Hành khách 105 đặt lúc 09:00:00 và 104 đặt lúc 13:23:00 đều được Confirmed.
- Chuyến bay 3 có sức chứa 1 người: Hành khách 107 đặt lúc 09:10:00 được Confirmed, hành khách 106 đặt lúc 11:10:00 bị Waitlist.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p.passenger_id,
    CASE
        WHEN ROW_NUMBER() OVER (
            PARTITION BY p.flight_id
            ORDER BY p.booking_time ASC
        ) <= f.capacity THEN 'Confirmed'
        ELSE 'Waitlist'
    END AS Status
FROM Passengers p
JOIN Flights f ON p.flight_id = f.flight_id
ORDER BY p.passenger_id ASC;
```

```sql:solution:mssql
SELECT
    p.[passenger_id],
    CASE
        WHEN ROW_NUMBER() OVER (
            PARTITION BY p.[flight_id]
            ORDER BY p.[booking_time] ASC
        ) <= f.[capacity] THEN 'Confirmed'
        ELSE 'Waitlist'
    END AS [Status]
FROM [Passengers] p
JOIN [Flights] f ON p.[flight_id] = f.[flight_id]
ORDER BY p.[passenger_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Flights (
    flight_id INT,
    capacity INT
);

CREATE TABLE IF NOT EXISTS Passengers (
    passenger_id INT,
    flight_id INT,
    booking_time DATETIME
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
    [flight_id] INT,
    [booking_time] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (101, 1, '2023-07-10 16:30:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (102, 1, '2023-07-10 17:45:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (103, 1, '2023-07-10 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (104, 2, '2023-07-05 13:23:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (105, 2, '2023-07-05 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (106, 3, '2023-07-08 11:10:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (107, 3, '2023-07-08 09:10:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (101, 1, '2023-07-10 16:30:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (102, 1, '2023-07-10 17:45:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (103, 1, '2023-07-10 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (104, 2, '2023-07-05 13:23:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (105, 2, '2023-07-05 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (106, 3, '2023-07-08 11:10:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (107, 3, '2023-07-08 09:10:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-01-01 11:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-01-01 11:00:00');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 0);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-02-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-02-01 11:00:00');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 0);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-02-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-02-01 11:00:00');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 100);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-03-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-03-01 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2023-03-01 12:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 100);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-03-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-03-01 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2023-03-01 12:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 3);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-04-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-04-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2023-04-01 10:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-04-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-04-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2023-04-01 10:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (10, 1, '2023-05-01 09:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (10, 1, '2023-05-01 09:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (101, 1, '2023-06-01 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (102, 2, '2023-06-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (103, 1, '2023-06-01 13:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (101, 1, '2023-06-01 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (102, 2, '2023-06-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (103, 1, '2023-06-01 13:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-07-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-07-01 10:00:01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-07-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-07-01 10:00:01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2023-08-01 15:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-08-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-08-01 12:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2023-08-01 15:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-08-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-08-01 12:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (99999, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1000001, 99999, '2023-09-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1000002, 99999, '2023-09-01 11:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (99999, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1000001, 99999, '2023-09-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1000002, 99999, '2023-09-01 11:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (11, 1, '2023-10-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (21, 2, '2023-10-02 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (31, 3, '2023-10-03 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (41, 4, '2023-10-04 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (51, 5, '2023-10-05 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (12, 1, '2023-10-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (22, 2, '2023-10-02 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (32, 3, '2023-10-03 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (42, 4, '2023-10-04 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (52, 5, '2023-10-05 09:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (11, 1, '2023-10-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (21, 2, '2023-10-02 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (31, 3, '2023-10-03 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (41, 4, '2023-10-04 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (51, 5, '2023-10-05 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (12, 1, '2023-10-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (22, 2, '2023-10-02 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (32, 3, '2023-10-03 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (42, 4, '2023-10-04 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (52, 5, '2023-10-05 09:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-11-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-11-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2023-11-01 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (4, 1, '2023-11-01 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (5, 1, '2023-11-01 13:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (6, 1, '2023-11-01 14:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (7, 1, '2023-11-01 15:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (8, 1, '2023-11-01 16:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (9, 1, '2023-11-01 17:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (10, 1, '2023-11-01 18:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-11-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-11-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2023-11-01 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (4, 1, '2023-11-01 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (5, 1, '2023-11-01 13:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (6, 1, '2023-11-01 14:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (7, 1, '2023-11-01 15:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (8, 1, '2023-11-01 16:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (9, 1, '2023-11-01 17:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (10, 1, '2023-11-01 18:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2023-12-01 23:59:59');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2023-12-02 00:00:01');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2023-12-01 23:59:59');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2023-12-02 00:00:01');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (50, 1, '2024-01-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (40, 1, '2024-01-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (30, 1, '2024-01-01 11:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (50, 1, '2024-01-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (40, 1, '2024-01-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (30, 1, '2024-01-01 11:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 10);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 10);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2024-02-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 2, '2024-02-01 11:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 10);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2024-02-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 2, '2024-02-01 11:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 5);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 5);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (10, 1, '2024-03-01 10:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 5);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 5);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (10, 1, '2024-03-01 10:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 3);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2024-04-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2024-04-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 2, '2024-04-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (4, 2, '2024-04-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (5, 2, '2024-04-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (6, 3, '2024-04-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (7, 3, '2024-04-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (8, 3, '2024-04-01 10:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2024-04-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2024-04-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 2, '2024-04-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (4, 2, '2024-04-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (5, 2, '2024-04-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (6, 3, '2024-04-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (7, 3, '2024-04-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (8, 3, '2024-04-01 10:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2024-02-29 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2024-02-29 11:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2024-02-29 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2024-02-29 11:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (100, 4);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 100, '2024-05-01 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 100, '2024-05-02 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 100, '2024-05-03 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (4, 100, '2024-05-04 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (5, 100, '2024-05-05 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (6, 100, '2024-05-06 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (7, 100, '2024-05-07 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (8, 100, '2024-05-08 12:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (100, 4);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 100, '2024-05-01 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 100, '2024-05-02 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 100, '2024-05-03 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (4, 100, '2024-05-04 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (5, 100, '2024-05-05 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (6, 100, '2024-05-06 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (7, 100, '2024-05-07 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (8, 100, '2024-05-08 12:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2024-06-01 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 2, '2024-06-01 08:30:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2024-06-01 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (4, 2, '2024-06-01 09:30:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (5, 1, '2024-06-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (6, 2, '2024-06-01 10:30:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2024-06-01 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 2, '2024-06-01 08:30:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2024-06-01 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (4, 2, '2024-06-01 09:30:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (5, 1, '2024-06-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (6, 2, '2024-06-01 10:30:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (999, 1, '2024-07-01 12:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (999, 1, '2024-07-01 12:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 0);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2024-08-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2024-08-02 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2024-08-03 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (4, 1, '2024-08-04 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (5, 1, '2024-08-05 10:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 0);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2024-08-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2024-08-02 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2024-08-03 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (4, 1, '2024-08-04 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (5, 1, '2024-08-05 10:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (1, 1, '2024-09-01 01:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (2, 1, '2024-09-01 02:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (3, 1, '2024-09-01 03:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (4, 1, '2024-09-01 04:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (1, 1, '2024-09-01 01:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (2, 1, '2024-09-01 02:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (3, 1, '2024-09-01 03:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (4, 1, '2024-09-01 04:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 0);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (10, 1, '2024-10-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (11, 1, '2024-10-01 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (12, 2, '2024-10-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (13, 2, '2024-10-01 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (14, 3, '2024-10-01 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (15, 3, '2024-10-01 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (16, 3, '2024-10-01 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (17, 4, '2024-10-01 10:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 0);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (10, 1, '2024-10-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (11, 1, '2024-10-01 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (12, 2, '2024-10-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (13, 2, '2024-10-01 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (14, 3, '2024-10-01 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (15, 3, '2024-10-01 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (16, 3, '2024-10-01 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (17, 4, '2024-10-01 10:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Flights (flight_id, capacity) VALUES (1, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (2, 3);
INSERT INTO Flights (flight_id, capacity) VALUES (3, 1);
INSERT INTO Flights (flight_id, capacity) VALUES (4, 2);
INSERT INTO Flights (flight_id, capacity) VALUES (5, 3);
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (101, 2, '2024-11-02 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (102, 3, '2024-11-03 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (103, 4, '2024-11-04 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (104, 5, '2024-11-05 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (105, 1, '2024-11-06 13:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (106, 2, '2024-11-07 14:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (107, 3, '2024-11-08 15:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (108, 4, '2024-11-09 16:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (109, 5, '2024-11-10 17:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (110, 1, '2024-11-01 18:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (111, 2, '2024-11-02 19:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (112, 3, '2024-11-03 08:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (113, 4, '2024-11-04 09:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (114, 5, '2024-11-05 10:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (115, 1, '2024-11-06 11:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (116, 2, '2024-11-07 12:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (117, 3, '2024-11-08 13:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (118, 4, '2024-11-09 14:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (119, 5, '2024-11-10 15:00:00');
INSERT INTO Passengers (passenger_id, flight_id, booking_time) VALUES (120, 1, '2024-11-01 16:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (1, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (2, 3);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (3, 1);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (4, 2);
INSERT INTO [Flights] ([flight_id], [capacity]) VALUES (5, 3);
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (101, 2, '2024-11-02 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (102, 3, '2024-11-03 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (103, 4, '2024-11-04 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (104, 5, '2024-11-05 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (105, 1, '2024-11-06 13:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (106, 2, '2024-11-07 14:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (107, 3, '2024-11-08 15:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (108, 4, '2024-11-09 16:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (109, 5, '2024-11-10 17:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (110, 1, '2024-11-01 18:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (111, 2, '2024-11-02 19:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (112, 3, '2024-11-03 08:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (113, 4, '2024-11-04 09:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (114, 5, '2024-11-05 10:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (115, 1, '2024-11-06 11:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (116, 2, '2024-11-07 12:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (117, 3, '2024-11-08 13:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (118, 4, '2024-11-09 14:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (119, 5, '2024-11-10 15:00:00');
INSERT INTO [Passengers] ([passenger_id], [flight_id], [booking_time]) VALUES (120, 1, '2024-11-01 16:00:00');
```
