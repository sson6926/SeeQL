---
title: "Truy vấn công ty Hopper I"
slug: "truy-van-cong-ty-hopper-i"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE", "CTE", "JOIN", "GROUP BY", "DATE TIME"]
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
Mỗi dòng chứa thông tin về mã chuyến đi, mã hành khách và ngày yêu cầu chuyến đi.

Bảng: `AcceptedRides`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| driver_id | int |
| ride_distance | int |
| ride_duration | int |

`ride_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về chuyến đi được tài xế chấp nhận, bao gồm khoảng cách (`ride_distance`) và thời lượng (`ride_duration`).

Viết giải pháp SQL để báo cáo cho từng tháng trong năm **2020** (từ tháng 1 đến tháng 12):
- Số lượng tài xế đang hoạt động (`active_drivers`): Tổng số tài xế đã gia nhập công ty tính đến ngày cuối cùng của tháng đó (bao gồm tài xế gia nhập trước năm 2020 hoặc trong năm 2020 trước hoặc trong tháng đó).
- Số lượng chuyến đi được chấp nhận (`accepted_rides`): Tổng số chuyến đi được yêu cầu trong tháng đó của năm 2020 và đã được tài xế chấp nhận (có trong bảng `AcceptedRides`).

Trả về bảng kết quả gồm các cột `month`, `active_drivers`, `accepted_rides` được sắp xếp theo `month` **tăng dần**.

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

| month | active_drivers | accepted_rides |
| :--- | :--- | :--- |
| 1 | 2 | 0 |
| 2 | 3 | 0 |
| 3 | 4 | 1 |
| 4 | 4 | 0 |
| 5 | 5 | 0 |
| 6 | 5 | 1 |
| 7 | 5 | 1 |
| 8 | 5 | 1 |
| 9 | 5 | 0 |
| 10 | 6 | 0 |
| 11 | 6 | 2 |
| 12 | 6 | 1 |

#### Giải thích:

- Đến hết tháng 1/2020: Có 2 tài xế gia nhập (driver 10 từ 2019 và driver 8 từ tháng 1/2020). Không có chuyến đi được chấp nhận nào trong tháng 1.
- Đến hết tháng 2/2020: Có thêm driver 5 gia nhập -> Tổng cộng 3 tài xế. Chuyến đi 1 yêu cầu trong tháng 2 không có trong AcceptedRides nên số chuyến đi được chấp nhận là 0.
- Đến hết tháng 3/2020: Có thêm driver 7 gia nhập -> 4 tài xế. Chuyến đi 10 được yêu cầu và chấp nhận trong tháng 3 -> 1 chuyến.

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
MonthlyAcceptedRides AS (
    SELECT
        MONTH(r.requested_at) AS month,
        COUNT(a.ride_id) AS accepted_rides
    FROM Rides r
    JOIN AcceptedRides a ON r.ride_id = a.ride_id
    WHERE YEAR(r.requested_at) = 2020
    GROUP BY MONTH(r.requested_at)
)
SELECT
    m.month,
    COUNT(d.driver_id) AS active_drivers,
    IFNULL(r.accepted_rides, 0) AS accepted_rides
FROM Months m
LEFT JOIN Drivers d
    ON (m.month >= MONTH(d.join_date) AND YEAR(d.join_date) = 2020)
    OR YEAR(d.join_date) < 2020
LEFT JOIN MonthlyAcceptedRides r ON m.month = r.month
GROUP BY m.month, r.accepted_rides
ORDER BY m.month ASC;
```

```sql:solution:mssql
WITH Months AS (
    SELECT 1 AS month
    UNION ALL
    SELECT month + 1 FROM Months WHERE month < 12
),
MonthlyAcceptedRides AS (
    SELECT
        MONTH(r.[requested_at]) AS month,
        COUNT(a.[ride_id]) AS accepted_rides
    FROM [Rides] r
    JOIN [AcceptedRides] a ON r.[ride_id] = a.[ride_id]
    WHERE YEAR(r.[requested_at]) = 2020
    GROUP BY MONTH(r.[requested_at])
)
SELECT
    m.[month],
    COUNT(d.[driver_id]) AS active_drivers,
    ISNULL(r.[accepted_rides], 0) AS accepted_rides
FROM Months m
LEFT JOIN [Drivers] d
    ON (m.[month] >= MONTH(d.[join_date]) AND YEAR(d.[join_date]) = 2020)
    OR YEAR(d.[join_date]) < 2020
LEFT JOIN MonthlyAcceptedRides r ON m.[month] = r.[month]
GROUP BY m.[month], r.[accepted_rides]
ORDER BY m.[month] ASC;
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
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (1, 1, 10, 15);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (1, 1, 10, 15);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (2, 2, 20, 25);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (2, 2, 20, 25);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (15, 100, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (15, 1, 50, 75);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (15, 100, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (15, 1, 50, 75);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (15, 100, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (15, 1, 50, 75);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (16, 100, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (16, 1, 60, 90);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (15, 100, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (15, 1, 50, 75);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (16, 100, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (16, 1, 60, 90);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (15, 100, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (15, 1, 50, 75);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (15, 100, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (15, 1, 50, 75);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (15, 100, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (15, 1, 50, 75);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (16, 100, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (16, 1, 60, 90);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (15, 100, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (15, 1, 50, 75);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (16, 100, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (16, 1, 60, 90);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (15, 100, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (15, 1, 50, 75);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (15, 100, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (15, 1, 50, 75);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (13, 100, '2020-04-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (13, 1, 30, 45);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (14, 100, '2020-05-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (14, 1, 40, 60);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (15, 100, '2020-06-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (15, 1, 50, 75);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (16, 100, '2020-07-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (16, 1, 60, 90);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (13, 100, '2020-04-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (13, 1, 30, 45);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (14, 100, '2020-05-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (14, 1, 40, 60);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (15, 100, '2020-06-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (15, 1, 50, 75);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (16, 100, '2020-07-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (16, 1, 60, 90);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, join_date) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (11, 100, '2020-02-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (11, 1, 10, 15);

INSERT INTO Rides (ride_id, user_id, requested_at) VALUES (12, 100, '2020-03-15');

INSERT INTO AcceptedRides (ride_id, driver_id, ride_distance, ride_duration) VALUES (12, 1, 20, 30);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [join_date]) VALUES (1, '2019-12-01'), (2, '2020-03-15');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (1, 10, '2020-01-10'), (2, 20, '2020-03-20');

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (11, 100, '2020-02-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (11, 1, 10, 15);

INSERT INTO [Rides] ([ride_id], [user_id], [requested_at]) VALUES (12, 100, '2020-03-15');

INSERT INTO [AcceptedRides] ([ride_id], [driver_id], [ride_distance], [ride_duration]) VALUES (12, 1, 20, 30);
```

