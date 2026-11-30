---
title: "Các email trùng lặp"
slug: "cac-email-trung-lap"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Person`

| Column Name | Type |
| :--- | :--- |
| id | int |
| email | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa một địa chỉ email. Địa chỉ email không chứa chữ hoa.

Viết câu lệnh SQL để báo cáo tất cả các địa chỉ email bị trùng lặp. Đảm bảo rằng mỗi email trùng lặp chỉ xuất hiện một lần trong kết quả.

Trả về bảng kết quả gồm cột `Email` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Person`:

| id | email |
| :--- | :--- |
| 1 | a@b.com |
| 2 | c@d.com |
| 3 | a@b.com |

#### Kết quả đầu ra (Output):

| Email |
| :--- |
| a@b.com |

#### Giải thích:

Email `a@b.com` xuất hiện 2 lần trong bảng nên là email trùng lặp.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT email AS Email
FROM Person
GROUP BY email
HAVING COUNT(email) > 1;
```

```sql:solution:mssql
SELECT [email] AS [Email]
FROM [Person]
GROUP BY [email]
HAVING COUNT([email]) > 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Person (id INT, email VARCHAR(255));
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Person')
CREATE TABLE [Person] (
    [id] INT,
    [email] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Person (id, email) VALUES (1, 'a@b.com');
INSERT INTO Person (id, email) VALUES (2, 'c@d.com');
INSERT INTO Person (id, email) VALUES (3, 'a@b.com');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'c@d.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'a@b.com');
```

```testcase:002-sample:sample:mysql
INSERT INTO Person (id, email) VALUES (1, 'a@b.com');
INSERT INTO Person (id, email) VALUES (2, 'c@d.com');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'c@d.com');
```

```testcase:003-sample:sample:mysql
INSERT INTO Person (id, email) VALUES (1, 'a@b.com');
INSERT INTO Person (id, email) VALUES (2, 'a@b.com');
INSERT INTO Person (id, email) VALUES (3, 'a@b.com');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'a@b.com');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'unique@test.com');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'unique@test.com');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'x@y.com');
INSERT INTO Person (id, email) VALUES (2, 'x@y.com');
INSERT INTO Person (id, email) VALUES (3, 'm@n.com');
INSERT INTO Person (id, email) VALUES (4, 'm@n.com');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'x@y.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'x@y.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'm@n.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'm@n.com');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'a@x.com');
INSERT INTO Person (id, email) VALUES (2, 'b@x.com');
INSERT INTO Person (id, email) VALUES (3, 'c@x.com');
INSERT INTO Person (id, email) VALUES (4, 'a@x.com');
INSERT INTO Person (id, email) VALUES (5, 'b@x.com');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'a@x.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'b@x.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'c@x.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'a@x.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'b@x.com');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'user1@mail.com');
INSERT INTO Person (id, email) VALUES (2, 'user2@mail.com');
INSERT INTO Person (id, email) VALUES (3, 'user3@mail.com');
INSERT INTO Person (id, email) VALUES (4, 'user4@mail.com');
INSERT INTO Person (id, email) VALUES (5, 'user5@mail.com');
INSERT INTO Person (id, email) VALUES (6, 'user6@mail.com');
INSERT INTO Person (id, email) VALUES (7, 'user7@mail.com');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'user1@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'user2@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'user3@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'user4@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'user5@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'user6@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'user7@mail.com');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'dup@domain.com');
INSERT INTO Person (id, email) VALUES (2, 'dup@domain.com');
INSERT INTO Person (id, email) VALUES (3, 'dup@domain.com');
INSERT INTO Person (id, email) VALUES (4, 'dup@domain.com');
INSERT INTO Person (id, email) VALUES (5, 'dup@domain.com');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'dup@domain.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'dup@domain.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'dup@domain.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'dup@domain.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'dup@domain.com');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'test@a.com');
INSERT INTO Person (id, email) VALUES (2, 'test@b.com');
INSERT INTO Person (id, email) VALUES (3, 'test@c.com');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'test@a.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'test@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'test@c.com');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'bob@abc.com');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'bob@abc.com');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (4, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (7, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'eve@abc.com');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'eve@abc.com');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (16, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (17, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (18, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (19, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (20, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (21, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (22, 'carol@abc.com');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'carol@abc.com');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (3, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (5, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (15, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (16, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (17, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (18, 'bob@abc.com');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'bob@abc.com');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (7, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (14, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (16, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (17, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (18, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (19, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (20, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (21, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (22, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (23, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (24, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (25, 'alice@abc.com');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (23, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (24, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (25, 'alice@abc.com');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'alice@abc.com');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alice@abc.com');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (2, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (9, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (10, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (16, 'frank@xyz.com');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'frank@xyz.com');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (2, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (4, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (12, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (16, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (17, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (18, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (19, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (20, 'frank@xyz.com');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'frank@xyz.com');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (2, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (3, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (4, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (10, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (12, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (16, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (17, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (18, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (19, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (20, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (21, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (22, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (23, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (24, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (25, 'eve@abc.com');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (23, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (24, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (25, 'eve@abc.com');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (4, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (8, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'bob@abc.com');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'bob@abc.com');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'dan@abc.com');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'dan@abc.com');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (5, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (6, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'frank@xyz.com');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'frank@xyz.com');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (10, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (16, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (17, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (18, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (19, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (20, 'bob@abc.com');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'bob@abc.com');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (2, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (9, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (10, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (11, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (12, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (13, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (14, 'dan@abc.com');
INSERT INTO Person (id, email) VALUES (15, 'frank@xyz.com');
INSERT INTO Person (id, email) VALUES (16, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (17, 'bob@abc.com');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'dan@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'frank@xyz.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'bob@abc.com');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (2, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (3, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (4, 'bob@abc.com');
INSERT INTO Person (id, email) VALUES (5, 'carol@abc.com');
INSERT INTO Person (id, email) VALUES (6, 'eve@abc.com');
INSERT INTO Person (id, email) VALUES (7, 'alice@abc.com');
INSERT INTO Person (id, email) VALUES (8, 'eve@abc.com');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'bob@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'carol@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'eve@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alice@abc.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'eve@abc.com');
```
