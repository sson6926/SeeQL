---
title: "Tổng quãng đường đã di chuyển"
slug: "tong-quang-duong-da-di-chuyen"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| name | varchar |

`user_id` là cột chứa các giá trị duy nhất của bảng này.  
Mỗi dòng chứa mã người dùng (`user_id`) và tên của họ (`name`).

Bảng: `Rides`

| Column Name | Type |
| :--- | :--- |
| ride_id | int |
| user_id | int |
| distance | int |

`ride_id` là cột chứa các giá trị duy nhất của bảng này.  
Mỗi dòng chứa mã chuyến đi (`ride_id`), mã người dùng thực hiện chuyến đi (`user_id`) và quãng đường đã di chuyển (`distance`).

Viết một giải pháp SQL để tính tổng quãng đường đã di chuyển của **mỗi người dùng**.  
Nếu một người dùng chưa hoàn thành bất kỳ chuyến đi nào, quãng đường di chuyển của họ được tính là `0`.

Xuất các cột: `user_id`, `name` và tổng quãng đường với tên cột là `traveled distance`.

Trả về bảng kết quả được sắp xếp theo `user_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | name |
| :--- | :--- |
| 17 | Addison |
| 14 | Ethan |
| 4 | Michael |
| 2 | Avery |
| 10 | Eleanor |

Bảng `Rides`:

| ride_id | user_id | distance |
| :--- | :--- | :--- |
| 72 | 17 | 160 |
| 42 | 14 | 161 |
| 45 | 4 | 59 |
| 32 | 2 | 197 |
| 15 | 4 | 357 |
| 56 | 2 | 196 |
| 10 | 14 | 25 |

#### Kết quả đầu ra (Output):

| user_id | name | traveled distance |
| :--- | :--- | :--- |
| 2 | Avery | 393 |
| 4 | Michael | 416 |
| 10 | Eleanor | 0 |
| 14 | Ethan | 186 |
| 17 | Addison | 160 |

#### Giải thích:

- Người dùng 2 có 2 chuyến đi với quãng đường 197 và 196 -> tổng là 393.
- Người dùng 4 có 2 chuyến đi với 59 và 357 -> tổng là 416.
- Người dùng 10 không có chuyến đi nào -> tổng là 0.
- Người dùng 14 có 2 chuyến đi với 161 và 25 -> tổng là 186.
- Người dùng 17 có 1 chuyến đi với 160 -> tổng là 160.
- Kết quả được sắp xếp tăng dần theo `user_id`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    u.user_id,
    u.name,
    COALESCE(SUM(r.distance), 0) AS `traveled distance`
FROM Users u
LEFT JOIN Rides r ON u.user_id = r.user_id
GROUP BY u.user_id, u.name
ORDER BY u.user_id ASC;
```

```sql:solution:mssql
SELECT
    u.[user_id],
    u.[name],
    COALESCE(SUM(r.[distance]), 0) AS [traveled distance]
FROM [Users] u
LEFT JOIN [Rides] r ON u.[user_id] = r.[user_id]
GROUP BY u.[user_id], u.[name]
ORDER BY u.[user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Rides (
    ride_id INT,
    user_id INT,
    distance INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Rides')
CREATE TABLE [Rides] (
    [ride_id] INT,
    [user_id] INT,
    [distance] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Users (user_id, name) VALUES (17, 'Addison');
INSERT INTO Users (user_id, name) VALUES (14, 'Ethan');
INSERT INTO Users (user_id, name) VALUES (4, 'Michael');
INSERT INTO Users (user_id, name) VALUES (2, 'Avery');
INSERT INTO Users (user_id, name) VALUES (10, 'Eleanor');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (72, 17, 160);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (42, 14, 161);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (45, 4, 59);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (32, 2, 197);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (15, 4, 357);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (56, 2, 196);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 14, 25);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (17, 'Addison');
INSERT INTO [Users] ([user_id], [name]) VALUES (14, 'Ethan');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Michael');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Avery');
INSERT INTO [Users] ([user_id], [name]) VALUES (10, 'Eleanor');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (72, 17, 160);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (42, 14, 161);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (45, 4, 59);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (32, 2, 197);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (15, 4, 357);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (56, 2, 196);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 14, 25);
```

```testcase:002-sample:sample:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Alice');
INSERT INTO Users (user_id, name) VALUES (2, 'Bob');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 100);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Alice');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Bob');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 100);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Solo');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Solo');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Runner');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 1, 50);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Runner');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 1, 50);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Marathoner');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 1, 30);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Marathoner');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 1, 30);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'U1');
INSERT INTO Users (user_id, name) VALUES (2, 'U2');
INSERT INTO Users (user_id, name) VALUES (3, 'U3');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'U1');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'U2');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'U3');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'ZeroRider');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'ZeroRider');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'SpaceTraveler');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 1000000);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 2000000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'SpaceTraveler');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 1000000);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 2000000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (5, 'Five');
INSERT INTO Users (user_id, name) VALUES (1, 'One');
INSERT INTO Users (user_id, name) VALUES (3, 'Three');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 5, 50);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (20, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (30, 3, 30);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'Five');
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'One');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Three');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 5, 50);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (20, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (30, 3, 30);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'O''Neil');
INSERT INTO Users (user_id, name) VALUES (2, 'Anne-Marie');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 15);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 2, 25);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'O''Neil');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Anne-Marie');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 15);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 2, 25);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'User1');
INSERT INTO Users (user_id, name) VALUES (2, 'User2');
INSERT INTO Users (user_id, name) VALUES (3, 'User3');
INSERT INTO Users (user_id, name) VALUES (4, 'User4');
INSERT INTO Users (user_id, name) VALUES (5, 'User5');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 1, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (20, 2, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (30, 3, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (40, 4, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (50, 5, 100);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'User1');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'User2');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'User3');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'User4');
INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'User5');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 1, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (20, 2, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (30, 3, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (40, 4, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (50, 5, 100);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'John Smith');
INSERT INTO Users (user_id, name) VALUES (2, 'John Smith');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 2, 200);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'John Smith');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'John Smith');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 2, 200);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Active');
INSERT INTO Users (user_id, name) VALUES (2, 'Lazy1');
INSERT INTO Users (user_id, name) VALUES (3, 'Lazy2');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 5);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 1, 15);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (4, 1, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (5, 1, 25);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (6, 1, 30);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (7, 1, 35);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (8, 1, 40);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (9, 1, 45);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 1, 50);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Active');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Lazy1');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Lazy2');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 5);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 1, 15);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (4, 1, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (5, 1, 25);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (6, 1, 30);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (7, 1, 35);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (8, 1, 40);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (9, 1, 45);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 1, 50);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (999999, 'BigId');
INSERT INTO Users (user_id, name) VALUES (1000000, 'BiggerId');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 999999, 500);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (999999, 'BigId');
INSERT INTO [Users] ([user_id], [name]) VALUES (1000000, 'BiggerId');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 999999, 500);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'U1');
INSERT INTO Users (user_id, name) VALUES (2, 'U2');
INSERT INTO Users (user_id, name) VALUES (3, 'U3');
INSERT INTO Users (user_id, name) VALUES (4, 'U4');
INSERT INTO Users (user_id, name) VALUES (5, 'U5');
INSERT INTO Users (user_id, name) VALUES (6, 'U6');
INSERT INTO Users (user_id, name) VALUES (7, 'U7');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (100, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (200, 2, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (300, 3, 30);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (400, 4, 40);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (500, 5, 50);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (600, 6, 60);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (700, 7, 70);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'U1');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'U2');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'U3');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'U4');
INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'U5');
INSERT INTO [Users] ([user_id], [name]) VALUES (6, 'U6');
INSERT INTO [Users] ([user_id], [name]) VALUES (7, 'U7');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (100, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (200, 2, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (300, 3, 30);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (400, 4, 40);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (500, 5, 50);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (600, 6, 60);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (700, 7, 70);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Stuck');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 0);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 0);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 1, 0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Stuck');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 0);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 0);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 1, 0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'User_1');
INSERT INTO Users (user_id, name) VALUES (2, 'User_2');
INSERT INTO Users (user_id, name) VALUES (3, 'User_3');
INSERT INTO Users (user_id, name) VALUES (4, 'User_4');
INSERT INTO Users (user_id, name) VALUES (5, 'User_5');
INSERT INTO Users (user_id, name) VALUES (6, 'User_6');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 1, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (30, 3, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (50, 5, 100);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'User_1');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'User_2');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'User_3');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'User_4');
INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'User_5');
INSERT INTO [Users] ([user_id], [name]) VALUES (6, 'User_6');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 1, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (30, 3, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (50, 5, 100);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'A');
INSERT INTO Users (user_id, name) VALUES (2, 'B');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 999);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 888);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 2, 777);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'A');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'B');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 999);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 888);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 2, 777);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'P1');
INSERT INTO Users (user_id, name) VALUES (2, 'P2');
INSERT INTO Users (user_id, name) VALUES (3, 'P3');
INSERT INTO Users (user_id, name) VALUES (4, 'P4');
INSERT INTO Users (user_id, name) VALUES (5, 'P5');
INSERT INTO Users (user_id, name) VALUES (6, 'P6');
INSERT INTO Users (user_id, name) VALUES (7, 'P7');
INSERT INTO Users (user_id, name) VALUES (8, 'P8');
INSERT INTO Users (user_id, name) VALUES (9, 'P9');
INSERT INTO Users (user_id, name) VALUES (10, 'P10');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (101, 2, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (102, 3, 40);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (103, 4, 60);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (104, 5, 80);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (105, 1, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (106, 2, 120);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (107, 3, 140);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (108, 4, 160);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (109, 5, 180);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (110, 1, 200);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (111, 2, 220);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (112, 3, 240);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (113, 4, 260);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (114, 5, 280);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (115, 1, 300);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'P1');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'P2');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'P3');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'P4');
INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'P5');
INSERT INTO [Users] ([user_id], [name]) VALUES (6, 'P6');
INSERT INTO [Users] ([user_id], [name]) VALUES (7, 'P7');
INSERT INTO [Users] ([user_id], [name]) VALUES (8, 'P8');
INSERT INTO [Users] ([user_id], [name]) VALUES (9, 'P9');
INSERT INTO [Users] ([user_id], [name]) VALUES (10, 'P10');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (101, 2, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (102, 3, 40);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (103, 4, 60);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (104, 5, 80);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (105, 1, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (106, 2, 120);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (107, 3, 140);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (108, 4, 160);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (109, 5, 180);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (110, 1, 200);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (111, 2, 220);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (112, 3, 240);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (113, 4, 260);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (114, 5, 280);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (115, 1, 300);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'X');
INSERT INTO Users (user_id, name) VALUES (2, 'Y');
INSERT INTO Users (user_id, name) VALUES (3, 'Z');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 5);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 3, 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'X');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Y');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Z');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 5);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 3, 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'A');
INSERT INTO Users (user_id, name) VALUES (2, 'B');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 0);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 150);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 2, 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'A');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'B');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 0);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 150);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 2, 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'A');
INSERT INTO Users (user_id, name) VALUES (2, 'B');
INSERT INTO Users (user_id, name) VALUES (3, 'C');
INSERT INTO Users (user_id, name) VALUES (4, 'D');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 4, 100);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 4, 200);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'A');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'B');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'C');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'D');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 4, 100);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 4, 200);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (99, 'Z');
INSERT INTO Users (user_id, name) VALUES (50, 'M');
INSERT INTO Users (user_id, name) VALUES (10, 'A');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 10, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 50, 50);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 99, 99);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (99, 'Z');
INSERT INTO [Users] ([user_id], [name]) VALUES (50, 'M');
INSERT INTO [Users] ([user_id], [name]) VALUES (10, 'A');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 10, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 50, 50);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 99, 99);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Alpha');
INSERT INTO Users (user_id, name) VALUES (2, 'Beta');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (1, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (2, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (3, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (4, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (5, 1, 10);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (6, 2, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (7, 2, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (8, 2, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (9, 2, 20);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (10, 2, 20);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Alpha');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Beta');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (1, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (2, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (3, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (4, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (5, 1, 10);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (6, 2, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (7, 2, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (8, 2, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (9, 2, 20);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (10, 2, 20);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'Customer_1');
INSERT INTO Users (user_id, name) VALUES (2, 'Customer_2');
INSERT INTO Users (user_id, name) VALUES (3, 'Customer_3');
INSERT INTO Users (user_id, name) VALUES (4, 'Customer_4');
INSERT INTO Users (user_id, name) VALUES (5, 'Customer_5');
INSERT INTO Users (user_id, name) VALUES (6, 'Customer_6');
INSERT INTO Users (user_id, name) VALUES (7, 'Customer_7');
INSERT INTO Users (user_id, name) VALUES (8, 'Customer_8');
INSERT INTO Users (user_id, name) VALUES (9, 'Customer_9');
INSERT INTO Users (user_id, name) VALUES (10, 'Customer_10');
INSERT INTO Users (user_id, name) VALUES (11, 'Customer_11');
INSERT INTO Users (user_id, name) VALUES (12, 'Customer_12');
INSERT INTO Users (user_id, name) VALUES (13, 'Customer_13');
INSERT INTO Users (user_id, name) VALUES (14, 'Customer_14');
INSERT INTO Users (user_id, name) VALUES (15, 'Customer_15');
INSERT INTO Rides (ride_id, user_id, distance) VALUES (101, 2, 37);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (102, 3, 74);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (103, 4, 111);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (104, 5, 148);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (105, 6, 185);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (106, 7, 22);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (107, 8, 59);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (108, 9, 96);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (109, 10, 133);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (110, 1, 170);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (111, 2, 7);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (112, 3, 44);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (113, 4, 81);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (114, 5, 118);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (115, 6, 155);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (116, 7, 192);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (117, 8, 29);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (118, 9, 66);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (119, 10, 103);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (120, 1, 140);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (121, 2, 177);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (122, 3, 14);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (123, 4, 51);
INSERT INTO Rides (ride_id, user_id, distance) VALUES (124, 5, 88);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'Customer_1');
INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'Customer_2');
INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'Customer_3');
INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'Customer_4');
INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'Customer_5');
INSERT INTO [Users] ([user_id], [name]) VALUES (6, 'Customer_6');
INSERT INTO [Users] ([user_id], [name]) VALUES (7, 'Customer_7');
INSERT INTO [Users] ([user_id], [name]) VALUES (8, 'Customer_8');
INSERT INTO [Users] ([user_id], [name]) VALUES (9, 'Customer_9');
INSERT INTO [Users] ([user_id], [name]) VALUES (10, 'Customer_10');
INSERT INTO [Users] ([user_id], [name]) VALUES (11, 'Customer_11');
INSERT INTO [Users] ([user_id], [name]) VALUES (12, 'Customer_12');
INSERT INTO [Users] ([user_id], [name]) VALUES (13, 'Customer_13');
INSERT INTO [Users] ([user_id], [name]) VALUES (14, 'Customer_14');
INSERT INTO [Users] ([user_id], [name]) VALUES (15, 'Customer_15');
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (101, 2, 37);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (102, 3, 74);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (103, 4, 111);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (104, 5, 148);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (105, 6, 185);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (106, 7, 22);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (107, 8, 59);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (108, 9, 96);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (109, 10, 133);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (110, 1, 170);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (111, 2, 7);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (112, 3, 44);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (113, 4, 81);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (114, 5, 118);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (115, 6, 155);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (116, 7, 192);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (117, 8, 29);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (118, 9, 66);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (119, 10, 103);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (120, 1, 140);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (121, 2, 177);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (122, 3, 14);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (123, 4, 51);
INSERT INTO [Rides] ([ride_id], [user_id], [distance]) VALUES (124, 5, 88);
```
