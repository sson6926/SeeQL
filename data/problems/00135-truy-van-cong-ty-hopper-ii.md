---
title: "Truy vấn công ty Hopper II"
slug: "truy-van-cong-ty-hopper-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE", "CTE", "JOIN", "GROUP BY", "ROUND", "DATE TIME"]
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
Mỗi dòng chứa thông tin về mã chuyến đi, mã khách hàng và ngày yêu cầu chuyến đi.

Bảng: `AcceptedRides`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| driver_id | int |
| ride_distance | int |
| ride_duration | int |

`ride_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về các chuyến đi được chấp nhận bởi tài xế.

Viết giải pháp SQL để báo cáo tỷ lệ phần trăm tài xế đang làm việc (`working_percentage`) cho từng tháng trong năm **2020** (từ tháng 1 đến tháng 12).

Tỷ lệ phần trăm tài xế làm việc trong tháng M được tính theo công thức:  
$$\text{working\_percentage} = \frac{\text{Số lượng tài xế duy nhất hoàn thành ít nhất 1 chuyến đi được chấp nhận trong tháng M}}{\text{Số lượng tài xế đang hoạt động tính đến hết tháng M}} \times 100$$

Làm tròn kết quả đến **hai chữ số thập phân**. Nếu trong tháng đó số lượng tài xế đang hoạt động bằng 0, tỷ lệ phần trăm được coi là `0`.

Trả về bảng kết quả gồm các cột `month` và `working_percentage` được sắp xếp theo `month` **tăng dần**.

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

| month | working_percentage |
| :--- | :--- |
| 1 | 0.0 |
| 2 | 0.0 |
| 3 | 25.0 |
| 4 | 0.0 |
| 5 | 0.0 |
| 6 | 40.0 |
| 7 | 20.0 |
| 8 | 20.0 |
| 9 | 0.0 |
| 10 | 0.0 |
| 11 | 33.33 |
| 12 | 16.67 |

#### Giải thích:

- Tháng 1/2020: 2 tài xế hoạt động (10, 8), 0 tài xế có chuyến được chấp nhận -> 0 / 2 * 100 = 0.0%.
- Tháng 2/2020: 3 tài xế hoạt động (10, 8, 5), 0 chuyến được chấp nhận -> 0.0%.
- Tháng 3/2020: 4 tài xế hoạt động (10, 8, 5, 7), 1 tài xế có chuyến được chấp nhận (driver 10 cho chuyến 10) -> 1 / 4 * 100 = 25.0%.
- Tháng 6/2020: 5 tài xế hoạt động, 2 tài xế có chuyến (driver 10 và driver 8) -> 2 / 5 * 100 = 40.0%.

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
ActiveDrivers AS (
    SELECT
        m.month,
        COUNT(DISTINCT d.driver_id) AS active_drivers
    FROM Months m
    LEFT JOIN Drivers d
        ON YEAR(d.join_date) < 2020
        OR (YEAR(d.join_date) = 2020 AND MONTH(d.join_date) <= m.month)
    GROUP BY m.month
),
WorkingDrivers AS (
    SELECT
        MONTH(r.requested_at) AS month,
        COUNT(DISTINCT a.driver_id) AS working_drivers
    FROM Rides r
    JOIN AcceptedRides a ON r.ride_id = a.ride_id
    WHERE YEAR(r.requested_at) = 2020
    GROUP BY MONTH(r.requested_at)
)
SELECT
    a.month,
    IFNULL(ROUND(IFNULL(w.working_drivers, 0) * 100.0 / NULLIF(a.active_drivers, 0), 2), 0) AS working_percentage
FROM ActiveDrivers a
LEFT JOIN WorkingDrivers w ON a.month = w.month
ORDER BY a.month ASC;
```

```sql:solution:mssql
WITH Months AS (
    SELECT 1 AS month
    UNION ALL
    SELECT month + 1 FROM Months WHERE month < 12
),
ActiveDrivers AS (
    SELECT
        m.[month],
        COUNT(DISTINCT d.[driver_id]) AS active_drivers
    FROM Months m
    LEFT JOIN [Drivers] d
        ON YEAR(d.[join_date]) < 2020
        OR (YEAR(d.[join_date]) = 2020 AND MONTH(d.[join_date]) <= m.[month])
    GROUP BY m.[month]
),
WorkingDrivers AS (
    SELECT
        MONTH(r.[requested_at]) AS month,
        COUNT(DISTINCT a.[driver_id]) AS working_drivers
    FROM [Rides] r
    JOIN [AcceptedRides] a ON r.[ride_id] = a.[ride_id]
    WHERE YEAR(r.[requested_at]) = 2020
    GROUP BY MONTH(r.[requested_at])
)
SELECT
    a.[month],
    ISNULL(ROUND(ISNULL(w.[working_drivers], 0) * 100.0 / NULLIF(CAST(a.[active_drivers] AS FLOAT), 0), 2), 0) AS working_percentage
FROM ActiveDrivers a
LEFT JOIN WorkingDrivers w ON a.[month] = w.[month]
ORDER BY a.[month] ASC;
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
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 10);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 2, 15, 20);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 2, 15, 20);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (25, 50, '2020-06-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (25, 1, 60, 90);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (25, 50, '2020-06-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (25, 1, 60, 90);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (25, 50, '2020-06-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (25, 1, 60, 90);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (26, 50, '2020-07-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (26, 1, 72, 108);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (25, 50, '2020-06-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (25, 1, 60, 90);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (26, 50, '2020-07-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (26, 1, 72, 108);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (25, 50, '2020-06-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (25, 1, 60, 90);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (25, 50, '2020-06-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (25, 1, 60, 90);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (25, 50, '2020-06-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (25, 1, 60, 90);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (26, 50, '2020-07-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (26, 1, 72, 108);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (25, 50, '2020-06-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (25, 1, 60, 90);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (26, 50, '2020-07-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (26, 1, 72, 108);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (25, 50, '2020-06-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (25, 1, 60, 90);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (25, 50, '2020-06-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (25, 1, 60, 90);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (23, 50, '2020-04-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (23, 1, 36, 54);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (24, 50, '2020-05-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (24, 1, 48, 72);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (25, 50, '2020-06-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (25, 1, 60, 90);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (26, 50, '2020-07-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (26, 1, 72, 108);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (23, 50, '2020-04-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (23, 1, 36, 54);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (24, 50, '2020-05-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (24, 1, 48, 72);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (25, 50, '2020-06-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (25, 1, 60, 90);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (26, 50, '2020-07-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (26, 1, 72, 108);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (21, 50, '2020-02-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (21, 1, 12, 18);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (22, 50, '2020-03-10');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (22, 1, 24, 36);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-06-01');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (21, 50, '2020-02-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (21, 1, 12, 18);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (22, 50, '2020-03-10');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (22, 1, 24, 36);
```

