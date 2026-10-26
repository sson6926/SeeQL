---
title: "Khách hàng không bao giờ đặt hàng"
slug: "khach-hang-khong-bao-gio-dat-hang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Left Join", "Subquery"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này cho biết mã ID và họ tên của một khách hàng.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| id | int |
| customerId | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`customerId` là khóa ngoại tham chiếu đến cột `id` của bảng `Customers`.  
Mỗi dòng trong bảng này cho biết mã ID của một đơn hàng và mã ID của khách hàng đã đặt đơn đó.

Viết giải pháp SQL để tìm tất cả các khách hàng chưa từng đặt bất kỳ đơn hàng nào.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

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

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT name AS Customers
FROM Customers
WHERE
    id NOT IN (
        SELECT customerId
        FROM Orders
        WHERE customerId IS NOT NULL
    );
```

```sql:solution:mssql
SELECT [name] AS [Customers]
FROM [Customers]
WHERE [id] NOT IN (
    SELECT [customerId]
    FROM [Orders]
    WHERE [customerId] IS NOT NULL
);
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
INSERT INTO Customers (id, name) VALUES ('1', 'Joe');
INSERT INTO Customers (id, name) VALUES ('2', 'Henry');
INSERT INTO Customers (id, name) VALUES ('3', 'Sam');
INSERT INTO Customers (id, name) VALUES ('4', 'Max');
INSERT INTO Orders (id, customerId) VALUES ('1', '3');
INSERT INTO Orders (id, customerId) VALUES ('2', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Joe');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Henry');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Sam');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'Max');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 1);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Customers (id, name) VALUES ('1', 'Joe');
INSERT INTO Customers (id, name) VALUES ('2', 'Henry');
INSERT INTO Customers (id, name) VALUES ('3', 'Sam');
INSERT INTO Customers (id, name) VALUES ('4', 'Max');
INSERT INTO Orders (id, customerId) VALUES ('1', '3');
INSERT INTO Orders (id, customerId) VALUES ('2', '1');
INSERT INTO Orders (id, customerId) VALUES ('3', '2');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Customers] ([id], [name]) VALUES (1, 'Joe');
INSERT INTO [Customers] ([id], [name]) VALUES (2, 'Henry');
INSERT INTO [Customers] ([id], [name]) VALUES (3, 'Sam');
INSERT INTO [Customers] ([id], [name]) VALUES (4, 'Max');
INSERT INTO [Orders] ([id], [customerId]) VALUES (1, 3);
INSERT INTO [Orders] ([id], [customerId]) VALUES (2, 1);
INSERT INTO [Orders] ([id], [customerId]) VALUES (3, 2);
```
