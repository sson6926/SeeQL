---
title: "Người dùng hoạt động liên tiếp"
slug: "nguoi-dung-hoat-dong-lien-tiep"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Accounts`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa mã tài khoản `id` và tên người dùng `name` của từng tài khoản.

Bảng: `Logins`

| Column Name | Type |
| :--- | :--- |
| id | int |
| login_date | date |

Bảng này có thể chứa các dòng trùng lặp.  
Bảng này chứa mã tài khoản `id` của người dùng đã đăng nhập và ngày đăng nhập `login_date`. Một người dùng có thể đăng nhập nhiều lần trong cùng một ngày.

**Người dùng hoạt động tích cực** (active users) là những người đã đăng nhập vào tài khoản của họ trong **ít nhất 5 ngày liên tiếp**.

Viết giải pháp SQL để tìm `id` và `name` của những người dùng hoạt động tích cực này.

Trả về bảng kết quả được sắp xếp theo `id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Accounts`:

| id | name |
| :--- | :--- |
| 1 | Winston |
| 7 | Jonathan |

Bảng `Logins`:

| id | login_date |
| :--- | :--- |
| 7 | 2020-05-30 |
| 1 | 2020-05-30 |
| 7 | 2020-05-31 |
| 7 | 2020-06-01 |
| 7 | 2020-06-02 |
| 7 | 2020-06-02 |
| 7 | 2020-06-03 |
| 1 | 2020-06-07 |
| 7 | 2020-06-10 |

#### Kết quả đầu ra (Output):

| id | name |
| :--- | :--- |
| 7 | Jonathan |

#### Giải thích:

- Người dùng 1 (Winston) đăng nhập 2 ngày: 2020-05-30 và 2020-06-07 (không liên tiếp) -> Không thỏa mãn.
- Người dùng 7 (Jonathan) đăng nhập liên tiếp 5 ngày từ 2020-05-30 đến 2020-06-03 (lưu ý ngày 2020-06-02 đăng nhập 2 lần vẫn chỉ tính là 1 ngày) -> Thỏa mãn yêu cầu!

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH DistinctLogins AS (
    SELECT DISTINCT id, login_date
    FROM Logins
),
Grouped AS (
    SELECT
        id,
        login_date,
        DATE_SUB(login_date, INTERVAL DENSE_RANK() OVER (PARTITION BY id ORDER BY login_date) DAY) AS grp
    FROM DistinctLogins
)
SELECT DISTINCT a.id, a.name
FROM Grouped g
JOIN Accounts a ON g.id = a.id
GROUP BY a.id, a.name, g.grp
HAVING COUNT(*) >= 5
ORDER BY a.id ASC;
```

```sql:solution:mssql
WITH DistinctLogins AS (
    SELECT DISTINCT [id], [login_date]
    FROM [Logins]
),
Grouped AS (
    SELECT
        [id],
        [login_date],
        DATEADD(day, -DENSE_RANK() OVER (PARTITION BY [id] ORDER BY [login_date]), [login_date]) AS grp
    FROM DistinctLogins
)
SELECT DISTINCT a.[id], a.[name]
FROM Grouped g
JOIN [Accounts] a ON g.[id] = a.[id]
GROUP BY a.[id], a.[name], g.[grp]
HAVING COUNT(*) >= 5
ORDER BY a.[id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Accounts (
    id INT,
    name VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS Logins (
    id INT,
    login_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Accounts')
CREATE TABLE [Accounts] (
    [id] INT,
    [name] VARCHAR(10)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Logins')
CREATE TABLE [Logins] (
    [id] INT,
    [login_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Winston');

INSERT INTO Accounts (id, name) VALUES ('7', 'Jonathan');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-05-30');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-05-30');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-05-31');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-01');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-02');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-02');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-03');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-06-07');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-10');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Winston');

INSERT INTO [Accounts] ([id], [name]) VALUES (7, 'Jonathan');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-05-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-05-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-05-31');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-06-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-10');
```

```testcase:002-sample:sample:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Winston');

INSERT INTO Accounts (id, name) VALUES ('1', 'Winston');

INSERT INTO Accounts (id, name) VALUES ('7', 'Jonathan');

INSERT INTO Accounts (id, name) VALUES ('7', 'Jonathan');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-05-30');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-05-30');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-05-30');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-05-30');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-05-31');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-05-31');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-01');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-01');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-02');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-02');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-02');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-02');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-03');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-03');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-06-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-06-07');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-10');

INSERT INTO Logins (id, login_date) VALUES ('7', '2020-06-10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Winston');

INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Winston');

INSERT INTO [Accounts] ([id], [name]) VALUES (7, 'Jonathan');

INSERT INTO [Accounts] ([id], [name]) VALUES (7, 'Jonathan');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-05-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-05-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-05-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-05-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-05-31');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-05-31');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-06-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-06-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (7, '2020-06-10');
```

```testcase:003-sample:sample:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Winston');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Winston');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-01');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-02');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-03');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-04');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-05');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-05');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Bob');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-01');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-02');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-03');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-04');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Bob');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-04');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Carol');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-01');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-01');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-02');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-02');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-03');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-04');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-05');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Carol');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-05');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Dan');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-28');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-29');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-30');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-01-31');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-01');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-02-02');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Dan');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-28');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-29');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-30');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-01-31');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-02-02');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('10', 'Alex');

INSERT INTO Accounts (id, name) VALUES ('20', 'Ben');

INSERT INTO Logins (id, login_date) VALUES ('10', '2020-03-01');

INSERT INTO Logins (id, login_date) VALUES ('10', '2020-03-02');

INSERT INTO Logins (id, login_date) VALUES ('10', '2020-03-03');

INSERT INTO Logins (id, login_date) VALUES ('10', '2020-03-04');

INSERT INTO Logins (id, login_date) VALUES ('10', '2020-03-05');

INSERT INTO Logins (id, login_date) VALUES ('20', '2020-03-10');

INSERT INTO Logins (id, login_date) VALUES ('20', '2020-03-11');

INSERT INTO Logins (id, login_date) VALUES ('20', '2020-03-12');

INSERT INTO Logins (id, login_date) VALUES ('20', '2020-03-13');

INSERT INTO Logins (id, login_date) VALUES ('20', '2020-03-14');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (10, 'Alex');

INSERT INTO [Accounts] ([id], [name]) VALUES (20, 'Ben');

INSERT INTO [Logins] ([id], [login_date]) VALUES (10, '2020-03-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (10, '2020-03-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (10, '2020-03-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (10, '2020-03-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (10, '2020-03-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (20, '2020-03-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (20, '2020-03-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (20, '2020-03-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (20, '2020-03-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (20, '2020-03-14');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-10');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-10');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-24');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-24');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-25');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-25');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-27');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-01');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-02');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-27');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-02');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-25');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-26');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-25');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-26');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-26');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-24');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-26');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-24');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-25');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-01');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-01');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-27');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-25');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-27');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Accounts (id, name) VALUES ('6', 'Frank');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-23');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Accounts] ([id], [name]) VALUES (6, 'Frank');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-23');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Accounts (id, name) VALUES ('6', 'Frank');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-13');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Accounts] ([id], [name]) VALUES (6, 'Frank');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-13');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-26');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-01');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-04');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-26');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-01');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-04');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-21');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-21');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-23');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-23');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-02');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-06');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-02');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-06');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Accounts (id, name) VALUES ('6', 'Frank');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('6', '2020-04-27');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Accounts] ([id], [name]) VALUES (6, 'Frank');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (6, '2020-04-27');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Accounts (id, name) VALUES ('5', 'Emma');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-05');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-04');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-18');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-19');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-03');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-26');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('5', '2020-04-12');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Accounts] ([id], [name]) VALUES (5, 'Emma');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-05');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-04');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-18');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-19');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-03');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-26');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (5, '2020-04-12');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Accounts (id, name) VALUES ('1', 'Alice');

INSERT INTO Accounts (id, name) VALUES ('2', 'Bob');

INSERT INTO Accounts (id, name) VALUES ('3', 'Charlie');

INSERT INTO Accounts (id, name) VALUES ('4', 'David');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-06');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-07');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-08');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-09');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-10');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('1', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-20');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-21');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-22');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-23');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-24');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-25');

INSERT INTO Logins (id, login_date) VALUES ('2', '2020-04-25');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-12');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-13');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-14');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-15');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-16');

INSERT INTO Logins (id, login_date) VALUES ('3', '2020-04-17');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-11');

INSERT INTO Logins (id, login_date) VALUES ('4', '2020-04-18');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Accounts] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Accounts] ([id], [name]) VALUES (2, 'Bob');

INSERT INTO [Accounts] ([id], [name]) VALUES (3, 'Charlie');

INSERT INTO [Accounts] ([id], [name]) VALUES (4, 'David');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-06');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-07');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-08');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-09');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-10');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (1, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-20');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-21');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-22');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-23');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-24');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-25');

INSERT INTO [Logins] ([id], [login_date]) VALUES (2, '2020-04-25');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-12');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-13');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-14');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-15');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-16');

INSERT INTO [Logins] ([id], [login_date]) VALUES (3, '2020-04-17');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-11');

INSERT INTO [Logins] ([id], [login_date]) VALUES (4, '2020-04-18');
```
