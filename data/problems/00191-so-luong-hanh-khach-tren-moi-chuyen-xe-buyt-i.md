---
title: "Số lượng hành khách trên mỗi chuyến xe buýt I"
slug: "so-luong-hanh-khach-tren-moi-chuyen-xe-buyt-i"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Buses`

| Column Name | Type |
| :--- | :--- |
| bus_id | int |
| arrival_time | int |

`bus_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về thời điểm đến bến (`arrival_time`) của một chuyến xe buýt. Không có hai chuyến xe buýt nào đến bến cùng một thời điểm.

Bảng: `Passengers`

| Column Name | Type |
| :--- | :--- |
| passenger_id | int |
| arrival_time | int |

`passenger_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về thời điểm một hành khách đến bến xe buýt.

Xe buýt có sức chứa vô hạn (không giới hạn số lượng hành khách).  
Mỗi hành khách sẽ lên chuyến xe buýt **đầu tiên** đến bến vào thời điểm họ đến hoặc sau thời điểm họ đến (`bus.arrival_time >= passenger.arrival_time`).  
Nếu một chuyến xe buýt đến bến cùng thời điểm với một hành khách, hành khách đó có thể lên ngay chuyến xe buýt này.

Viết một giải pháp SQL để báo cáo số lượng hành khách (`passengers_cnt`) lên mỗi chuyến xe buýt.

Trả về bảng kết quả được sắp xếp theo `bus_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Buses`:

| bus_id | arrival_time |
| :--- | :--- |
| 1 | 2 |
| 2 | 4 |
| 3 | 7 |

Bảng `Passengers`:

| passenger_id | arrival_time |
| :--- | :--- |
| 11 | 1 |
| 12 | 5 |
| 13 | 6 |
| 14 | 7 |

#### Kết quả đầu ra (Output):

| bus_id | passengers_cnt |
| :--- | :--- |
| 1 | 1 |
| 2 | 0 |
| 3 | 3 |

#### Giải thích:

- Chuyến xe 1 đến bến lúc 2: Hành khách 11 đến lúc 1 <= 2, nên lên xe 1 (1 hành khách).
- Chuyến xe 2 đến bến lúc 4: Không có hành khách nào đến trong khoảng thời gian từ (2, 4], nên xe 2 chở 0 hành khách.
- Chuyến xe 3 đến bến lúc 7: Các hành khách 12 (đến lúc 5), 13 (đến lúc 6), 14 (đến lúc 7) đều đến trong khoảng (4, 7], nên lên xe 3 (3 hành khách).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH BusRanked AS (
    SELECT
        b.bus_id,
        b.arrival_time,
        LAG(b.arrival_time, 1, -1) OVER (ORDER BY b.arrival_time ASC) AS prev_time
    FROM Buses b
)
SELECT
    br.bus_id,
    COUNT(p.passenger_id) AS passengers_cnt
FROM BusRanked br
LEFT JOIN Passengers p
    ON p.arrival_time <= br.arrival_time AND p.arrival_time > br.prev_time
GROUP BY br.bus_id
ORDER BY br.bus_id ASC;
```

```sql:solution:mssql
WITH BusRanked AS (
    SELECT
        b.[bus_id],
        b.[arrival_time],
        LAG(b.[arrival_time], 1, -1) OVER (ORDER BY b.[arrival_time] ASC) AS prev_time
    FROM [Buses] b
)
SELECT
    br.[bus_id],
    COUNT(p.[passenger_id]) AS passengers_cnt
FROM BusRanked br
LEFT JOIN [Passengers] p
    ON p.[arrival_time] <= br.[arrival_time] AND p.[arrival_time] > br.prev_time
GROUP BY br.[bus_id]
ORDER BY br.[bus_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Buses (
    bus_id INT,
    arrival_time INT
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
    [arrival_time] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Passengers')
CREATE TABLE [Passengers] (
    [passenger_id] INT,
    [arrival_time] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 2);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 4);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 7);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (11, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (12, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (13, 6);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (14, 7);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 4);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 7);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (11, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (12, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (13, 6);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (14, 7);
```

```testcase:002-sample:sample:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 5);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 10);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 10);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 20);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 15);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 20);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 15);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 10);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 5);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 10);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (10, 100);
INSERT INTO Buses (bus_id, arrival_time) VALUES (5, 50);
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 40);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 80);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (10, 100);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (5, 50);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 40);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 80);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 1);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 2);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 3);
INSERT INTO Buses (bus_id, arrival_time) VALUES (4, 4);
INSERT INTO Buses (bus_id, arrival_time) VALUES (5, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 8);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 9);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 3);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (4, 4);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (5, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 8);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 9);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 1000000);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 2000000);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 500000);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 1500000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 1000000);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 2000000);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 500000);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 1500000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 0);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 0);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 0);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 0);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 20);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 30);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 15);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 25);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 20);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 30);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 15);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 25);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (100, 10);
INSERT INTO Buses (bus_id, arrival_time) VALUES (10, 20);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 8);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 15);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (100, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (10, 20);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 8);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 15);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 2);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 4);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 6);
INSERT INTO Buses (bus_id, arrival_time) VALUES (4, 8);
INSERT INTO Buses (bus_id, arrival_time) VALUES (5, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 7);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (6, 9);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 4);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 6);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (4, 8);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (5, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 7);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (6, 9);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 1000);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 1000);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 5);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 10);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 10);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 11);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 12);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 11);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 12);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 100);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 101);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 100);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 101);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 100);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 101);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 100);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 101);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (999999, 10);
INSERT INTO Buses (bus_id, arrival_time) VALUES (888888, 20);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 15);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (999999, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (888888, 20);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 15);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 20);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 30);
INSERT INTO Buses (bus_id, arrival_time) VALUES (4, 40);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 5);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 6);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 25);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 26);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 20);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 30);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (4, 40);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 5);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 6);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 25);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 26);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 20);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 11);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 12);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 13);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 14);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 15);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 20);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 11);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 12);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 13);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 14);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 15);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 1);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 2);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 3);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 1);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 2);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 3);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 1);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 2);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (1, 10);
INSERT INTO Buses (bus_id, arrival_time) VALUES (2, 20);
INSERT INTO Buses (bus_id, arrival_time) VALUES (3, 30);
INSERT INTO Buses (bus_id, arrival_time) VALUES (4, 40);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (2, 20);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (3, 30);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (4, 40);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Buses (bus_id, arrival_time) VALUES (101, 15);
INSERT INTO Buses (bus_id, arrival_time) VALUES (102, 35);
INSERT INTO Buses (bus_id, arrival_time) VALUES (103, 60);
INSERT INTO Buses (bus_id, arrival_time) VALUES (104, 90);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (1, 10);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (2, 15);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (3, 20);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (4, 30);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (5, 35);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (6, 50);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (7, 55);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (8, 60);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (9, 70);
INSERT INTO Passengers (passenger_id, arrival_time) VALUES (10, 100);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (101, 15);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (102, 35);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (103, 60);
INSERT INTO [Buses] ([bus_id], [arrival_time]) VALUES (104, 90);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (1, 10);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (2, 15);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (3, 20);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (4, 30);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (5, 35);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (6, 50);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (7, 55);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (8, 60);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (9, 70);
INSERT INTO [Passengers] ([passenger_id], [arrival_time]) VALUES (10, 100);
```
