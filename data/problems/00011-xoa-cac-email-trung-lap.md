---
title: "Xóa các email trùng lặp"
slug: "xoa-cac-email-trung-lap"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["DELETE", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Person`

| Column Name | Type |
| :--- | :--- |
| id | int |
| email | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa một địa chỉ email. Địa chỉ email không chứa chữ viết hoa.

Viết một câu lệnh SQL để **xóa tất cả các email bị trùng lặp**, chỉ giữ lại đúng một email duy nhất có giá trị `id` nhỏ nhất.

Lưu ý: Bạn phải viết một câu lệnh `DELETE` chứ không phải câu lệnh `SELECT`. Sau khi chạy script của bạn, hệ thống sẽ kiểm tra nội dung còn lại của bảng `Person`. Thứ tự các dòng còn lại trong bảng `Person` không quan trọng.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Person`:

| id | email |
| :--- | :--- |
| 1 | john@example.com |
| 2 | bob@example.com |
| 3 | john@example.com |

#### Kết quả đầu ra (Output):

Bảng `Person` sau khi xóa:

| id | email |
| :--- | :--- |
| 1 | john@example.com |
| 2 | bob@example.com |

#### Giải thích:

Email `john@example.com` xuất hiện hai lần ở dòng có `id = 1` và `id = 3`. Ta giữ lại dòng có `id` nhỏ nhất là `1` và xóa dòng có `id = 3`.

```sql:starter:mysql
# Viết câu truy vấn DELETE trong MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn DELETE trong T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
DELETE p1
FROM Person p1, Person p2
WHERE p1.email = p2.email AND p1.id > p2.id;
```

```sql:solution:mssql
DELETE p1
FROM [Person] p1
JOIN [Person] p2 ON p1.[email] = p2.[email] AND p1.[id] > p2.[id];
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
INSERT INTO Person (id, email) VALUES (1, 'john@example.com');
INSERT INTO Person (id, email) VALUES (2, 'bob@example.com');
INSERT INTO Person (id, email) VALUES (3, 'john@example.com');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'john@example.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'bob@example.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'john@example.com');
```

```testcase:002-sample:sample:mysql
INSERT INTO Person (id, email) VALUES (1, 'alice@example.com');
INSERT INTO Person (id, email) VALUES (2, 'bob@example.com');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'alice@example.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'bob@example.com');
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
INSERT INTO Person (id, email) VALUES (1, 'solo@test.com');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'solo@test.com');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'm@n.com');
INSERT INTO Person (id, email) VALUES (2, 'm@n.com');
INSERT INTO Person (id, email) VALUES (3, 'p@q.com');
INSERT INTO Person (id, email) VALUES (4, 'p@q.com');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'm@n.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'm@n.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'p@q.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'p@q.com');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (5, 'a@b.com');
INSERT INTO Person (id, email) VALUES (10, 'a@b.com');
INSERT INTO Person (id, email) VALUES (15, 'a@b.com');
INSERT INTO Person (id, email) VALUES (20, 'c@d.com');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (5, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'c@d.com');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'unique1@mail.com');
INSERT INTO Person (id, email) VALUES (2, 'unique2@mail.com');
INSERT INTO Person (id, email) VALUES (3, 'unique3@mail.com');
INSERT INTO Person (id, email) VALUES (4, 'unique4@mail.com');
INSERT INTO Person (id, email) VALUES (5, 'unique5@mail.com');
INSERT INTO Person (id, email) VALUES (6, 'unique6@mail.com');
INSERT INTO Person (id, email) VALUES (7, 'unique7@mail.com');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'unique1@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'unique2@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'unique3@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'unique4@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'unique5@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'unique6@mail.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'unique7@mail.com');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'x@y.com');
INSERT INTO Person (id, email) VALUES (2, 'y@z.com');
INSERT INTO Person (id, email) VALUES (3, 'x@y.com');
INSERT INTO Person (id, email) VALUES (4, 'y@z.com');
INSERT INTO Person (id, email) VALUES (5, 'z@w.com');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'x@y.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'y@z.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'x@y.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'y@z.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'z@w.com');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (100, 'dup@test.org');
INSERT INTO Person (id, email) VALUES (101, 'dup@test.org');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (100, 'dup@test.org');
INSERT INTO [Person] ([id], [email]) VALUES (101, 'dup@test.org');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (2, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (3, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (4, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (9, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (10, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (11, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (13, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (14, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (15, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (17, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (18, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (19, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (20, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (21, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (22, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (23, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (24, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (25, 'delta@test.com');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (23, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (24, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (25, 'delta@test.com');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (3, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (6, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (7, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (8, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (10, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (11, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (12, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (14, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (15, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (16, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (17, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (18, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (19, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (20, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (21, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (22, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (23, 'alpha@test.com');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (23, 'alpha@test.com');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (3, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (4, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (5, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (10, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (11, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (13, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (14, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (15, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (17, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (18, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (19, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (20, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (21, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (22, 'alpha@test.com');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'alpha@test.com');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (2, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (3, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (7, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (8, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (9, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (10, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (11, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (12, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (14, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (15, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (17, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (18, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (19, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (20, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (21, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (22, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (23, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (24, 'delta@test.com');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (22, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (23, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (24, 'delta@test.com');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (5, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (6, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (7, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (8, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'omega@test.com');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'omega@test.com');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (5, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (9, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (10, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (11, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (13, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (14, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (15, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (17, 'delta@test.com');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'delta@test.com');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (3, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (4, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (5, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (6, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (7, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (8, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (9, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (10, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (11, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (14, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (15, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (16, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (17, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (18, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (19, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (20, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (21, 'omega@test.com');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'omega@test.com');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (2, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (3, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (5, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (8, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (9, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (10, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (11, 'alpha@test.com');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'alpha@test.com');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (4, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (10, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (11, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (14, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (15, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'gamma@test.com');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'gamma@test.com');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (2, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (5, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (7, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (8, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (9, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (10, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (11, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (13, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (14, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (15, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (16, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (17, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (18, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (19, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (20, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (21, 'omega@test.com');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (21, 'omega@test.com');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (2, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (3, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (4, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (8, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (9, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (10, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (11, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (12, 'delta@test.com');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'delta@test.com');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (2, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (4, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (5, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (7, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (8, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (10, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (11, 'alpha@test.com');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'alpha@test.com');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (2, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (10, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (11, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (14, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (15, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (17, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (18, 'beta@test.com');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'beta@test.com');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (2, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (4, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (5, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (6, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (9, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (10, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (11, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (12, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'delta@test.com');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'delta@test.com');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES (1, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (2, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (3, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (4, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (5, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (6, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (7, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (8, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (9, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (10, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (11, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (12, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (13, 'omega@test.com');
INSERT INTO Person (id, email) VALUES (14, 'delta@test.com');
INSERT INTO Person (id, email) VALUES (15, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (16, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (17, 'gamma@test.com');
INSERT INTO Person (id, email) VALUES (18, 'beta@test.com');
INSERT INTO Person (id, email) VALUES (19, 'alpha@test.com');
INSERT INTO Person (id, email) VALUES (20, 'omega@test.com');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (5, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (6, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (7, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (8, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (9, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (10, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (11, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (12, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (13, 'omega@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (14, 'delta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (15, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (16, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (17, 'gamma@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (18, 'beta@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (19, 'alpha@test.com');
INSERT INTO [Person] ([id], [email]) VALUES (20, 'omega@test.com');
```
