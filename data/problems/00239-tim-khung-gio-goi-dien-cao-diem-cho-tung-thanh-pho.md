---
title: "Tìm khung giờ gọi điện cao điểm cho từng thành phố"
slug: "tim-khung-gio-goi-dien-cao-diem-cho-tung-thanh-pho"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "DATE FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Calls`

| Column Name | Type |
| :--- | :--- |
| caller_id | int |
| recipient_id | int |
| call_time | datetime |
| city | varchar |

Cụm `(caller_id, recipient_id, call_time)` là khóa chính (sự kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về cuộc gọi gồm mã người gọi (`caller_id`), mã người nhận (`recipient_id`), thời gian gọi (`call_time`) và thành phố (`city`).

Viết một giải pháp SQL để tìm **khung giờ gọi điện cao điểm** (`peak_calling_hour` - từ 0 đến 23) cho từng thành phố (`city`).  
Khung giờ cao điểm là giờ có số lượng cuộc gọi nhiều nhất trong thành phố đó. Nếu có **nhiều khung giờ** cùng có số lượng cuộc gọi cao nhất bằng nhau, tất cả các khung giờ đó đều được coi là giờ cao điểm của thành phố đó.

Trả về bảng kết quả gồm:
- `city`: Tên thành phố.
- `peak_calling_hour`: Khung giờ cao điểm.
- `number_of_calls`: Số lượng cuộc gọi trong khung giờ đó.

Sắp xếp bảng kết quả theo `peak_calling_hour` **giảm dần**, sau đó theo `city` theo **thứ tự giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Calls`:

| caller_id | recipient_id | call_time | city |
| :--- | :--- | :--- | :--- |
| 8 | 4 | 2021-08-24 22:46:07 | Houston |
| 4 | 8 | 2021-08-24 22:57:13 | Houston |
| 5 | 1 | 2021-08-11 21:28:44 | Houston |
| 8 | 3 | 2021-08-17 22:04:15 | Houston |
| 11 | 3 | 2021-08-17 13:07:00 | New York |
| 8 | 11 | 2021-08-17 14:22:22 | New York |

#### Kết quả đầu ra (Output):

| city | peak_calling_hour | number_of_calls |
| :--- | :--- | :--- |
| Houston | 22 | 3 |
| New York | 14 | 1 |
| New York | 13 | 1 |

#### Giải thích:

- Đối với thành phố Houston: Giờ 22 có 3 cuộc gọi (nhiều nhất), nên giờ cao điểm là 22 với 3 cuộc gọi.
- Đối với thành phố New York: Cả giờ 13 và giờ 14 đều có 1 cuộc gọi (đồng hạng nhất), nên cả hai đều là giờ cao điểm.
- Sắp xếp kết quả: `peak_calling_hour` giảm dần (22 trước, rồi đến 14, rồi đến 13), sau đó theo `city` giảm dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH HourlyCalls AS (
    SELECT
        city,
        HOUR(call_time) AS peak_calling_hour,
        COUNT(*) AS number_of_calls
    FROM Calls
    GROUP BY city, HOUR(call_time)
),
RankedCalls AS (
    SELECT
        city,
        peak_calling_hour,
        number_of_calls,
        RANK() OVER (PARTITION BY city ORDER BY number_of_calls DESC) AS rk
    FROM HourlyCalls
)
SELECT
    city,
    peak_calling_hour,
    number_of_calls
FROM RankedCalls
WHERE rk = 1
ORDER BY peak_calling_hour DESC, city DESC;
```

```sql:solution:mssql
WITH HourlyCalls AS (
    SELECT
        [city],
        DATEPART(hour, [call_time]) AS peak_calling_hour,
        COUNT(*) AS number_of_calls
    FROM [Calls]
    GROUP BY [city], DATEPART(hour, [call_time])
),
RankedCalls AS (
    SELECT
        [city],
        peak_calling_hour,
        number_of_calls,
        RANK() OVER (PARTITION BY [city] ORDER BY number_of_calls DESC) AS rk
    FROM HourlyCalls
)
SELECT
    [city],
    peak_calling_hour,
    number_of_calls
FROM RankedCalls
WHERE rk = 1
ORDER BY peak_calling_hour DESC, [city] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Calls (
    caller_id INT,
    recipient_id INT,
    call_time DATETIME,
    city VARCHAR(40)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Calls')
CREATE TABLE [Calls] (
    [caller_id] INT,
    [recipient_id] INT,
    [call_time] DATETIME,
    [city] VARCHAR(40)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (8, 4, '2021-08-24 22:46:07', 'Houston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (4, 8, '2021-08-24 22:57:13', 'Houston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 1, '2021-08-11 21:28:44', 'Houston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (8, 3, '2021-08-17 22:04:15', 'Houston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (11, 3, '2021-08-17 13:07:00', 'New York');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (8, 11, '2021-08-17 14:22:22', 'New York');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (8, 4, '2021-08-24 22:46:07', 'Houston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (4, 8, '2021-08-24 22:57:13', 'Houston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 1, '2021-08-11 21:28:44', 'Houston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (8, 3, '2021-08-17 22:04:15', 'Houston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (11, 3, '2021-08-17 13:07:00', 'New York');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (8, 11, '2021-08-17 14:22:22', 'New York');
```

```testcase:002-sample:sample:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-01-01 10:15:00', 'Tokyo');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2023-01-01 10:45:00', 'Tokyo');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-01-01 10:15:00', 'Tokyo');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2023-01-01 10:45:00', 'Tokyo');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-02-01 08:00:00', 'London');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-02-01 08:00:00', 'London');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-03-01 00:05:00', 'Paris');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2023-03-01 00:45:00', 'Paris');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-03-01 01:00:00', 'Paris');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-03-01 00:05:00', 'Paris');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2023-03-01 00:45:00', 'Paris');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-03-01 01:00:00', 'Paris');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-04-01 23:10:00', 'Rome');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2023-04-01 23:50:00', 'Rome');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-04-01 23:10:00', 'Rome');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2023-04-01 23:50:00', 'Rome');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-05-01 09:00:00', 'Berlin');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2023-05-01 10:00:00', 'Berlin');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-05-01 11:00:00', 'Berlin');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-05-01 09:00:00', 'Berlin');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2023-05-01 10:00:00', 'Berlin');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-05-01 11:00:00', 'Berlin');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-06-01 15:30:10', 'Madrid');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-06-01 15:30:20', 'Madrid');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2023-06-01 15:30:30', 'Madrid');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-06-01 15:30:10', 'Madrid');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-06-01 15:30:20', 'Madrid');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2023-06-01 15:30:30', 'Madrid');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-07-01 14:00:00', 'Amsterdam');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-07-01 14:00:00', 'Brussels');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2023-07-01 14:00:00', 'Vienna');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-07-01 14:00:00', 'Amsterdam');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-07-01 14:00:00', 'Brussels');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2023-07-01 14:00:00', 'Vienna');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-08-01 12:00:00', 'Ho Chi Minh');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-08-01 12:30:00', 'Ho Chi Minh');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2023-08-01 12:00:00', 'Ha Noi');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-08-01 12:00:00', 'Ho Chi Minh');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-08-01 12:30:00', 'Ho Chi Minh');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2023-08-01 12:00:00', 'Ha Noi');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (999999, 888888, '2023-09-01 18:00:00', 'Sydney');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (999999, 777777, '2023-09-01 18:30:00', 'Sydney');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (999999, 888888, '2023-09-01 18:00:00', 'Sydney');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (999999, 777777, '2023-09-01 18:30:00', 'Sydney');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-10-01 10:10:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2023-10-01 10:20:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-10-01 10:30:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (4, 5, '2023-10-01 10:40:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2023-10-01 10:50:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (11, 12, '2023-10-01 11:10:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (12, 13, '2023-10-01 11:20:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (13, 14, '2023-10-01 11:30:00', 'Seoul');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (14, 15, '2023-10-01 11:40:00', 'Seoul');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-10-01 10:10:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2023-10-01 10:20:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-10-01 10:30:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (4, 5, '2023-10-01 10:40:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2023-10-01 10:50:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (11, 12, '2023-10-01 11:10:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (12, 13, '2023-10-01 11:20:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (13, 14, '2023-10-01 11:30:00', 'Seoul');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (14, 15, '2023-10-01 11:40:00', 'Seoul');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-11-01 07:00:00', 'CityA');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-11-01 20:00:00', 'CityB');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-11-01 07:00:00', 'CityA');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-11-01 20:00:00', 'CityB');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-12-01 16:10:00', 'Chicago');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-12-02 16:20:00', 'Chicago');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2023-12-03 16:30:00', 'Chicago');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-12-01 16:10:00', 'Chicago');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-12-02 16:20:00', 'Chicago');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2023-12-03 16:30:00', 'Chicago');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-01-15 11:00:00', 'Denver');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2023-05-20 11:30:00', 'Denver');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-01-15 11:00:00', 'Denver');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2023-05-20 11:30:00', 'Denver');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (0, 1, '2024-01-01 10:00:00', 'City_A');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-01-01 11:00:00', 'City_B');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2024-01-01 12:00:00', 'City_C');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-01-01 13:00:00', 'City_D');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (0, 1, '2024-01-01 10:00:00', 'City_A');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-01-01 11:00:00', 'City_B');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2024-01-01 12:00:00', 'City_C');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-01-01 13:00:00', 'City_D');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-02-01 08:00:00', 'Boston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-02-01 08:30:00', 'Boston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2024-02-01 18:00:00', 'Boston');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (7, 8, '2024-02-01 18:30:00', 'Boston');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-02-01 08:00:00', 'Boston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-02-01 08:30:00', 'Boston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2024-02-01 18:00:00', 'Boston');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (7, 8, '2024-02-01 18:30:00', 'Boston');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-02-29 21:00:00', 'Toronto');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-02-29 21:30:00', 'Toronto');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-02-29 21:00:00', 'Toronto');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-02-29 21:30:00', 'Toronto');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2023-12-31 23:59:00', 'Dublin');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-01-01 23:01:00', 'Dublin');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2023-12-31 23:59:00', 'Dublin');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-01-01 23:01:00', 'Dublin');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-03-01 17:08:00', 'Seattle');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2024-03-01 17:16:00', 'Seattle');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-03-01 17:24:00', 'Seattle');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (4, 5, '2024-03-01 17:32:00', 'Seattle');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2024-03-01 17:40:00', 'Seattle');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (6, 7, '2024-03-01 17:48:00', 'Seattle');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-03-01 17:08:00', 'Seattle');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2024-03-01 17:16:00', 'Seattle');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-03-01 17:24:00', 'Seattle');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (4, 5, '2024-03-01 17:32:00', 'Seattle');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2024-03-01 17:40:00', 'Seattle');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (6, 7, '2024-03-01 17:48:00', 'Seattle');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-04-01 09:00:00', 'C1');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-04-01 10:00:00', 'C1');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2024-04-01 09:00:00', 'C2');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (7, 8, '2024-04-01 10:00:00', 'C2');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-04-01 09:00:00', 'C1');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-04-01 10:00:00', 'C1');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2024-04-01 09:00:00', 'C2');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (7, 8, '2024-04-01 10:00:00', 'C2');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-05-01 12:05:00', 'Dallas');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2024-05-01 12:10:00', 'Dallas');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-05-01 12:15:00', 'Dallas');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (4, 5, '2024-05-01 12:20:00', 'Dallas');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2024-05-01 12:25:00', 'Dallas');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (10, 11, '2024-05-01 13:00:00', 'Dallas');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-05-01 12:05:00', 'Dallas');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2024-05-01 12:10:00', 'Dallas');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-05-01 12:15:00', 'Dallas');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (4, 5, '2024-05-01 12:20:00', 'Dallas');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2024-05-01 12:25:00', 'Dallas');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (10, 11, '2024-05-01 13:00:00', 'Dallas');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-06-01 20:00:00', 'Miami');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-06-01 15:00:00', 'Orlando');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2024-06-01 10:00:00', 'Tampa');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-06-01 20:00:00', 'Miami');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-06-01 15:00:00', 'Orlando');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2024-06-01 10:00:00', 'Tampa');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (0, 1, '2024-07-01 00:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-07-01 01:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2024-07-01 02:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-07-01 03:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (4, 5, '2024-07-01 04:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 6, '2024-07-01 05:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (6, 7, '2024-07-01 06:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (7, 8, '2024-07-01 07:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (8, 9, '2024-07-01 08:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (9, 10, '2024-07-01 09:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (10, 11, '2024-07-01 10:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (11, 12, '2024-07-01 11:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (12, 13, '2024-07-01 12:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (13, 14, '2024-07-01 13:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (14, 15, '2024-07-01 14:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (15, 16, '2024-07-01 15:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (16, 17, '2024-07-01 16:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (17, 18, '2024-07-01 17:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (18, 19, '2024-07-01 18:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (19, 20, '2024-07-01 19:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (20, 21, '2024-07-01 20:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (21, 22, '2024-07-01 21:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (22, 23, '2024-07-01 22:30:00', 'RoundTheClock');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (23, 24, '2024-07-01 23:30:00', 'RoundTheClock');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (0, 1, '2024-07-01 00:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-07-01 01:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2024-07-01 02:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-07-01 03:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (4, 5, '2024-07-01 04:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 6, '2024-07-01 05:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (6, 7, '2024-07-01 06:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (7, 8, '2024-07-01 07:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (8, 9, '2024-07-01 08:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (9, 10, '2024-07-01 09:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (10, 11, '2024-07-01 10:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (11, 12, '2024-07-01 11:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (12, 13, '2024-07-01 12:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (13, 14, '2024-07-01 13:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (14, 15, '2024-07-01 14:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (15, 16, '2024-07-01 15:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (16, 17, '2024-07-01 16:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (17, 18, '2024-07-01 17:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (18, 19, '2024-07-01 18:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (19, 20, '2024-07-01 19:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (20, 21, '2024-07-01 20:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (21, 22, '2024-07-01 21:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (22, 23, '2024-07-01 22:30:00', 'RoundTheClock');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (23, 24, '2024-07-01 23:30:00', 'RoundTheClock');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-08-01 10:00:00', 'A');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-08-01 10:00:00', 'B');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-08-01 10:00:00', 'A');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-08-01 10:00:00', 'B');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (1, 2, '2024-09-01 11:07:00', 'City_2');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (2, 3, '2024-09-01 12:14:00', 'City_3');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (3, 4, '2024-09-01 13:21:00', 'City_4');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (4, 5, '2024-09-01 14:28:00', 'City_1');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (5, 1, '2024-09-01 15:35:00', 'City_2');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (6, 2, '2024-09-01 16:42:00', 'City_3');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (7, 3, '2024-09-01 17:49:00', 'City_4');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (8, 4, '2024-09-01 10:56:00', 'City_1');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (9, 5, '2024-09-01 11:03:00', 'City_2');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (10, 1, '2024-09-01 12:10:00', 'City_3');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (11, 2, '2024-09-01 13:17:00', 'City_4');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (12, 3, '2024-09-01 14:24:00', 'City_1');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (13, 4, '2024-09-01 15:31:00', 'City_2');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (14, 5, '2024-09-01 16:38:00', 'City_3');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (15, 1, '2024-09-01 17:45:00', 'City_4');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (16, 2, '2024-09-01 10:52:00', 'City_1');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (17, 3, '2024-09-01 11:59:00', 'City_2');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (18, 4, '2024-09-01 12:06:00', 'City_3');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (19, 5, '2024-09-01 13:13:00', 'City_4');
INSERT INTO Calls (caller_id, recipient_id, call_time, city) VALUES (20, 1, '2024-09-01 14:20:00', 'City_1');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (1, 2, '2024-09-01 11:07:00', 'City_2');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (2, 3, '2024-09-01 12:14:00', 'City_3');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (3, 4, '2024-09-01 13:21:00', 'City_4');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (4, 5, '2024-09-01 14:28:00', 'City_1');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (5, 1, '2024-09-01 15:35:00', 'City_2');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (6, 2, '2024-09-01 16:42:00', 'City_3');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (7, 3, '2024-09-01 17:49:00', 'City_4');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (8, 4, '2024-09-01 10:56:00', 'City_1');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (9, 5, '2024-09-01 11:03:00', 'City_2');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (10, 1, '2024-09-01 12:10:00', 'City_3');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (11, 2, '2024-09-01 13:17:00', 'City_4');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (12, 3, '2024-09-01 14:24:00', 'City_1');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (13, 4, '2024-09-01 15:31:00', 'City_2');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (14, 5, '2024-09-01 16:38:00', 'City_3');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (15, 1, '2024-09-01 17:45:00', 'City_4');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (16, 2, '2024-09-01 10:52:00', 'City_1');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (17, 3, '2024-09-01 11:59:00', 'City_2');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (18, 4, '2024-09-01 12:06:00', 'City_3');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (19, 5, '2024-09-01 13:13:00', 'City_4');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time], [city]) VALUES (20, 1, '2024-09-01 14:20:00', 'City_1');
```
