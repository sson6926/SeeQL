---
title: "Đếm số táo và cam"
slug: "dem-so-tao-va-cam"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Boxes`

| Column Name | Type |
| :--- | :--- |
| box_id | int |
| chest_id | int |
| apple_count | int |
| orange_count | int |

`box_id` là khóa chính của bảng này.  
`chest_id` là khóa ngoại tham chiếu đến bảng `Chests`.  
Bảng này chứa thông tin về các hộp cùng số lượng cam và táo trong mỗi hộp. Mỗi hộp có thể chứa thêm một rương (`chest_id`), trong rương đó cũng có thể chứa thêm cam và táo.

Bảng: `Chests`

| Column Name | Type |
| :--- | :--- |
| chest_id | int |
| apple_count | int |
| orange_count | int |

`chest_id` là khóa chính của bảng này.  
Bảng này chứa thông tin về các rương và số lượng cam, táo được chứa bên trong chúng.

Viết giải pháp SQL để đếm tổng số lượng táo (`apple_count`) và tổng số lượng cam (`orange_count`) có trong tất cả các hộp. Nếu một hộp có chứa một rương, số lượng táo và cam trong rương đó cũng phải được tính gộp vào tổng.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Boxes`:

| box_id | chest_id | apple_count | orange_count |
| :--- | :--- | :--- | :--- |
| 2 | null | 6 | 15 |
| 18 | 14 | 4 | 15 |
| 19 | 3 | 8 | 4 |
| 12 | 2 | 19 | 20 |
| 20 | 6 | 12 | 9 |
| 8 | 6 | 9 | 9 |
| 3 | 14 | 16 | 7 |

Bảng `Chests`:

| chest_id | apple_count | orange_count |
| :--- | :--- | :--- |
| 6 | 5 | 6 |
| 14 | 20 | 10 |
| 2 | 10 | 9 |
| 3 | 19 | 40 |
| 16 | 19 | 19 |

#### Kết quả đầu ra (Output):

| apple_count | orange_count |
| :--- | :--- |
| 151 | 128 |

#### Giải thích:

- Hộp 2: 6 táo, 15 cam (không có rương).
- Hộp 18: 4 táo, 15 cam + rương 14 (20 táo, 10 cam).
- Hộp 19: 8 táo, 4 cam + rương 3 (19 táo, 40 cam).
- Hộp 12: 19 táo, 20 cam + rương 2 (10 táo, 9 cam).
- Hộp 20: 12 táo, 9 cam + rương 6 (5 táo, 6 cam).
- Hộp 8: 9 táo, 9 cam + rương 6 (5 táo, 6 cam).
- Hộp 3: 16 táo, 7 cam + rương 14 (20 táo, 10 cam).
- Lưu ý: Rương 16 không nằm trong bất kỳ hộp nào nên không được tính.
- Tổng số táo: 6 + (4 + 20) + (8 + 19) + (19 + 10) + (12 + 5) + (9 + 5) + (16 + 20) = 151.
- Tổng số cam: 15 + (15 + 10) + (4 + 40) + (20 + 9) + (9 + 6) + (9 + 6) + (7 + 10) = 128.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    SUM(b.apple_count + IFNULL(c.apple_count, 0)) AS apple_count,
    SUM(b.orange_count + IFNULL(c.orange_count, 0)) AS orange_count
FROM Boxes b
LEFT JOIN Chests c ON b.chest_id = c.chest_id;
```

```sql:solution:mssql
SELECT
    SUM(b.[apple_count] + ISNULL(c.[apple_count], 0)) AS apple_count,
    SUM(b.[orange_count] + ISNULL(c.[orange_count], 0)) AS orange_count
FROM [Boxes] b
LEFT JOIN [Chests] c ON b.[chest_id] = c.[chest_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Boxes (
    box_id INT,
    chest_id INT,
    apple_count INT,
    orange_count INT
);

CREATE TABLE IF NOT EXISTS Chests (
    chest_id INT,
    apple_count INT,
    orange_count INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Boxes')
CREATE TABLE [Boxes] (
    [box_id] INT,
    [chest_id] INT,
    [apple_count] INT,
    [orange_count] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Chests')
CREATE TABLE [Chests] (
    [chest_id] INT,
    [apple_count] INT,
    [orange_count] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('2', NULL, '6', '15');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('18', '14', '4', '15');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('19', '3', '8', '4');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('12', '2', '19', '20');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('20', '6', '12', '9');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('8', '6', '9', '9');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('3', '14', '16', '7');

insert into Chests (chest_id, apple_count, orange_count) values ('6', '5', '6');

insert into Chests (chest_id, apple_count, orange_count) values ('14', '20', '10');

insert into Chests (chest_id, apple_count, orange_count) values ('2', '8', '8');

insert into Chests (chest_id, apple_count, orange_count) values ('3', '19', '4');

insert into Chests (chest_id, apple_count, orange_count) values ('16', '19', '19');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('2', NULL, '6', '15');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('18', '14', '4', '15');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('19', '3', '8', '4');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('12', '2', '19', '20');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('20', '6', '12', '9');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('8', '6', '9', '9');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('3', '14', '16', '7');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('6', '5', '6');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('14', '20', '10');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('2', '8', '8');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('3', '19', '4');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('16', '19', '19');
```

```testcase:002-sample:sample:mysql
insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('2', NULL, '6', '15');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('2', NULL, '6', '15');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('18', '14', '4', '15');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('18', '14', '4', '15');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('19', '3', '8', '4');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('19', '3', '8', '4');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('12', '2', '19', '20');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('12', '2', '19', '20');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('20', '6', '12', '9');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('20', '6', '12', '9');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('8', '6', '9', '9');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('8', '6', '9', '9');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('3', '14', '16', '7');

insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('3', '14', '16', '7');

insert into Chests (chest_id, apple_count, orange_count) values ('6', '5', '6');

insert into Chests (chest_id, apple_count, orange_count) values ('6', '5', '6');

insert into Chests (chest_id, apple_count, orange_count) values ('14', '20', '10');

insert into Chests (chest_id, apple_count, orange_count) values ('14', '20', '10');

insert into Chests (chest_id, apple_count, orange_count) values ('2', '8', '8');

insert into Chests (chest_id, apple_count, orange_count) values ('2', '8', '8');

insert into Chests (chest_id, apple_count, orange_count) values ('3', '19', '4');

insert into Chests (chest_id, apple_count, orange_count) values ('3', '19', '4');

insert into Chests (chest_id, apple_count, orange_count) values ('16', '19', '19');

insert into Chests (chest_id, apple_count, orange_count) values ('16', '19', '19');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('2', NULL, '6', '15');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('2', NULL, '6', '15');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('18', '14', '4', '15');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('18', '14', '4', '15');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('19', '3', '8', '4');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('19', '3', '8', '4');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('12', '2', '19', '20');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('12', '2', '19', '20');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('20', '6', '12', '9');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('20', '6', '12', '9');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('8', '6', '9', '9');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('8', '6', '9', '9');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('3', '14', '16', '7');

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('3', '14', '16', '7');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('6', '5', '6');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('6', '5', '6');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('14', '20', '10');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('14', '20', '10');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('2', '8', '8');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('2', '8', '8');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('3', '19', '4');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('3', '19', '4');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('16', '19', '19');

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES ('16', '19', '19');
```

```testcase:003-sample:sample:mysql
insert into Boxes (box_id, chest_id, apple_count, orange_count) values ('2', NULL, '6', '15');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES ('2', NULL, '6', '15');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 10, 20);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 10, 20);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 101, 10, 20);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 5, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 101, 10, 20);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 5, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 30, 40);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (999, 100, 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 30, 40);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (999, 100, 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 1, 0, 0);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (1, 0, 0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 1, 0, 0);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (1, 0, 0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 5, 10, 10);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 5, 20, 20);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (5, 100, 100);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 5, 10, 10);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 5, 20, 20);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (5, 100, 100);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 15, 25);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, NULL, 35, 45);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 15, 25);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, NULL, 35, 45);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 10, 50000, 60000);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (10, 40000, 30000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 10, 50000, 60000);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (10, 40000, 30000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 29, 5);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 46, 10);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 5, 42);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, NULL, 31, 37);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 101, 29, 43);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 101, 14, 26);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 100, 29, 7);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 101, 32, 16);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, 101, 47, 16);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 29, 5);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 46, 10);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 5, 42);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, NULL, 31, 37);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 101, 29, 43);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 101, 14, 26);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 100, 29, 7);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 101, 32, 16);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, 101, 47, 16);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 43, 5);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 33, 22);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 13, 39);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 15, 45);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (104, 41, 38);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 103, 49, 5);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 103, 27, 46);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 104, 12, 48);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 101, 38, 25);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 43, 5);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 33, 22);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 13, 39);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 15, 45);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (104, 41, 38);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 103, 49, 5);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 103, 27, 46);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 104, 12, 48);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 101, 38, 25);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 16, 6);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 47, 28);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 25, 43);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 100, 20, 17);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 102, 34, 22);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 101, 47, 13);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, NULL, 31, 0);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 102, 38, 25);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 101, 12, 47);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 16, 6);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 47, 28);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 25, 43);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 100, 20, 17);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 102, 34, 22);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 101, 47, 13);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, NULL, 31, 0);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 102, 38, 25);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 101, 12, 47);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 50, 27);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 12, 9);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 37, 28);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 4, 4);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (104, 35, 9);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 39, 32);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 104, 50, 34);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 103, 32, 30);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, NULL, 7, 46);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 104, 3, 22);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 103, 31, 50);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, NULL, 2, 50);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (8, NULL, 40, 16);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (9, NULL, 9, 13);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 50, 27);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 12, 9);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 37, 28);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 4, 4);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (104, 35, 9);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 39, 32);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 104, 50, 34);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 103, 32, 30);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, NULL, 7, 46);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 104, 3, 22);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 103, 31, 50);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, NULL, 2, 50);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (8, NULL, 40, 16);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (9, NULL, 9, 13);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 34, 11);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 2, 16);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 27, 29);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 5, 0);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 102, 39, 21);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, NULL, 29, 33);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 101, 6, 31);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, NULL, 25, 18);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 102, 8, 11);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 101, 2, 10);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, 100, 16, 39);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (8, NULL, 8, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 34, 11);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 2, 16);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 27, 29);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 5, 0);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 102, 39, 21);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, NULL, 29, 33);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 101, 6, 31);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, NULL, 25, 18);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 102, 8, 11);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 101, 2, 10);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, 100, 16, 39);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (8, NULL, 8, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 4, 28);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 19, 29);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 101, 0, 48);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, NULL, 9, 29);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, NULL, 3, 10);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 101, 32, 25);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, NULL, 49, 20);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 101, 14, 41);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 4, 28);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 19, 29);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 101, 0, 48);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, NULL, 9, 29);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, NULL, 3, 10);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 101, 32, 25);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, NULL, 49, 20);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 101, 14, 41);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 17, 28);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 13, 5);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 41, 42);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 100, 24, 47);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 102, 43, 43);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 102, 32, 37);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 100, 28, 8);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 102, 24, 39);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 17, 28);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 13, 5);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 41, 42);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 100, 24, 47);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 102, 43, 43);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 102, 32, 37);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 100, 28, 8);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 102, 24, 39);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 40, 32);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 35, 1);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 48, 20);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 101, 11, 4);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, NULL, 12, 36);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 101, 4, 27);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 100, 13, 10);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 40, 32);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 35, 1);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 48, 20);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 101, 11, 4);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, NULL, 12, 36);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 101, 4, 27);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 100, 13, 10);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 14, 31);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 43, 6);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 40, 22);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 23, 34);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (104, 50, 42);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 36, 7);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 100, 8, 45);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 100, 14, 17);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 104, 45, 10);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, NULL, 46, 42);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 101, 10, 36);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, 104, 47, 14);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 14, 31);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 43, 6);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 40, 22);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 23, 34);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (104, 50, 42);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 36, 7);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 100, 8, 45);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 100, 14, 17);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 104, 45, 10);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, NULL, 46, 42);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 101, 10, 36);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, 104, 47, 14);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 39, 49);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 44, 16);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 5, 39);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 41, 27);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 101, 19, 46);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 100, 2, 23);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 101, 17, 44);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 102, 7, 27);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 102, 44, 13);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 100, 34, 45);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 39, 49);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 44, 16);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 5, 39);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 41, 27);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 101, 19, 46);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 100, 2, 23);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 101, 17, 44);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 102, 7, 27);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 102, 44, 13);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 100, 34, 45);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 44, 12);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 22, 43);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 2, 49);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 47, 33);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (104, 40, 24);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (105, 1, 13);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 105, 13, 23);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 100, 14, 37);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 100, 36, 2);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, NULL, 22, 28);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 44, 12);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 22, 43);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 2, 49);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 47, 33);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (104, 40, 24);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (105, 1, 13);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 105, 13, 23);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 100, 14, 37);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 100, 36, 2);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, NULL, 22, 28);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 13, 28);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 24, 29);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 8, 5);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 100, 8, 22);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 100, 31, 21);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, 101, 8, 42);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, NULL, 28, 41);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 102, 47, 31);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 101, 41, 16);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, 101, 26, 29);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (8, NULL, 47, 47);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 13, 28);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 24, 29);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 8, 5);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 100, 8, 22);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 100, 31, 21);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, 101, 8, 42);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, NULL, 28, 41);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 102, 47, 31);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 101, 41, 16);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, 101, 26, 29);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (8, NULL, 47, 47);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 28, 5);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 29, 39);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 42, 30);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 0, 38);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (104, 1, 41);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (105, 38, 42);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, 105, 47, 36);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 100, 8, 17);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, NULL, 14, 20);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, 104, 2, 26);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 101, 24, 20);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 103, 49, 6);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, 101, 4, 0);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (8, 105, 50, 20);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (9, 103, 26, 46);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 28, 5);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 29, 39);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 42, 30);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 0, 38);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (104, 1, 41);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (105, 38, 42);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, 105, 47, 36);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 100, 8, 17);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, NULL, 14, 20);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, 104, 2, 26);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 101, 24, 20);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 103, 49, 6);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, 101, 4, 0);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (8, 105, 50, 20);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (9, 103, 26, 46);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (100, 6, 41);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (101, 25, 14);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (102, 35, 19);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (103, 37, 14);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (104, 17, 26);

INSERT INTO Chests (chest_id, apple_count, orange_count) VALUES (105, 48, 16);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (1, NULL, 42, 1);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (2, 102, 6, 47);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (3, NULL, 20, 34);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (4, NULL, 31, 11);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (5, 100, 18, 31);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (6, 102, 44, 20);

INSERT INTO Boxes (box_id, chest_id, apple_count, orange_count) VALUES (7, NULL, 36, 17);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (100, 6, 41);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (101, 25, 14);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (102, 35, 19);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (103, 37, 14);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (104, 17, 26);

INSERT INTO [Chests] ([chest_id], [apple_count], [orange_count]) VALUES (105, 48, 16);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (1, NULL, 42, 1);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (2, 102, 6, 47);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (3, NULL, 20, 34);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (4, NULL, 31, 11);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (5, 100, 18, 31);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (6, 102, 44, 20);

INSERT INTO [Boxes] ([box_id], [chest_id], [apple_count], [orange_count]) VALUES (7, NULL, 36, 17);
```
