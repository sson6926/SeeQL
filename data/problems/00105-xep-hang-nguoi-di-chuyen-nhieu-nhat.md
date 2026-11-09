---
title: "Xếp hạng người di chuyển nhiều nhất"
slug: "xep-hang-nguoi-di-chuyen-nhieu-nhat"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "LEFT JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là cột có giá trị duy nhất (khóa chính) của bảng này.  
`name` là tên của người dùng.

Bảng: `Rides`

| Column Name | Type |
| :--- | :--- |
| id | int |
| user_id | int |
| distance | int |

`id` là cột có giá trị duy nhất (khóa chính) của bảng này.  
`user_id` là mã định danh của người dùng đã thực hiện chuyến đi với quãng đường `distance`.

Viết giải pháp SQL để báo cáo tổng quãng đường đã di chuyển (`travelled_distance`) của từng người dùng. Nếu người dùng chưa thực hiện chuyến đi nào, quãng đường di chuyển bằng 0.

Trả về bảng kết quả được sắp xếp theo `travelled_distance` **giảm dần**. Nếu có hai hoặc nhiều người dùng có cùng quãng đường di chuyển, sắp xếp họ theo `name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| id | name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |
| 3 | Alex |
| 4 | Donald |
| 7 | Lee |
| 13 | Jonathan |
| 19 | Elvis |

Bảng `Rides`:

| id | user_id | distance |
| :--- | :--- | :--- |
| 1 | 1 | 120 |
| 2 | 2 | 317 |
| 3 | 3 | 222 |
| 4 | 7 | 100 |
| 5 | 13 | 312 |
| 6 | 19 | 50 |
| 7 | 7 | 120 |
| 8 | 19 | 400 |
| 9 | 7 | 230 |

#### Kết quả đầu ra (Output):

| name | travelled_distance |
| :--- | :--- |
| Elvis | 450 |
| Lee | 450 |
| Bob | 317 |
| Jonathan | 312 |
| Alex | 222 |
| Alice | 120 |
| Donald | 0 |

#### Giải thích:

- Elvis và Lee đều di chuyển 450 km. 'Elvis' đứng trước 'Lee' theo bảng chữ cái nên được xếp trước.
- Bob di chuyển 317 km.
- Jonathan di chuyển 312 km.
- Alex di chuyển 222 km.
- Alice di chuyển 120 km.
- Donald không có chuyến đi nào nên quãng đường di chuyển là 0 km.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    u.name,
    IFNULL(SUM(r.distance), 0) AS travelled_distance
FROM Users u
LEFT JOIN Rides r ON u.id = r.user_id
GROUP BY u.id, u.name
ORDER BY travelled_distance DESC, u.name ASC;
```

```sql:solution:mssql
SELECT
    u.[name],
    COALESCE(SUM(r.[distance]), 0) AS travelled_distance
FROM [Users] u
LEFT JOIN [Rides] r ON u.[id] = r.[user_id]
GROUP BY u.[id], u.[name]
ORDER BY travelled_distance DESC, u.[name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Rides (
    id INT,
    user_id INT,
    distance INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Rides')
CREATE TABLE [Rides] (
    [id] INT,
    [user_id] INT,
    [distance] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alice');

INSERT INTO Users (id, name) VALUES ('2', 'Bob');

INSERT INTO Users (id, name) VALUES ('3', 'Alex');

INSERT INTO Users (id, name) VALUES ('4', 'Donald');

INSERT INTO Users (id, name) VALUES ('7', 'Lee');

INSERT INTO Users (id, name) VALUES ('13', 'Jonathan');

INSERT INTO Users (id, name) VALUES ('19', 'Elvis');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '1', '120');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '2', '317');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '3', '222');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '7', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '13', '312');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '19', '50');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '7', '120');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '19', '400');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '7', '230');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Alex');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Donald');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Lee');

INSERT INTO [Users] ([id], [name]) VALUES (13, 'Jonathan');

INSERT INTO [Users] ([id], [name]) VALUES (19, 'Elvis');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 1, 120);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 2, 317);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 3, 222);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 7, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 13, 312);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 19, 50);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 7, 120);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 19, 400);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 7, 230);
```

```testcase:002-sample:sample:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alice');

INSERT INTO Users (id, name) VALUES ('1', 'Alice');

INSERT INTO Users (id, name) VALUES ('2', 'Bob');

INSERT INTO Users (id, name) VALUES ('2', 'Bob');

INSERT INTO Users (id, name) VALUES ('3', 'Alex');

INSERT INTO Users (id, name) VALUES ('3', 'Alex');

INSERT INTO Users (id, name) VALUES ('4', 'Donald');

INSERT INTO Users (id, name) VALUES ('4', 'Donald');

INSERT INTO Users (id, name) VALUES ('7', 'Lee');

INSERT INTO Users (id, name) VALUES ('7', 'Lee');

INSERT INTO Users (id, name) VALUES ('13', 'Jonathan');

INSERT INTO Users (id, name) VALUES ('13', 'Jonathan');

INSERT INTO Users (id, name) VALUES ('19', 'Elvis');

INSERT INTO Users (id, name) VALUES ('19', 'Elvis');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '1', '120');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '1', '120');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '2', '317');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '2', '317');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '3', '222');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '3', '222');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '7', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '7', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '13', '312');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '13', '312');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '19', '50');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '19', '50');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '7', '120');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '7', '120');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '19', '400');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '19', '400');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '7', '230');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '7', '230');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Alex');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Alex');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Donald');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Donald');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Lee');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Lee');

INSERT INTO [Users] ([id], [name]) VALUES (13, 'Jonathan');

INSERT INTO [Users] ([id], [name]) VALUES (13, 'Jonathan');

INSERT INTO [Users] ([id], [name]) VALUES (19, 'Elvis');

INSERT INTO [Users] ([id], [name]) VALUES (19, 'Elvis');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 1, 120);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 1, 120);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 2, 317);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 2, 317);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 3, 222);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 3, 222);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 7, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 7, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 13, 312);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 13, 312);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 19, 50);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 19, 50);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 7, 120);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 7, 120);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 19, 400);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 19, 400);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 7, 230);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 7, 230);
```

```testcase:003-sample:sample:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alice');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Bob');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '1', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '1', '150');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Bob');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 1, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 1, 150);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Zoe');

INSERT INTO Users (id, name) VALUES ('2', 'Anna');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '1', '50');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '2', '50');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Zoe');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Anna');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 1, 50);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 2, 50);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Charlie');

INSERT INTO Users (id, name) VALUES ('2', 'Alice');

INSERT INTO Users (id, name) VALUES ('3', 'Bob');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Charlie');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Bob');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alex');

INSERT INTO Users (id, name) VALUES ('2', 'Alex');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '1', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '2', '200');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alex');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Alex');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 1, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 2, 200);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Sam');

INSERT INTO Users (id, name) VALUES ('2', 'David');

INSERT INTO Users (id, name) VALUES ('3', 'Alice');

INSERT INTO Users (id, name) VALUES ('4', 'Jack');

INSERT INTO Users (id, name) VALUES ('5', 'Quinn');

INSERT INTO Users (id, name) VALUES ('6', 'Sam');

INSERT INTO Users (id, name) VALUES ('7', 'Kevin');

INSERT INTO Users (id, name) VALUES ('8', 'Jack');

INSERT INTO Users (id, name) VALUES ('9', 'Frank');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '3', '389');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '3', '56');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '7', '184');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '3', '438');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '7', '320');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '7', '430');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '8', '259');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '4', '367');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '3', '318');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '5', '496');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '9', '474');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '5', '36');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '6', '427');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'David');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Jack');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Quinn');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Jack');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Frank');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 3, 389);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 3, 56);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 7, 184);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 3, 438);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 7, 320);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 7, 430);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 8, 259);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 4, 367);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 3, 318);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 5, 496);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 9, 474);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 5, 36);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 6, 427);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Lily');

INSERT INTO Users (id, name) VALUES ('2', 'Frank');

INSERT INTO Users (id, name) VALUES ('3', 'Mary');

INSERT INTO Users (id, name) VALUES ('4', 'Rachel');

INSERT INTO Users (id, name) VALUES ('5', 'Quinn');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '4', '427');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '5', '268');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '4', '307');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '3', '498');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '5', '362');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '1', '295');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '4', '188');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '3', '366');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '3', '294');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '2', '476');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '1', '287');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Frank');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Rachel');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Quinn');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 4, 427);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 5, 268);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 4, 307);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 3, 498);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 5, 362);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 1, 295);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 4, 188);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 3, 366);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 3, 294);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 2, 476);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 1, 287);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Mary');

INSERT INTO Users (id, name) VALUES ('2', 'Lily');

INSERT INTO Users (id, name) VALUES ('3', 'Sam');

INSERT INTO Users (id, name) VALUES ('4', 'Alice');

INSERT INTO Users (id, name) VALUES ('5', 'Rachel');

INSERT INTO Users (id, name) VALUES ('6', 'Grace');

INSERT INTO Users (id, name) VALUES ('7', 'Grace');

INSERT INTO Users (id, name) VALUES ('8', 'Bob');

INSERT INTO Users (id, name) VALUES ('9', 'Tom');

INSERT INTO Users (id, name) VALUES ('10', 'Frank');

INSERT INTO Users (id, name) VALUES ('11', 'Kevin');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '8', '403');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '10', '263');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '3', '341');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '1', '43');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '11', '44');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '6', '297');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '5', '142');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '11', '128');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '11', '477');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '6', '216');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '5', '47');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '2', '475');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '2', '256');

INSERT INTO Rides (id, user_id, distance) VALUES ('14', '3', '228');

INSERT INTO Rides (id, user_id, distance) VALUES ('15', '10', '179');

INSERT INTO Rides (id, user_id, distance) VALUES ('16', '2', '130');

INSERT INTO Rides (id, user_id, distance) VALUES ('17', '1', '151');

INSERT INTO Rides (id, user_id, distance) VALUES ('18', '4', '125');

INSERT INTO Rides (id, user_id, distance) VALUES ('19', '2', '446');

INSERT INTO Rides (id, user_id, distance) VALUES ('20', '6', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('21', '9', '113');

INSERT INTO Rides (id, user_id, distance) VALUES ('22', '10', '429');

INSERT INTO Rides (id, user_id, distance) VALUES ('23', '5', '147');

INSERT INTO Rides (id, user_id, distance) VALUES ('24', '2', '254');

INSERT INTO Rides (id, user_id, distance) VALUES ('25', '11', '486');

INSERT INTO Rides (id, user_id, distance) VALUES ('26', '9', '278');

INSERT INTO Rides (id, user_id, distance) VALUES ('27', '8', '395');

INSERT INTO Rides (id, user_id, distance) VALUES ('28', '1', '312');

INSERT INTO Rides (id, user_id, distance) VALUES ('29', '3', '498');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Rachel');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Grace');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Grace');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Tom');

INSERT INTO [Users] ([id], [name]) VALUES (10, 'Frank');

INSERT INTO [Users] ([id], [name]) VALUES (11, 'Kevin');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 8, 403);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 10, 263);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 3, 341);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 1, 43);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 11, 44);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 6, 297);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 5, 142);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 11, 128);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 11, 477);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 6, 216);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 5, 47);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 2, 475);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 2, 256);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (14, 3, 228);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (15, 10, 179);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (16, 2, 130);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (17, 1, 151);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (18, 4, 125);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (19, 2, 446);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (20, 6, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (21, 9, 113);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (22, 10, 429);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (23, 5, 147);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (24, 2, 254);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (25, 11, 486);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (26, 9, 278);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (27, 8, 395);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (28, 1, 312);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (29, 3, 498);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Grace');

INSERT INTO Users (id, name) VALUES ('2', 'Sam');

INSERT INTO Users (id, name) VALUES ('3', 'Bob');

INSERT INTO Users (id, name) VALUES ('4', 'Oscar');

INSERT INTO Users (id, name) VALUES ('5', 'Kevin');

INSERT INTO Users (id, name) VALUES ('6', 'Henry');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '3', '190');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '1', '102');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '3', '334');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '4', '178');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '6', '419');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '1', '123');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '2', '139');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '1', '418');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '3', '38');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '6', '427');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '2', '474');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '1', '355');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '1', '292');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Grace');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Henry');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 3, 190);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 1, 102);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 3, 334);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 4, 178);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 6, 419);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 1, 123);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 2, 139);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 1, 418);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 3, 38);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 6, 427);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 2, 474);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 1, 355);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 1, 292);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Lily');

INSERT INTO Users (id, name) VALUES ('2', 'Charlie');

INSERT INTO Users (id, name) VALUES ('3', 'Kevin');

INSERT INTO Users (id, name) VALUES ('4', 'Oscar');

INSERT INTO Users (id, name) VALUES ('5', 'Oscar');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '4', '93');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '4', '6');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '1', '327');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '2', '159');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '4', '377');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '2', '100');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '5', '131');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '1', '364');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '1', '190');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Charlie');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Oscar');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 4, 93);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 4, 6);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 1, 327);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 2, 159);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 4, 377);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 2, 100);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 5, 131);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 1, 364);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 1, 190);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Mary');

INSERT INTO Users (id, name) VALUES ('2', 'Tom');

INSERT INTO Users (id, name) VALUES ('3', 'Bob');

INSERT INTO Users (id, name) VALUES ('4', 'Nick');

INSERT INTO Users (id, name) VALUES ('5', 'Charlie');

INSERT INTO Users (id, name) VALUES ('6', 'Rachel');

INSERT INTO Users (id, name) VALUES ('7', 'Oscar');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '5', '44');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '7', '199');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '1', '490');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '6', '319');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '7', '185');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '5', '313');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '6', '299');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '6', '241');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '7', '441');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '5', '293');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '6', '54');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '6', '99');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '6', '11');

INSERT INTO Rides (id, user_id, distance) VALUES ('14', '1', '484');

INSERT INTO Rides (id, user_id, distance) VALUES ('15', '5', '282');

INSERT INTO Rides (id, user_id, distance) VALUES ('16', '5', '336');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Tom');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Nick');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Charlie');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Rachel');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Oscar');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 5, 44);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 7, 199);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 1, 490);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 6, 319);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 7, 185);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 5, 313);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 6, 299);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 6, 241);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 7, 441);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 5, 293);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 6, 54);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 6, 99);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 6, 11);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (14, 1, 484);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (15, 5, 282);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (16, 5, 336);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alice');

INSERT INTO Users (id, name) VALUES ('2', 'Peter');

INSERT INTO Users (id, name) VALUES ('3', 'Peter');

INSERT INTO Users (id, name) VALUES ('4', 'Nick');

INSERT INTO Users (id, name) VALUES ('5', 'Quinn');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '3', '289');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '4', '167');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '1', '258');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '5', '95');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '5', '139');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '2', '197');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Nick');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Quinn');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 3, 289);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 4, 167);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 1, 258);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 5, 95);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 5, 139);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 2, 197);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Jack');

INSERT INTO Users (id, name) VALUES ('2', 'Kevin');

INSERT INTO Users (id, name) VALUES ('3', 'Alice');

INSERT INTO Users (id, name) VALUES ('4', 'Kevin');

INSERT INTO Users (id, name) VALUES ('5', 'Grace');

INSERT INTO Users (id, name) VALUES ('6', 'Peter');

INSERT INTO Users (id, name) VALUES ('7', 'Ivy');

INSERT INTO Users (id, name) VALUES ('8', 'Sam');

INSERT INTO Users (id, name) VALUES ('9', 'Nick');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '8', '433');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '7', '273');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '6', '451');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '6', '43');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '1', '132');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '2', '159');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '7', '199');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '8', '452');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '8', '414');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '5', '362');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '7', '384');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '6', '326');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '6', '453');

INSERT INTO Rides (id, user_id, distance) VALUES ('14', '1', '43');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Jack');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Grace');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Ivy');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Nick');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 8, 433);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 7, 273);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 6, 451);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 6, 43);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 1, 132);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 2, 159);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 7, 199);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 8, 452);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 8, 414);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 5, 362);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 7, 384);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 6, 326);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 6, 453);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (14, 1, 43);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Alice');

INSERT INTO Users (id, name) VALUES ('2', 'Peter');

INSERT INTO Users (id, name) VALUES ('3', 'Mary');

INSERT INTO Users (id, name) VALUES ('4', 'Peter');

INSERT INTO Users (id, name) VALUES ('5', 'Emma');

INSERT INTO Users (id, name) VALUES ('6', 'Oscar');

INSERT INTO Users (id, name) VALUES ('7', 'Frank');

INSERT INTO Users (id, name) VALUES ('8', 'Ivy');

INSERT INTO Users (id, name) VALUES ('9', 'Kevin');

INSERT INTO Users (id, name) VALUES ('10', 'Nick');

INSERT INTO Users (id, name) VALUES ('11', 'Grace');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '9', '133');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '3', '498');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '5', '122');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '7', '368');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '10', '293');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '1', '396');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '10', '85');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '9', '28');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Frank');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Ivy');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (10, 'Nick');

INSERT INTO [Users] ([id], [name]) VALUES (11, 'Grace');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 9, 133);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 3, 498);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 5, 122);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 7, 368);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 10, 293);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 1, 396);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 10, 85);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 9, 28);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'David');

INSERT INTO Users (id, name) VALUES ('2', 'Bob');

INSERT INTO Users (id, name) VALUES ('3', 'Oscar');

INSERT INTO Users (id, name) VALUES ('4', 'Bob');

INSERT INTO Users (id, name) VALUES ('5', 'Bob');

INSERT INTO Users (id, name) VALUES ('6', 'Kevin');

INSERT INTO Users (id, name) VALUES ('7', 'Oscar');

INSERT INTO Users (id, name) VALUES ('8', 'Peter');

INSERT INTO Users (id, name) VALUES ('9', 'Bob');

INSERT INTO Users (id, name) VALUES ('10', 'Jack');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '6', '493');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '3', '97');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '1', '437');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '9', '238');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '8', '153');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '4', '335');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '6', '278');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'David');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Bob');

INSERT INTO [Users] ([id], [name]) VALUES (10, 'Jack');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 6, 493);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 3, 97);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 1, 437);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 9, 238);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 8, 153);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 4, 335);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 6, 278);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (id, name) VALUES ('2', 'Lily');

INSERT INTO Users (id, name) VALUES ('3', 'Oscar');

INSERT INTO Users (id, name) VALUES ('4', 'Frank');

INSERT INTO Users (id, name) VALUES ('5', 'Mary');

INSERT INTO Users (id, name) VALUES ('6', 'Nick');

INSERT INTO Users (id, name) VALUES ('7', 'Peter');

INSERT INTO Users (id, name) VALUES ('8', 'Lily');

INSERT INTO Users (id, name) VALUES ('9', 'Kevin');

INSERT INTO Users (id, name) VALUES ('10', 'Tom');

INSERT INTO Users (id, name) VALUES ('11', 'Sam');

INSERT INTO Users (id, name) VALUES ('12', 'Grace');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '5', '374');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '11', '54');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '8', '177');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '8', '326');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '7', '307');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '3', '99');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '3', '180');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '3', '206');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '6', '65');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '2', '448');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '12', '448');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '7', '98');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '9', '204');

INSERT INTO Rides (id, user_id, distance) VALUES ('14', '7', '150');

INSERT INTO Rides (id, user_id, distance) VALUES ('15', '7', '101');

INSERT INTO Rides (id, user_id, distance) VALUES ('16', '12', '319');

INSERT INTO Rides (id, user_id, distance) VALUES ('17', '1', '470');

INSERT INTO Rides (id, user_id, distance) VALUES ('18', '11', '357');

INSERT INTO Rides (id, user_id, distance) VALUES ('19', '3', '175');

INSERT INTO Rides (id, user_id, distance) VALUES ('20', '9', '405');

INSERT INTO Rides (id, user_id, distance) VALUES ('21', '4', '59');

INSERT INTO Rides (id, user_id, distance) VALUES ('22', '10', '367');

INSERT INTO Rides (id, user_id, distance) VALUES ('23', '9', '415');

INSERT INTO Rides (id, user_id, distance) VALUES ('24', '2', '351');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Frank');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Nick');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Peter');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (10, 'Tom');

INSERT INTO [Users] ([id], [name]) VALUES (11, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (12, 'Grace');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 5, 374);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 11, 54);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 8, 177);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 8, 326);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 7, 307);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 3, 99);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 3, 180);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 3, 206);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 6, 65);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 2, 448);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 12, 448);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 7, 98);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 9, 204);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (14, 7, 150);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (15, 7, 101);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (16, 12, 319);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (17, 1, 470);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (18, 11, 357);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (19, 3, 175);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (20, 9, 405);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (21, 4, 59);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (22, 10, 367);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (23, 9, 415);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (24, 2, 351);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Lily');

INSERT INTO Users (id, name) VALUES ('2', 'Quinn');

INSERT INTO Users (id, name) VALUES ('3', 'David');

INSERT INTO Users (id, name) VALUES ('4', 'Charlie');

INSERT INTO Users (id, name) VALUES ('5', 'Charlie');

INSERT INTO Users (id, name) VALUES ('6', 'Kevin');

INSERT INTO Users (id, name) VALUES ('7', 'Tom');

INSERT INTO Users (id, name) VALUES ('8', 'Tom');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '4', '111');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '8', '102');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '2', '326');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Quinn');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'David');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Charlie');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Charlie');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Tom');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Tom');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 4, 111);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 8, 102);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 2, 326);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Quinn');

INSERT INTO Users (id, name) VALUES ('2', 'Oscar');

INSERT INTO Users (id, name) VALUES ('3', 'Alice');

INSERT INTO Users (id, name) VALUES ('4', 'Sam');

INSERT INTO Users (id, name) VALUES ('5', 'Mary');

INSERT INTO Users (id, name) VALUES ('6', 'Rachel');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '2', '261');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '5', '329');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '3', '420');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '1', '424');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '5', '118');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '2', '72');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '2', '153');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Quinn');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Sam');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Rachel');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 2, 261);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 5, 329);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 3, 420);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 1, 424);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 5, 118);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 2, 72);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 2, 153);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Grace');

INSERT INTO Users (id, name) VALUES ('2', 'Oscar');

INSERT INTO Users (id, name) VALUES ('3', 'Oscar');

INSERT INTO Users (id, name) VALUES ('4', 'Grace');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '2', '102');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '3', '320');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '4', '318');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '3', '467');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '1', '41');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '4', '326');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '1', '258');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '1', '50');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Grace');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Oscar');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Grace');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 2, 102);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 3, 320);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 4, 318);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 3, 467);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 1, 41);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 4, 326);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 1, 258);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 1, 50);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'David');

INSERT INTO Users (id, name) VALUES ('2', 'Quinn');

INSERT INTO Users (id, name) VALUES ('3', 'Lily');

INSERT INTO Users (id, name) VALUES ('4', 'Alice');

INSERT INTO Users (id, name) VALUES ('5', 'David');

INSERT INTO Users (id, name) VALUES ('6', 'Mary');

INSERT INTO Users (id, name) VALUES ('7', 'Kevin');

INSERT INTO Users (id, name) VALUES ('8', 'Emma');

INSERT INTO Users (id, name) VALUES ('9', 'Emma');

INSERT INTO Users (id, name) VALUES ('10', 'Quinn');

INSERT INTO Users (id, name) VALUES ('11', 'Jack');

INSERT INTO Users (id, name) VALUES ('12', 'Sam');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '9', '398');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '3', '88');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '5', '123');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '12', '320');

INSERT INTO Rides (id, user_id, distance) VALUES ('5', '4', '386');

INSERT INTO Rides (id, user_id, distance) VALUES ('6', '12', '488');

INSERT INTO Rides (id, user_id, distance) VALUES ('7', '2', '341');

INSERT INTO Rides (id, user_id, distance) VALUES ('8', '9', '161');

INSERT INTO Rides (id, user_id, distance) VALUES ('9', '3', '192');

INSERT INTO Rides (id, user_id, distance) VALUES ('10', '8', '363');

INSERT INTO Rides (id, user_id, distance) VALUES ('11', '3', '384');

INSERT INTO Rides (id, user_id, distance) VALUES ('12', '4', '460');

INSERT INTO Rides (id, user_id, distance) VALUES ('13', '7', '398');

INSERT INTO Rides (id, user_id, distance) VALUES ('14', '7', '438');

INSERT INTO Rides (id, user_id, distance) VALUES ('15', '3', '217');

INSERT INTO Rides (id, user_id, distance) VALUES ('16', '7', '141');

INSERT INTO Rides (id, user_id, distance) VALUES ('17', '4', '415');

INSERT INTO Rides (id, user_id, distance) VALUES ('18', '10', '107');

INSERT INTO Rides (id, user_id, distance) VALUES ('19', '1', '193');

INSERT INTO Rides (id, user_id, distance) VALUES ('20', '9', '11');

INSERT INTO Rides (id, user_id, distance) VALUES ('21', '9', '117');

INSERT INTO Rides (id, user_id, distance) VALUES ('22', '8', '234');

INSERT INTO Rides (id, user_id, distance) VALUES ('23', '11', '262');

INSERT INTO Rides (id, user_id, distance) VALUES ('24', '12', '398');

INSERT INTO Rides (id, user_id, distance) VALUES ('25', '9', '321');

INSERT INTO Rides (id, user_id, distance) VALUES ('26', '3', '121');

INSERT INTO Rides (id, user_id, distance) VALUES ('27', '1', '207');

INSERT INTO Rides (id, user_id, distance) VALUES ('28', '4', '65');

INSERT INTO Rides (id, user_id, distance) VALUES ('29', '3', '179');

INSERT INTO Rides (id, user_id, distance) VALUES ('30', '3', '466');

INSERT INTO Rides (id, user_id, distance) VALUES ('31', '11', '413');

INSERT INTO Rides (id, user_id, distance) VALUES ('32', '5', '439');

INSERT INTO Rides (id, user_id, distance) VALUES ('33', '5', '373');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'David');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Quinn');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Lily');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Alice');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'David');

INSERT INTO [Users] ([id], [name]) VALUES (6, 'Mary');

INSERT INTO [Users] ([id], [name]) VALUES (7, 'Kevin');

INSERT INTO [Users] ([id], [name]) VALUES (8, 'Emma');

INSERT INTO [Users] ([id], [name]) VALUES (9, 'Emma');

INSERT INTO [Users] ([id], [name]) VALUES (10, 'Quinn');

INSERT INTO [Users] ([id], [name]) VALUES (11, 'Jack');

INSERT INTO [Users] ([id], [name]) VALUES (12, 'Sam');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 9, 398);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 3, 88);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 5, 123);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 12, 320);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (5, 4, 386);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (6, 12, 488);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (7, 2, 341);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (8, 9, 161);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (9, 3, 192);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (10, 8, 363);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (11, 3, 384);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (12, 4, 460);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (13, 7, 398);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (14, 7, 438);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (15, 3, 217);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (16, 7, 141);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (17, 4, 415);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (18, 10, 107);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (19, 1, 193);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (20, 9, 11);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (21, 9, 117);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (22, 8, 234);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (23, 11, 262);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (24, 12, 398);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (25, 9, 321);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (26, 3, 121);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (27, 1, 207);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (28, 4, 65);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (29, 3, 179);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (30, 3, 466);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (31, 11, 413);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (32, 5, 439);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (33, 5, 373);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (id, name) VALUES ('1', 'Ivy');

INSERT INTO Users (id, name) VALUES ('2', 'Rachel');

INSERT INTO Users (id, name) VALUES ('3', 'Grace');

INSERT INTO Users (id, name) VALUES ('4', 'Rachel');

INSERT INTO Users (id, name) VALUES ('5', 'Sam');

INSERT INTO Rides (id, user_id, distance) VALUES ('1', '2', '69');

INSERT INTO Rides (id, user_id, distance) VALUES ('2', '5', '366');

INSERT INTO Rides (id, user_id, distance) VALUES ('3', '5', '337');

INSERT INTO Rides (id, user_id, distance) VALUES ('4', '3', '118');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([id], [name]) VALUES (1, 'Ivy');

INSERT INTO [Users] ([id], [name]) VALUES (2, 'Rachel');

INSERT INTO [Users] ([id], [name]) VALUES (3, 'Grace');

INSERT INTO [Users] ([id], [name]) VALUES (4, 'Rachel');

INSERT INTO [Users] ([id], [name]) VALUES (5, 'Sam');

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (1, 2, 69);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (2, 5, 366);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (3, 5, 337);

INSERT INTO [Rides] ([id], [user_id], [distance]) VALUES (4, 3, 118);
```
