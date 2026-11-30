---
title: "Tìm các ID bị thiếu"
slug: "tim-cac-id-bi-thieu"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE", "CTE", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| customer_name | varchar |

`customer_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã định danh và tên của khách hàng.

Viết giải pháp SQL để tìm tất cả các mã ID khách hàng (`ids`) bị thiếu trong bảng `Customers`. Một mã ID bị coi là thiếu nếu nó không nằm trong bảng `Customers` nhưng nằm trong khoảng từ `1` đến giá trị `customer_id` **lớn nhất** (`maximum`) hiện có trong bảng.

Trả về bảng kết quả được sắp xếp theo `ids` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | customer_name |
| :--- | :--- |
| 1 | Alice |
| 4 | Bob |
| 5 | Charlie |

#### Kết quả đầu ra (Output):

| ids |
| :--- |
| 2 |
| 3 |

#### Giải thích:

Mã ID lớn nhất trong bảng `Customers` là 5, do đó phạm vi xét là từ 1 đến 5: [1, 2, 3, 4, 5].  
Các ID hiện có trong bảng là 1, 4, và 5.  
Vì vậy các ID còn thiếu là 2 và 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE Seq AS (
    SELECT 1 AS ids
    UNION ALL
    SELECT ids + 1 FROM Seq WHERE ids < (SELECT MAX(customer_id) FROM Customers)
)
SELECT ids
FROM Seq
WHERE ids NOT IN (SELECT customer_id FROM Customers)
ORDER BY ids ASC;
```

```sql:solution:mssql
WITH Seq AS (
    SELECT 1 AS ids
    UNION ALL
    SELECT ids + 1 FROM Seq WHERE ids < (SELECT MAX([customer_id]) FROM [Customers])
)
SELECT [ids]
FROM Seq
WHERE [ids] NOT IN (SELECT [customer_id] FROM [Customers])
ORDER BY [ids] ASC
OPTION (MAXRECURSION 100);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (
    customer_id INT,
    customer_name VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [customer_id] INT,
    [customer_name] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Customers (customer_id, customer_name) values ('1', 'Alice');

insert into Customers (customer_id, customer_name) values ('4', 'Bob');

insert into Customers (customer_id, customer_name) values ('5', 'Charlie');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('1', 'Alice');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('4', 'Bob');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('5', 'Charlie');
```

```testcase:002-sample:sample:mysql
insert into Customers (customer_id, customer_name) values ('1', 'Alice');

insert into Customers (customer_id, customer_name) values ('1', 'Alice');

insert into Customers (customer_id, customer_name) values ('4', 'Bob');

insert into Customers (customer_id, customer_name) values ('4', 'Bob');

insert into Customers (customer_id, customer_name) values ('5', 'Charlie');

insert into Customers (customer_id, customer_name) values ('5', 'Charlie');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('1', 'Alice');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('1', 'Alice');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('4', 'Bob');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('4', 'Bob');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('5', 'Charlie');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('5', 'Charlie');
```

```testcase:003-sample:sample:mysql
insert into Customers (customer_id, customer_name) values ('1', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES ('1', 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (1, 'Alice');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Alice');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'Bob');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Bob');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (1, 'Alice'), (3, 'Charlie');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Alice'), (3, 'Charlie');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (1, 'A'), (2, 'B'), (3, 'C');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'A'), (2, 'B'), (3, 'C');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (5, 'David');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'David');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (7, 'User7');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (7, 'User7');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');

INSERT INTO Customers (customer_id, customer_name) VALUES (9, 'User9');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (9, 'User9');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');

INSERT INTO Customers (customer_id, customer_name) VALUES (10, 'User10');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (10, 'User10');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');

INSERT INTO Customers (customer_id, customer_name) VALUES (10, 'User10');

INSERT INTO Customers (customer_id, customer_name) VALUES (11, 'User11');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (10, 'User10');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (11, 'User11');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (5, 'User5');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'User5');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (7, 'User7');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (7, 'User7');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');

INSERT INTO Customers (customer_id, customer_name) VALUES (9, 'User9');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (9, 'User9');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');

INSERT INTO Customers (customer_id, customer_name) VALUES (10, 'User10');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (10, 'User10');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (6, 'User6');

INSERT INTO Customers (customer_id, customer_name) VALUES (8, 'User8');

INSERT INTO Customers (customer_id, customer_name) VALUES (10, 'User10');

INSERT INTO Customers (customer_id, customer_name) VALUES (11, 'User11');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'User6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'User8');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (10, 'User10');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (11, 'User11');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, customer_name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, customer_name) VALUES (5, 'User5');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'User5');
```

