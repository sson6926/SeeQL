---
title: "Tìm tài xế có hiệu suất cao nhất"
slug: "tim-tai-xe-co-hieu-suat-cao-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Drivers`

| Column Name | Type |
| :--- | :--- |
| driver_id | int |
| name | varchar |
| age | int |
| experience | int |
| accidents | int |

`driver_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã tài xế `driver_id`, họ tên, độ tuổi, số năm kinh nghiệm lái xe và số vụ tai nạn từng gặp phải.

Bảng: `Vehicles`

| Column Name | Type |
| :--- | :--- |
| vehicle_id | int |
| driver_id | int |
| model | varchar |
| fuel_type | varchar |
| mileage | int |

`vehicle_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã phương tiện `vehicle_id`, mã tài xế quản lý `driver_id`, kiểu xe, loại nhiên liệu sử dụng `fuel_type`, và số dặm đã đi `mileage`.

Bảng: `Trips`

| Column Name | Type |
| :--- | :--- |
| trip_id | int |
| vehicle_id | int |
| distance | int |
| duration | int |
| rating | int |

`trip_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về chuyến đi: mã chuyến đi `trip_id`, mã xe thực hiện `vehicle_id`, khoảng cách `distance`, thời gian chuyến đi `duration`, và điểm đánh giá của khách hàng `rating` (từ 1 đến 5).

Viết một giải pháp SQL để tìm **tài xế có hiệu suất cao nhất** cho từng loại nhiên liệu xe (**fuel_type**).  
Tiêu chí đánh giá tài xế được xếp thứ tự ưu tiên như sau:
1. **Điểm đánh giá trung bình (`rating`)**: Làm tròn đến `2` chữ số thập phân, điểm càng cao càng tốt (`DESC`).
2. **Tổng quãng đường đã đi (`distance`)**: Đi được quãng đường càng dài càng tốt (`DESC`).
3. **Số vụ tai nạn (`accidents`)**: Số vụ tai nạn càng ít càng tốt (`ASC`).

Nếu có nhiều tài xế đồng hạng nhất ở cả 3 tiêu chí trong cùng một loại nhiên liệu, đưa tất cả các tài xế đồng hạng đó vào kết quả.

Trả về bảng kết quả gồm các cột `fuel_type`, `driver_id`, `rating`, và `distance` sắp xếp theo `fuel_type` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Drivers`:

| driver_id | name | age | experience | accidents |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Alice | 34 | 10 | 1 |
| 2 | Bob | 45 | 20 | 3 |
| 3 | Charlie | 29 | 5 | 0 |

Bảng `Vehicles`:

| vehicle_id | driver_id | model | fuel_type | mileage |
| :--- | :--- | :--- | :--- | :--- |
| 101 | 1 | Sedan | Petrol | 15000 |
| 102 | 1 | Electric | EV | 8000 |
| 103 | 2 | SUV | Petrol | 22000 |
| 104 | 3 | Hatchback | EV | 12000 |

Bảng `Trips`:

| trip_id | vehicle_id | distance | duration | rating |
| :--- | :--- | :--- | :--- | :--- |
| 201 | 101 | 100 | 50 | 5 |
| 202 | 101 | 150 | 70 | 4 |
| 203 | 102 | 200 | 90 | 4 |
| 204 | 103 | 300 | 120 | 5 |
| 205 | 104 | 250 | 100 | 5 |

#### Kết quả đầu ra (Output):

| fuel_type | driver_id | rating | distance |
| :--- | :--- | :--- | :--- |
| EV | 3 | 5.0 | 250 |
| Petrol | 2 | 5.0 | 300 |

#### Giải thích:
- Với loại nhiên liệu `EV`:
  - Tài xế 1 (xe 102): Đánh giá trung bình = 4.0, quãng đường = 200 dặm, tai nạn = 1.
  - Tài xế 3 (xe 104): Đánh giá trung bình = 5.0, quãng đường = 250 dặm, tai nạn = 0.
  - Tài xế 3 có điểm rating cao hơn nên đứng đầu danh mục `EV`.
- Với loại nhiên liệu `Petrol`:
  - Tài xế 1 (xe 101): Đánh giá trung bình = `(5 + 4) / 2 = 4.5`, quãng đường = 250 dặm.
  - Tài xế 2 (xe 103): Đánh giá trung bình = 5.0, quãng đường = 300 dặm.
  - Tài xế 2 có điểm rating cao hơn nên đứng đầu danh mục `Petrol`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH DriverPerf AS (
    SELECT
        v.fuel_type,
        v.driver_id,
        ROUND(AVG(t.rating), 2) AS rating,
        SUM(t.distance) AS distance,
        d.accidents
    FROM Vehicles v
    JOIN Trips t ON v.vehicle_id = t.vehicle_id
    JOIN Drivers d ON v.driver_id = d.driver_id
    GROUP BY v.fuel_type, v.driver_id, d.accidents
),
RankedDrivers AS (
    SELECT
        fuel_type,
        driver_id,
        rating,
        distance,
        RANK() OVER (
            PARTITION BY fuel_type
            ORDER BY rating DESC, distance DESC, accidents ASC
        ) AS rk
    FROM DriverPerf
)
SELECT
    fuel_type,
    driver_id,
    rating,
    distance
FROM RankedDrivers
WHERE rk = 1
ORDER BY fuel_type ASC;
```

```sql:solution:mssql
WITH DriverPerf AS (
    SELECT
        v.[fuel_type],
        v.[driver_id],
        ROUND(AVG(CAST(t.[rating] AS FLOAT)), 2) AS rating,
        SUM(t.[distance]) AS distance,
        d.[accidents]
    FROM [Vehicles] v
    JOIN [Trips] t ON v.[vehicle_id] = t.[vehicle_id]
    JOIN [Drivers] d ON v.[driver_id] = d.[driver_id]
    GROUP BY v.[fuel_type], v.[driver_id], d.[accidents]
),
RankedDrivers AS (
    SELECT
        fuel_type,
        driver_id,
        rating,
        distance,
        RANK() OVER (
            PARTITION BY fuel_type
            ORDER BY rating DESC, distance DESC, accidents ASC
        ) AS rk
    FROM DriverPerf
)
SELECT
    fuel_type,
    driver_id,
    rating,
    distance
FROM RankedDrivers
WHERE rk = 1
ORDER BY fuel_type ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Drivers (
    driver_id INT,
    name VARCHAR(100),
    age INT,
    experience INT,
    accidents INT
);

CREATE TABLE IF NOT EXISTS Vehicles (
    vehicle_id INT,
    driver_id INT,
    model VARCHAR(100),
    fuel_type VARCHAR(50),
    mileage INT
);

CREATE TABLE IF NOT EXISTS Trips (
    trip_id INT,
    vehicle_id INT,
    distance INT,
    duration INT,
    rating INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Drivers')
CREATE TABLE [Drivers] (
    [driver_id] INT,
    [name] VARCHAR(100),
    [age] INT,
    [experience] INT,
    [accidents] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Vehicles')
CREATE TABLE [Vehicles] (
    [vehicle_id] INT,
    [driver_id] INT,
    [model] VARCHAR(100),
    [fuel_type] VARCHAR(50),
    [mileage] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Trips')
CREATE TABLE [Trips] (
    [trip_id] INT,
    [vehicle_id] INT,
    [distance] INT,
    [duration] INT,
    [rating] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Alice', 34, 10, 1);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Bob', 45, 20, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (3, 'Charlie', 29, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (101, 1, 'Sedan', 'Petrol', 15000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (102, 1, 'Electric', 'EV', 8000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (103, 2, 'SUV', 'Petrol', 22000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (104, 3, 'Hatchback', 'EV', 12000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (201, 101, 100, 50, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (202, 101, 150, 70, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (203, 102, 200, 90, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (204, 103, 300, 120, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (205, 104, 250, 100, 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Alice', 34, 10, 1);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Bob', 45, 20, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (3, 'Charlie', 29, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (101, 1, 'Sedan', 'Petrol', 15000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (102, 1, 'Electric', 'EV', 8000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (103, 2, 'SUV', 'Petrol', 22000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (104, 3, 'Hatchback', 'EV', 12000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (201, 101, 100, 50, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (202, 101, 150, 70, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (203, 102, 200, 90, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (204, 103, 300, 120, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (205, 104, 250, 100, 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'David', 40, 15, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Truck', 'Diesel', 50000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 500, 300, 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'David', 40, 15, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Truck', 'Diesel', 50000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 500, 300, 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Solo', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Car', 'Gas', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 50, 20, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 1, 60, 25, 5);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Solo', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Car', 'Gas', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 50, 20, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 1, 60, 25, 5);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'A', 30, 5, 1);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'B', 30, 5, 1);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Sedan', 'Petrol', 1000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'Sedan', 'Petrol', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 200, 60, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'A', 30, 5, 1);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'B', 30, 5, 1);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Sedan', 'Petrol', 1000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'Sedan', 'Petrol', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 200, 60, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Safe', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Risky', 30, 5, 2);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Sedan', 'Diesel', 1000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'Sedan', 'Diesel', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100, 30, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Safe', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Risky', 30, 5, 2);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Sedan', 'Diesel', 1000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'Sedan', 'Diesel', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100, 30, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Twin1', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Twin2', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Sedan', 'Hybrid', 1000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'Sedan', 'Hybrid', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100, 30, 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Twin1', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Twin2', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Sedan', 'Hybrid', 1000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'Sedan', 'Hybrid', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100, 30, 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Multi', 40, 10, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'C1', 'Petrol', 1000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 1, 'C2', 'EV', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 150, 40, 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Multi', 40, 10, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'C1', 'Petrol', 1000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 1, 'C2', 'EV', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 150, 40, 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Active', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Inactive', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'C1', 'Gas', 1000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'C2', 'Gas', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Active', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Inactive', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'C1', 'Gas', 1000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'C2', 'Gas', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'R1', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'C1', 'Petrol', 1000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 1, 100, 30, 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'R1', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'C1', 'Petrol', 1000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 1, 100, 30, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'M1', 'CNG', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 1, 'M2', 'Diesel', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 1, 'M3', 'EV', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (4, 1, 'M4', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 50, 20, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 60, 20, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 3, 70, 20, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 4, 80, 20, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'M1', 'CNG', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 1, 'M2', 'Diesel', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 1, 'M3', 'EV', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (4, 1, 'M4', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 50, 20, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 60, 20, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 3, 70, 20, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 4, 80, 20, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Local', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'CrossCountry', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'EV', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 10, 10, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 5000, 2000, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Local', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'CrossCountry', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'EV', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 10, 10, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 5000, 2000, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'D2', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (3, 'D3', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'Petrol', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'Petrol', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 3, 'V3', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 20, 3);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100, 20, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 3, 100, 20, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'D2', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (3, 'D3', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'Petrol', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'Petrol', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 3, 'V3', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 20, 3);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100, 20, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 3, 100, 20, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (888888, 'Ace', 35, 10, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (999999, 888888, 'V1', 'Hydrogen', 500);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (777777, 999999, 120, 45, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (888888, 'Ace', 35, 10, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (999999, 888888, 'V1', 'Hydrogen', 500);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (777777, 999999, 120, 45, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Bad', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Good', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'Electric', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'Electric', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 1000, 500, 1);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 10, 5, 5);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Bad', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Good', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'Electric', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'Electric', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 1000, 500, 1);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 10, 5, 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'FleetBoss', 45, 15, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Van1', 'Diesel', 1000);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 1, 'Van2', 'Diesel', 2000);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 40, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 150, 50, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'FleetBoss', 45, 15, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Van1', 'Diesel', 1000);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 1, 'Van2', 'Diesel', 2000);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 40, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 150, 50, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'M1', 'Z-BioFuel', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 1, 'M2', 'A-Electric', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 50, 20, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 50, 20, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'M1', 'Z-BioFuel', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 1, 'M2', 'A-Electric', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 50, 20, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 50, 20, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Pro', 35, 10, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Car', 'Hybrid', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 20, 10, 2);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 1, 20, 10, 3);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 1, 20, 10, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 1, 20, 10, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (5, 1, 20, 10, 1);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (6, 1, 20, 10, 2);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (7, 1, 20, 10, 3);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (8, 1, 20, 10, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (9, 1, 20, 10, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (10, 1, 20, 10, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Pro', 35, 10, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Car', 'Hybrid', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 20, 10, 2);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 1, 20, 10, 3);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 1, 20, 10, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 1, 20, 10, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (5, 1, 20, 10, 1);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (6, 1, 20, 10, 2);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (7, 1, 20, 10, 3);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (8, 1, 20, 10, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (9, 1, 20, 10, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (10, 1, 20, 10, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 1, 1);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'M1', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 50, 30, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'D2', 30, 2, 2);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'M2', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (3, 'D3', 30, 3, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 3, 'M3', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 3, 150, 30, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (4, 'D4', 30, 4, 1);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (4, 4, 'M4', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 4, 200, 30, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (5, 'D5', 30, 5, 2);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (5, 5, 'M5', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (5, 5, 250, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (6, 'D6', 30, 6, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (6, 6, 'M6', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (6, 6, 300, 30, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (7, 'D7', 30, 7, 1);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (7, 7, 'M7', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (7, 7, 350, 30, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (8, 'D8', 30, 8, 2);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (8, 8, 'M8', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (8, 8, 400, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (9, 'D9', 30, 9, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (9, 9, 'M9', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (9, 9, 450, 30, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (10, 'D10', 30, 10, 1);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (10, 10, 'M10', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (10, 10, 500, 30, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 1, 1);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'M1', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 50, 30, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'D2', 30, 2, 2);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'M2', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (3, 'D3', 30, 3, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 3, 'M3', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 3, 150, 30, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (4, 'D4', 30, 4, 1);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (4, 4, 'M4', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 4, 200, 30, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (5, 'D5', 30, 5, 2);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (5, 5, 'M5', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (5, 5, 250, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (6, 'D6', 30, 6, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (6, 6, 'M6', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (6, 6, 300, 30, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (7, 'D7', 30, 7, 1);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (7, 7, 'M7', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (7, 7, 350, 30, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (8, 'D8', 30, 8, 2);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (8, 8, 'M8', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (8, 8, 400, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (9, 'D9', 30, 9, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (9, 9, 'M9', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (9, 9, 450, 30, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (10, 'D10', 30, 10, 1);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (10, 10, 'M10', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (10, 10, 500, 30, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'D2', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'Gas', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'Gas', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 2, 100, 30, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 2, 100, 30, 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'D2', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'Gas', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'Gas', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 2, 100, 30, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 2, 100, 30, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'FuelA', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'D2', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'FuelB', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (3, 'D3', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 3, 'V3', 'FuelC', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 3, 100, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (4, 'D4', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (4, 4, 'V4', 'FuelD', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 4, 100, 30, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (5, 'D5', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (5, 5, 'V5', 'FuelE', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (5, 5, 100, 30, 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'FuelA', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'D2', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'FuelB', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (3, 'D3', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 3, 'V3', 'FuelC', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 3, 100, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (4, 'D4', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (4, 4, 'V4', 'FuelD', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 4, 100, 30, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (5, 'D5', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (5, 5, 'V5', 'FuelE', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (5, 5, 100, 30, 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Careful', 25, 2, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Reckless', 40, 20, 10);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'EV', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 500, 100, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 500, 100, 5);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Careful', 25, 2, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Reckless', 40, 20, 10);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'EV', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 500, 100, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 500, 100, 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (10, 'A', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (20, 'B', 30, 5, 0);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (30, 'C', 30, 5, 0);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 10, 'V1', 'EV', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 20, 'V2', 'EV', 100);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 30, 'V3', 'EV', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100, 30, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 3, 100, 30, 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (10, 'A', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (20, 'B', 30, 5, 0);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (30, 'C', 30, 5, 0);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 10, 'V1', 'EV', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 20, 'V2', 'EV', 100);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 30, 'V3', 'EV', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100, 30, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 3, 100, 30, 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'D1', 30, 5, 1);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'V1', 'Petrol', 100);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'D2', 30, 5, 2);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'V2', 'Petrol', 100);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (3, 'D3', 30, 5, 3);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 3, 'V3', 'Petrol', 100);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (4, 'D4', 30, 5, 4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (4, 4, 'V4', 'Petrol', 100);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (5, 'D5', 30, 5, 5);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (5, 5, 'V5', 'Petrol', 100);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 2, 20, 15, 2);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 3, 40, 15, 3);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 4, 60, 15, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 5, 80, 15, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (5, 1, 100, 15, 1);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (6, 2, 120, 15, 2);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (7, 3, 140, 15, 3);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (8, 4, 160, 15, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (9, 5, 180, 15, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (10, 1, 200, 15, 1);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (11, 2, 220, 15, 2);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (12, 3, 240, 15, 3);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (13, 4, 260, 15, 4);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (14, 5, 280, 15, 5);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (15, 1, 300, 15, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'D1', 30, 5, 1);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'V1', 'Petrol', 100);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'D2', 30, 5, 2);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'V2', 'Petrol', 100);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (3, 'D3', 30, 5, 3);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 3, 'V3', 'Petrol', 100);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (4, 'D4', 30, 5, 4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (4, 4, 'V4', 'Petrol', 100);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (5, 'D5', 30, 5, 5);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (5, 5, 'V5', 'Petrol', 100);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 2, 20, 15, 2);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 3, 40, 15, 3);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 4, 60, 15, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 5, 80, 15, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (5, 1, 100, 15, 1);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (6, 2, 120, 15, 2);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (7, 3, 140, 15, 3);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (8, 4, 160, 15, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (9, 5, 180, 15, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (10, 1, 200, 15, 1);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (11, 2, 220, 15, 2);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (12, 3, 240, 15, 3);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (13, 4, 260, 15, 4);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (14, 5, 280, 15, 5);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (15, 1, 300, 15, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (1, 'Driver 1', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (1, 1, 'Model 1', 'Type1', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (1, 1, 100+i*10, 40, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (2, 'Driver 2', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (2, 2, 'Model 2', 'Type2', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (2, 2, 100+i*10, 40, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (3, 'Driver 3', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (3, 3, 'Model 3', 'Type0', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (3, 3, 100+i*10, 40, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (4, 'Driver 4', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (4, 4, 'Model 4', 'Type1', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (4, 4, 100+i*10, 40, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (5, 'Driver 5', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (5, 5, 'Model 5', 'Type2', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (5, 5, 100+i*10, 40, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (6, 'Driver 6', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (6, 6, 'Model 6', 'Type0', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (6, 6, 100+i*10, 40, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (7, 'Driver 7', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (7, 7, 'Model 7', 'Type1', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (7, 7, 100+i*10, 40, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (8, 'Driver 8', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (8, 8, 'Model 8', 'Type2', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (8, 8, 100+i*10, 40, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (9, 'Driver 9', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (9, 9, 'Model 9', 'Type0', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (9, 9, 100+i*10, 40, 3);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (10, 'Driver 10', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (10, 10, 'Model 10', 'Type1', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (10, 10, 100+i*10, 40, 4);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (11, 'Driver 11', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (11, 11, 'Model 11', 'Type2', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (11, 11, 100+i*10, 40, 5);
INSERT INTO Drivers (driver_id, name, age, experience, accidents) VALUES (12, 'Driver 12', 30+i, i, i%4);
INSERT INTO Vehicles (vehicle_id, driver_id, model, fuel_type, mileage) VALUES (12, 12, 'Model 12', 'Type0', 1000*i);
INSERT INTO Trips (trip_id, vehicle_id, distance, duration, rating) VALUES (12, 12, 100+i*10, 40, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (1, 'Driver 1', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (1, 1, 'Model 1', 'Type1', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (1, 1, 100+i*10, 40, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (2, 'Driver 2', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (2, 2, 'Model 2', 'Type2', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (2, 2, 100+i*10, 40, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (3, 'Driver 3', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (3, 3, 'Model 3', 'Type0', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (3, 3, 100+i*10, 40, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (4, 'Driver 4', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (4, 4, 'Model 4', 'Type1', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (4, 4, 100+i*10, 40, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (5, 'Driver 5', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (5, 5, 'Model 5', 'Type2', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (5, 5, 100+i*10, 40, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (6, 'Driver 6', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (6, 6, 'Model 6', 'Type0', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (6, 6, 100+i*10, 40, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (7, 'Driver 7', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (7, 7, 'Model 7', 'Type1', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (7, 7, 100+i*10, 40, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (8, 'Driver 8', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (8, 8, 'Model 8', 'Type2', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (8, 8, 100+i*10, 40, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (9, 'Driver 9', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (9, 9, 'Model 9', 'Type0', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (9, 9, 100+i*10, 40, 3);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (10, 'Driver 10', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (10, 10, 'Model 10', 'Type1', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (10, 10, 100+i*10, 40, 4);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (11, 'Driver 11', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (11, 11, 'Model 11', 'Type2', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (11, 11, 100+i*10, 40, 5);
INSERT INTO [Drivers] ([driver_id], [name], [age], [experience], [accidents]) VALUES (12, 'Driver 12', 30+i, i, i%4);
INSERT INTO [Vehicles] ([vehicle_id], [driver_id], [model], [fuel_type], [mileage]) VALUES (12, 12, 'Model 12', 'Type0', 1000*i);
INSERT INTO [Trips] ([trip_id], [vehicle_id], [distance], [duration], [rating]) VALUES (12, 12, 100+i*10, 40, 3);
```
