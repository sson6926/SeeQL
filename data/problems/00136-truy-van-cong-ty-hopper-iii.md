---
title: "Truy vấn công ty Hopper III"
slug: "truy-van-cong-ty-hopper-iii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE", "CTE", "WINDOW FUNCTION", "ROUND", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Drivers`

| Column Name | Type |
| :--- | :--- |
| driver_id | int |
| join_date | date |

`driver_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã tài xế và ngày họ gia nhập công ty Hopper.

Bảng: `Rides`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| user_id | int |
| requested_at | date |

`ride_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã chuyến đi, mã khách hàng và ngày yêu cầu chuyến đi.

Bảng: `AcceptedRides`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| driver_id | int |
| ride_distance | int |
| ride_duration | int |

`ride_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về các chuyến đi được chấp nhận bởi tài xế bao gồm quãng đường (`ride_distance`) và thời lượng (`ride_duration`).

Viết giải pháp SQL để tính **trung bình trượt 3 tháng** (`3-month rolling average`) của tổng quãng đường đi (`average_ride_distance`) và tổng thời lượng đi (`average_ride_duration`) cho từng khoảng thời gian 3 tháng liên tiếp bắt đầu từ tháng 1 đến tháng 10 năm **2020**:
- Tháng 1 tính trung bình của các tháng 1, 2, 3.
- Tháng 2 tính trung bình của các tháng 2, 3, 4.
- ...
- Tháng 10 tính trung bình của các tháng 10, 11, 12.

Nếu một tháng không có chuyến đi nào được chấp nhận, tổng quãng đường và thời lượng của tháng đó được tính là `0`.  
Làm tròn các giá trị trung bình đến **hai chữ số thập phân**.

Trả về bảng kết quả gồm `month`, `average_ride_distance`, `average_ride_duration` được sắp xếp theo `month` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Drivers`:

| driver_id | join_date |
| :--- | :--- |
| 10 | 2019-12-10 |
| 8 | 2020-01-13 |
| 5 | 2020-02-16 |
| 7 | 2020-03-08 |
| 4 | 2020-05-17 |
| 1 | 2020-10-24 |
| 6 | 2021-01-05 |

Bảng `Rides`:

| ride_id | user_id | requested_at |
| :--- | :--- | :--- |
| 6 | 75 | 2019-12-09 |
| 1 | 54 | 2020-02-09 |
| 10 | 63 | 2020-03-04 |
| 19 | 20 | 2020-04-06 |
| 3 | 41 | 2020-06-03 |
| 13 | 52 | 2020-06-22 |
| 7 | 69 | 2020-07-16 |
| 17 | 70 | 2020-08-25 |
| 20 | 81 | 2020-11-02 |
| 5 | 57 | 2020-11-09 |
| 2 | 42 | 2020-12-09 |
| 11 | 68 | 2021-01-11 |
| 15 | 32 | 2021-01-17 |

Bảng `AcceptedRides`:

| ride_id | driver_id | ride_distance | ride_duration |
| :--- | :--- | :--- | :--- |
| 10 | 10 | 63 | 38 |
| 13 | 10 | 73 | 96 |
| 7 | 8 | 100 | 28 |
| 17 | 7 | 119 | 68 |
| 20 | 1 | 121 | 92 |
| 5 | 7 | 42 | 101 |
| 2 | 4 | 6 | 38 |
| 11 | 8 | 37 | 21 |
| 15 | 8 | 108 | 82 |
| 3 | 8 | 89 | 95 |

#### Kết quả đầu ra (Output):

| month | average_ride_distance | average_ride_duration |
| :--- | :--- | :--- |
| 1 | 21.0 | 12.67 |
| 2 | 21.0 | 12.67 |
| 3 | 21.0 | 12.67 |
| 4 | 54.0 | 63.67 |
| 5 | 54.0 | 63.67 |
| 6 | 97.33 | 64.0 |
| 7 | 73.0 | 32.0 |
| 8 | 39.67 | 22.67 |
| 9 | 54.33 | 64.33 |
| 10 | 56.33 | 77.0 |

#### Giải thích:

- Tháng 1: 0 km, 0 phút.
- Tháng 2: 0 km, 0 phút.
- Tháng 3: chuyến 10 -> 63 km, 38 phút.
  Trung bình trượt tháng 1 (tháng 1, 2, 3): $(0 + 0 + 63)/3 = 21.0$, $(0 + 0 + 38)/3 = 12.67$.
- Tháng 4: 0 km, 0 phút.
  Trung bình trượt tháng 2 (tháng 2, 3, 4): $(0 + 63 + 0)/3 = 21.0$, $(0 + 38 + 0)/3 = 12.67$.
- Tương tự cho các tháng tiếp theo đến tháng 10.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE Months AS (
    SELECT 1 AS month
    UNION ALL
    SELECT month + 1 FROM Months WHERE month < 12
),
MonthlyData AS (
    SELECT
        m.month,
        IFNULL(SUM(a.ride_distance), 0) AS ride_distance,
        IFNULL(SUM(a.ride_duration), 0) AS ride_duration
    FROM Months m
    LEFT JOIN Rides r ON m.month = MONTH(r.requested_at) AND YEAR(r.requested_at) = 2020
    LEFT JOIN AcceptedRides a ON r.ride_id = a.ride_id
    GROUP BY m.month
)
SELECT
    month,
    ROUND(AVG(ride_distance) OVER (ORDER BY month ROWS BETWEEN CURRENT ROW AND 2 FOLLOWING), 2) AS average_ride_distance,
    ROUND(AVG(ride_duration) OVER (ORDER BY month ROWS BETWEEN CURRENT ROW AND 2 FOLLOWING), 2) AS average_ride_duration
FROM MonthlyData
ORDER BY month ASC
LIMIT 10;
```

```sql:solution:mssql
WITH Months AS (
    SELECT 1 AS month
    UNION ALL
    SELECT month + 1 FROM Months WHERE month < 12
),
MonthlyData AS (
    SELECT
        m.[month],
        ISNULL(SUM(a.[ride_distance]), 0) AS ride_distance,
        ISNULL(SUM(a.[ride_duration]), 0) AS ride_duration
    FROM Months m
    LEFT JOIN [Rides] r ON m.[month] = MONTH(r.[requested_at]) AND YEAR(r.[requested_at]) = 2020
    LEFT JOIN [AcceptedRides] a ON r.[ride_id] = a.[ride_id]
    GROUP BY m.[month]
)
SELECT TOP 10
    [month],
    ROUND(AVG(CAST([ride_distance] AS FLOAT)) OVER (ORDER BY [month] ROWS BETWEEN CURRENT ROW AND 2 FOLLOWING), 2) AS average_ride_distance,
    ROUND(AVG(CAST([ride_duration] AS FLOAT)) OVER (ORDER BY [month] ROWS BETWEEN CURRENT ROW AND 2 FOLLOWING), 2) AS average_ride_duration
FROM MonthlyData
ORDER BY [month] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Drivers (
    driver_id INT,
    join_date DATE
);

CREATE TABLE IF NOT EXISTS Rides (
    ride_id INT,
    user_id INT,
    requested_at DATE
);

CREATE TABLE IF NOT EXISTS AcceptedRides (
    ride_id INT,
    driver_id INT,
    ride_distance INT,
    ride_duration INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Drivers')
CREATE TABLE [Drivers] (
    [driver_id] INT,
    [join_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Rides')
CREATE TABLE [Rides] (
    [ride_id] INT,
    [user_id] INT,
    [requested_at] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'AcceptedRides')
CREATE TABLE [AcceptedRides] (
    [ride_id] INT,
    [driver_id] INT,
    [ride_distance] INT,
    [ride_duration] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Drivers (driver_id, join_date) values ('10', '2019-12-10');

insert into Drivers (driver_id, join_date) values ('8', '2020-1-13');

insert into Drivers (driver_id, join_date) values ('5', '2020-2-16');

insert into Drivers (driver_id, join_date) values ('7', '2020-3-8');

insert into Drivers (driver_id, join_date) values ('4', '2020-5-17');

insert into Drivers (driver_id, join_date) values ('1', '2020-10-24');

insert into Drivers (driver_id, join_date) values ('6', '2021-1-5');

insert into Rides (ride_id, user_id, requested_at) values ('6', '75', '2019-12-9');

insert into Rides (ride_id, user_id, requested_at) values ('1', '54', '2020-2-9');

insert into Rides (ride_id, user_id, requested_at) values ('10', '63', '2020-3-4');

insert into Rides (ride_id, user_id, requested_at) values ('19', '39', '2020-4-6');

insert into Rides (ride_id, user_id, requested_at) values ('3', '41', '2020-6-3');

insert into Rides (ride_id, user_id, requested_at) values ('13', '52', '2020-6-22');

insert into Rides (ride_id, user_id, requested_at) values ('7', '69', '2020-7-16');

insert into Rides (ride_id, user_id, requested_at) values ('17', '70', '2020-8-25');

insert into Rides (ride_id, user_id, requested_at) values ('20', '81', '2020-11-2');

insert into Rides (ride_id, user_id, requested_at) values ('5', '57', '2020-11-9');

insert into Rides (ride_id, user_id, requested_at) values ('2', '42', '2020-12-9');

insert into Rides (ride_id, user_id, requested_at) values ('11', '68', '2021-1-11');

insert into Rides (ride_id, user_id, requested_at) values ('15', '32', '2021-1-17');

insert into Rides (ride_id, user_id, requested_at) values ('12', '11', '2021-1-19');

insert into Rides (ride_id, user_id, requested_at) values ('14', '18', '2021-1-27');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('10', '10', '63', '38');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('13', '10', '73', '96');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('7', '8', '100', '28');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('17', '7', '119', '68');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('20', '1', '121', '92');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('5', '7', '42', '101');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('2', '4', '6', '38');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('11', '8', '37', '43');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('15', '8', '108', '82');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('12', '8', '38', '34');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('14', '1', '90', '74');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('10', '2019-12-10');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('8', '2020-1-13');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('5', '2020-2-16');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('7', '2020-3-8');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('4', '2020-5-17');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('1', '2020-10-24');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('6', '2021-1-5');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('6', '75', '2019-12-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('1', '54', '2020-2-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('10', '63', '2020-3-4');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('19', '39', '2020-4-6');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('3', '41', '2020-6-3');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('13', '52', '2020-6-22');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('7', '69', '2020-7-16');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('17', '70', '2020-8-25');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('20', '81', '2020-11-2');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('5', '57', '2020-11-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('2', '42', '2020-12-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('11', '68', '2021-1-11');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('15', '32', '2021-1-17');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('12', '11', '2021-1-19');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('14', '18', '2021-1-27');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('10', '10', '63', '38');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('13', '10', '73', '96');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('7', '8', '100', '28');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('17', '7', '119', '68');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('20', '1', '121', '92');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('5', '7', '42', '101');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('2', '4', '6', '38');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('11', '8', '37', '43');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('15', '8', '108', '82');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('12', '8', '38', '34');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('14', '1', '90', '74');
```

```testcase:002-sample:sample:mysql
insert into Drivers (driver_id, join_date) values ('10', '2019-12-10');

insert into Drivers (driver_id, join_date) values ('10', '2019-12-10');

insert into Drivers (driver_id, join_date) values ('8', '2020-1-13');

insert into Drivers (driver_id, join_date) values ('8', '2020-1-13');

insert into Drivers (driver_id, join_date) values ('5', '2020-2-16');

insert into Drivers (driver_id, join_date) values ('5', '2020-2-16');

insert into Drivers (driver_id, join_date) values ('7', '2020-3-8');

insert into Drivers (driver_id, join_date) values ('7', '2020-3-8');

insert into Drivers (driver_id, join_date) values ('4', '2020-5-17');

insert into Drivers (driver_id, join_date) values ('4', '2020-5-17');

insert into Drivers (driver_id, join_date) values ('1', '2020-10-24');

insert into Drivers (driver_id, join_date) values ('1', '2020-10-24');

insert into Drivers (driver_id, join_date) values ('6', '2021-1-5');

insert into Drivers (driver_id, join_date) values ('6', '2021-1-5');

insert into Rides (ride_id, user_id, requested_at) values ('6', '75', '2019-12-9');

insert into Rides (ride_id, user_id, requested_at) values ('6', '75', '2019-12-9');

insert into Rides (ride_id, user_id, requested_at) values ('1', '54', '2020-2-9');

insert into Rides (ride_id, user_id, requested_at) values ('1', '54', '2020-2-9');

insert into Rides (ride_id, user_id, requested_at) values ('10', '63', '2020-3-4');

insert into Rides (ride_id, user_id, requested_at) values ('10', '63', '2020-3-4');

insert into Rides (ride_id, user_id, requested_at) values ('19', '39', '2020-4-6');

insert into Rides (ride_id, user_id, requested_at) values ('19', '39', '2020-4-6');

insert into Rides (ride_id, user_id, requested_at) values ('3', '41', '2020-6-3');

insert into Rides (ride_id, user_id, requested_at) values ('3', '41', '2020-6-3');

insert into Rides (ride_id, user_id, requested_at) values ('13', '52', '2020-6-22');

insert into Rides (ride_id, user_id, requested_at) values ('13', '52', '2020-6-22');

insert into Rides (ride_id, user_id, requested_at) values ('7', '69', '2020-7-16');

insert into Rides (ride_id, user_id, requested_at) values ('7', '69', '2020-7-16');

insert into Rides (ride_id, user_id, requested_at) values ('17', '70', '2020-8-25');

insert into Rides (ride_id, user_id, requested_at) values ('17', '70', '2020-8-25');

insert into Rides (ride_id, user_id, requested_at) values ('20', '81', '2020-11-2');

insert into Rides (ride_id, user_id, requested_at) values ('20', '81', '2020-11-2');

insert into Rides (ride_id, user_id, requested_at) values ('5', '57', '2020-11-9');

insert into Rides (ride_id, user_id, requested_at) values ('5', '57', '2020-11-9');

insert into Rides (ride_id, user_id, requested_at) values ('2', '42', '2020-12-9');

insert into Rides (ride_id, user_id, requested_at) values ('2', '42', '2020-12-9');

insert into Rides (ride_id, user_id, requested_at) values ('11', '68', '2021-1-11');

insert into Rides (ride_id, user_id, requested_at) values ('11', '68', '2021-1-11');

insert into Rides (ride_id, user_id, requested_at) values ('15', '32', '2021-1-17');

insert into Rides (ride_id, user_id, requested_at) values ('15', '32', '2021-1-17');

insert into Rides (ride_id, user_id, requested_at) values ('12', '11', '2021-1-19');

insert into Rides (ride_id, user_id, requested_at) values ('12', '11', '2021-1-19');

insert into Rides (ride_id, user_id, requested_at) values ('14', '18', '2021-1-27');

insert into Rides (ride_id, user_id, requested_at) values ('14', '18', '2021-1-27');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('10', '10', '63', '38');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('10', '10', '63', '38');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('13', '10', '73', '96');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('13', '10', '73', '96');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('7', '8', '100', '28');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('7', '8', '100', '28');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('17', '7', '119', '68');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('17', '7', '119', '68');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('20', '1', '121', '92');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('20', '1', '121', '92');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('5', '7', '42', '101');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('5', '7', '42', '101');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('2', '4', '6', '38');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('2', '4', '6', '38');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('11', '8', '37', '43');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('11', '8', '37', '43');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('15', '8', '108', '82');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('15', '8', '108', '82');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('12', '8', '38', '34');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('12', '8', '38', '34');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('14', '1', '90', '74');

insert into AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) values ('14', '1', '90', '74');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('10', '2019-12-10');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('10', '2019-12-10');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('8', '2020-1-13');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('8', '2020-1-13');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('5', '2020-2-16');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('5', '2020-2-16');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('7', '2020-3-8');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('7', '2020-3-8');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('4', '2020-5-17');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('4', '2020-5-17');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('1', '2020-10-24');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('1', '2020-10-24');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('6', '2021-1-5');

INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('6', '2021-1-5');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('6', '75', '2019-12-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('6', '75', '2019-12-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('1', '54', '2020-2-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('1', '54', '2020-2-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('10', '63', '2020-3-4');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('10', '63', '2020-3-4');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('19', '39', '2020-4-6');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('19', '39', '2020-4-6');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('3', '41', '2020-6-3');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('3', '41', '2020-6-3');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('13', '52', '2020-6-22');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('13', '52', '2020-6-22');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('7', '69', '2020-7-16');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('7', '69', '2020-7-16');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('17', '70', '2020-8-25');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('17', '70', '2020-8-25');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('20', '81', '2020-11-2');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('20', '81', '2020-11-2');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('5', '57', '2020-11-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('5', '57', '2020-11-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('2', '42', '2020-12-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('2', '42', '2020-12-9');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('11', '68', '2021-1-11');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('11', '68', '2021-1-11');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('15', '32', '2021-1-17');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('15', '32', '2021-1-17');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('12', '11', '2021-1-19');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('12', '11', '2021-1-19');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('14', '18', '2021-1-27');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES ('14', '18', '2021-1-27');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('10', '10', '63', '38');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('10', '10', '63', '38');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('13', '10', '73', '96');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('13', '10', '73', '96');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('7', '8', '100', '28');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('7', '8', '100', '28');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('17', '7', '119', '68');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('17', '7', '119', '68');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('20', '1', '121', '92');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('20', '1', '121', '92');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('5', '7', '42', '101');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('5', '7', '42', '101');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('2', '4', '6', '38');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('2', '4', '6', '38');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('11', '8', '37', '43');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('11', '8', '37', '43');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('15', '8', '108', '82');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('15', '8', '108', '82');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('12', '8', '38', '34');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('12', '8', '38', '34');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('14', '1', '90', '74');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES ('14', '1', '90', '74');
```

```testcase:003-sample:sample:mysql
insert into Drivers (driver_id, join_date) values ('10', '2019-12-10');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES ('10', '2019-12-10');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 30, 60);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 30, 60);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-02-10'), (2, 20, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 15, 30), (2, 1, 45, 90);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-02-10'), (2, 20, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 15, 30), (2, 1, 45, 90);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (9, 10, '2020-09-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (9, 1, 90, 180);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (9, 10, '2020-09-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (9, 1, 90, 180);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (9, 10, '2020-09-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (9, 1, 90, 180);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (10, 10, '2020-10-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (10, 1, 100, 200);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (9, 10, '2020-09-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (9, 1, 90, 180);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (10, 10, '2020-10-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (10, 1, 100, 200);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (9, 10, '2020-09-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (9, 1, 90, 180);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (10, 10, '2020-10-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (10, 1, 100, 200);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 10, '2020-11-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 110, 220);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (9, 10, '2020-09-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (9, 1, 90, 180);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (10, 10, '2020-10-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (10, 1, 100, 200);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 10, '2020-11-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 110, 220);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (9, 10, '2020-09-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (9, 1, 90, 180);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (9, 10, '2020-09-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (9, 1, 90, 180);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (9, 10, '2020-09-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (9, 1, 90, 180);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (10, 10, '2020-10-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (10, 1, 100, 200);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (9, 10, '2020-09-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (9, 1, 90, 180);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (10, 10, '2020-10-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (10, 1, 100, 200);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (8, 10, '2020-08-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (8, 1, 80, 160);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (9, 10, '2020-09-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (9, 1, 90, 180);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (10, 10, '2020-10-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (10, 1, 100, 200);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 10, '2020-11-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 110, 220);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (8, 10, '2020-08-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (8, 1, 80, 160);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (9, 10, '2020-09-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (9, 1, 90, 180);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (10, 10, '2020-10-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (10, 1, 100, 200);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 10, '2020-11-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 110, 220);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-01-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 20);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (2, 10, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 1, 20, 40);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (3, 10, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (3, 1, 30, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (4, 10, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (4, 1, 40, 80);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (5, 10, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (5, 1, 50, 100);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (6, 10, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (6, 1, 60, 120);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (7, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (7, 1, 70, 140);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-01-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 20);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (2, 10, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 1, 20, 40);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (3, 10, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (3, 1, 30, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (4, 10, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (4, 1, 40, 80);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (5, 10, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (5, 1, 50, 100);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (6, 10, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (6, 1, 60, 120);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (7, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (7, 1, 70, 140);
```

