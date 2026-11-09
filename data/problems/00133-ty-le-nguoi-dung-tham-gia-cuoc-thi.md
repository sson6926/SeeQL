---
title: "Tỷ lệ người dùng tham gia cuộc thi"
slug: "ty-le-nguoi-dung-tham-gia-cuoc-thi"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "GROUP BY", "ROUND", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| user_name | varchar |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã người dùng và tên người dùng.

Bảng: `Register`

| Column Name | Type |
| :--- | :--- |
| contest_id | int |
| user_id | int |

`(contest_id, user_id)` là khóa chính (sự kết hợp của các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về người dùng có mã `user_id` đã đăng ký tham gia cuộc thi có mã `contest_id`.

Viết giải pháp SQL để tìm tỷ lệ phần trăm người dùng đã đăng ký tham gia mỗi cuộc thi, làm tròn đến **hai chữ số thập phân**.

Trả về bảng kết quả được sắp xếp theo `percentage` **giảm dần**, nếu tỷ lệ bằng nhau thì sắp xếp theo `contest_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | user_name |
| :--- | :--- |
| 6 | Alice |
| 2 | Bob |
| 7 | Alex |

Bảng `Register`:

| contest_id | user_id |
| :--- | :--- |
| 215 | 6 |
| 209 | 2 |
| 208 | 2 |
| 210 | 6 |
| 208 | 6 |
| 209 | 7 |
| 209 | 6 |
| 215 | 7 |
| 208 | 7 |
| 210 | 2 |
| 207 | 2 |
| 210 | 7 |

#### Kết quả đầu ra (Output):

| contest_id | percentage |
| :--- | :--- |
| 208 | 100.0 |
| 209 | 100.0 |
| 210 | 100.0 |
| 215 | 66.67 |
| 207 | 33.33 |

#### Giải thích:

Tổng số người dùng trong bảng `Users` là 3 người (6, 2, 7).
- Các cuộc thi 208, 209, 210 đều có cả 3 người đăng ký -> Tỷ lệ = 3 / 3 * 100% = 100.0%.
- Cuộc thi 215 có 2 người đăng ký (6 và 7) -> Tỷ lệ = 2 / 3 * 100% = 66.67%.
- Cuộc thi 207 có 1 người đăng ký (2) -> Tỷ lệ = 1 / 3 * 100% = 33.33%.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    contest_id,
    ROUND(COUNT(DISTINCT user_id) * 100.0 / (SELECT COUNT(*) FROM Users), 2) AS percentage
FROM Register
GROUP BY contest_id
ORDER BY percentage DESC, contest_id ASC;
```

```sql:solution:mssql
SELECT
    [contest_id],
    ROUND(COUNT(DISTINCT [user_id]) * 100.0 / (SELECT COUNT(*) FROM [Users]), 2) AS [percentage]
FROM [Register]
GROUP BY [contest_id]
ORDER BY [percentage] DESC, [contest_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    user_name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Register (
    contest_id INT,
    user_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [user_name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Register')
CREATE TABLE [Register] (
    [contest_id] INT,
    [user_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Users (user_id, user_name) values ('6', 'Alice');

insert into Users (user_id, user_name) values ('2', 'Bob');

insert into Users (user_id, user_name) values ('7', 'Alex');

insert into Register (contest_id, user_id) values ('215', '6');

insert into Register (contest_id, user_id) values ('209', '2');

insert into Register (contest_id, user_id) values ('208', '2');

insert into Register (contest_id, user_id) values ('210', '6');

insert into Register (contest_id, user_id) values ('208', '6');

insert into Register (contest_id, user_id) values ('209', '7');

insert into Register (contest_id, user_id) values ('209', '6');

insert into Register (contest_id, user_id) values ('215', '7');

insert into Register (contest_id, user_id) values ('208', '7');

insert into Register (contest_id, user_id) values ('210', '2');

insert into Register (contest_id, user_id) values ('207', '2');

insert into Register (contest_id, user_id) values ('210', '7');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES ('6', 'Alice');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('2', 'Bob');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('7', 'Alex');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('215', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('215', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('207', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '7');
```

```testcase:002-sample:sample:mysql
insert into Users (user_id, user_name) values ('6', 'Alice');

insert into Users (user_id, user_name) values ('6', 'Alice');

insert into Users (user_id, user_name) values ('2', 'Bob');

insert into Users (user_id, user_name) values ('2', 'Bob');

insert into Users (user_id, user_name) values ('7', 'Alex');

insert into Users (user_id, user_name) values ('7', 'Alex');

insert into Register (contest_id, user_id) values ('215', '6');

insert into Register (contest_id, user_id) values ('215', '6');

insert into Register (contest_id, user_id) values ('209', '2');

insert into Register (contest_id, user_id) values ('209', '2');

insert into Register (contest_id, user_id) values ('208', '2');

insert into Register (contest_id, user_id) values ('208', '2');

insert into Register (contest_id, user_id) values ('210', '6');

insert into Register (contest_id, user_id) values ('210', '6');

insert into Register (contest_id, user_id) values ('208', '6');

insert into Register (contest_id, user_id) values ('208', '6');

insert into Register (contest_id, user_id) values ('209', '7');

insert into Register (contest_id, user_id) values ('209', '7');

insert into Register (contest_id, user_id) values ('209', '6');

insert into Register (contest_id, user_id) values ('209', '6');

insert into Register (contest_id, user_id) values ('215', '7');

insert into Register (contest_id, user_id) values ('215', '7');

insert into Register (contest_id, user_id) values ('208', '7');

insert into Register (contest_id, user_id) values ('208', '7');

insert into Register (contest_id, user_id) values ('210', '2');

insert into Register (contest_id, user_id) values ('210', '2');

insert into Register (contest_id, user_id) values ('207', '2');

insert into Register (contest_id, user_id) values ('207', '2');

insert into Register (contest_id, user_id) values ('210', '7');

insert into Register (contest_id, user_id) values ('210', '7');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES ('6', 'Alice');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('6', 'Alice');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('2', 'Bob');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('2', 'Bob');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('7', 'Alex');

INSERT INTO [Users] ([user_id], [user_name]) VALUES ('7', 'Alex');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('215', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('215', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('209', '6');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('215', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('215', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('208', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('207', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('207', '2');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '7');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES ('210', '7');
```

```testcase:003-sample:sample:mysql
insert into Users (user_id, user_name) values ('6', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES ('6', 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 1), (101, 2), (101, 3);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 1), (101, 2), (101, 3);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 1), (102, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 1), (102, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (200, 1), (100, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (200, 1), (100, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);

INSERT INTO Register (contest_id, user_id) VALUES (100, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (100, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO Register (contest_id, user_id) VALUES (101, 2);

INSERT INTO Register (contest_id, user_id) VALUES (102, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name]) VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (101, 2);

INSERT INTO [Register] ([contest_id], [user_id]) VALUES (102, 3);
```

