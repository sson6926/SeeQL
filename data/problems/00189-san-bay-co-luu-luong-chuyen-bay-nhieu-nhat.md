---
title: "Sân bay có lưu lượng chuyến bay nhiều nhất"
slug: "san-bay-co-luu-luong-chuyen-bay-nhieu-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "GROUP BY", "RANK"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Flights`

| Column Name | Type |
| :--- | :--- |
| departure_airport | int |
| arrival_airport | int |
| flights_count | int |

`(departure_airport, arrival_airport)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về số lượng chuyến bay (`flights_count`) khởi hành từ sân bay `departure_airport` và hạ cánh tại sân bay `arrival_airport`.

Lưu lượng của một sân bay là **tổng số chuyến bay khởi hành từ sân bay đó cộng với tổng số chuyến bay hạ cánh tại sân bay đó**.

Viết một giải pháp SQL để tìm mã `airport_id` của (các) sân bay có lưu lượng chuyến bay nhiều nhất. Nếu có nhiều sân bay cùng đạt mức lưu lượng cao nhất, hãy báo cáo tất cả các sân bay đó.

Trả về bảng kết quả với cột `airport_id` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Flights`:

| departure_airport | arrival_airport | flights_count |
| :--- | :--- | :--- |
| 1 | 2 | 4 |
| 2 | 1 | 5 |
| 2 | 4 | 5 |

#### Kết quả đầu ra (Output):

| airport_id |
| :--- |
| 2 |

#### Giải thích:

- Sân bay 1: 4 chuyến đi + 5 chuyến đến = 9 chuyến bay.
- Sân bay 2: (5 + 5) chuyến đi + 4 chuyến đến = 14 chuyến bay.
- Sân bay 4: 0 chuyến đi + 5 chuyến đến = 5 chuyến bay.
Sân bay 2 có lưu lượng nhiều nhất (14 chuyến).

---

### Ví dụ minh họa 2 (Example 2)

#### Dữ liệu đầu vào (Input):

Bảng `Flights`:

| departure_airport | arrival_airport | flights_count |
| :--- | :--- | :--- |
| 1 | 2 | 4 |
| 2 | 1 | 5 |
| 3 | 4 | 5 |
| 4 | 3 | 4 |

#### Kết quả đầu ra (Output):

| airport_id |
| :--- |
| 1 |
| 2 |
| 3 |
| 4 |

#### Giải thích:

- Sân bay 1: 4 đi + 5 đến = 9 chuyến.
- Sân bay 2: 5 đi + 4 đến = 9 chuyến.
- Sân bay 3: 5 đi + 4 đến = 9 chuyến.
- Sân bay 4: 4 đi + 5 đến = 9 chuyến.
Tất cả 4 sân bay đều đạt lưu lượng tối đa là 9 chuyến.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Traffic AS (
    SELECT airport_id, SUM(flights_count) AS total_flights
    FROM (
        SELECT departure_airport AS airport_id, flights_count FROM Flights
        UNION ALL
        SELECT arrival_airport AS airport_id, flights_count FROM Flights
    ) t
    GROUP BY airport_id
),
Ranked AS (
    SELECT airport_id, DENSE_RANK() OVER (ORDER BY total_flights DESC) AS rk
    FROM Traffic
)
SELECT airport_id
FROM Ranked
WHERE rk = 1;
```

```sql:solution:mssql
WITH Traffic AS (
    SELECT airport_id, SUM(flights_count) AS total_flights
    FROM (
        SELECT [departure_airport] AS airport_id, [flights_count] FROM [Flights]
        UNION ALL
        SELECT [arrival_airport] AS airport_id, [flights_count] FROM [Flights]
    ) t
    GROUP BY airport_id
),
Ranked AS (
    SELECT airport_id, DENSE_RANK() OVER (ORDER BY total_flights DESC) AS rk
    FROM Traffic
)
SELECT airport_id
FROM Ranked
WHERE rk = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Flights (
    departure_airport INT,
    arrival_airport INT,
    flights_count INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Flights')
CREATE TABLE [Flights] (
    [departure_airport] INT,
    [arrival_airport] INT,
    [flights_count] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 4);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 1, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 4, 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 4);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 1, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 4, 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 4);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 1, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (4, 3, 4);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 4);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 1, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (4, 3, 4);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 10);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 10);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 3, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 4, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 3, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 4, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 1, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 1, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (4, 1, 10);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 1, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 1, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (4, 1, 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 3);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 4);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 1, 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 3);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 4);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 1, 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (10, 20, 1000000);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (20, 30, 500000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (10, 20, 1000000);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (20, 30, 500000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 20);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 20);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (999999, 888888, 50);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (888888, 777777, 60);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (999999, 888888, 50);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (888888, 777777, 60);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (4, 5, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (4, 5, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 1, 10);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 1, 10);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 2);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 3);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 4);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (4, 5, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 2);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 3);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 4);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (4, 5, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (5, 4, 10);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 2, 20);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 1, 30);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (5, 4, 10);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 2, 20);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 1, 30);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (10, 20, 100);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (20, 10, 100);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (10, 30, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (10, 20, 100);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (20, 10, 100);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (10, 30, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 50);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 2, 50);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 50);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 2, 50);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 15);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 1, 15);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 10);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 15);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 1, 15);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 3, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 4, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 5, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 6, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 3, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 4, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 5, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 6, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 3, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 4, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 5, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 3, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 4, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 5, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 7);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 7);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 7);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (4, 1, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 7);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 7);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 7);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (4, 1, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 12);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 3, 15);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 8);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (4, 1, 20);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 3, 5);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (2, 4, 9);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 12);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 3, 15);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 8);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (4, 1, 20);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 3, 5);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (2, 4, 9);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (1, 2, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (3, 4, 1);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (5, 6, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (1, 2, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (3, 4, 1);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (5, 6, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (7, 8, 2147483);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (8, 9, 2147483);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (7, 8, 2147483);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (8, 9, 2147483);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (101, 102, 45);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (102, 101, 50);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (101, 103, 30);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (103, 104, 25);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (104, 102, 40);
INSERT INTO Flights (departure_airport, arrival_airport, flights_count) VALUES (102, 103, 15);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (101, 102, 45);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (102, 101, 50);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (101, 103, 30);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (103, 104, 25);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (104, 102, 40);
INSERT INTO [Flights] ([departure_airport], [arrival_airport], [flights_count]) VALUES (102, 103, 15);
```
