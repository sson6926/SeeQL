---
title: "Khách hàng không bao giờ đặt hàng"
slug: "khach-hang-khong-bao-gio-dat-hang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa ID và tên của một khách hàng.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| id | int |
| customerId | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`customerId` là khóa ngoại tham chiếu đến `id` của bảng `Customers`.

Viết câu lệnh SQL để tìm tất cả các khách hàng chưa từng đặt bất kỳ đơn hàng nào.

Trả về bảng kết quả gồm cột `Customers` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| id | name |
| :--- | :--- |
| 1 | Joe |
| 2 | Henry |
| 3 | Sam |
| 4 | Max |

Bảng `Orders`:

| id | customerId |
| :--- | :--- |
| 1 | 3 |
| 2 | 1 |

#### Kết quả đầu ra (Output):

| Customers |
| :--- |
| Henry |
| Max |

#### Giải thích:

Khách hàng 1 (Joe) và khách hàng 3 (Sam) đã có đơn hàng trong bảng `Orders`.  
Khách hàng Henry và Max chưa từng đặt hàng.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT c.name AS Customers
FROM Customers c
LEFT JOIN Orders o ON c.id = o.customerId
WHERE o.customerId IS NULL;
```

```sql:solution:mssql
SELECT c.[name] AS [Customers]
FROM [Customers] c
LEFT JOIN [Orders] o ON c.[id] = o.[customerId]
WHERE o.[customerId] IS NULL;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (id INT, name VARCHAR(255));
CREATE TABLE IF NOT EXISTS Orders (id INT, customerId INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [id] INT,
    [name] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [id] INT,
    [customerId] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Joe');
INSERT INTO Customers (id, name) VALUES (2, 'Henry');
INSERT INTO Customers (id, name) VALUES (3, 'Sam');
INSERT INTO Customers (id, name) VALUES (4, 'Max');
INSERT INTO Orders (id, customerId) VALUES (1, 3);
INSERT INTO Orders (id, customerId) VALUES (2, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Joe');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Henry');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Sam');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'Max');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Joe');
INSERT INTO Customers (id, name) VALUES (2, 'Henry');
INSERT INTO Orders (id, customerId) VALUES (1, 1);
INSERT INTO Orders (id, customerId) VALUES (2, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Joe');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Henry');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 2);
```

```testcase:003-sample:sample:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice');
INSERT INTO Customers (id, name) VALUES (2, 'Bob');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Single');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Single');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Single');
INSERT INTO Orders (id, customerId) VALUES (1, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Single');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'A');
INSERT INTO Customers (id, name) VALUES (2, 'B');
INSERT INTO Customers (id, name) VALUES (3, 'C');
INSERT INTO Orders (id, customerId) VALUES (1, 1);
INSERT INTO Orders (id, customerId) VALUES (2, 1);
INSERT INTO Orders (id, customerId) VALUES (3, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'A');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'B');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'C');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Cust1');
INSERT INTO Customers (id, name) VALUES (2, 'Cust2');
INSERT INTO Customers (id, name) VALUES (3, 'Cust3');
INSERT INTO Customers (id, name) VALUES (4, 'Cust4');
INSERT INTO Customers (id, name) VALUES (5, 'Cust5');
INSERT INTO Orders (id, customerId) VALUES (1, 2);
INSERT INTO Orders (id, customerId) VALUES (2, 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Cust1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Cust2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Cust3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'Cust4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Cust5');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'VIP1');
INSERT INTO Customers (id, name) VALUES (2, 'VIP2');
INSERT INTO Customers (id, name) VALUES (3, 'VIP3');
INSERT INTO Orders (id, customerId) VALUES (1, 2);
INSERT INTO Orders (id, customerId) VALUES (2, 2);
INSERT INTO Orders (id, customerId) VALUES (3, 2);
INSERT INTO Orders (id, customerId) VALUES (4, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'VIP1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'VIP2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'VIP3');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'NoOrder1');
INSERT INTO Customers (id, name) VALUES (2, 'NoOrder2');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'NoOrder1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'NoOrder2');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Orders (id, customerId) VALUES (1, 10);
INSERT INTO Orders (id, customerId) VALUES (2, 2);
INSERT INTO Orders (id, customerId) VALUES (3, 1);
INSERT INTO Orders (id, customerId) VALUES (4, 5);
INSERT INTO Orders (id, customerId) VALUES (5, 8);
INSERT INTO Orders (id, customerId) VALUES (6, 6);
INSERT INTO Orders (id, customerId) VALUES (7, 4);
INSERT INTO Orders (id, customerId) VALUES (8, 2);
INSERT INTO Orders (id, customerId) VALUES (9, 2);
INSERT INTO Orders (id, customerId) VALUES (10, 4);
INSERT INTO Orders (id, customerId) VALUES (11, 6);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 10);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 8);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 4);
INSERT INTO [Orders] ([id], [customerId]) VALUES (8, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (9, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (10, 4);
INSERT INTO [Orders] ([id], [customerId]) VALUES (11, 6);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Customers (id, name) VALUES (12, 'Bob12');
INSERT INTO Orders (id, customerId) VALUES (1, 11);
INSERT INTO Orders (id, customerId) VALUES (2, 11);
INSERT INTO Orders (id, customerId) VALUES (3, 11);
INSERT INTO Orders (id, customerId) VALUES (4, 11);
INSERT INTO Orders (id, customerId) VALUES (5, 11);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Customers] ([id], [name]) VALUES (12, 'Bob12');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 11);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 11);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 11);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 11);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 11);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Customers (id, name) VALUES (12, 'Bob12');
INSERT INTO Customers (id, name) VALUES (13, 'Charlie13');
INSERT INTO Orders (id, customerId) VALUES (1, 2);
INSERT INTO Orders (id, customerId) VALUES (2, 2);
INSERT INTO Orders (id, customerId) VALUES (3, 2);
INSERT INTO Orders (id, customerId) VALUES (4, 2);
INSERT INTO Orders (id, customerId) VALUES (5, 2);
INSERT INTO Orders (id, customerId) VALUES (6, 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Customers] ([id], [name]) VALUES (12, 'Bob12');
INSERT INTO [Customers] ([id], [name]) VALUES (13, 'Charlie13');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Orders (id, customerId) VALUES (1, 3);
INSERT INTO Orders (id, customerId) VALUES (2, 7);
INSERT INTO Orders (id, customerId) VALUES (3, 10);
INSERT INTO Orders (id, customerId) VALUES (4, 6);
INSERT INTO Orders (id, customerId) VALUES (5, 1);
INSERT INTO Orders (id, customerId) VALUES (6, 10);
INSERT INTO Orders (id, customerId) VALUES (7, 10);
INSERT INTO Orders (id, customerId) VALUES (8, 6);
INSERT INTO Orders (id, customerId) VALUES (9, 5);
INSERT INTO Orders (id, customerId) VALUES (10, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 7);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 10);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 10);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 10);
INSERT INTO [Orders] ([id], [customerId]) VALUES (8, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (9, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (10, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Customers (id, name) VALUES (12, 'Bob12');
INSERT INTO Customers (id, name) VALUES (13, 'Charlie13');
INSERT INTO Customers (id, name) VALUES (14, 'David14');
INSERT INTO Orders (id, customerId) VALUES (1, 3);
INSERT INTO Orders (id, customerId) VALUES (2, 13);
INSERT INTO Orders (id, customerId) VALUES (3, 3);
INSERT INTO Orders (id, customerId) VALUES (4, 13);
INSERT INTO Orders (id, customerId) VALUES (5, 13);
INSERT INTO Orders (id, customerId) VALUES (6, 13);
INSERT INTO Orders (id, customerId) VALUES (7, 13);
INSERT INTO Orders (id, customerId) VALUES (8, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Customers] ([id], [name]) VALUES (12, 'Bob12');
INSERT INTO [Customers] ([id], [name]) VALUES (13, 'Charlie13');
INSERT INTO [Customers] ([id], [name]) VALUES (14, 'David14');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (8, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Orders (id, customerId) VALUES (1, 8);
INSERT INTO Orders (id, customerId) VALUES (2, 5);
INSERT INTO Orders (id, customerId) VALUES (3, 5);
INSERT INTO Orders (id, customerId) VALUES (4, 7);
INSERT INTO Orders (id, customerId) VALUES (5, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 8);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 7);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Orders (id, customerId) VALUES (1, 6);
INSERT INTO Orders (id, customerId) VALUES (2, 6);
INSERT INTO Orders (id, customerId) VALUES (3, 6);
INSERT INTO Orders (id, customerId) VALUES (4, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Orders (id, customerId) VALUES (1, 6);
INSERT INTO Orders (id, customerId) VALUES (2, 5);
INSERT INTO Orders (id, customerId) VALUES (3, 6);
INSERT INTO Orders (id, customerId) VALUES (4, 5);
INSERT INTO Orders (id, customerId) VALUES (5, 4);
INSERT INTO Orders (id, customerId) VALUES (6, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 4);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Orders (id, customerId) VALUES (1, 6);
INSERT INTO Orders (id, customerId) VALUES (2, 6);
INSERT INTO Orders (id, customerId) VALUES (3, 6);
INSERT INTO Orders (id, customerId) VALUES (4, 6);
INSERT INTO Orders (id, customerId) VALUES (5, 2);
INSERT INTO Orders (id, customerId) VALUES (6, 6);
INSERT INTO Orders (id, customerId) VALUES (7, 6);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 6);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Orders (id, customerId) VALUES (1, 6);
INSERT INTO Orders (id, customerId) VALUES (2, 6);
INSERT INTO Orders (id, customerId) VALUES (3, 6);
INSERT INTO Orders (id, customerId) VALUES (4, 6);
INSERT INTO Orders (id, customerId) VALUES (5, 6);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 6);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Orders (id, customerId) VALUES (1, 7);
INSERT INTO Orders (id, customerId) VALUES (2, 3);
INSERT INTO Orders (id, customerId) VALUES (3, 1);
INSERT INTO Orders (id, customerId) VALUES (4, 1);
INSERT INTO Orders (id, customerId) VALUES (5, 1);
INSERT INTO Orders (id, customerId) VALUES (6, 1);
INSERT INTO Orders (id, customerId) VALUES (7, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 7);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Orders (id, customerId) VALUES (1, 2);
INSERT INTO Orders (id, customerId) VALUES (2, 7);
INSERT INTO Orders (id, customerId) VALUES (3, 4);
INSERT INTO Orders (id, customerId) VALUES (4, 1);
INSERT INTO Orders (id, customerId) VALUES (5, 4);
INSERT INTO Orders (id, customerId) VALUES (6, 5);
INSERT INTO Orders (id, customerId) VALUES (7, 2);
INSERT INTO Orders (id, customerId) VALUES (8, 5);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 7);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 4);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 4);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 5);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (8, 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Customers (id, name) VALUES (12, 'Bob12');
INSERT INTO Customers (id, name) VALUES (13, 'Charlie13');
INSERT INTO Customers (id, name) VALUES (14, 'David14');
INSERT INTO Orders (id, customerId) VALUES (1, 3);
INSERT INTO Orders (id, customerId) VALUES (2, 8);
INSERT INTO Orders (id, customerId) VALUES (3, 4);
INSERT INTO Orders (id, customerId) VALUES (4, 1);
INSERT INTO Orders (id, customerId) VALUES (5, 1);
INSERT INTO Orders (id, customerId) VALUES (6, 3);
INSERT INTO Orders (id, customerId) VALUES (7, 2);
INSERT INTO Orders (id, customerId) VALUES (8, 8);
INSERT INTO Orders (id, customerId) VALUES (9, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Customers] ([id], [name]) VALUES (12, 'Bob12');
INSERT INTO [Customers] ([id], [name]) VALUES (13, 'Charlie13');
INSERT INTO [Customers] ([id], [name]) VALUES (14, 'David14');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 8);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 4);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (8, 8);
INSERT INTO [Orders] ([id], [customerId]) VALUES (9, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Customers (id, name) VALUES (12, 'Bob12');
INSERT INTO Customers (id, name) VALUES (13, 'Charlie13');
INSERT INTO Customers (id, name) VALUES (14, 'David14');
INSERT INTO Customers (id, name) VALUES (15, 'Eva15');
INSERT INTO Orders (id, customerId) VALUES (1, 13);
INSERT INTO Orders (id, customerId) VALUES (2, 13);
INSERT INTO Orders (id, customerId) VALUES (3, 2);
INSERT INTO Orders (id, customerId) VALUES (4, 8);
INSERT INTO Orders (id, customerId) VALUES (5, 8);
INSERT INTO Orders (id, customerId) VALUES (6, 3);
INSERT INTO Orders (id, customerId) VALUES (7, 3);
INSERT INTO Orders (id, customerId) VALUES (8, 13);
INSERT INTO Orders (id, customerId) VALUES (9, 14);
INSERT INTO Orders (id, customerId) VALUES (10, 2);
INSERT INTO Orders (id, customerId) VALUES (11, 14);
INSERT INTO Orders (id, customerId) VALUES (12, 3);
INSERT INTO Orders (id, customerId) VALUES (13, 14);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Customers] ([id], [name]) VALUES (12, 'Bob12');
INSERT INTO [Customers] ([id], [name]) VALUES (13, 'Charlie13');
INSERT INTO [Customers] ([id], [name]) VALUES (14, 'David14');
INSERT INTO [Customers] ([id], [name]) VALUES (15, 'Eva15');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 8);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 8);
INSERT INTO [Orders] ([id], [customerId]) VALUES (6, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (7, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (8, 13);
INSERT INTO [Orders] ([id], [customerId]) VALUES (9, 14);
INSERT INTO [Orders] ([id], [customerId]) VALUES (10, 2);
INSERT INTO [Orders] ([id], [customerId]) VALUES (11, 14);
INSERT INTO [Orders] ([id], [customerId]) VALUES (12, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (13, 14);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES (1, 'Alice1');
INSERT INTO Customers (id, name) VALUES (2, 'Bob2');
INSERT INTO Customers (id, name) VALUES (3, 'Charlie3');
INSERT INTO Customers (id, name) VALUES (4, 'David4');
INSERT INTO Customers (id, name) VALUES (5, 'Eva5');
INSERT INTO Customers (id, name) VALUES (6, 'Frank6');
INSERT INTO Customers (id, name) VALUES (7, 'Grace7');
INSERT INTO Customers (id, name) VALUES (8, 'Hannah8');
INSERT INTO Customers (id, name) VALUES (9, 'Ian9');
INSERT INTO Customers (id, name) VALUES (10, 'Julia10');
INSERT INTO Customers (id, name) VALUES (11, 'Alice11');
INSERT INTO Orders (id, customerId) VALUES (1, 6);
INSERT INTO Orders (id, customerId) VALUES (2, 6);
INSERT INTO Orders (id, customerId) VALUES (3, 6);
INSERT INTO Orders (id, customerId) VALUES (4, 6);
INSERT INTO Orders (id, customerId) VALUES (5, 6);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Alice1');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Bob2');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Charlie3');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'David4');
INSERT INTO [Customers] ([id], [name]) VALUES (5, 'Eva5');
INSERT INTO [Customers] ([id], [name]) VALUES (6, 'Frank6');
INSERT INTO [Customers] ([id], [name]) VALUES (7, 'Grace7');
INSERT INTO [Customers] ([id], [name]) VALUES (8, 'Hannah8');
INSERT INTO [Customers] ([id], [name]) VALUES (9, 'Ian9');
INSERT INTO [Customers] ([id], [name]) VALUES (10, 'Julia10');
INSERT INTO [Customers] ([id], [name]) VALUES (11, 'Alice11');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (4, 6);
INSERT INTO [Orders] ([id], [customerId]) VALUES (5, 6);
```
