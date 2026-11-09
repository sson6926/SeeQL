---
title: "Tần suất đặt hàng của khách hàng"
slug: "tan-suat-dat-hang-cua-khach-hang"
difficulty: "EASY"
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
| name | varchar |
| country | varchar |

`customer_id` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
Bảng này chứa thông tin về khách hàng trong công ty.

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| description | varchar |
| price | int |

`product_id` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
Bảng này chứa thông tin về sản phẩm và đơn giá `price` của từng sản phẩm.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| customer_id | int |
| product_id | int |
| order_date | date |
| quantity | int |

`order_id` là cột có các giá trị duy nhất (khóa chính) của bảng này.  
Bảng này chứa thông tin về các đơn đặt hàng gồm mã khách hàng `customer_id`, mã sản phẩm `product_id`, ngày đặt `order_date` và số lượng `quantity`.

Viết giải pháp SQL để báo cáo mã khách hàng `customer_id` và tên `name` của những khách hàng đã chi tiêu **ít nhất $100 trong tháng 6 năm 2020** VÀ **ít nhất $100 trong tháng 7 năm 2020**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | name | country |
| :--- | :--- | :--- |
| 1 | Winston | USA |
| 2 | Jonathan | Peru |
| 3 | Moustafa | Egypt |

Bảng `Product`:

| product_id | description | price |
| :--- | :--- | :--- |
| 10 | LC Phone | 300 |
| 20 | LC T-Shirt | 10 |
| 30 | LC Book | 45 |
| 40 | LC KeyChain | 2 |

Bảng `Orders`:

| order_id | customer_id | product_id | order_date | quantity |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 10 | 2020-06-10 | 1 |
| 2 | 1 | 20 | 2020-07-01 | 1 |
| 3 | 1 | 30 | 2020-07-08 | 2 |
| 4 | 2 | 10 | 2020-06-15 | 2 |
| 5 | 2 | 40 | 2020-07-01 | 10 |
| 6 | 3 | 20 | 2020-06-24 | 2 |
| 7 | 3 | 30 | 2020-06-25 | 2 |
| 9 | 3 | 30 | 2020-05-08 | 3 |

#### Kết quả đầu ra (Output):

| customer_id | name |
| :--- | :--- |
| 1 | Winston |

#### Giải thích:

- Winston:
  - Tháng 6/2020: Mua 1 điện thoại ($300) -> Chi $300 (>= 100).
  - Tháng 7/2020: Mua 1 áo ($10) và 2 sách ($90) -> Chi $100 (>= 100) -> Thỏa mãn cả 2 tháng!
- Jonathan:
  - Tháng 6/2020: Chi $600 (>= 100).
  - Tháng 7/2020: Chi $20 (< 100) -> Không thỏa mãn.
- Moustafa:
  - Tháng 6/2020: Chi $110 (>= 100).
  - Tháng 7/2020: Không mua gì ($0) -> Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT c.customer_id, c.name
FROM Customers c
JOIN Orders o ON c.customer_id = o.customer_id
JOIN Product p ON o.product_id = p.product_id
GROUP BY c.customer_id, c.name
HAVING SUM(CASE WHEN o.order_date >= '2020-06-01' AND o.order_date <= '2020-06-30' THEN o.quantity * p.price ELSE 0 END) >= 100
   AND SUM(CASE WHEN o.order_date >= '2020-07-01' AND o.order_date <= '2020-07-31' THEN o.quantity * p.price ELSE 0 END) >= 100;
```

```sql:solution:mssql
SELECT c.[customer_id], c.[name]
FROM [Customers] c
JOIN [Orders] o ON c.[customer_id] = o.[customer_id]
JOIN [Product] p ON o.[product_id] = p.[product_id]
GROUP BY c.[customer_id], c.[name]
HAVING SUM(CASE WHEN o.[order_date] >= '2020-06-01' AND o.[order_date] <= '2020-06-30' THEN o.[quantity] * p.[price] ELSE 0 END) >= 100
   AND SUM(CASE WHEN o.[order_date] >= '2020-07-01' AND o.[order_date] <= '2020-07-31' THEN o.[quantity] * p.[price] ELSE 0 END) >= 100;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (
    customer_id INT,
    name VARCHAR(30),
    country VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Product (
    product_id INT,
    description VARCHAR(30),
    price INT
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    customer_id INT,
    product_id INT,
    order_date DATE,
    quantity INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [customer_id] INT,
    [name] VARCHAR(30),
    [country] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_id] INT,
    [description] VARCHAR(30),
    [price] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [customer_id] INT,
    [product_id] INT,
    [order_date] DATE,
    [quantity] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Winston', 'USA');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Jonathan', 'Peru');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Moustafa', 'Egypt');

INSERT INTO Product (product_id, description, price) VALUES ('10', 'LC Phone', '300');

INSERT INTO Product (product_id, description, price) VALUES ('20', 'LC T-Shirt', '10');

INSERT INTO Product (product_id, description, price) VALUES ('30', 'LC Book', '45');

INSERT INTO Product (product_id, description, price) VALUES ('40', 'LC Keychain', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '10', '2020-06-10', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '20', '2020-07-01', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '30', '2020-07-08', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '2', '10', '2020-06-15', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '40', '2020-07-01', '10');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '3', '20', '2020-06-24', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '30', '2020-06-25', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '3', '30', '2020-05-08', '3');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Winston', 'USA');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Jonathan', 'Peru');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Moustafa', 'Egypt');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (10, 'LC Phone', 300);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (20, 'LC T-Shirt', 10);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (30, 'LC Book', 45);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (40, 'LC Keychain', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 10, '2020-06-10', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 20, '2020-07-01', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 30, '2020-07-08', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 2, 10, '2020-06-15', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 40, '2020-07-01', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 3, 20, '2020-06-24', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 30, '2020-06-25', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 3, 30, '2020-05-08', 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Winston', 'USA');

INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Winston', 'USA');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Jonathan', 'Peru');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Jonathan', 'Peru');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Moustafa', 'Egypt');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Moustafa', 'Egypt');

INSERT INTO Product (product_id, description, price) VALUES ('10', 'LC Phone', '300');

INSERT INTO Product (product_id, description, price) VALUES ('10', 'LC Phone', '300');

INSERT INTO Product (product_id, description, price) VALUES ('20', 'LC T-Shirt', '10');

INSERT INTO Product (product_id, description, price) VALUES ('20', 'LC T-Shirt', '10');

INSERT INTO Product (product_id, description, price) VALUES ('30', 'LC Book', '45');

INSERT INTO Product (product_id, description, price) VALUES ('30', 'LC Book', '45');

INSERT INTO Product (product_id, description, price) VALUES ('40', 'LC Keychain', '2');

INSERT INTO Product (product_id, description, price) VALUES ('40', 'LC Keychain', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '10', '2020-06-10', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '10', '2020-06-10', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '20', '2020-07-01', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '20', '2020-07-01', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '30', '2020-07-08', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '30', '2020-07-08', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '2', '10', '2020-06-15', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '2', '10', '2020-06-15', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '40', '2020-07-01', '10');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '40', '2020-07-01', '10');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '3', '20', '2020-06-24', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '3', '20', '2020-06-24', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '30', '2020-06-25', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '30', '2020-06-25', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '3', '30', '2020-05-08', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '3', '30', '2020-05-08', '3');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Winston', 'USA');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Winston', 'USA');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Jonathan', 'Peru');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Jonathan', 'Peru');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Moustafa', 'Egypt');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Moustafa', 'Egypt');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (10, 'LC Phone', 300);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (10, 'LC Phone', 300);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (20, 'LC T-Shirt', 10);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (20, 'LC T-Shirt', 10);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (30, 'LC Book', 45);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (30, 'LC Book', 45);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (40, 'LC Keychain', 2);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (40, 'LC Keychain', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 10, '2020-06-10', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 10, '2020-06-10', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 20, '2020-07-01', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 20, '2020-07-01', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 30, '2020-07-08', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 30, '2020-07-08', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 2, 10, '2020-06-15', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 2, 10, '2020-06-15', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 40, '2020-07-01', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 40, '2020-07-01', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 3, 20, '2020-06-24', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 3, 20, '2020-06-24', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 30, '2020-06-25', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 30, '2020-06-25', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 3, 30, '2020-05-08', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 3, 30, '2020-05-08', 3);
```

```testcase:003-sample:sample:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Winston', 'USA');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Winston', 'USA');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'USA');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'Book', '100');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '1', '2020-06-01', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '1', '2020-07-01', '1');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'USA');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'Book', 100);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 1, '2020-06-01', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 1, '2020-07-01', 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Bob', 'UK');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'Item1', '99');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'Item2', '100');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '1', '2020-06-15', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '2', '2020-07-15', '1');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Bob', 'UK');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'Item1', 99);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'Item2', 100);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 1, '2020-06-15', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 2, '2020-07-15', 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Charlie', 'Canada');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'Laptop', '1000');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '1', '2019-06-15', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '1', '2020-07-15', '1');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Charlie', 'Canada');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'Laptop', 1000);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 1, '2019-06-15', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 1, '2020-07-15', 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'David', 'France');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'Pen', '10');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '1', '2020-06-01', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '1', '2020-06-15', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '1', '2020-07-01', '10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'David', 'France');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'Pen', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 1, '2020-06-01', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 1, '2020-06-15', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 1, '2020-07-01', 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Empty', 'Nowhere');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'Item', '100');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Empty', 'Nowhere');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'Item', 100);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '29');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '72');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '385');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '2', '2020-07-01', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '4', '3', '2020-07-19', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '2', '3', '2020-05-07', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '2', '2', '2020-07-25', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '1', '3', '2020-07-11', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '4', '2', '2020-05-15', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '3', '2020-05-25', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '1', '2', '2020-05-03', '2');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 29);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 72);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 385);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 2, '2020-07-01', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 4, 3, '2020-07-19', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 2, 3, '2020-05-07', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 2, 2, '2020-07-25', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 1, 3, '2020-07-11', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 4, 2, '2020-05-15', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 3, '2020-05-25', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 1, 2, '2020-05-03', 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '33');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '110');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '311');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '2', '2', '2020-07-05', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '3', '3', '2020-06-25', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '1', '2020-06-21', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '1', '2020-06-19', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '4', '1', '2020-08-25', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '1', '2020-05-05', '1');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 33);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 110);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 311);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 2, 2, '2020-07-05', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 3, 3, '2020-06-25', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 1, '2020-06-21', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 1, '2020-06-19', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 4, 1, '2020-08-25', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 1, '2020-05-05', 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '20');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '64');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '428');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '3', '2', '2020-06-10', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '2', '2', '2020-06-24', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '3', '2020-05-08', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '2', '2020-08-02', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '1', '2020-07-01', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '1', '2', '2020-06-19', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '3', '2020-08-11', '1');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 20);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 64);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 428);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 3, 2, '2020-06-10', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 2, 2, '2020-06-24', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 3, '2020-05-08', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 2, '2020-08-02', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 1, '2020-07-01', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 1, 2, '2020-06-19', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 3, '2020-08-11', 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Customers (customer_id, name, country) VALUES ('5', 'Emma', 'Country_5');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '41');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '114');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '486');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '4', '3', '2020-07-19', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '5', '1', '2020-07-11', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '3', '3', '2020-08-01', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '2', '3', '2020-08-19', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '3', '2', '2020-06-28', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '1', '2020-05-10', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '4', '2', '2020-05-02', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '4', '1', '2020-05-05', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '4', '3', '2020-08-17', '4');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (5, 'Emma', 'Country_5');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 41);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 114);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 486);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 4, 3, '2020-07-19', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 5, 1, '2020-07-11', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 3, 3, '2020-08-01', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 2, 3, '2020-08-19', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 3, 2, '2020-06-28', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 1, '2020-05-10', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 4, 2, '2020-05-02', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 4, 1, '2020-05-05', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 4, 3, '2020-08-17', 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '38');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '104');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '344');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '3', '1', '2020-07-13', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '3', '3', '2020-06-24', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '2', '2', '2020-07-08', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '3', '2020-05-27', '1');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 38);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 104);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 344);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 3, 1, '2020-07-13', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 3, 3, '2020-06-24', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 2, 2, '2020-07-08', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 3, '2020-05-27', 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '50');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '132');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '236');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '3', '2020-06-08', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '3', '3', '2020-06-10', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '3', '2', '2020-06-13', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '3', '2020-05-14', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '1', '1', '2020-07-24', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '1', '2', '2020-07-16', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '1', '1', '2020-07-26', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '2', '3', '2020-07-03', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '1', '2', '2020-08-04', '3');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 50);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 132);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 236);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 3, '2020-06-08', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 3, 3, '2020-06-10', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 3, 2, '2020-06-13', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 3, '2020-05-14', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 1, 1, '2020-07-24', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 1, 2, '2020-07-16', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 1, 1, '2020-07-26', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 2, 3, '2020-07-03', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 1, 2, '2020-08-04', 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Customers (customer_id, name, country) VALUES ('5', 'Emma', 'Country_5');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '49');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '92');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '372');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '5', '3', '2020-07-10', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '3', '2020-05-08', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '4', '2', '2020-05-11', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '4', '2', '2020-08-06', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '1', '1', '2020-08-20', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '1', '2', '2020-07-03', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '1', '3', '2020-08-16', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '3', '2', '2020-07-10', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '5', '1', '2020-07-19', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '4', '2', '2020-08-28', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '2', '2', '2020-05-25', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('12', '1', '2', '2020-07-28', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('13', '3', '1', '2020-08-18', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('14', '5', '2', '2020-07-07', '5');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (5, 'Emma', 'Country_5');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 49);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 92);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 372);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 5, 3, '2020-07-10', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 3, '2020-05-08', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 4, 2, '2020-05-11', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 4, 2, '2020-08-06', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 1, 1, '2020-08-20', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 1, 2, '2020-07-03', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 1, 3, '2020-08-16', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 3, 2, '2020-07-10', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 5, 1, '2020-07-19', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 4, 2, '2020-08-28', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 2, 2, '2020-05-25', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (12, 1, 2, '2020-07-28', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (13, 3, 1, '2020-08-18', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (14, 5, 2, '2020-07-07', 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Customers (customer_id, name, country) VALUES ('5', 'Emma', 'Country_5');

INSERT INTO Customers (customer_id, name, country) VALUES ('6', 'Frank', 'Country_6');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '28');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '117');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '411');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '5', '2', '2020-07-18', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '2', '2020-07-01', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '3', '1', '2020-08-04', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '4', '3', '2020-07-04', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '2', '2020-08-25', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '3', '2020-08-23', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '5', '1', '2020-06-18', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '4', '2', '2020-05-01', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '1', '2', '2020-05-06', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '2', '1', '2020-06-08', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '2', '2', '2020-07-21', '4');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (5, 'Emma', 'Country_5');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (6, 'Frank', 'Country_6');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 28);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 117);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 411);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 5, 2, '2020-07-18', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 2, '2020-07-01', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 3, 1, '2020-08-04', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 4, 3, '2020-07-04', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 2, '2020-08-25', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 3, '2020-08-23', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 5, 1, '2020-06-18', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 4, 2, '2020-05-01', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 1, 2, '2020-05-06', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 2, 1, '2020-06-08', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 2, 2, '2020-07-21', 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '29');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '125');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '213');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '3', '2', '2020-05-03', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '3', '3', '2020-05-28', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '4', '1', '2020-07-03', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '4', '3', '2020-05-01', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '1', '2020-07-25', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '4', '2', '2020-07-13', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '4', '3', '2020-06-02', '2');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 29);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 125);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 213);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 3, 2, '2020-05-03', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 3, 3, '2020-05-28', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 4, 1, '2020-07-03', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 4, 3, '2020-05-01', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 1, '2020-07-25', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 4, 2, '2020-07-13', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 4, 3, '2020-06-02', 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '46');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '98');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '332');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '2', '3', '2020-08-27', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '1', '2020-06-23', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '1', '2020-08-25', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '1', '2020-06-27', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '1', '2', '2020-06-27', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '3', '2', '2020-06-27', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '2', '2020-05-26', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '2', '1', '2020-05-11', '5');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 46);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 98);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 332);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 2, 3, '2020-08-27', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 1, '2020-06-23', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 1, '2020-08-25', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 1, '2020-06-27', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 1, 2, '2020-06-27', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 3, 2, '2020-06-27', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 2, '2020-05-26', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 2, 1, '2020-05-11', 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Customers (customer_id, name, country) VALUES ('5', 'Emma', 'Country_5');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '11');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '138');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '252');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '2', '1', '2020-08-12', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '1', '2020-07-08', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '3', '1', '2020-07-20', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '4', '2', '2020-06-27', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '5', '3', '2020-07-25', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '4', '1', '2020-07-26', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '2', '2020-08-04', '5');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (5, 'Emma', 'Country_5');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 11);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 138);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 252);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 2, 1, '2020-08-12', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 1, '2020-07-08', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 3, 1, '2020-07-20', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 4, 2, '2020-06-27', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 5, 3, '2020-07-25', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 4, 1, '2020-07-26', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 2, '2020-08-04', 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '39');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '111');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '346');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '2', '1', '2020-05-15', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '4', '3', '2020-07-16', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '4', '1', '2020-08-05', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '1', '2', '2020-08-22', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '1', '2020-06-12', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '2', '2020-07-25', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '4', '1', '2020-08-15', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '3', '2', '2020-05-05', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '4', '1', '2020-07-26', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '3', '1', '2020-05-22', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '4', '2', '2020-08-02', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('12', '1', '2', '2020-06-12', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('13', '2', '2', '2020-07-01', '3');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 39);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 111);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 346);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 2, 1, '2020-05-15', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 4, 3, '2020-07-16', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 4, 1, '2020-08-05', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 1, 2, '2020-08-22', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 1, '2020-06-12', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 2, '2020-07-25', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 4, 1, '2020-08-15', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 3, 2, '2020-05-05', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 4, 1, '2020-07-26', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 3, 1, '2020-05-22', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 4, 2, '2020-08-02', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (12, 1, 2, '2020-06-12', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (13, 2, 2, '2020-07-01', 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '21');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '79');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '392');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '1', '2020-06-28', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '3', '2', '2020-08-20', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '1', '1', '2020-06-08', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '3', '2020-08-17', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '1', '2020-06-09', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '1', '2020-07-11', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '2', '2020-07-08', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '2', '3', '2020-08-07', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '3', '1', '2020-07-22', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '3', '2', '2020-06-12', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '1', '3', '2020-07-09', '5');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 21);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 79);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 392);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 1, '2020-06-28', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 3, 2, '2020-08-20', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 1, 1, '2020-06-08', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 3, '2020-08-17', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 1, '2020-06-09', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 1, '2020-07-11', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 2, '2020-07-08', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 2, 3, '2020-08-07', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 3, 1, '2020-07-22', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 3, 2, '2020-06-12', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 1, 3, '2020-07-09', 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Customers (customer_id, name, country) VALUES ('5', 'Emma', 'Country_5');

INSERT INTO Customers (customer_id, name, country) VALUES ('6', 'Frank', 'Country_6');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '17');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '96');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '486');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '2', '2020-07-22', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '6', '2', '2020-06-10', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '5', '2', '2020-06-04', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '3', '1', '2020-05-02', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '5', '1', '2020-08-01', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '5', '1', '2020-06-16', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '4', '1', '2020-08-06', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '3', '3', '2020-08-15', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '1', '3', '2020-06-16', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '2', '3', '2020-07-04', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '1', '1', '2020-07-05', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('12', '4', '3', '2020-05-18', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('13', '2', '3', '2020-06-16', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('14', '4', '1', '2020-05-16', '1');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (5, 'Emma', 'Country_5');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (6, 'Frank', 'Country_6');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 17);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 96);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 486);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 2, '2020-07-22', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 6, 2, '2020-06-10', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 5, 2, '2020-06-04', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 3, 1, '2020-05-02', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 5, 1, '2020-08-01', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 5, 1, '2020-06-16', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 4, 1, '2020-08-06', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 3, 3, '2020-08-15', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 1, 3, '2020-06-16', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 2, 3, '2020-07-04', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 1, 1, '2020-07-05', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (12, 4, 3, '2020-05-18', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (13, 2, 3, '2020-06-16', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (14, 4, 1, '2020-05-16', 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '26');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '129');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '399');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '3', '3', '2020-05-05', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '3', '2020-07-07', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '3', '2', '2020-08-22', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '1', '3', '2020-05-24', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '2', '2', '2020-06-28', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '1', '2020-05-09', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '2', '2', '2020-07-27', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '2', '3', '2020-05-18', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '2', '1', '2020-08-11', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '2', '2', '2020-06-18', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '3', '1', '2020-07-14', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('12', '1', '1', '2020-08-23', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('13', '1', '2', '2020-07-22', '4');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 26);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 129);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 399);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 3, 3, '2020-05-05', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 3, '2020-07-07', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 3, 2, '2020-08-22', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 1, 3, '2020-05-24', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 2, 2, '2020-06-28', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 1, '2020-05-09', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 2, 2, '2020-07-27', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 2, 3, '2020-05-18', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 2, 1, '2020-08-11', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 2, 2, '2020-06-18', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 3, 1, '2020-07-14', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (12, 1, 1, '2020-08-23', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (13, 1, 2, '2020-07-22', 4);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name, country) VALUES ('1', 'Alice', 'Country_1');

INSERT INTO Customers (customer_id, name, country) VALUES ('2', 'Bob', 'Country_2');

INSERT INTO Customers (customer_id, name, country) VALUES ('3', 'Charlie', 'Country_3');

INSERT INTO Customers (customer_id, name, country) VALUES ('4', 'David', 'Country_4');

INSERT INTO Customers (customer_id, name, country) VALUES ('5', 'Emma', 'Country_5');

INSERT INTO Product (product_id, description, price) VALUES ('1', 'P1', '35');

INSERT INTO Product (product_id, description, price) VALUES ('2', 'P2', '106');

INSERT INTO Product (product_id, description, price) VALUES ('3', 'P3', '381');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('1', '1', '1', '2020-07-08', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('2', '1', '1', '2020-07-27', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('3', '3', '1', '2020-06-18', '3');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('4', '5', '3', '2020-06-25', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('5', '3', '1', '2020-06-25', '4');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('6', '2', '3', '2020-08-27', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('7', '3', '2', '2020-07-27', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('8', '2', '2', '2020-06-10', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('9', '1', '1', '2020-08-18', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('10', '4', '2', '2020-07-13', '2');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('11', '1', '1', '2020-08-11', '5');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('12', '4', '2', '2020-07-23', '1');

INSERT INTO Orders (order_id, customer_id, product_id, order_date, quantity) VALUES ('13', '4', '3', '2020-08-11', '2');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (1, 'Alice', 'Country_1');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (2, 'Bob', 'Country_2');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (3, 'Charlie', 'Country_3');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (4, 'David', 'Country_4');

INSERT INTO [Customers] ([customer_id], [name], [country]) VALUES (5, 'Emma', 'Country_5');

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (1, 'P1', 35);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (2, 'P2', 106);

INSERT INTO [Product] ([product_id], [description], [price]) VALUES (3, 'P3', 381);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (1, 1, 1, '2020-07-08', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (2, 1, 1, '2020-07-27', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (3, 3, 1, '2020-06-18', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (4, 5, 3, '2020-06-25', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (5, 3, 1, '2020-06-25', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (6, 2, 3, '2020-08-27', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (7, 3, 2, '2020-07-27', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (8, 2, 2, '2020-06-10', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (9, 1, 1, '2020-08-18', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (10, 4, 2, '2020-07-13', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (11, 1, 1, '2020-08-11', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (12, 4, 2, '2020-07-23', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [product_id], [order_date], [quantity]) VALUES (13, 4, 3, '2020-08-11', 2);
```
