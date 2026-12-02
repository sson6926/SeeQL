---
title: "Tìm người giới thiệu khách hàng"
slug: "tim-nguoi-gioi-thieu-khach-hang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["BASIC", "WHERE CLAUSE"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customer`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| referee_id | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh của khách hàng, tên của họ và mã của người đã giới thiệu họ (`referee_id`).

Viết truy vấn SQL để tìm tên (`name`) của những khách hàng **không** được giới thiệu bởi khách hàng có `id = 2` (tức là `referee_id` khác `2` hoặc `referee_id` là `null`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customer`:

| id | name | referee_id |
| :--- | :--- | :--- |
| 1 | Will | null |
| 2 | Jane | null |
| 3 | Alex | 2 |
| 4 | Bill | null |
| 5 | Zack | 1 |
| 6 | Mark | 2 |

#### Kết quả đầu ra (Output):

| name |
| :--- |
| Will |
| Jane |
| Bill |
| Zack |

#### Giải thích:

Các khách hàng Alex (id=3) và Mark (id=6) được giới thiệu bởi người có `id = 2` nên bị loại bỏ. Các khách hàng còn lại đều thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT name
FROM Customer
WHERE referee_id != 2 OR referee_id IS NULL;
```

```sql:solution:mssql
SELECT [name]
FROM [Customer]
WHERE [referee_id] != 2 OR [referee_id] IS NULL;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customer (
    id INT,
    name VARCHAR(25),
    referee_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customer')
CREATE TABLE [Customer] (
    [id] INT,
    [name] VARCHAR(25),
    [referee_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Will', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Jane', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Alex', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'Bill', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Zack', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'Mark', 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Will', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Jane', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Alex', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'Bill', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Zack', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'Mark', 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Alice', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Bob', 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Alice', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Bob', 2);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 2);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 2);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 2);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 2);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', NULL);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', NULL);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (8, 'Lucas', 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (8, 'Lucas', 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (8, 'Lucas', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (9, 'Benjamin', 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (8, 'Lucas', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (9, 'Benjamin', 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', NULL);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', NULL);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (8, 'Lucas', 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (8, 'Lucas', 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (8, 'Lucas', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (9, 'Benjamin', NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (8, 'Lucas', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (9, 'Benjamin', NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (8, 'Lucas', NULL);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (8, 'Lucas', NULL);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (4, 'James', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (5, 'Elijah', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (6, 'William', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (7, 'Henry', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (8, 'Lucas', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (9, 'Benjamin', 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (4, 'James', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (5, 'Elijah', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (6, 'William', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (7, 'Henry', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (8, 'Lucas', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (9, 'Benjamin', 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 1);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 1);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customer (id, name, referee_id) VALUES (1, 'Liam', 2);
INSERT INTO Customer (id, name, referee_id) VALUES (2, 'Noah', NULL);
INSERT INTO Customer (id, name, referee_id) VALUES (3, 'Oliver', 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (1, 'Liam', 2);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (2, 'Noah', NULL);
INSERT INTO [Customer] ([id], [name], [referee_id]) VALUES (3, 'Oliver', 2);
```
