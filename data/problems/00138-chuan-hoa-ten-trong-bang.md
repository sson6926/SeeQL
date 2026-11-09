---
title: "Chuẩn hóa tên trong bảng"
slug: "chuan-hoa-ten-trong-bang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING FUNCTION", "ORDER BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| name | varchar |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin mã người dùng và tên người dùng. Tên chỉ bao gồm các chữ cái tiếng Anh in hoa và in thường.

Viết giải pháp SQL để chuẩn hóa lại tên người dùng sao cho **chỉ có ký tự đầu tiên viết hoa** và **tất cả các ký tự còn lại viết thường**.

Trả về bảng kết quả gồm các cột `user_id` và `name` được sắp xếp theo `user_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | name |
| :--- | :--- |
| 1 | aLice |
| 2 | bOB |

#### Kết quả đầu ra (Output):

| user_id | name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |

#### Giải thích:

- 'aLice' được chuẩn hóa thành 'Alice' (ký tự đầu 'A' viết hoa, các ký tự sau 'lice' viết thường).
- 'bOB' được chuẩn hóa thành 'Bob' (ký tự đầu 'B' viết hoa, các ký tự sau 'ob' viết thường).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    user_id,
    CONCAT(UPPER(LEFT(name, 1)), LOWER(SUBSTRING(name, 2))) AS name
FROM Users
ORDER BY user_id ASC;
```

```sql:solution:mssql
SELECT
    [user_id],
    CONCAT(UPPER(LEFT([name], 1)), LOWER(SUBSTRING([name], 2, LEN([name])))) AS [name]
FROM [Users]
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    name VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [name] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Users (user_id, name) values ('1', 'aLice');

insert into Users (user_id, name) values ('2', 'bOB');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES ('1', 'aLice');

INSERT INTO [Users] ([user_id], [name]) VALUES ('2', 'bOB');
```

```testcase:002-sample:sample:mysql
insert into Users (user_id, name) values ('1', 'aLice');

insert into Users (user_id, name) values ('1', 'aLice');

insert into Users (user_id, name) values ('2', 'bOB');

insert into Users (user_id, name) values ('2', 'bOB');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES ('1', 'aLice');

INSERT INTO [Users] ([user_id], [name]) VALUES ('1', 'aLice');

INSERT INTO [Users] ([user_id], [name]) VALUES ('2', 'bOB');

INSERT INTO [Users] ([user_id], [name]) VALUES ('2', 'bOB');
```

```testcase:003-sample:sample:mysql
insert into Users (user_id, name) values ('1', 'aLice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES ('1', 'aLice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'a');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'a');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'A');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'A');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'aBCd');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'aBCd');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'JOHN'), (2, 'mARy');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'JOHN'), (2, 'mARy');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');

INSERT INTO Users (user_id, name) VALUES (5, 'kEVIN');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'kEVIN');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');

INSERT INTO Users (user_id, name) VALUES (5, 'kEVIN');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'kEVIN');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');

INSERT INTO Users (user_id, name) VALUES (5, 'kEVIN');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'kEVIN');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');

INSERT INTO Users (user_id, name) VALUES (2, 'alEX');

INSERT INTO Users (user_id, name) VALUES (3, 'SARAH');

INSERT INTO Users (user_id, name) VALUES (4, 'mICHAEL');

INSERT INTO Users (user_id, name) VALUES (5, 'kEVIN');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');

INSERT INTO [Users] ([user_id], [name]) VALUES (2, 'alEX');

INSERT INTO [Users] ([user_id], [name]) VALUES (3, 'SARAH');

INSERT INTO [Users] ([user_id], [name]) VALUES (4, 'mICHAEL');

INSERT INTO [Users] ([user_id], [name]) VALUES (5, 'kEVIN');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, name) VALUES (1, 'EMILY');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [name]) VALUES (1, 'EMILY');
```

