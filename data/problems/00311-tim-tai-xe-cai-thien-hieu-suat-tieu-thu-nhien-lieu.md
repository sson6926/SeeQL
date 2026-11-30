---
title: "Tìm tài xế cải thiện hiệu suất tiêu thụ nhiên liệu"
slug: "tim-tai-xe-cai-thien-hieu-suat-tieu-thu-nhien-lieu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SELF JOIN", "GROUP BY", "DATE FUNCTION", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `drivers`

| Column Name | Type |
| :--- | :--- |
| driver_id | int |
| driver_name | varchar |

`driver_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã tài xế và tên tài xế.

Bảng: `trips`

| Column Name | Type |
| :--- | :--- |
| trip_id | int |
| driver_id | int |
| trip_date | date |
| distance_km | decimal |
| fuel_consumed | decimal |

`trip_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một chuyến xe, bao gồm ngày đi `trip_date`, quãng đường di chuyển `distance_km` và lượng nhiên liệu tiêu thụ `fuel_consumed`.

Hiệu suất tiêu thụ nhiên liệu của một chuyến đi được tính bằng:
$$\text{Hiệu suất} = \frac{\text{distance\_km}}{\text{fuel\_consumed}} \quad (\text{km/lít})$$

Một năm được chia thành hai nửa:
- **Nửa đầu năm (First half)**: Các tháng từ 1 đến 6 (`MONTH(trip_date) <= 6`).
- **Nửa cuối năm (Second half)**: Các tháng từ 7 đến 12 (`MONTH(trip_date) > 6`).

Viết một giải pháp SQL để tìm tất cả các tài xế có **hiệu suất tiêu thụ nhiên liệu trung bình ở nửa cuối năm cao hơn nửa đầu năm**:
- Tài xế phải có ít nhất một chuyến xe trong **cả hai nửa năm**.
- Tính hiệu suất trung bình ở nửa đầu năm (`first_half_avg`) và nửa cuối năm (`second_half_avg`), làm tròn đến `2` chữ số thập phân.
- Tính mức cải thiện hiệu suất (`efficiency_improvement = second_half_avg - first_half_avg`), làm tròn đến `2` chữ số thập phân.
- Chỉ chọn các tài xế có `second_half_avg > first_half_avg`.

Trả về bảng kết quả gồm các cột `driver_id`, `driver_name`, `first_half_avg`, `second_half_avg`, `efficiency_improvement` được sắp xếp theo:
1. `efficiency_improvement` giảm dần,
2. `driver_name` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `drivers`:

| driver_id | driver_name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |
| 3 | Charlie |

Bảng `trips`:

| trip_id | driver_id | trip_date | distance_km | fuel_consumed |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 2023-02-15 | 100.00 | 10.00 |
| 2 | 1 | 2023-08-20 | 120.00 | 10.00 |
| 3 | 2 | 2023-03-10 | 150.00 | 15.00 |
| 4 | 2 | 2023-09-05 | 140.00 | 15.00 |
| 5 | 3 | 2023-04-12 | 200.00 | 20.00 |

#### Kết quả đầu ra (Output):

| driver_id | driver_name | first_half_avg | second_half_avg | efficiency_improvement |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Alice | 10.00 | 12.00 | 2.00 |

#### Giải thích:

- Alice:
  - Nửa đầu năm (Tháng 2): $100 / 10 = 10.00$ km/lít.
  - Nửa cuối năm (Tháng 8): $120 / 10 = 12.00$ km/lít.
  - Hiệu suất tăng: $12.00 - 10.00 = 2.00$ km/lít -> Thỏa mãn.
- Bob:
  - Nửa đầu năm: $150 / 15 = 10.00$.
  - Nửa cuối năm: $140 / 15 \approx 9.33$.
  - Hiệu suất giảm, không thỏa mãn.
- Charlie: Chỉ có chuyến đi ở nửa đầu năm, không có ở nửa cuối năm -> Bị loại.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH HalfStats AS (
    SELECT
        driver_id,
        CASE WHEN MONTH(trip_date) <= 6 THEN 1 ELSE 2 END AS half,
        AVG(distance_km / fuel_consumed) AS half_avg
    FROM trips
    GROUP BY driver_id, half
)
SELECT
    h1.driver_id,
    d.driver_name,
    ROUND(h1.half_avg, 2) AS first_half_avg,
    ROUND(h2.half_avg, 2) AS second_half_avg,
    ROUND(h2.half_avg - h1.half_avg, 2) AS efficiency_improvement
FROM HalfStats h1
JOIN HalfStats h2 ON h1.driver_id = h2.driver_id AND h1.half = 1 AND h2.half = 2 AND h2.half_avg > h1.half_avg
JOIN drivers d ON h1.driver_id = d.driver_id
ORDER BY efficiency_improvement DESC, d.driver_name ASC;
```

```sql:solution:mssql
WITH HalfStats AS (
    SELECT
        [driver_id],
        CASE WHEN MONTH([trip_date]) <= 6 THEN 1 ELSE 2 END AS half,
        AVG(1.0 * [distance_km] / [fuel_consumed]) AS half_avg
    FROM [trips]
    GROUP BY [driver_id], CASE WHEN MONTH([trip_date]) <= 6 THEN 1 ELSE 2 END
)
SELECT
    h1.[driver_id],
    d.[driver_name],
    ROUND(h1.half_avg, 2) AS [first_half_avg],
    ROUND(h2.half_avg, 2) AS [second_half_avg],
    ROUND(h2.half_avg - h1.half_avg, 2) AS [efficiency_improvement]
FROM HalfStats h1
JOIN HalfStats h2 ON h1.[driver_id] = h2.[driver_id] AND h1.half = 1 AND h2.half = 2 AND h2.half_avg > h1.half_avg
JOIN [drivers] d ON h1.[driver_id] = d.[driver_id]
ORDER BY [efficiency_improvement] DESC, d.[driver_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS drivers (
    driver_id INT,
    driver_name VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS trips (
    trip_id INT,
    driver_id INT,
    trip_date DATE,
    distance_km DECIMAL(8, 2),
    fuel_consumed DECIMAL(6, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'drivers')
CREATE TABLE [drivers] (
    [driver_id] INT,
    [driver_name] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'trips')
CREATE TABLE [trips] (
    [trip_id] INT,
    [driver_id] INT,
    [trip_date] DATE,
    [distance_km] DECIMAL(8, 2),
    [fuel_consumed] DECIMAL(6, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Alice');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'Bob');
INSERT INTO drivers (driver_id, driver_name) VALUES (3, 'Charlie');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-02-15', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-08-20', 120.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-03-10', 150.00, 15.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-09-05', 140.00, 15.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (5, 3, '2023-04-12', 200.00, 20.00);
```

```testcase:001-sample:sample:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Alice');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'Bob');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (3, 'Charlie');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-02-15', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-08-20', 120.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-03-10', 150.00, 15.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-09-05', 140.00, 15.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (5, 3, '2023-04-12', 200.00, 20.00);
```

```testcase:002-sample:sample:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (10, 'Dan');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 10, '2023-01-10', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 10, '2023-02-10', 120.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 10, '2023-07-10', 150.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 10, '2023-08-10', 170.00, 10.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (10, 'Dan');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 10, '2023-01-10', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 10, '2023-02-10', 120.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 10, '2023-07-10', 150.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 10, '2023-08-10', 170.00, 10.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Equal');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-03-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-09-01', 100.00, 10.00);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Equal');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-03-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-09-01', 100.00, 10.00);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Half 1 Only');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-15', 100.00, 10.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Half 1 Only');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-15', 100.00, 10.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Half 2 Only');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-07-15', 100.00, 10.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Half 2 Only');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-07-15', 100.00, 10.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Zara');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'Alan');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-07-01', 150.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-07-01', 150.00, 10.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Zara');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'Alan');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-07-01', 150.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-07-01', 150.00, 10.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Border Driver');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-06-30', 80.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-07-01', 120.00, 10.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Border Driver');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-06-30', 80.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-07-01', 120.00, 10.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Precise');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-02-01', 100.00, 7.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-08-01', 100.00, 6.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Precise');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-02-01', 100.00, 7.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-08-01', 100.00, 6.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'EV Switch');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 50.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-10-01', 500.00, 10.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'EV Switch');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 50.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-10-01', 500.00, 10.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Idle Driver');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Idle Driver');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Pro');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-03-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 1, '2023-05-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 1, '2023-07-01', 150.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (5, 1, '2023-11-01', 150.00, 10.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Pro');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-03-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 1, '2023-05-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 1, '2023-07-01', 150.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (5, 1, '2023-11-01', 150.00, 10.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Tiny Gain');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-07-01', 100.10, 10.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Tiny Gain');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-07-01', 100.10, 10.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (999999, 'Fleet Chief');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (888888, 999999, '2023-02-01', 200.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (888889, 999999, '2023-09-01', 300.00, 10.00);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (999999, 'Fleet Chief');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (888888, 999999, '2023-02-01', 200.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (888889, 999999, '2023-09-01', 300.00, 10.00);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'D1');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'D2');
INSERT INTO drivers (driver_id, driver_name) VALUES (3, 'D3');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-07-01', 120.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-07-01', 140.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (5, 3, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (6, 3, '2023-07-01', 110.00, 10.00);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'D1');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'D2');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (3, 'D3');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-07-01', 120.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-07-01', 140.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (5, 3, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (6, 3, '2023-07-01', 110.00, 10.00);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'A');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'B');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 50.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-08-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-01-01', 60.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-08-01', 120.00, 10.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'A');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'B');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 50.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-08-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-01-01', 60.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-08-01', 120.00, 10.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'W1');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'W2');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-08-01', 50.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-01-01', 120.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-08-01', 60.00, 10.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'W1');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'W2');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-08-01', 50.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-01-01', 120.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-08-01', 60.00, 10.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Fractional');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-03-01', 85.50, 7.25);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-09-01', 95.50, 6.75);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Fractional');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-03-01', 85.50, 7.25);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-09-01', 95.50, 6.75);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Empty Trips');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Empty Trips');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Sam');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'Sam');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-08-01', 150.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-08-01', 120.00, 10.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Sam');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'Sam');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-08-01', 150.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-08-01', 120.00, 10.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Multi Trip');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-02-01', 50.00, 5.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-02-01', 70.00, 7.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 1, '2023-08-01', 80.00, 5.00);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Multi Trip');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-02-01', 50.00, 5.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-02-01', 70.00, 7.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 1, '2023-08-01', 80.00, 5.00);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Year Extent');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-12-31', 200.00, 10.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Year Extent');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-12-31', 200.00, 10.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Zero Round');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-07-01', 100.004, 10.00);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Zero Round');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-01', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-07-01', 100.004, 10.00);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO drivers (driver_id, driver_name) VALUES (1, 'Alpha');
INSERT INTO drivers (driver_id, driver_name) VALUES (2, 'Bravo');
INSERT INTO drivers (driver_id, driver_name) VALUES (3, 'Charlie');
INSERT INTO drivers (driver_id, driver_name) VALUES (4, 'Delta');
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (1, 1, '2023-01-10', 100.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (2, 1, '2023-07-15', 130.00, 10.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (3, 2, '2023-02-20', 150.00, 15.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (4, 2, '2023-08-25', 180.00, 15.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (5, 3, '2023-03-05', 200.00, 20.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (6, 3, '2023-09-10', 180.00, 20.00);
INSERT INTO trips (trip_id, driver_id, trip_date, distance_km, fuel_consumed) VALUES (7, 4, '2023-04-12', 100.00, 10.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (1, 'Alpha');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (2, 'Bravo');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (3, 'Charlie');
INSERT INTO [drivers] ([driver_id], [driver_name]) VALUES (4, 'Delta');
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (1, 1, '2023-01-10', 100.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (2, 1, '2023-07-15', 130.00, 10.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (3, 2, '2023-02-20', 150.00, 15.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (4, 2, '2023-08-25', 180.00, 15.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (5, 3, '2023-03-05', 200.00, 20.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (6, 3, '2023-09-10', 180.00, 20.00);
INSERT INTO [trips] ([trip_id], [driver_id], [trip_date], [distance_km], [fuel_consumed]) VALUES (7, 4, '2023-04-12', 100.00, 10.00);
```
