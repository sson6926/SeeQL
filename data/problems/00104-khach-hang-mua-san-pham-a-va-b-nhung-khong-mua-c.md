---
title: "Khách hàng mua sản phẩm A và B nhưng không mua C"
slug: "khach-hang-mua-san-pham-a-va-b-nhung-khong-mua-c"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| customer_name | varchar |

`customer_id` là cột có giá trị duy nhất (khóa chính) của bảng này.  
`customer_name` là tên của khách hàng.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| customer_id | int |
| product_name | varchar |

`order_id` là cột có giá trị duy nhất (khóa chính) của bảng này.  
`customer_id` là mã định danh của khách hàng đã mua sản phẩm `product_name`.

Viết giải pháp SQL để báo cáo `customer_id` và `customer_name` của những khách hàng đã mua cả hai sản phẩm **"A"** và **"B"**, nhưng **không mua** sản phẩm **"C"** (nhằm mục đích gửi gợi ý mua sản phẩm C đến họ).

Trả về bảng kết quả được sắp xếp theo `customer_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | customer_name |
| :--- | :--- |
| 1 | Daniel |
| 2 | Diana |
| 3 | Elizabeth |
| 4 | Jhon |

Bảng `Orders`:

| order_id | customer_id | product_name |
| :--- | :--- | :--- |
| 10 | 1 | A |
| 20 | 1 | B |
| 30 | 1 | D |
| 40 | 1 | C |
| 50 | 2 | A |
| 60 | 3 | A |
| 70 | 3 | B |
| 80 | 3 | D |
| 90 | 4 | C |

#### Kết quả đầu ra (Output):

| customer_id | customer_name |
| :--- | :--- |
| 3 | Elizabeth |

#### Giải thích:

- Khách hàng 1 (Daniel) đã mua A, B và C -> Không thỏa mãn vì đã mua C.
- Khách hàng 2 (Diana) chỉ mua A -> Không thỏa mãn vì chưa mua B.
- Khách hàng 3 (Elizabeth) đã mua A, B và D, không mua C -> Thỏa mãn yêu cầu!
- Khách hàng 4 (Jhon) chỉ mua C -> Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT customer_id, customer_name
FROM Customers
WHERE customer_id IN (SELECT customer_id FROM Orders WHERE product_name = 'A')
  AND customer_id IN (SELECT customer_id FROM Orders WHERE product_name = 'B')
  AND customer_id NOT IN (SELECT customer_id FROM Orders WHERE product_name = 'C')
ORDER BY customer_id ASC;
```

```sql:solution:mssql
SELECT [customer_id], [customer_name]
FROM [Customers]
WHERE [customer_id] IN (SELECT [customer_id] FROM [Orders] WHERE [product_name] = 'A')
  AND [customer_id] IN (SELECT [customer_id] FROM [Orders] WHERE [product_name] = 'B')
  AND [customer_id] NOT IN (SELECT [customer_id] FROM [Orders] WHERE [product_name] = 'C')
ORDER BY [customer_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (
    customer_id INT,
    customer_name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    customer_id INT,
    product_name VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [customer_id] INT,
    [customer_name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [customer_id] INT,
    [product_name] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Daniel');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Diana');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Elizabeth');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Jhon');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('20', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('30', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('40', '1', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('50', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('60', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('70', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('80', '3', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('90', '4', 'C');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Daniel');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Diana');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Elizabeth');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Jhon');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (20, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (30, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (40, 1, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (50, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (60, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (70, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (80, 3, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (90, 4, 'C');
```

```testcase:002-sample:sample:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Daniel');

INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Daniel');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Diana');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Diana');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Elizabeth');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Elizabeth');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Jhon');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Jhon');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('20', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('20', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('30', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('30', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('40', '1', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('40', '1', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('50', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('50', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('60', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('60', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('70', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('70', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('80', '3', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('80', '3', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('90', '4', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('90', '4', 'C');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Daniel');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Daniel');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Diana');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Diana');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Elizabeth');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Elizabeth');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Jhon');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Jhon');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (20, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (20, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (30, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (30, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (40, 1, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (40, 1, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (50, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (50, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (60, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (60, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (70, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (70, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (80, 3, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (80, 3, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (90, 4, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (90, 4, 'C');
```

```testcase:003-sample:sample:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Daniel');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Daniel');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Alice');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Alice');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Alice');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'B');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Alice');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'B');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Alice');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '1', 'C');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Alice');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 1, 'C');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Bob');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '1', 'B');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Bob');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 1, 'B');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'User_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'User_2');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'C');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'User_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'User_2');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'C');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'David_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'David_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Grace_3');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '3', 'A');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'David_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'David_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Grace_3');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 3, 'A');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Bob_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Bob_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Frank_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Frank_4');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '2', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '3', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '3', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '4', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '4', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '4', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '4', 'A');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Bob_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Bob_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Frank_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Frank_4');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 2, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 3, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 3, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 4, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 4, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 4, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 4, 'A');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Henry_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Ivy_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'David_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Emma_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Charlie_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Jack_6');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '4', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '4', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '4', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '4', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '5', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '5', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '5', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '6', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '6', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '6', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '6', 'D');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Henry_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Ivy_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'David_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Emma_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Charlie_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Jack_6');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 4, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 4, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 4, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 4, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 5, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 5, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 5, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 6, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 6, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 6, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 6, 'D');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Henry_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Ivy_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Henry_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Charlie_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'David_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Charlie_6');

INSERT INTO Customers (customer_id, customer_name) VALUES ('7', 'Charlie_7');

INSERT INTO Customers (customer_id, customer_name) VALUES ('8', 'Ivy_8');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '2', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '2', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '4', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '4', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '4', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '4', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '7', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('12', '8', 'A');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Henry_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Ivy_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Henry_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Charlie_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'David_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Charlie_6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (7, 'Charlie_7');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'Ivy_8');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 2, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 2, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 4, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 4, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 4, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 4, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 7, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (12, 8, 'A');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Henry_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Jack_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Ivy_3');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '2', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '2', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '2', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '2', 'A');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Henry_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Jack_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Ivy_3');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 2, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 2, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 2, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 2, 'A');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Henry_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Ivy_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Ivy_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Alice_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Jack_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Alice_6');

INSERT INTO Customers (customer_id, customer_name) VALUES ('7', 'Emma_7');

INSERT INTO Customers (customer_id, customer_name) VALUES ('8', 'Alice_8');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '2', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '2', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '3', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '3', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '4', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '4', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '5', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('12', '8', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('13', '8', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('14', '8', 'E');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Henry_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Ivy_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Ivy_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Alice_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Jack_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Alice_6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (7, 'Emma_7');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'Alice_8');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 2, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 2, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 3, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 3, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 4, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 4, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 5, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (12, 8, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (13, 8, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (14, 8, 'E');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Frank_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Ivy_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Charlie_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'David_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Bob_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Charlie_6');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '4', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '6', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '6', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '6', 'F');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Frank_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Ivy_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Charlie_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'David_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Bob_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Charlie_6');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 4, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 6, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 6, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 6, 'F');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'David_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Henry_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Alice_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Bob_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Emma_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Jack_6');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '2', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '4', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '4', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '4', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '5', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '5', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '5', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '6', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '6', 'E');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'David_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Henry_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Alice_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Bob_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Emma_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Jack_6');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 2, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 4, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 4, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 4, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 5, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 5, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 5, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 6, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 6, 'E');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Ivy_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Frank_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Alice_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Jack_4');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '3', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '4', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '4', 'A');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Ivy_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Frank_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Alice_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Jack_4');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 3, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 4, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 4, 'A');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Frank_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Ivy_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Henry_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Alice_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Charlie_5');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '2', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '2', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '3', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '4', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '4', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '4', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '5', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '5', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('12', '5', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('13', '5', 'E');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Frank_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Ivy_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Henry_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Alice_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Charlie_5');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 2, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 2, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 3, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 4, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 4, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 4, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 5, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 5, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (12, 5, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (13, 5, 'E');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Bob_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Emma_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Bob_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Frank_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Frank_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Henry_6');

INSERT INTO Customers (customer_id, customer_name) VALUES ('7', 'Henry_7');

INSERT INTO Customers (customer_id, customer_name) VALUES ('8', 'Grace_8');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '1', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '2', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '2', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '2', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '3', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '4', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('12', '4', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('13', '5', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('14', '7', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('15', '7', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('16', '7', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('17', '7', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('18', '8', 'F');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Bob_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Emma_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Bob_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Frank_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Frank_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Henry_6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (7, 'Henry_7');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (8, 'Grace_8');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 1, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 2, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 2, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 2, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 3, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 4, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (12, 4, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (13, 5, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (14, 7, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (15, 7, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (16, 7, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (17, 7, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (18, 8, 'F');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Frank_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Charlie_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'David_3');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '2', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '2', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '3', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '3', 'A');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Frank_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Charlie_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'David_3');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 2, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 2, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 3, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 3, 'A');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Emma_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Charlie_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Alice_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Emma_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Ivy_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Jack_6');

INSERT INTO Customers (customer_id, customer_name) VALUES ('7', 'Alice_7');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '3', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '3', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '3', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '4', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '4', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '5', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '6', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '7', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '7', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('12', '7', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('13', '7', 'B');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Emma_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Charlie_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Alice_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Emma_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Ivy_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Jack_6');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (7, 'Alice_7');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 3, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 3, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 3, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 4, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 4, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 5, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 6, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 7, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 7, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (12, 7, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (13, 7, 'B');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Frank_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Henry_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Alice_3');

INSERT INTO Customers (customer_id, customer_name) VALUES ('4', 'Henry_4');

INSERT INTO Customers (customer_id, customer_name) VALUES ('5', 'Emma_5');

INSERT INTO Customers (customer_id, customer_name) VALUES ('6', 'Jack_6');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '1', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '1', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '2', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('6', '2', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('7', '2', 'D');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('8', '2', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('9', '3', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('10', '3', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('11', '4', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('12', '6', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('13', '6', 'D');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Frank_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Henry_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Alice_3');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (4, 'Henry_4');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (5, 'Emma_5');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (6, 'Jack_6');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 1, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 1, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 2, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (6, 2, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (7, 2, 'D');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (8, 2, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (9, 3, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (10, 3, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (11, 4, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (12, 6, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (13, 6, 'D');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Ivy_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Ivy_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'David_3');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '3', 'A');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '3', 'D');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Ivy_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Ivy_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'David_3');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 3, 'A');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 3, 'D');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, customer_name) VALUES ('1', 'Bob_1');

INSERT INTO Customers (customer_id, customer_name) VALUES ('2', 'Frank_2');

INSERT INTO Customers (customer_id, customer_name) VALUES ('3', 'Jack_3');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('1', '1', 'E');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('2', '1', 'B');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('3', '1', 'F');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('4', '2', 'C');

INSERT INTO Orders (order_id, customer_id, product_name) VALUES ('5', '2', 'E');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (1, 'Bob_1');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (2, 'Frank_2');

INSERT INTO [Customers] ([customer_id], [customer_name]) VALUES (3, 'Jack_3');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (1, 1, 'E');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (2, 1, 'B');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (3, 1, 'F');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (4, 2, 'C');

INSERT INTO [Orders] ([order_id], [customer_id], [product_name]) VALUES (5, 2, 'E');
```
