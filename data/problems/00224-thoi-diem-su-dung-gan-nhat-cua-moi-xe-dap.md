---
title: "Thời điểm sử dụng gần nhất của mỗi xe đạp"
slug: "thoi-diem-su-dung-gan-nhat-cua-moi-xe-dap"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Bikes`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| bike_number | varchar |
| start_time | datetime |
| end_time | datetime |

`ride_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một chuyến đi xe đạp, bao gồm mã chuyến đi (`ride_id`), biển số xe đạp (`bike_number`), thời gian bắt đầu chuyến đi (`start_time`) và thời gian kết thúc chuyến đi (`end_time`).

Viết một giải pháp SQL để tìm thời điểm sử dụng gần đây nhất (thời gian kết thúc chuyến đi muộn nhất - `end_time`) của mỗi chiếc xe đạp.

Trả về bảng kết quả gồm `bike_number` và `end_time`. Sắp xếp bảng kết quả theo `end_time` theo **thứ tự giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Bikes`:

| ride_id | bike_number | start_time | end_time |
| :--- | :--- | :--- | :--- |
| 1 | W00576 | 2012-03-25 11:30:00 | 2012-03-25 12:40:00 |
| 2 | W00300 | 2012-03-25 10:30:00 | 2012-03-25 10:50:00 |
| 3 | W00455 | 2012-03-26 14:30:00 | 2012-03-26 17:40:00 |
| 4 | W00455 | 2012-03-25 12:30:00 | 2012-03-25 13:40:00 |
| 5 | W00576 | 2012-03-25 08:10:00 | 2012-03-25 09:10:00 |
| 6 | W00576 | 2012-03-28 02:30:00 | 2012-03-28 02:50:00 |

#### Kết quả đầu ra (Output):

| bike_number | end_time |
| :--- | :--- |
| W00576 | 2012-03-28 02:50:00 |
| W00455 | 2012-03-26 17:40:00 |
| W00300 | 2012-03-25 10:50:00 |

#### Giải thích:

- Xe đạp `W00576` có 3 chuyến đi, thời điểm kết thúc muộn nhất là vào `2012-03-28 02:50:00`.
- Xe đạp `W00455` có 2 chuyến đi, thời điểm kết thúc muộn nhất là vào `2012-03-26 17:40:00`.
- Xe đạp `W00300` có 1 chuyến đi, kết thúc vào `2012-03-25 10:50:00`.
- Kết quả được sắp xếp giảm dần theo `end_time`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    bike_number,
    MAX(end_time) AS end_time
FROM Bikes
GROUP BY bike_number
ORDER BY end_time DESC;
```

```sql:solution:mssql
SELECT
    [bike_number],
    MAX([end_time]) AS end_time
FROM [Bikes]
GROUP BY [bike_number]
ORDER BY end_time DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Bikes (
    ride_id INT,
    bike_number VARCHAR(100),
    start_time DATETIME,
    end_time DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Bikes')
CREATE TABLE [Bikes] (
    [ride_id] INT,
    [bike_number] VARCHAR(100),
    [start_time] DATETIME,
    [end_time] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'W00576', '2012-03-25 11:30:00', '2012-03-25 12:40:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'W00300', '2012-03-25 10:30:00', '2012-03-25 10:50:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'W00455', '2012-03-26 14:30:00', '2012-03-26 17:40:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'W00455', '2012-03-25 12:30:00', '2012-03-25 13:40:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'W00576', '2012-03-25 08:10:00', '2012-03-25 09:10:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'W00576', '2012-03-28 02:30:00', '2012-03-28 02:50:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'W00576', '2012-03-25 11:30:00', '2012-03-25 12:40:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'W00300', '2012-03-25 10:30:00', '2012-03-25 10:50:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'W00455', '2012-03-26 14:30:00', '2012-03-26 17:40:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'W00455', '2012-03-25 12:30:00', '2012-03-25 13:40:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'W00576', '2012-03-25 08:10:00', '2012-03-25 09:10:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'W00576', '2012-03-28 02:30:00', '2012-03-28 02:50:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B01', '2023-01-01 10:00:00', '2023-01-01 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B02', '2023-01-01 12:00:00', '2023-01-01 13:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B01', '2023-01-01 10:00:00', '2023-01-01 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B02', '2023-01-01 12:00:00', '2023-01-01 13:00:00');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'BIKE-99', '2023-05-10 08:00:00', '2023-05-10 08:30:00');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'BIKE-99', '2023-05-10 08:00:00', '2023-05-10 08:30:00');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2023-05-01 08:00:00', '2023-05-01 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B1', '2023-05-02 08:00:00', '2023-05-02 09:30:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B1', '2023-05-03 08:00:00', '2023-05-03 10:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2023-05-01 08:00:00', '2023-05-01 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B1', '2023-05-02 08:00:00', '2023-05-02 09:30:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B1', '2023-05-03 08:00:00', '2023-05-03 10:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2023-05-10 08:00:00', '2023-05-10 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B2', '2023-05-09 08:00:00', '2023-05-09 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B3', '2023-05-08 08:00:00', '2023-05-08 10:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2023-05-10 08:00:00', '2023-05-10 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B2', '2023-05-09 08:00:00', '2023-05-09 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B3', '2023-05-08 08:00:00', '2023-05-08 10:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B3', '2023-05-08 08:00:00', '2023-05-08 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B2', '2023-05-09 08:00:00', '2023-05-09 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B1', '2023-05-10 08:00:00', '2023-05-10 10:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B3', '2023-05-08 08:00:00', '2023-05-08 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B2', '2023-05-09 08:00:00', '2023-05-09 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B1', '2023-05-10 08:00:00', '2023-05-10 10:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2023-06-01 08:00:00', '2023-06-01 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B2', '2023-06-01 09:00:00', '2023-06-01 12:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2023-06-01 08:00:00', '2023-06-01 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B2', '2023-06-01 09:00:00', '2023-06-01 12:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'NightBike', '2023-06-01 23:30:00', '2023-06-02 01:15:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'DayBike', '2023-06-01 10:00:00', '2023-06-01 11:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'NightBike', '2023-06-01 23:30:00', '2023-06-02 01:15:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'DayBike', '2023-06-01 10:00:00', '2023-06-01 11:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'YearEnd', '2022-12-31 23:50:00', '2023-01-01 00:20:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'OldYear', '2022-12-30 10:00:00', '2022-12-30 11:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'YearEnd', '2022-12-31 23:50:00', '2023-01-01 00:20:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'OldYear', '2022-12-30 10:00:00', '2022-12-30 11:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2023-07-01 12:00:00', '2023-07-01 12:30:45');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B1', '2023-07-01 13:00:00', '2023-07-01 13:30:12');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2023-07-01 12:00:00', '2023-07-01 12:30:45');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B1', '2023-07-01 13:00:00', '2023-07-01 13:30:12');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B#101-A', '2023-08-01 10:00:00', '2023-08-01 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B#101_B', '2023-08-01 11:00:00', '2023-08-01 12:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B#101-A', '2023-08-01 10:00:00', '2023-08-01 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B#101_B', '2023-08-01 11:00:00', '2023-08-01 12:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'Bike_1', '2023-09-01 10:00:00', '2023-09-01 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'Bike_1', '2023-09-02 10:00:00', '2023-09-02 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'Bike_2', '2023-09-03 10:00:00', '2023-09-03 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'Bike_2', '2023-09-04 10:00:00', '2023-09-04 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'Bike_3', '2023-09-05 10:00:00', '2023-09-05 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'Bike_3', '2023-09-06 10:00:00', '2023-09-06 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (7, 'Bike_4', '2023-09-07 10:00:00', '2023-09-07 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (8, 'Bike_4', '2023-09-08 10:00:00', '2023-09-08 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (9, 'Bike_5', '2023-09-09 10:00:00', '2023-09-09 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (10, 'Bike_5', '2023-09-010 10:00:00', '2023-09-010 11:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'Bike_1', '2023-09-01 10:00:00', '2023-09-01 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'Bike_1', '2023-09-02 10:00:00', '2023-09-02 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'Bike_2', '2023-09-03 10:00:00', '2023-09-03 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'Bike_2', '2023-09-04 10:00:00', '2023-09-04 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'Bike_3', '2023-09-05 10:00:00', '2023-09-05 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'Bike_3', '2023-09-06 10:00:00', '2023-09-06 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (7, 'Bike_4', '2023-09-07 10:00:00', '2023-09-07 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (8, 'Bike_4', '2023-09-08 10:00:00', '2023-09-08 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (9, 'Bike_5', '2023-09-09 10:00:00', '2023-09-09 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (10, 'Bike_5', '2023-09-010 10:00:00', '2023-09-010 11:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'DominantBike', '2023-10-01 08:00:00', '2023-10-01 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'DominantBike', '2023-10-02 08:00:00', '2023-10-02 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'DominantBike', '2023-10-03 08:00:00', '2023-10-03 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'DominantBike', '2023-10-04 08:00:00', '2023-10-04 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'DominantBike', '2023-10-05 08:00:00', '2023-10-05 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'RareBike', '2023-10-01 07:00:00', '2023-10-01 07:30:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'DominantBike', '2023-10-01 08:00:00', '2023-10-01 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'DominantBike', '2023-10-02 08:00:00', '2023-10-02 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'DominantBike', '2023-10-03 08:00:00', '2023-10-03 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'DominantBike', '2023-10-04 08:00:00', '2023-10-04 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'DominantBike', '2023-10-05 08:00:00', '2023-10-05 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'RareBike', '2023-10-01 07:00:00', '2023-10-01 07:30:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1000001, 'BX', '2023-11-01 08:00:00', '2023-11-01 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1000002, 'BY', '2023-11-02 08:00:00', '2023-11-02 09:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1000001, 'BX', '2023-11-01 08:00:00', '2023-11-01 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1000002, 'BY', '2023-11-02 08:00:00', '2023-11-02 09:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2023-11-15 08:00:00', '2023-11-15 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B1', '2023-11-15 14:00:00', '2023-11-15 15:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B2', '2023-11-15 09:00:00', '2023-11-15 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'B2', '2023-11-15 16:00:00', '2023-11-15 17:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2023-11-15 08:00:00', '2023-11-15 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B1', '2023-11-15 14:00:00', '2023-11-15 15:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B2', '2023-11-15 09:00:00', '2023-11-15 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'B2', '2023-11-15 16:00:00', '2023-11-15 17:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'InstantBike', '2023-12-01 10:00:00', '2023-12-01 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'NormalBike', '2023-12-01 09:00:00', '2023-12-01 11:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'InstantBike', '2023-12-01 10:00:00', '2023-12-01 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'NormalBike', '2023-12-01 09:00:00', '2023-12-01 11:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2024-01-01 10:00:00', '2024-01-01 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B2', '2024-01-02 10:00:00', '2024-01-02 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B3', '2024-01-03 10:00:00', '2024-01-03 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'B4', '2024-01-04 10:00:00', '2024-01-04 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'B5', '2024-01-05 10:00:00', '2024-01-05 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'B6', '2024-01-06 10:00:00', '2024-01-06 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (7, 'B7', '2024-01-07 10:00:00', '2024-01-07 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (8, 'B8', '2024-01-08 10:00:00', '2024-01-08 11:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2024-01-01 10:00:00', '2024-01-01 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B2', '2024-01-02 10:00:00', '2024-01-02 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B3', '2024-01-03 10:00:00', '2024-01-03 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'B4', '2024-01-04 10:00:00', '2024-01-04 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'B5', '2024-01-05 10:00:00', '2024-01-05 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'B6', '2024-01-06 10:00:00', '2024-01-06 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (7, 'B7', '2024-01-07 10:00:00', '2024-01-07 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (8, 'B8', '2024-01-08 10:00:00', '2024-01-08 11:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B1', '2024-02-10 10:00:00', '2024-02-10 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B1', '2024-02-05 10:00:00', '2024-02-05 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B1', '2024-02-01 10:00:00', '2024-02-01 11:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B1', '2024-02-10 10:00:00', '2024-02-10 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B1', '2024-02-05 10:00:00', '2024-02-05 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B1', '2024-02-01 10:00:00', '2024-02-01 11:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'Alpha', '2024-03-01 01:00:00', '2024-03-01 02:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'Beta', '2024-03-02 01:00:00', '2024-03-02 02:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'Gamma', '2024-03-03 01:00:00', '2024-03-03 02:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'Delta', '2024-03-04 01:00:00', '2024-03-04 02:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'Alpha', '2024-03-01 01:00:00', '2024-03-01 02:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'Beta', '2024-03-02 01:00:00', '2024-03-02 02:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'Gamma', '2024-03-03 01:00:00', '2024-03-03 02:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'Delta', '2024-03-04 01:00:00', '2024-03-04 02:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'LeapBike', '2024-02-29 11:00:00', '2024-02-29 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'PreLeap', '2024-02-28 11:00:00', '2024-02-28 12:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'LeapBike', '2024-02-29 11:00:00', '2024-02-29 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'PreLeap', '2024-02-28 11:00:00', '2024-02-28 12:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'Bike_1', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'Bike_2', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'Bike_3', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'Bike_4', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'Bike_1', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'Bike_2', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'Bike_3', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'Bike_4', '2024-04-01 08:00:00', '2024-04-01 09:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B2', '2024-05-01 08:00:00', '2024-05-01 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B3', '2024-05-01 08:00:00', '2024-05-01 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B1', '2024-05-02 08:00:00', '2024-05-02 13:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'B2', '2024-05-02 08:00:00', '2024-05-02 14:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'B3', '2024-05-02 08:00:00', '2024-05-02 15:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'B1', '2024-05-03 08:00:00', '2024-05-03 16:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (7, 'B2', '2024-05-03 08:00:00', '2024-05-03 17:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (8, 'B3', '2024-05-03 08:00:00', '2024-05-03 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (9, 'B1', '2024-05-04 08:00:00', '2024-05-04 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (10, 'B2', '2024-05-04 08:00:00', '2024-05-04 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (11, 'B3', '2024-05-04 08:00:00', '2024-05-04 13:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (12, 'B1', '2024-05-05 08:00:00', '2024-05-05 14:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B2', '2024-05-01 08:00:00', '2024-05-01 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B3', '2024-05-01 08:00:00', '2024-05-01 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B1', '2024-05-02 08:00:00', '2024-05-02 13:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'B2', '2024-05-02 08:00:00', '2024-05-02 14:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'B3', '2024-05-02 08:00:00', '2024-05-02 15:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'B1', '2024-05-03 08:00:00', '2024-05-03 16:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (7, 'B2', '2024-05-03 08:00:00', '2024-05-03 17:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (8, 'B3', '2024-05-03 08:00:00', '2024-05-03 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (9, 'B1', '2024-05-04 08:00:00', '2024-05-04 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (10, 'B2', '2024-05-04 08:00:00', '2024-05-04 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (11, 'B3', '2024-05-04 08:00:00', '2024-05-04 13:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (12, 'B1', '2024-05-05 08:00:00', '2024-05-05 14:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'A', '2024-06-01 10:00:00', '2024-06-01 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B', '2024-06-01 11:00:00', '2024-06-01 12:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'A', '2024-06-01 10:00:00', '2024-06-01 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B', '2024-06-01 11:00:00', '2024-06-01 12:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'Bike_15', '2024-07-15 10:00:00', '2024-07-15 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'Bike_14', '2024-07-14 10:00:00', '2024-07-14 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'Bike_13', '2024-07-13 10:00:00', '2024-07-13 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'Bike_12', '2024-07-12 10:00:00', '2024-07-12 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'Bike_11', '2024-07-11 10:00:00', '2024-07-11 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'Bike_10', '2024-07-10 10:00:00', '2024-07-10 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (7, 'Bike_09', '2024-07-09 10:00:00', '2024-07-09 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (8, 'Bike_08', '2024-07-08 10:00:00', '2024-07-08 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (9, 'Bike_07', '2024-07-07 10:00:00', '2024-07-07 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (10, 'Bike_06', '2024-07-06 10:00:00', '2024-07-06 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (11, 'Bike_05', '2024-07-05 10:00:00', '2024-07-05 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (12, 'Bike_04', '2024-07-04 10:00:00', '2024-07-04 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (13, 'Bike_03', '2024-07-03 10:00:00', '2024-07-03 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (14, 'Bike_02', '2024-07-02 10:00:00', '2024-07-02 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (15, 'Bike_01', '2024-07-01 10:00:00', '2024-07-01 12:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'Bike_15', '2024-07-15 10:00:00', '2024-07-15 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'Bike_14', '2024-07-14 10:00:00', '2024-07-14 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'Bike_13', '2024-07-13 10:00:00', '2024-07-13 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'Bike_12', '2024-07-12 10:00:00', '2024-07-12 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'Bike_11', '2024-07-11 10:00:00', '2024-07-11 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'Bike_10', '2024-07-10 10:00:00', '2024-07-10 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (7, 'Bike_09', '2024-07-09 10:00:00', '2024-07-09 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (8, 'Bike_08', '2024-07-08 10:00:00', '2024-07-08 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (9, 'Bike_07', '2024-07-07 10:00:00', '2024-07-07 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (10, 'Bike_06', '2024-07-06 10:00:00', '2024-07-06 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (11, 'Bike_05', '2024-07-05 10:00:00', '2024-07-05 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (12, 'Bike_04', '2024-07-04 10:00:00', '2024-07-04 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (13, 'Bike_03', '2024-07-03 10:00:00', '2024-07-03 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (14, 'Bike_02', '2024-07-02 10:00:00', '2024-07-02 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (15, 'Bike_01', '2024-07-01 10:00:00', '2024-07-01 12:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (1, 'B_2', '2024-08-02 08:00:00', '2024-08-02 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (2, 'B_3', '2024-08-03 08:00:00', '2024-08-03 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (3, 'B_4', '2024-08-04 08:00:00', '2024-08-04 13:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (4, 'B_5', '2024-08-05 08:00:00', '2024-08-05 14:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (5, 'B_1', '2024-08-06 08:00:00', '2024-08-06 15:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (6, 'B_2', '2024-08-07 08:00:00', '2024-08-07 16:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (7, 'B_3', '2024-08-08 08:00:00', '2024-08-08 17:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (8, 'B_4', '2024-08-09 08:00:00', '2024-08-09 18:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (9, 'B_5', '2024-08-10 08:00:00', '2024-08-10 19:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (10, 'B_1', '2024-08-01 08:00:00', '2024-08-01 20:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (11, 'B_2', '2024-08-02 08:00:00', '2024-08-02 21:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (12, 'B_3', '2024-08-03 08:00:00', '2024-08-03 10:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (13, 'B_4', '2024-08-04 08:00:00', '2024-08-04 11:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (14, 'B_5', '2024-08-05 08:00:00', '2024-08-05 12:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (15, 'B_1', '2024-08-06 08:00:00', '2024-08-06 13:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (16, 'B_2', '2024-08-07 08:00:00', '2024-08-07 14:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (17, 'B_3', '2024-08-08 08:00:00', '2024-08-08 15:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (18, 'B_4', '2024-08-09 08:00:00', '2024-08-09 16:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (19, 'B_5', '2024-08-10 08:00:00', '2024-08-10 17:00:00');
INSERT INTO Bikes (ride_id, bike_number, start_time, end_time) VALUES (20, 'B_1', '2024-08-01 08:00:00', '2024-08-01 18:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (1, 'B_2', '2024-08-02 08:00:00', '2024-08-02 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (2, 'B_3', '2024-08-03 08:00:00', '2024-08-03 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (3, 'B_4', '2024-08-04 08:00:00', '2024-08-04 13:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (4, 'B_5', '2024-08-05 08:00:00', '2024-08-05 14:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (5, 'B_1', '2024-08-06 08:00:00', '2024-08-06 15:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (6, 'B_2', '2024-08-07 08:00:00', '2024-08-07 16:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (7, 'B_3', '2024-08-08 08:00:00', '2024-08-08 17:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (8, 'B_4', '2024-08-09 08:00:00', '2024-08-09 18:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (9, 'B_5', '2024-08-10 08:00:00', '2024-08-10 19:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (10, 'B_1', '2024-08-01 08:00:00', '2024-08-01 20:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (11, 'B_2', '2024-08-02 08:00:00', '2024-08-02 21:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (12, 'B_3', '2024-08-03 08:00:00', '2024-08-03 10:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (13, 'B_4', '2024-08-04 08:00:00', '2024-08-04 11:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (14, 'B_5', '2024-08-05 08:00:00', '2024-08-05 12:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (15, 'B_1', '2024-08-06 08:00:00', '2024-08-06 13:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (16, 'B_2', '2024-08-07 08:00:00', '2024-08-07 14:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (17, 'B_3', '2024-08-08 08:00:00', '2024-08-08 15:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (18, 'B_4', '2024-08-09 08:00:00', '2024-08-09 16:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (19, 'B_5', '2024-08-10 08:00:00', '2024-08-10 17:00:00');
INSERT INTO [Bikes] ([ride_id], [bike_number], [start_time], [end_time]) VALUES (20, 'B_1', '2024-08-01 08:00:00', '2024-08-01 18:00:00');
```
