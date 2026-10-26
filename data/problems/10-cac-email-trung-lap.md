---
title: "Các email trùng lặp"
slug: "cac-email-trung-lap"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Group By"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Person`

| Column Name | Type |
| :--- | :--- |
| id | int |
| email | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa một địa chỉ email. Đảm bảo rằng trường `email` không chứa giá trị `null`.

Viết giải pháp SQL để tìm tất cả các địa chỉ email bị trùng lặp trong bảng `Person`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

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

Địa chỉ email `a@b.com` xuất hiện hai lần nên được xác định là trùng lặp.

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
CREATE TABLE IF NOT EXISTS Person (
    id INT,
    email VARCHAR(255)
);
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
INSERT INTO Person (id, email) VALUES ('1', 'a@b.com');
INSERT INTO Person (id, email) VALUES ('2', 'c@d.com');
INSERT INTO Person (id, email) VALUES ('3', 'a@b.com');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'c@d.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'a@b.com');
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Person (id, email) VALUES ('1', 'a@b.com');
INSERT INTO Person (id, email) VALUES ('2', 'c@d.com');
INSERT INTO Person (id, email) VALUES ('3', 'a@b.com');
INSERT INTO Person (id, email) VALUES ('4', 'c@d.com');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Person] ([id], [email]) VALUES (1, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (2, 'c@d.com');
INSERT INTO [Person] ([id], [email]) VALUES (3, 'a@b.com');
INSERT INTO [Person] ([id], [email]) VALUES (4, 'c@d.com');
```
