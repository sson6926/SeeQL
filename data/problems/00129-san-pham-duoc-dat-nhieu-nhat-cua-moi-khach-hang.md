---
title: "Sản phẩm được đặt nhiều nhất của mỗi khách hàng"
slug: "san-pham-duoc-dat-nhieu-nhat-cua-moi-khach-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customers`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| name | varchar |

`customer_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các khách hàng.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| order_date | date |
| customer_id | int |
| product_id | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các đơn hàng bao gồm mã khách hàng đặt hàng và mã sản phẩm được mua.

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| price | int |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các sản phẩm.

Viết giải pháp SQL để tìm sản phẩm được đặt mua thường xuyên nhất (`most frequently ordered products`) của từng khách hàng. Nếu một khách hàng có nhiều sản phẩm cùng có số lần đặt hàng cao nhất bằng nhau, hãy trả về tất cả các sản phẩm đó.

Trả về bảng kết quả theo **thứ tự bất kỳ** gồm các cột: `customer_id`, `product_id`, `product_name`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customers`:

| customer_id | name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |
| 3 | Tom |
| 4 | Jerry |
| 5 | John |

Bảng `Orders`:

| order_id | order_date | customer_id | product_id |
| :--- | :--- | :--- | :--- |
| 1 | 2020-07-31 | 1 | 1 |
| 2 | 2020-07-30 | 2 | 2 |
| 3 | 2020-08-29 | 3 | 3 |
| 4 | 2020-07-29 | 4 | 1 |
| 5 | 2020-06-10 | 1 | 2 |
| 6 | 2020-08-01 | 2 | 1 |
| 7 | 2020-08-01 | 3 | 3 |
| 8 | 2020-08-03 | 1 | 2 |
| 9 | 2020-08-07 | 2 | 3 |
| 10 | 2020-07-15 | 3 | 1 |

Bảng `Products`:

| product_id | product_name | price |
| :--- | :--- | :--- |
| 1 | keyboard | 120 |
| 2 | mouse | 80 |
| 3 | screen | 600 |
| 4 | hard disk | 450 |

#### Kết quả đầu ra (Output):

| customer_id | product_id | product_name |
| :--- | :--- | :--- |
| 1 | 2 | mouse |
| 2 | 1 | keyboard |
| 2 | 2 | mouse |
| 2 | 3 | screen |
| 3 | 3 | screen |
| 4 | 1 | keyboard |

#### Giải thích:

- Khách hàng 1: Đặt sản phẩm 1 một lần và sản phẩm 2 hai lần -> Sản phẩm đặt nhiều nhất là mouse (ID 2).
- Khách hàng 2: Đặt các sản phẩm 1, 2, 3 mỗi loại đúng một lần -> Cả 3 sản phẩm đều có tần suất cao nhất.
- Khách hàng 3: Đặt sản phẩm 3 hai lần và sản phẩm 1 một lần -> Sản phẩm đặt nhiều nhất là screen (ID 3).
- Khách hàng 4: Đặt sản phẩm 1 một lần -> Sản phẩm đặt nhiều nhất là keyboard (ID 1).
- Khách hàng 5: Chưa từng đặt sản phẩm nào nên không xuất hiện trong bảng kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ProductCounts AS (
    SELECT
        customer_id,
        product_id,
        RANK() OVER (
            PARTITION BY customer_id
            ORDER BY COUNT(order_id) DESC
        ) AS rk
    FROM Orders
    GROUP BY customer_id, product_id
)
SELECT
    pc.customer_id,
    pc.product_id,
    p.product_name
FROM ProductCounts pc
JOIN Products p ON pc.product_id = p.product_id
WHERE pc.rk = 1;
```

```sql:solution:mssql
WITH ProductCounts AS (
    SELECT
        [customer_id],
        [product_id],
        RANK() OVER (
            PARTITION BY [customer_id]
            ORDER BY COUNT([order_id]) DESC
        ) AS rk
    FROM [Orders]
    GROUP BY [customer_id], [product_id]
)
SELECT
    pc.[customer_id],
    pc.[product_id],
    p.[product_name]
FROM ProductCounts pc
JOIN [Products] p ON pc.[product_id] = p.[product_id]
WHERE pc.rk = 1;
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
insert into Customers (customer_id, name) values ('1', 'Alice');

insert into Customers (customer_id, name) values ('2', 'Bob');

insert into Customers (customer_id, name) values ('3', 'Tom');

insert into Customers (customer_id, name) values ('4', 'Jerry');

insert into Customers (customer_id, name) values ('5', 'John');

insert into Orders (order_id, order_date, customer_id, product_id) values ('1', '2020-07-31', '1', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('2', '2020-7-30', '2', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('3', '2020-08-29', '3', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('4', '2020-07-29', '4', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('5', '2020-06-10', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('6', '2020-08-01', '2', '1');

insert into Orders (order_id, order_date, customer_id, product_id) values ('7', '2020-08-01', '3', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('8', '2020-08-03', '1', '2');

insert into Orders (order_id, order_date, customer_id, product_id) values ('9', '2020-08-07', '2', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('10', '2020-07-15', '1', '2');

insert into Products (product_id, product_name, price) values ('1', 'keyboard', '120');

insert into Products (product_id, product_name, price) values ('2', 'mouse', '80');

insert into Products (product_id, product_name, price) values ('3', 'screen', '600');

insert into Products (product_id, product_name, price) values ('4', 'hard disk', '450');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Alice');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Bob');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Tom');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Jerry');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'John');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('1', '2020-07-31', '1', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('2', '2020-7-30', '2', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('3', '2020-08-29', '3', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('4', '2020-07-29', '4', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('5', '2020-06-10', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('6', '2020-08-01', '2', '1');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('7', '2020-08-01', '3', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('8', '2020-08-03', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('9', '2020-08-07', '2', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('10', '2020-07-15', '1', '2');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('1', 'keyboard', '120');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('2', 'mouse', '80');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('3', 'screen', '600');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES ('4', 'hard disk', '450');
```

```testcase:002-sample:sample:mysql
insert into Customers (customer_id, name) values ('1', 'Alice');

insert into Customers (customer_id, name) values ('1', 'Alice');

insert into Customers (customer_id, name) values ('2', 'Bob');

insert into Customers (customer_id, name) values ('2', 'Bob');

insert into Customers (customer_id, name) values ('3', 'Tom');

insert into Customers (customer_id, name) values ('3', 'Tom');

insert into Customers (customer_id, name) values ('4', 'Jerry');

insert into Customers (customer_id, name) values ('4', 'Jerry');

insert into Customers (customer_id, name) values ('5', 'John');

insert into Customers (customer_id, name) values ('5', 'John');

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

insert into Orders (order_id, order_date, customer_id, product_id) values ('7', '2020-08-01', '3', '3');

insert into Orders (order_id, order_date, customer_id, product_id) values ('7', '2020-08-01', '3', '3');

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
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Alice');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Alice');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Bob');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Bob');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Tom');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Tom');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Jerry');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Jerry');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'John');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'John');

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

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('7', '2020-08-01', '3', '3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES ('7', '2020-08-01', '3', '3');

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
insert into Customers (customer_id, name) values ('1', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-01-01', 1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-01-01', 1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-01-02', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-01-03', 1, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-01-02', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-01-03', 1, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-01-02', 1, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-01-02', 1, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-01-02', 2, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-01-01', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-01-02', 2, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-02-07', 2, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-02-07', 2, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-02-07', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (8, '2020-02-08', 2, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-02-07', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (8, '2020-02-08', 2, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-02-07', 2, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-02-07', 2, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (7, '2020-02-07', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (8, '2020-02-08', 2, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (7, '2020-02-07', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (8, '2020-02-08', 2, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Products (product_id, product_name, price) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO Orders (order_id, order_date, customer_id, product_id) VALUES (6, '2020-02-06', 2, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Products] ([product_id], [product_name], [price]) VALUES (1, 'Phone', 500), (2, 'Case', 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (1, '2020-02-01', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (2, '2020-02-02', 1, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (3, '2020-02-03', 1, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (4, '2020-02-04', 2, 1);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (5, '2020-02-05', 2, 2);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [product_id]) VALUES (6, '2020-02-06', 2, 1);
```

