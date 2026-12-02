---
title: "Số lượng hành khách trên mỗi chuyến xe buýt II"
slug: "so-luong-hanh-khach-tren-moi-chuyen-xe-buyt-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE", "CTE", "WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Buses`

| Column Name | Type |
| :--- | :--- |
| bus_id | int |
| arrival_time | int |
| capacity | int |

`bus_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về thời điểm đến bến (`arrival_time`) và sức chứa tối đa (`capacity` - số chỗ ngồi còn trống) của một chuyến xe buýt. Không có hai chuyến xe buýt nào đến bến cùng một thời điểm và `capacity` luôn là số nguyên dương.

Bảng: `Passengers`

| Column Name | Type |
| :--- | :--- |
| passenger_id | int |
| arrival_time | int |

`passenger_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thời điểm một hành khách đến bến xe buýt.

Quy tắc lên xe buýt:
- Mỗi hành khách sẽ chờ chuyến xe buýt đầu tiên đến bến vào thời điểm hoặc sau thời điểm họ đến (`bus.arrival_time >= passenger.arrival_time`).
- Khi chuyến xe buýt đó đến, nếu xe còn chỗ trống (`capacity`), hành khách sẽ lên xe.
- Nếu xe buýt đã **hết chỗ** (`capacity` đầy), những hành khách chưa được lên xe sẽ tiếp tục đợi ở bến để đón chuyến xe buýt tiếp theo.

Viết một giải pháp SQL để báo cáo số lượng hành khách thực tế (`passengers_cnt`) lên mỗi chuyến xe buýt.

Trả về bảng kết quả được sắp xếp theo `bus_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Buses`:

| bus_id | arrival_time | capacity |
| :--- | :--- | :--- |
| 1 | 2 | 1 |
| 2 | 4 | 10 |
| 3 | 7 | 2 |

Bảng `Passengers`:

| passenger_id | arrival_time |
| :--- | :--- |
| 11 | 1 |
| 12 | 1 |
| 13 | 5 |
| 14 | 6 |
| 15 | 7 |

#### Kết quả đầu ra (Output):

| bus_id | passengers_cnt |
| :--- | :--- |
| 1 | 1 |
| 2 | 1 |
| 3 | 2 |

#### Giải thích:

- Chuyến xe 1 đến lúc 2, sức chứa 1:
  - Hành khách 11 và 12 cùng đến lúc 1 (2 người đợi).
  - Vì xe 1 chỉ có sức chứa 1, nên chỉ 1 hành khách lên xe 1. Còn lại 1 người tiếp tục đợi.
- Chuyến xe 2 đến lúc 4, sức chứa 10:
  - Có 1 hành khách còn sót lại từ xe 1. Không có hành khách mới nào đến trong khoảng (2, 4].
  - Người này lên xe 2. Xe 2 chở 1 hành khách (còn dư chỗ).
- Chuyến xe 3 đến lúc 7, sức chứa 2:
  - Có các hành khách 13 (đến lúc 5), 14 (đến lúc 6), 15 (đến lúc 7) -> Tổng cộng 3 người đợi.
  - Xe 3 chỉ có sức chứa 2, nên chỉ có 2 người lên xe 3. Người còn lại không có xe nào tiếp theo để đón.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE
BusOrder AS (
    SELECT
        b.bus_id,
        b.arrival_time,
        b.capacity,
        ROW_NUMBER() OVER (ORDER BY b.arrival_time ASC) AS rn,
        LAG(b.arrival_time, 1, -1) OVER (ORDER BY b.arrival_time ASC) AS prev_time
    FROM Buses b
),
BusesWithPassengers AS (
    SELECT
        bo.rn,
        bo.bus_id,
        bo.arrival_time,
        bo.capacity,
        COUNT(p.passenger_id) AS new_passengers
    FROM BusOrder bo
    LEFT JOIN Passengers p ON p.arrival_time <= bo.arrival_time AND p.arrival_time > bo.prev_time
    GROUP BY bo.rn, bo.bus_id, bo.arrival_time, bo.capacity
),
Simulate AS (
    SELECT
        rn,
        bus_id,
        capacity,
        LEAST(capacity, new_passengers) AS boarded,
        GREATEST(0, new_passengers - capacity) AS overflow
    FROM BusesWithPassengers
    WHERE rn = 1
    UNION ALL
    SELECT
        b.rn,
        b.bus_id,
        b.capacity,
        LEAST(b.capacity, b.new_passengers + s.overflow) AS boarded,
        GREATEST(0, b.new_passengers + s.overflow - b.capacity) AS overflow
    FROM BusesWithPassengers b
    JOIN Simulate s ON b.rn = s.rn + 1
)
SELECT bus_id, boarded AS passengers_cnt
FROM Simulate
ORDER BY bus_id ASC;
```

```sql:solution:mssql
WITH
BusOrder AS (
    SELECT
        b.[bus_id],
        b.[arrival_time],
        b.[capacity],
        ROW_NUMBER() OVER (ORDER BY b.[arrival_time] ASC) AS rn,
        LAG(b.[arrival_time], 1, -1) OVER (ORDER BY b.[arrival_time] ASC) AS prev_time
    FROM [Buses] b
),
BusesWithPassengers AS (
    SELECT
        bo.rn,
        bo.[bus_id],
        bo.[arrival_time],
        bo.[capacity],
        COUNT(p.[passenger_id]) AS new_passengers
    FROM BusOrder bo
    LEFT JOIN [Passengers] p ON p.[arrival_time] <= bo.[arrival_time] AND p.[arrival_time] > bo.prev_time
    GROUP BY bo.rn, bo.[bus_id], bo.[arrival_time], bo.[capacity]
),
Simulate AS (
    SELECT
        rn,
        [bus_id],
        [capacity],
        CASE WHEN new_passengers < [capacity] THEN new_passengers ELSE [capacity] END AS boarded,
        CASE WHEN new_passengers > [capacity] THEN new_passengers - [capacity] ELSE 0 END AS overflow
    FROM BusesWithPassengers
    WHERE rn = 1
    UNION ALL
    SELECT
        b.rn,
        b.[bus_id],
        b.[capacity],
        CASE WHEN (b.new_passengers + s.overflow) < b.[capacity] THEN (b.new_passengers + s.overflow) ELSE b.[capacity] END AS boarded,
        CASE WHEN (b.new_passengers + s.overflow) > b.[capacity] THEN (b.new_passengers + s.overflow) - b.[capacity] ELSE 0 END AS overflow
    FROM BusesWithPassengers b
    JOIN Simulate s ON b.rn = s.rn + 1
)
SELECT [bus_id], boarded AS passengers_cnt
FROM Simulate
ORDER BY [bus_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Buses (
    bus_id INT,
    arrival_time INT,
    capacity INT
);

CREATE TABLE IF NOT EXISTS Passengers (
    passenger_id INT,
    arrival_time INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Buses')
CREATE TABLE [Buses] (
    [bus_id] INT,
    [arrival_time] INT,
    [capacity] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Passengers')
CREATE TABLE [Passengers] (
    [passenger_id] INT,
    [arrival_time] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 2, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 4, 10);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 7, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (11, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (12, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (13, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (14, 6);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (15, 7);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 2, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 4, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 7, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (11, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (12, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (13, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (14, 6);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (15, 7);
```

```testcase:002-sample:sample:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 5, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 3);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 5, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 3);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 5);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 20, 5);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 20, 5);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 100);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 4);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 100);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 4);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 2, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 4, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 6, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 2, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 4, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 6, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 5, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 6);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 7);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 5, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 6);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 7);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 4);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 6);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 4);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 6);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 5, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 10, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 5, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 10, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 2, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 4, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 6, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 2, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 4, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 6, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 30, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 20, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 6);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 7);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 15);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 30, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 20, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 6);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 7);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 15);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 100, 100000);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 50);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 100, 100000);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 50);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 1000000, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 2000000, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 500000);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 500000);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 500000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 1000000, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 2000000, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 500000);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 500000);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 500000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 2, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 4, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 6, 3);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (4, 8, 4);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (5, 10, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (6, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 2, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 4, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 6, 3);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (4, 8, 4);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (5, 10, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (6, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 2, 5);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 4, 4);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 6, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 2, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 4, 4);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 6, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 5, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 10, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 7);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 5, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 10, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 7);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 10);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 10);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 4);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 4);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (50, 10, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (100, 20, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 15);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (50, 10, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (100, 20, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 15);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 5);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 20, 5);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 30, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 25);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 20, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 30, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 25);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 1, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 2, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 3, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 1, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 2, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 3, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (999999, 10, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (888888, 20, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 6);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (999999, 10, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (888888, 20, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 6);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 20, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 30, 1);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (4, 40, 100);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 5);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 20, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 30, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (4, 40, 100);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 2, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 4, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 6, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (4, 8, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (5, 10, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (6, 12, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (6, 7);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 2, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 4, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 6, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (4, 8, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (5, 10, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (6, 12, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (6, 7);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 10);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 20, 10);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 30, 10);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 20, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 30, 10);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (1, 10, 3);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (2, 20, 2);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (3, 30, 4);
INSERT INTO Buses (bus_id, arrival_time, capacity) VALUES (4, 40, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 4);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 6);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 8);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 12);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (6, 15);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (7, 22);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (8, 28);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (9, 35);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (10, 39);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (1, 10, 3);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (2, 20, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (3, 30, 4);
INSERT INTO [Buses] ([bus_id], [arrival_time], [capacity]) VALUES (4, 40, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 4);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 6);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 8);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 12);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (6, 15);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (7, 22);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (8, 28);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (9, 35);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (10, 39);
```
