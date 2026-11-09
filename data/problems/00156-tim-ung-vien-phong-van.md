---
title: "Tìm ứng viên phỏng vấn"
slug: "tim-ung-vien-phong-van"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Contests`

| Column Name | Type |
| :--- | :--- |
| contest_id | int |
| gold_medal | int |
| silver_medal | int |
| bronze_medal | int |

`contest_id` là khóa chính của bảng này.  
Bảng này chứa mã cuộc thi và mã định danh người dùng đoạt huy chương vàng, bạc và đồng trong cuộc thi đó.  
Đảm bảo rằng các mã cuộc thi liên tiếp là các số nguyên liên tiếp tăng dần và không bị gián đoạn.

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| mail | varchar |
| name | varchar |

`user_id` là khóa chính của bảng này.  
Bảng này chứa thông tin người dùng.

Viết giải pháp SQL để báo cáo tên (`name`) và email (`mail`) của tất cả các **ứng viên phỏng vấn**. Một người dùng được coi là ứng viên phỏng vấn nếu thỏa mãn **ít nhất một** trong hai điều kiện sau:

- Người dùng đó đoạt **bất kỳ** huy chương nào trong **ít nhất ba cuộc thi liên tiếp**.
- Người dùng đó đoạt huy chương **vàng** trong **ít nhất ba cuộc thi khác nhau** (không nhất thiết phải liên tiếp).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Contests`:

| contest_id | gold_medal | silver_medal | bronze_medal |
| :--- | :--- | :--- | :--- |
| 190 | 1 | 5 | 2 |
| 191 | 2 | 3 | 5 |
| 192 | 5 | 2 | 3 |
| 193 | 1 | 3 | 5 |
| 194 | 4 | 5 | 2 |
| 195 | 4 | 2 | 1 |
| 196 | 1 | 5 | 2 |

Bảng `Users`:

| user_id | mail | name |
| :--- | :--- | :--- |
| 1 | sarah@leetcode.com | Sarah |
| 2 | bob@leetcode.com | Bob |
| 3 | alice@leetcode.com | Alice |
| 4 | hercy@leetcode.com | Hercy |
| 5 | quarz@leetcode.com | Quarz |

#### Kết quả đầu ra (Output):

| name | mail |
| :--- | :--- |
| Sarah | sarah@leetcode.com |
| Bob | bob@leetcode.com |
| Alice | alice@leetcode.com |
| Quarz | quarz@leetcode.com |

#### Giải thích:

- Sarah đoạt 3 huy chương vàng (cuộc thi 190, 193, 196) -> thỏa mãn điều kiện 2.
- Bob đoạt huy chương trong 3 cuộc thi liên tiếp (190: đồng, 191: vàng, 192: bạc) -> thỏa mãn điều kiện 1.
- Alice đoạt huy chương trong 3 cuộc thi liên tiếp (191: bạc, 192: đồng, 193: bạc) -> thỏa mãn điều kiện 1.
- Quarz đoạt huy chương trong 5 cuộc thi liên tiếp (190 đến 194) -> thỏa mãn điều kiện 1.
- Hercy đoạt 2 huy chương vàng (194, 195) nhưng không đủ 3 cuộc thi nên không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH
    S AS (
        SELECT contest_id, gold_medal AS user_id, 1 AS type FROM Contests
        UNION ALL
        SELECT contest_id, silver_medal AS user_id, 2 AS type FROM Contests
        UNION ALL
        SELECT contest_id, bronze_medal AS user_id, 3 AS type FROM Contests
    ),
    T AS (
        SELECT
            user_id,
            (
                contest_id - ROW_NUMBER() OVER (
                    PARTITION BY user_id
                    ORDER BY contest_id
                )
            ) AS diff
        FROM S
    ),
    P AS (
        SELECT user_id
        FROM S
        WHERE type = 1
        GROUP BY user_id
        HAVING COUNT(1) >= 3
        UNION
        SELECT user_id
        FROM T
        GROUP BY user_id, diff
        HAVING COUNT(1) >= 3
    )
SELECT u.name, u.mail
FROM P p
JOIN Users u ON p.user_id = u.user_id;
```

```sql:solution:mssql
WITH
    S AS (
        SELECT [contest_id], [gold_medal] AS user_id, 1 AS type FROM [Contests]
        UNION ALL
        SELECT [contest_id], [silver_medal] AS user_id, 2 AS type FROM [Contests]
        UNION ALL
        SELECT [contest_id], [bronze_medal] AS user_id, 3 AS type FROM [Contests]
    ),
    T AS (
        SELECT
            user_id,
            (
                [contest_id] - ROW_NUMBER() OVER (
                    PARTITION BY user_id
                    ORDER BY [contest_id]
                )
            ) AS diff
        FROM S
    ),
    P AS (
        SELECT user_id
        FROM S
        WHERE type = 1
        GROUP BY user_id
        HAVING COUNT(1) >= 3
        UNION
        SELECT user_id
        FROM T
        GROUP BY user_id, diff
        HAVING COUNT(1) >= 3
    )
SELECT u.[name], u.[mail]
FROM P p
JOIN [Users] u ON p.user_id = u.[user_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Contests (
    contest_id INT,
    gold_medal INT,
    silver_medal INT,
    bronze_medal INT
);

CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    mail VARCHAR(50),
    name VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Contests')
CREATE TABLE [Contests] (
    [contest_id] INT,
    [gold_medal] INT,
    [silver_medal] INT,
    [bronze_medal] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [mail] VARCHAR(50),
    [name] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('190', '1', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('191', '2', '3', '5');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('192', '5', '2', '3');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('193', '1', '3', '5');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('194', '4', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('195', '4', '2', '1');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('196', '1', '5', '2');

insert into Users (user_id, mail, name) values ('1', 'sarah@leetcode.com', 'Sarah');

insert into Users (user_id, mail, name) values ('2', 'bob@leetcode.com', 'Bob');

insert into Users (user_id, mail, name) values ('3', 'alice@leetcode.com', 'Alice');

insert into Users (user_id, mail, name) values ('4', 'hercy@leetcode.com', 'Hercy');

insert into Users (user_id, mail, name) values ('5', 'quarz@leetcode.com', 'Quarz');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('190', '1', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('191', '2', '3', '5');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('192', '5', '2', '3');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('193', '1', '3', '5');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('194', '4', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('195', '4', '2', '1');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('196', '1', '5', '2');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('1', 'sarah@leetcode.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('2', 'bob@leetcode.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('3', 'alice@leetcode.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('4', 'hercy@leetcode.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('5', 'quarz@leetcode.com', 'Quarz');
```

```testcase:002-sample:sample:mysql
insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('190', '1', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('190', '1', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('191', '2', '3', '5');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('191', '2', '3', '5');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('192', '5', '2', '3');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('192', '5', '2', '3');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('193', '1', '3', '5');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('193', '1', '3', '5');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('194', '4', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('194', '4', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('195', '4', '2', '1');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('195', '4', '2', '1');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('196', '1', '5', '2');

insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('196', '1', '5', '2');

insert into Users (user_id, mail, name) values ('1', 'sarah@leetcode.com', 'Sarah');

insert into Users (user_id, mail, name) values ('1', 'sarah@leetcode.com', 'Sarah');

insert into Users (user_id, mail, name) values ('2', 'bob@leetcode.com', 'Bob');

insert into Users (user_id, mail, name) values ('2', 'bob@leetcode.com', 'Bob');

insert into Users (user_id, mail, name) values ('3', 'alice@leetcode.com', 'Alice');

insert into Users (user_id, mail, name) values ('3', 'alice@leetcode.com', 'Alice');

insert into Users (user_id, mail, name) values ('4', 'hercy@leetcode.com', 'Hercy');

insert into Users (user_id, mail, name) values ('4', 'hercy@leetcode.com', 'Hercy');

insert into Users (user_id, mail, name) values ('5', 'quarz@leetcode.com', 'Quarz');

insert into Users (user_id, mail, name) values ('5', 'quarz@leetcode.com', 'Quarz');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('190', '1', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('190', '1', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('191', '2', '3', '5');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('191', '2', '3', '5');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('192', '5', '2', '3');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('192', '5', '2', '3');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('193', '1', '3', '5');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('193', '1', '3', '5');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('194', '4', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('194', '4', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('195', '4', '2', '1');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('195', '4', '2', '1');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('196', '1', '5', '2');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('196', '1', '5', '2');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('1', 'sarah@leetcode.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('1', 'sarah@leetcode.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('2', 'bob@leetcode.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('2', 'bob@leetcode.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('3', 'alice@leetcode.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('3', 'alice@leetcode.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('4', 'hercy@leetcode.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('4', 'hercy@leetcode.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('5', 'quarz@leetcode.com', 'Quarz');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES ('5', 'quarz@leetcode.com', 'Quarz');
```

```testcase:003-sample:sample:mysql
insert into Contests (contest_id, gold_medal, silver_medal, bronze_medal) values ('190', '1', '5', '2');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES ('190', '1', '5', '2');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'u1@test.com', 'UserOne');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 1, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 1, 4, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 1, 6, 7);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'u1@test.com', 'UserOne');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 1, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 1, 4, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 1, 6, 7);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (2, 'u2@test.com', 'UserTwo');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (10, 2, 5, 6);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (11, 5, 2, 6);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (12, 6, 5, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'u2@test.com', 'UserTwo');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (10, 2, 5, 6);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (11, 5, 2, 6);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (12, 6, 5, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (3, 'u3@test.com', 'UserThree');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (10, 3, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (11, 3, 1, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'u3@test.com', 'UserThree');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (10, 3, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (11, 3, 1, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (4, 'u4@test.com', 'UserFour');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 4, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 4, 1, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'u4@test.com', 'UserFour');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 4, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 4, 1, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (5, 'u5@test.com', 'UserFive');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 5, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 5, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 5, 1, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'u5@test.com', 'UserFive');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 5, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 5, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 5, 1, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'u1@test.com', 'Alice');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 2, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 2, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 2, 1, 3);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'u1@test.com', 'Alice');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 2, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 2, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 2, 1, 3);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'a@test.com', 'A');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'b@test.com', 'B');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (100, 1, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (101, 1, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (102, 1, 2, 3);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'a@test.com', 'A');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'b@test.com', 'B');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (100, 1, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (101, 1, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (102, 1, 2, 3);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 4, 2, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 2, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 2, 4, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 3, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 2, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 4, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 5, 3, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 4, 2, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 2, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 2, 4, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 3, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 2, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 4, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 5, 3, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 3, 1, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 4, 2, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 1, 5, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 1, 5, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 2, 3, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 3, 1, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 4, 2, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 1, 5, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 1, 5, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 2, 3, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 1, 4, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 1, 5, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 2, 3, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 5, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 1, 4, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 3, 4, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (9, 1, 3, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 1, 4, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 1, 5, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 2, 3, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 5, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 1, 4, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 3, 4, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (9, 1, 3, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 4, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 3, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 5, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 3, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 4, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 5, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 2, 5, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 5, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (9, 5, 1, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (10, 3, 4, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 4, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 3, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 5, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 3, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 4, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 5, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 2, 5, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 5, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (9, 5, 1, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (10, 3, 4, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 2, 4, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 3, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 2, 3, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 1, 4, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 5, 1, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 1, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 3, 2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 2, 4, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 3, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 2, 3, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 1, 4, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 5, 1, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 1, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 3, 2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 1, 4, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 3, 2, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 4, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 1, 5, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 1, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 3, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 1, 4, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 3, 2, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 4, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 1, 5, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 1, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 3, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 4, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 4, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 3, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 3, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 5, 4, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 5, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 3, 1, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (9, 5, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (10, 3, 2, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 4, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 4, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 3, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 3, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 5, 4, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 5, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 3, 1, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (9, 5, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (10, 3, 2, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 1, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 3, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 3, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 2, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 1, 2, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 5, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 4, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 4, 3, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (9, 5, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (10, 4, 3, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 1, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 3, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 3, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 2, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 1, 2, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 5, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 4, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 4, 3, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (9, 5, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (10, 4, 3, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 5, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 5, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 1, 4, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 2, 3, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 4, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 1, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 2, 3, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (9, 2, 1, 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 5, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 5, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 1, 4, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 2, 3, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 4, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 1, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 2, 3, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (9, 2, 1, 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 5, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 3, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 3, 5, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 5, 4, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 4, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 1, 3, 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 5, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 3, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 3, 5, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 5, 4, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 4, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 1, 3, 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 5, 3, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 3, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 2, 1, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 5, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 5, 1, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 5, 3, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 3, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 2, 1, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 5, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 5, 1, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 4, 5, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 1, 3, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 5, 4, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 2, 5, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 4, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 4, 2, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 2, 3, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 4, 5, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 1, 3, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 5, 4, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 2, 5, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 4, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 4, 2, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 2, 3, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 3, 1, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 3, 2, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 2, 4, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 1, 4, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 3, 2, 5);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 3, 5, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 3, 2, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 4, 1, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 3, 1, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 3, 2, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 2, 4, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 1, 4, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 3, 2, 5);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 3, 5, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 3, 2, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 4, 1, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, mail, name) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO Users (user_id, mail, name) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO Users (user_id, mail, name) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO Users (user_id, mail, name) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO Users (user_id, mail, name) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (1, 2, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (2, 4, 3, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (3, 1, 3, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (4, 4, 2, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (5, 3, 5, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (6, 2, 5, 4);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (7, 2, 1, 3);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (8, 2, 5, 1);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (9, 3, 5, 2);

INSERT INTO Contests (contest_id, gold_medal, silver_medal, bronze_medal) VALUES (10, 4, 3, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (1, 'sarah@domain.com', 'Sarah');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (2, 'bob@domain.com', 'Bob');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (3, 'alice@domain.com', 'Alice');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (4, 'hercy@domain.com', 'Hercy');

INSERT INTO [Users] ([user_id], [mail], [name]) VALUES (5, 'quarz@domain.com', 'Quarz');

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (1, 2, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (2, 4, 3, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (3, 1, 3, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (4, 4, 2, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (5, 3, 5, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (6, 2, 5, 4);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (7, 2, 1, 3);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (8, 2, 5, 1);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (9, 3, 5, 2);

INSERT INTO [Contests] ([contest_id], [gold_medal], [silver_medal], [bronze_medal]) VALUES (10, 4, 3, 1);
```
