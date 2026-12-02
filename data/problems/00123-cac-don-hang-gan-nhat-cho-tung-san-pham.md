---
title: "Các đơn hàng gần nhất cho từng sản phẩm"
slug: "cac-don-hang-gan-nhat-cho-tung-san-pham"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| name | varchar |

`customer_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về khách hàng.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| order_date | date |
| customer_id | int |
| product_id | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các đơn đặt hàng gồm ngày đặt, khách hàng đặt và sản phẩm được mua.

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| price | int |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các sản phẩm.

Viết giải pháp SQL để tìm các đơn hàng gần đây nhất (`most recent orders`) cho từng sản phẩm. Nếu một sản phẩm có nhiều đơn hàng cùng được đặt vào ngày gần nhất đó, hãy trả về tất cả các đơn hàng đó.

Trả về bảng kết quả được sắp xếp theo `product_name` **tăng dần**, tiếp theo là `product_id` **tăng dần**, và sau đó là `order_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | name |
| :--- | :--- |
| 1 | Winston |
| 2 | Jonathan |
| 3 | Annabelle |
| 4 | Marwan |
| 5 | Khaled |

Bảng `Orders`:

| order_id | order_date | customer_id | product_id |
| :--- | :--- | :--- | :--- |
| 1 | 2020-07-31 | 1 | 1 |
| 2 | 2020-07-30 | 2 | 2 |
| 3 | 2020-08-29 | 3 | 3 |
| 4 | 2020-07-29 | 4 | 1 |
| 5 | 2020-06-10 | 1 | 2 |
| 6 | 2020-08-01 | 2 | 1 |
| 7 | 2020-08-01 | 3 | 1 |
| 8 | 2020-08-03 | 1 | 2 |
| 9 | 2020-08-07 | 2 | 3 |
| 10 | 2020-07-15 | 1 | 2 |

Bảng `Products`:

| product_id | product_name | price |
| :--- | :--- | :--- |
| 1 | keyboard | 120 |
| 2 | mouse | 80 |
| 3 | screen | 600 |
| 4 | hard disk | 450 |

#### Kết quả đầu ra (Output):

| product_name | product_id | order_id | order_date |
| :--- | :--- | :--- | :--- |
| keyboard | 1 | 6 | 2020-08-01 |
| keyboard | 1 | 7 | 2020-08-01 |
| mouse | 2 | 8 | 2020-08-03 |
| screen | 3 | 3 | 2020-08-29 |

#### Giải thích:

- Đối với sản phẩm `keyboard` (ID 1), các đơn hàng gần nhất được đặt vào ngày 2020-08-01 (đơn 6 và đơn 7).
- Đối với sản phẩm `mouse` (ID 2), đơn hàng gần nhất được đặt vào ngày 2020-08-03 (đơn 8).
- Đối với sản phẩm `screen` (ID 3), đơn hàng gần nhất được đặt vào ngày 2020-08-29 (đơn 3).
- Sản phẩm `hard disk` (ID 4) chưa từng được đặt nên không xuất hiện trong bảng kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedOrders AS (
    SELECT
        p.product_name,
        p.product_id,
        o.order_id,
        o.order_date,
        RANK() OVER (
            PARTITION BY p.product_id
            ORDER BY o.order_date DESC
        ) AS rk
    FROM Orders o
    JOIN Products p ON o.product_id = p.product_id
)
SELECT product_name, product_id, order_id, order_date
FROM RankedOrders
WHERE rk = 1
ORDER BY product_name ASC, product_id ASC, order_id ASC;
```

```sql:solution:mssql
WITH RankedOrders AS (
    SELECT
        p.[product_name],
        p.[product_id],
        o.[order_id],
        o.[order_date],
        RANK() OVER (
            PARTITION BY p.[product_id]
            ORDER BY o.[order_date] DESC
        ) AS rk
    FROM [Orders] o
    JOIN [Products] p ON o.[product_id] = p.[product_id]
)
SELECT [product_name], [product_id], [order_id], [order_date]
FROM RankedOrders
WHERE rk = 1
ORDER BY [product_name] ASC, [product_id] ASC, [order_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customers (
    customer_id INT,
    name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    order_date DATE,
    customer_id INT,
    product_id INT
);

CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    product_name VARCHAR(50),
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customers')
CREATE TABLE [Customers] (
    [customer_id] INT,
    [name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [order_date] DATE,
    [customer_id] INT,
    [product_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [product_name] VARCHAR(50),
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Customers (customer_id, name) values ('1', 'Winston');

insert into Customers (customer_id, name) values ('2', 'Jonathan');

insert into Customers (customer_id, name) values ('3', 'Annabelle');

insert into Customers (customer_id, name) values ('4', 'Marwan');

insert into Customers (customer_id, name) values ('5', 'Khaled');

insert into Orders (order_id, order_date, customer_id, product_id) values ('1', '2020-07-31', '1', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('2', '2020-7-30', '2', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('3', '2020-08-29', '3', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('4', '2020-07-29', '4', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('5', '2020-06-10', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('6', '2020-08-01', '2', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('7', '2020-08-01', '3', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('8', '2020-08-03', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('9', '2020-08-07', '2', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('10', '2020-07-15', '1', '2');

insert into Products (product_id, product_name, price) values ('1', 'keyboard', '120');

insert into Products (product_id, product_name, price) values ('2', 'mouse', '80');

insert into Products (product_id, product_name, price) values ('3', 'screen', '600');

insert into Products (product_id, product_name, price) values ('4', 'hard disk', '450');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Winston');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Jonathan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Annabelle');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Marwan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'Khaled');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('1', '2020-07-31', '1', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('2', '2020-7-30', '2', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('3', '2020-08-29', '3', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('4', '2020-07-29', '4', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('5', '2020-06-10', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('6', '2020-08-01', '2', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('7', '2020-08-01', '3', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('8', '2020-08-03', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('9', '2020-08-07', '2', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('10', '2020-07-15', '1', '2');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('1', 'keyboard', '120');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('2', 'mouse', '80');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('3', 'screen', '600');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('4', 'hard disk', '450');
```

```testcase:002-sample:sample:mysql
insert into Customers (customer_id, name) values ('1', 'Winston');

insert into Customers (customer_id, name) values ('1', 'Winston');

insert into Customers (customer_id, name) values ('2', 'Jonathan');

insert into Customers (customer_id, name) values ('2', 'Jonathan');

insert into Customers (customer_id, name) values ('3', 'Annabelle');

insert into Customers (customer_id, name) values ('3', 'Annabelle');

insert into Customers (customer_id, name) values ('4', 'Marwan');

insert into Customers (customer_id, name) values ('4', 'Marwan');

insert into Customers (customer_id, name) values ('5', 'Khaled');

insert into Customers (customer_id, name) values ('5', 'Khaled');

insert into Orders (order_id, order_date, customer_id, product_id) values ('1', '2020-07-31', '1', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('1', '2020-07-31', '1', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('2', '2020-7-30', '2', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('2', '2020-7-30', '2', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('3', '2020-08-29', '3', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('3', '2020-08-29', '3', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('4', '2020-07-29', '4', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('4', '2020-07-29', '4', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('5', '2020-06-10', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('5', '2020-06-10', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('6', '2020-08-01', '2', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('6', '2020-08-01', '2', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('7', '2020-08-01', '3', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('7', '2020-08-01', '3', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('8', '2020-08-03', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('8', '2020-08-03', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('9', '2020-08-07', '2', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('9', '2020-08-07', '2', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('10', '2020-07-15', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('10', '2020-07-15', '1', '2');

insert into Products (product_id, product_name, price) values ('1', 'keyboard', '120');

insert into Products (product_id, product_name, price) values ('1', 'keyboard', '120');

insert into Products (product_id, product_name, price) values ('2', 'mouse', '80');

insert into Products (product_id, product_name, price) values ('2', 'mouse', '80');

insert into Products (product_id, product_name, price) values ('3', 'screen', '600');

insert into Products (product_id, product_name, price) values ('3', 'screen', '600');

insert into Products (product_id, product_name, price) values ('4', 'hard disk', '450');

insert into Products (product_id, product_name, price) values ('4', 'hard disk', '450');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Winston');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Winston');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Jonathan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Jonathan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Annabelle');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Annabelle');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Marwan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Marwan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'Khaled');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'Khaled');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('1', '2020-07-31', '1', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('1', '2020-07-31', '1', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('2', '2020-7-30', '2', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('2', '2020-7-30', '2', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('3', '2020-08-29', '3', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('3', '2020-08-29', '3', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('4', '2020-07-29', '4', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('4', '2020-07-29', '4', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('5', '2020-06-10', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('5', '2020-06-10', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('6', '2020-08-01', '2', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('6', '2020-08-01', '2', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('7', '2020-08-01', '3', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('7', '2020-08-01', '3', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('8', '2020-08-03', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('8', '2020-08-03', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('9', '2020-08-07', '2', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('9', '2020-08-07', '2', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('10', '2020-07-15', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('10', '2020-07-15', '1', '2');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('1', 'keyboard', '120');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('1', 'keyboard', '120');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('2', 'mouse', '80');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('2', 'mouse', '80');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('3', 'screen', '600');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('3', 'screen', '600');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('4', 'hard disk', '450');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('4', 'hard disk', '450');
```

```testcase:003-sample:sample:mysql
insert into Customers (customer_id, name) values ('1', 'Winston');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Winston');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-01-01', 1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-01-01', 1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-01-05', 2, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-01-05', 2, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-01', 2, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-01', 2, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-03-01', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-03-05', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-03-02', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-03-06', 2, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-03-01', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-03-05', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-03-02', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-03-06', 2, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-04-22', 1, 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-04-22', 1, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (8, '2020-04-25', 1, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (8, '2020-04-25', 1, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (8, '2020-04-25', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (9, '2020-04-03', 1, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (8, '2020-04-25', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (9, '2020-04-03', 1, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-04-22', 1, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-04-22', 1, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (8, '2020-04-25', 1, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (8, '2020-04-25', 1, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (8, '2020-04-25', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (9, '2020-04-03', 1, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-04-13', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-04-16', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-04-19', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-04-22', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (8, '2020-04-25', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (9, '2020-04-03', 1, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-04-10', 1, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Book', 10), (2, 'Pen', 2);

INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-04-04', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-04-07', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-04-10', 1, 2);
```

