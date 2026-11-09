---
title: "Người bán không có doanh số"
slug: "nguoi-ban-khong-co-doanh-so"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "JOIN", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Customer`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| customer_name | varchar |

`customer_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin của một khách hàng trên WebStore.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| sale_date | date |
| order_cost | int |
| customer_id | int |
| seller_id | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về tất cả các đơn hàng được thực hiện trong cửa hàng.

Bảng: `Seller`

| Column Name | Type |
| :--- | :--- |
| seller_id | int |
| seller_name | varchar |

`seller_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một người bán hàng.

Viết giải pháp SQL để báo cáo tên của tất cả những người bán hàng (`seller_name`) **không có bất kỳ đơn hàng nào** trong năm 2020.

Trả về bảng kết quả được sắp xếp theo `seller_name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Customer`:

| customer_id | customer_name |
| :--- | :--- |
| 101 | Alice |
| 102 | Bob |
| 103 | Charlie |

Bảng `Orders`:

| order_id | sale_date | order_cost | customer_id | seller_id |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 2020-03-01 | 1500 | 101 | 1 |
| 2 | 2020-05-25 | 2400 | 102 | 2 |
| 3 | 2019-06-01 | 800 | 101 | 3 |
| 4 | 2020-12-29 | 40 | 103 | 2 |

Bảng `Seller`:

| seller_id | seller_name |
| :--- | :--- |
| 1 | Daniel |
| 2 | Elizabeth |
| 3 | Frank |

#### Kết quả đầu ra (Output):

| seller_name |
| :--- |
| Frank |

#### Giải thích:

- Daniel bán đơn hàng số 1 trong năm 2020.
- Elizabeth bán đơn hàng số 2 và số 4 trong năm 2020.
- Frank chỉ bán đơn hàng số 3 trong năm 2019, không có đơn hàng nào trong năm 2020 -> Frank được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT seller_name
FROM Seller
WHERE seller_id NOT IN (
    SELECT seller_id
    FROM Orders
    WHERE YEAR(sale_date) = 2020
)
ORDER BY seller_name ASC;
```

```sql:solution:mssql
SELECT [seller_name]
FROM [Seller]
WHERE [seller_id] NOT IN (
    SELECT [seller_id]
    FROM [Orders]
    WHERE YEAR([sale_date]) = 2020 AND [seller_id] IS NOT NULL
)
ORDER BY [seller_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT,
    customer_name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    sale_date DATE,
    order_cost INT,
    customer_id INT,
    seller_id INT
);

CREATE TABLE IF NOT EXISTS Seller (
    seller_id INT,
    seller_name VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customer')
CREATE TABLE [Customer] (
    [customer_id] INT,
    [customer_name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [sale_date] DATE,
    [order_cost] INT,
    [customer_id] INT,
    [seller_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Seller')
CREATE TABLE [Seller] (
    [seller_id] INT,
    [seller_name] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Customer (customer_id, customer_name) values ('101', 'Alice');

insert into Customer (customer_id, customer_name) values ('102', 'Bob');

insert into Customer (customer_id, customer_name) values ('103', 'Charlie');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('1', '2020-03-01', '1500', '101', '1');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('2', '2020-05-25', '2400', '102', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('3', '2019-05-25', '800', '101', '3');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('4', '2020-09-13', '1000', '103', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('5', '2019-02-11', '700', '101', '2');

insert into Seller (seller_id, seller_name) values ('1', 'Daniel');

insert into Seller (seller_id, seller_name) values ('2', 'Elizabeth');

insert into Seller (seller_id, seller_name) values ('3', 'Frank');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('101', 'Alice');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('102', 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('103', 'Charlie');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('1', '2020-03-01', '1500', '101', '1');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('2', '2020-05-25', '2400', '102', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('3', '2019-05-25', '800', '101', '3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('4', '2020-09-13', '1000', '103', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('5', '2019-02-11', '700', '101', '2');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('1', 'Daniel');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('2', 'Elizabeth');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('3', 'Frank');
```

```testcase:002-sample:sample:mysql
insert into Customer (customer_id, customer_name) values ('101', 'Alice');

insert into Customer (customer_id, customer_name) values ('101', 'Alice');

insert into Customer (customer_id, customer_name) values ('102', 'Bob');

insert into Customer (customer_id, customer_name) values ('102', 'Bob');

insert into Customer (customer_id, customer_name) values ('103', 'Charlie');

insert into Customer (customer_id, customer_name) values ('103', 'Charlie');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('1', '2020-03-01', '1500', '101', '1');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('1', '2020-03-01', '1500', '101', '1');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('2', '2020-05-25', '2400', '102', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('2', '2020-05-25', '2400', '102', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('3', '2019-05-25', '800', '101', '3');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('3', '2019-05-25', '800', '101', '3');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('4', '2020-09-13', '1000', '103', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('4', '2020-09-13', '1000', '103', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('5', '2019-02-11', '700', '101', '2');

insert into Orders (order_id, sale_date, order_cost, customer_id, seller_id) values ('5', '2019-02-11', '700', '101', '2');

insert into Seller (seller_id, seller_name) values ('1', 'Daniel');

insert into Seller (seller_id, seller_name) values ('1', 'Daniel');

insert into Seller (seller_id, seller_name) values ('2', 'Elizabeth');

insert into Seller (seller_id, seller_name) values ('2', 'Elizabeth');

insert into Seller (seller_id, seller_name) values ('3', 'Frank');

insert into Seller (seller_id, seller_name) values ('3', 'Frank');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('101', 'Alice');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('101', 'Alice');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('102', 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('102', 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('103', 'Charlie');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('103', 'Charlie');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('1', '2020-03-01', '1500', '101', '1');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('1', '2020-03-01', '1500', '101', '1');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('2', '2020-05-25', '2400', '102', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('2', '2020-05-25', '2400', '102', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('3', '2019-05-25', '800', '101', '3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('3', '2019-05-25', '800', '101', '3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('4', '2020-09-13', '1000', '103', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('4', '2020-09-13', '1000', '103', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('5', '2019-02-11', '700', '101', '2');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES ('5', '2019-02-11', '700', '101', '2');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('1', 'Daniel');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('1', 'Daniel');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('2', 'Elizabeth');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('2', 'Elizabeth');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('3', 'Frank');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES ('3', 'Frank');
```

```testcase:003-sample:sample:mysql
insert into Customer (customer_id, customer_name) values ('101', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES ('101', 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-05-01', 100, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-05-01', 100, 1, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-05-01', 100, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-05-01', 100, 1, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2021-01-01', 50, 1, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2021-01-01', 50, 1, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-01-01', 50, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2020-02-01', 50, 1, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-01-01', 50, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2020-02-01', 50, 1, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Seller3');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (3, 'Seller3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (4, 'Seller4');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (4, 'Seller4');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (5, 'Seller5');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (5, 'Seller5');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Seller3');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (3, 'Seller3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (4, 'Seller4');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (4, 'Seller4');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (5, 'Seller5');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (5, 'Seller5');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Seller3');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (3, 'Seller3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (4, 'Seller4');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (4, 'Seller4');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (5, 'Seller5');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (5, 'Seller5');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Seller3');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (3, 'Seller3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (4, 'Seller4');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (4, 'Seller4');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (5, 'Seller5');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (5, 'Seller5');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Seller3');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (3, 'Seller3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (4, 'Seller4');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (4, 'Seller4');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (5, 'Seller5');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (5, 'Seller5');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (3, 'Seller3');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (3, 'Seller3');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (2, '2019-06-02', 60, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (3, '2020-06-03', 90, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (4, '2019-06-04', 120, 1, 1);

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (5, '2020-06-05', 150, 1, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Seller (seller_id, seller_name) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO Customer (customer_id, customer_name) VALUES (1, 'CustA');

INSERT INTO Seller (seller_id, seller_name) VALUES (4, 'Seller4');

INSERT INTO Orders (order_id, sale_date, order_cost, customer_id, seller_id) VALUES (1, '2020-06-01', 30, 1, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (1, 'Alice'), (2, 'Bob');

INSERT INTO [Customer] ([customer_id], [customer_name]) VALUES (1, 'CustA');

INSERT INTO [Seller] ([seller_id], [seller_name]) VALUES (4, 'Seller4');

INSERT INTO [Orders] ([order_id], [sale_date], [order_cost], [customer_id], [seller_id]) VALUES (1, '2020-06-01', 30, 1, 1);
```

