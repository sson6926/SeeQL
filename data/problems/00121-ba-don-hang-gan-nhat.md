---
title: "Ba đơn hàng gần nhất"
slug: "ba-don-hang-gan-nhat"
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
| cost | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các đơn hàng của khách hàng. Mỗi khách hàng có tối đa 1 đơn hàng trong 1 ngày.

Viết giải pháp SQL để tìm tối đa **ba đơn hàng gần đây nhất** của từng khách hàng. Nếu một khách hàng có ít hơn 3 đơn hàng, hãy trả về toàn bộ đơn hàng của họ.

Trả về bảng kết quả được sắp xếp theo `customer_name` **tăng dần**, tiếp theo là `customer_id` **tăng dần**, và sau đó là `order_date` **giảm dần**.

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

| order_id | order_date | customer_id | cost |
| :--- | :--- | :--- | :--- |
| 1 | 2020-07-31 | 1 | 30 |
| 2 | 2020-07-30 | 2 | 40 |
| 3 | 2020-07-31 | 3 | 70 |
| 4 | 2020-07-29 | 4 | 100 |
| 5 | 2020-06-10 | 1 | 1010 |
| 6 | 2020-08-01 | 2 | 102 |
| 7 | 2020-08-01 | 3 | 111 |
| 8 | 2020-08-03 | 1 | 99 |
| 9 | 2020-08-07 | 2 | 32 |
| 10 | 2020-07-15 | 1 | 2 |

#### Kết quả đầu ra (Output):

| customer_name | customer_id | order_id | order_date |
| :--- | :--- | :--- | :--- |
| Annabelle | 3 | 7 | 2020-08-01 |
| Annabelle | 3 | 3 | 2020-07-31 |
| Jonathan | 2 | 9 | 2020-08-07 |
| Jonathan | 2 | 6 | 2020-08-01 |
| Jonathan | 2 | 2 | 2020-07-30 |
| Marwan | 4 | 4 | 2020-07-29 |
| Winston | 1 | 8 | 2020-08-03 |
| Winston | 1 | 1 | 2020-07-31 |
| Winston | 1 | 10 | 2020-07-15 |

#### Giải thích:

- Winston (ID 1) có 4 đơn hàng: [2020-08-03, 2020-07-31, 2020-07-15, 2020-06-10]. 3 đơn hàng gần đây nhất là các đơn hàng ngày 2020-08-03, 2020-07-31 và 2020-07-15.
- Jonathan (ID 2) có đúng 3 đơn hàng: [2020-08-07, 2020-08-01, 2020-07-30], cả 3 đơn hàng đều được chọn.
- Annabelle (ID 3) có 2 đơn hàng: [2020-08-01, 2020-07-31], ít hơn 3 nên giữ lại cả 2.
- Marwan (ID 4) chỉ có 1 đơn hàng: [2020-07-29], hiển thị đơn hàng đó.
- Khaled (ID 5) không có đơn hàng nào nên không xuất hiện trong bảng kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedOrders AS (
    SELECT
        c.name AS customer_name,
        c.customer_id,
        o.order_id,
        o.order_date,
        ROW_NUMBER() OVER (
            PARTITION BY c.customer_id
            ORDER BY o.order_date DESC
        ) AS rn
    FROM Orders o
    JOIN Customers c ON o.customer_id = c.customer_id
)
SELECT customer_name, customer_id, order_id, order_date
FROM RankedOrders
WHERE rn <= 3
ORDER BY customer_name ASC, customer_id ASC, order_date DESC;
```

```sql:solution:mssql
WITH RankedOrders AS (
    SELECT
        c.[name] AS customer_name,
        c.[customer_id],
        o.[order_id],
        o.[order_date],
        ROW_NUMBER() OVER (
            PARTITION BY c.[customer_id]
            ORDER BY o.[order_date] DESC
        ) AS rn
    FROM [Orders] o
    JOIN [Customers] c ON o.[customer_id] = c.[customer_id]
)
SELECT [customer_name], [customer_id], [order_id], [order_date]
FROM RankedOrders
WHERE rn <= 3
ORDER BY [customer_name] ASC, [customer_id] ASC, [order_date] DESC;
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
    cost INT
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
    [cost] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Customers (customer_id, name) values ('1', 'Winston');

insert into Customers (customer_id, name) values ('2', 'Jonathan');

insert into Customers (customer_id, name) values ('3', 'Annabelle');

insert into Customers (customer_id, name) values ('4', 'Marwan');

insert into Customers (customer_id, name) values ('5', 'Khaled');

insert into Orders (order_id, order_date, customer_id, cost) values ('1', '2020-07-31', '1', '30');

insert into Orders (order_id, order_date, customer_id, cost) values ('2', '2020-7-30', '2', '40');

insert into Orders (order_id, order_date, customer_id, cost) values ('3', '2020-07-31', '3', '70');

insert into Orders (order_id, order_date, customer_id, cost) values ('4', '2020-07-29', '4', '100');

insert into Orders (order_id, order_date, customer_id, cost) values ('5', '2020-06-10', '1', '1010');

insert into Orders (order_id, order_date, customer_id, cost) values ('6', '2020-08-01', '2', '102');

insert into Orders (order_id, order_date, customer_id, cost) values ('7', '2020-08-01', '3', '111');

insert into Orders (order_id, order_date, customer_id, cost) values ('8', '2020-08-03', '1', '99');

insert into Orders (order_id, order_date, customer_id, cost) values ('9', '2020-08-07', '2', '32');

insert into Orders (order_id, order_date, customer_id, cost) values ('10', '2020-07-15', '1', '2');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES ('1', 'Winston');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('2', 'Jonathan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('3', 'Annabelle');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('4', 'Marwan');

INSERT INTO [Customers] ([customer_id], [name]) VALUES ('5', 'Khaled');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('1', '2020-07-31', '1', '30');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('2', '2020-7-30', '2', '40');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('3', '2020-07-31', '3', '70');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('4', '2020-07-29', '4', '100');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('5', '2020-06-10', '1', '1010');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('6', '2020-08-01', '2', '102');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('7', '2020-08-01', '3', '111');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('8', '2020-08-03', '1', '99');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('9', '2020-08-07', '2', '32');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('10', '2020-07-15', '1', '2');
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

insert into Orders (order_id, order_date, customer_id, cost) values ('1', '2020-07-31', '1', '30');

insert into Orders (order_id, order_date, customer_id, cost) values ('1', '2020-07-31', '1', '30');

insert into Orders (order_id, order_date, customer_id, cost) values ('2', '2020-7-30', '2', '40');

insert into Orders (order_id, order_date, customer_id, cost) values ('2', '2020-7-30', '2', '40');

insert into Orders (order_id, order_date, customer_id, cost) values ('3', '2020-07-31', '3', '70');

insert into Orders (order_id, order_date, customer_id, cost) values ('3', '2020-07-31', '3', '70');

insert into Orders (order_id, order_date, customer_id, cost) values ('4', '2020-07-29', '4', '100');

insert into Orders (order_id, order_date, customer_id, cost) values ('4', '2020-07-29', '4', '100');

insert into Orders (order_id, order_date, customer_id, cost) values ('5', '2020-06-10', '1', '1010');

insert into Orders (order_id, order_date, customer_id, cost) values ('5', '2020-06-10', '1', '1010');

insert into Orders (order_id, order_date, customer_id, cost) values ('6', '2020-08-01', '2', '102');

insert into Orders (order_id, order_date, customer_id, cost) values ('6', '2020-08-01', '2', '102');

insert into Orders (order_id, order_date, customer_id, cost) values ('7', '2020-08-01', '3', '111');

insert into Orders (order_id, order_date, customer_id, cost) values ('7', '2020-08-01', '3', '111');

insert into Orders (order_id, order_date, customer_id, cost) values ('8', '2020-08-03', '1', '99');

insert into Orders (order_id, order_date, customer_id, cost) values ('8', '2020-08-03', '1', '99');

insert into Orders (order_id, order_date, customer_id, cost) values ('9', '2020-08-07', '2', '32');

insert into Orders (order_id, order_date, customer_id, cost) values ('9', '2020-08-07', '2', '32');

insert into Orders (order_id, order_date, customer_id, cost) values ('10', '2020-07-15', '1', '2');

insert into Orders (order_id, order_date, customer_id, cost) values ('10', '2020-07-15', '1', '2');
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

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('1', '2020-07-31', '1', '30');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('1', '2020-07-31', '1', '30');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('2', '2020-7-30', '2', '40');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('2', '2020-7-30', '2', '40');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('3', '2020-07-31', '3', '70');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('3', '2020-07-31', '3', '70');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('4', '2020-07-29', '4', '100');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('4', '2020-07-29', '4', '100');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('5', '2020-06-10', '1', '1010');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('5', '2020-06-10', '1', '1010');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('6', '2020-08-01', '2', '102');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('6', '2020-08-01', '2', '102');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('7', '2020-08-01', '3', '111');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('7', '2020-08-01', '3', '111');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('8', '2020-08-03', '1', '99');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('8', '2020-08-03', '1', '99');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('9', '2020-08-07', '2', '32');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('9', '2020-08-07', '2', '32');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('10', '2020-07-15', '1', '2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES ('10', '2020-07-15', '1', '2');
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
INSERT INTO Customers (customer_id, name) VALUES (1, 'Alice');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-01-01', 1, 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Alice');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-01-01', 1, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Bob');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-01-01', 1, 50);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-01-02', 1, 60);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Bob');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-01-01', 1, 50);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-01-02', 1, 60);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Charlie');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-01-01', 1, 50);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-01-02', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-01-03', 1, 70);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Charlie');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-01-01', 1, 50);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-01-02', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-01-03', 1, 70);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'David');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-02-01', 1, 10);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-02-02', 1, 20);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-02-03', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-02-04', 1, 40);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'David');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-02-01', 1, 10);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-02-02', 1, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-02-03', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-02-04', 1, 40);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Eva');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-03-01', 1, 20);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-03-02', 1, 40);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-03-03', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-03-04', 1, 80);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-03-05', 1, 100);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Eva');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-03-01', 1, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-03-02', 1, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-03-03', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-03-04', 1, 80);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-03-05', 1, 100);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Frank');

INSERT INTO Customers (customer_id, name) VALUES (2, 'Grace');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-01-01', 2, 99);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Frank');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'Grace');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-01-01', 2, 99);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'Helen'), (2, 'Ian');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-01-01', 1, 10);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-01-02', 2, 20);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'Helen'), (2, 'Ian');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-01-01', 1, 10);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-01-02', 2, 20);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'John'), (2, 'John');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-01-01', 1, 10);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-01-02', 2, 20);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'John'), (2, 'John');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-01-01', 1, 10);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-01-02', 2, 20);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-16', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-18', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-20', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-22', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-16', 2, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-18', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-16', 3, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-18', 3, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-20', 3, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-22', 3, 150);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (11, '2020-05-24', 3, 165);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-16', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-18', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-20', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-22', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-16', 2, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-18', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-16', 3, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-18', 3, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-20', 3, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-22', 3, 150);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (11, '2020-05-24', 3, 165);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Customers (customer_id, name) VALUES (4, 'User4');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-17', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-19', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-21', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-23', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-25', 1, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-17', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-19', 2, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-21', 2, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-23', 2, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-17', 3, 150);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (11, '2020-05-19', 3, 165);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (12, '2020-05-21', 3, 180);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (13, '2020-05-17', 4, 195);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (14, '2020-05-19', 4, 210);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (4, 'User4');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-17', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-19', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-21', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-23', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-25', 1, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-17', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-19', 2, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-21', 2, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-23', 2, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-17', 3, 150);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (11, '2020-05-19', 3, 165);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (12, '2020-05-21', 3, 180);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (13, '2020-05-17', 4, 195);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (14, '2020-05-19', 4, 210);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Customers (customer_id, name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, name) VALUES (5, 'User5');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-18', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-18', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-18', 3, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-18', 4, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-18', 5, 75);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (5, 'User5');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-18', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-18', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-18', 3, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-18', 4, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-18', 5, 75);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-19', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-21', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-19', 2, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-21', 2, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-23', 2, 75);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-19', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-21', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-19', 2, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-21', 2, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-23', 2, 75);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-20', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-22', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-24', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-20', 2, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-22', 2, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-24', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-26', 2, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-28', 2, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-20', 3, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-22', 3, 150);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-20', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-22', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-24', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-20', 2, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-22', 2, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-24', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-26', 2, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-28', 2, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-20', 3, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-22', 3, 150);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Customers (customer_id, name) VALUES (4, 'User4');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-21', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-23', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-25', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-27', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-21', 2, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-23', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-21', 3, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-23', 3, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-25', 3, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-27', 3, 150);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (11, '2020-05-01', 3, 165);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (12, '2020-05-21', 4, 180);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (13, '2020-05-23', 4, 195);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (14, '2020-05-25', 4, 210);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (4, 'User4');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-21', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-23', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-25', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-27', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-21', 2, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-23', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-21', 3, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-23', 3, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-25', 3, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-27', 3, 150);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (11, '2020-05-01', 3, 165);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (12, '2020-05-21', 4, 180);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (13, '2020-05-23', 4, 195);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (14, '2020-05-25', 4, 210);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Customers (customer_id, name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, name) VALUES (5, 'User5');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-22', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-24', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-26', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-28', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-02', 1, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-22', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-24', 2, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-26', 2, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-28', 2, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-22', 3, 150);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (11, '2020-05-24', 3, 165);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (12, '2020-05-26', 3, 180);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (13, '2020-05-22', 4, 195);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (14, '2020-05-24', 4, 210);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (15, '2020-05-22', 5, 225);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (5, 'User5');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-22', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-24', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-26', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-28', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-02', 1, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-22', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-24', 2, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-26', 2, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-28', 2, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-22', 3, 150);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (11, '2020-05-24', 3, 165);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (12, '2020-05-26', 3, 180);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (13, '2020-05-22', 4, 195);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (14, '2020-05-24', 4, 210);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (15, '2020-05-22', 5, 225);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-23', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-23', 2, 30);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-23', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-23', 2, 30);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-24', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-26', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-24', 2, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-26', 2, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-28', 2, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-24', 3, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-26', 3, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-28', 3, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-02', 3, 135);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-24', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-26', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-24', 2, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-26', 2, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-28', 2, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-24', 3, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-26', 3, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-28', 3, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-02', 3, 135);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Customers (customer_id, name) VALUES (4, 'User4');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-25', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-27', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-01', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-25', 2, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-27', 2, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-01', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-03', 2, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-05', 2, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-25', 3, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-27', 3, 150);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (11, '2020-05-25', 4, 165);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (12, '2020-05-27', 4, 180);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (13, '2020-05-01', 4, 195);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (14, '2020-05-03', 4, 210);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (4, 'User4');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-25', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-27', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-01', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-25', 2, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-27', 2, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-01', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-03', 2, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-05', 2, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-25', 3, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-27', 3, 150);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (11, '2020-05-25', 4, 165);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (12, '2020-05-27', 4, 180);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (13, '2020-05-01', 4, 195);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (14, '2020-05-03', 4, 210);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Customers (customer_id, name) VALUES (4, 'User4');

INSERT INTO Customers (customer_id, name) VALUES (5, 'User5');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-26', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-28', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-02', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-04', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-26', 2, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-28', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-26', 3, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-28', 3, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-02', 3, 135);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (10, '2020-05-04', 3, 150);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (11, '2020-05-06', 3, 165);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (12, '2020-05-26', 4, 180);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (13, '2020-05-28', 4, 195);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (14, '2020-05-02', 4, 210);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (15, '2020-05-26', 5, 225);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (4, 'User4');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (5, 'User5');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-26', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-28', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-02', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-04', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-26', 2, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-28', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-26', 3, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-28', 3, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-02', 3, 135);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (10, '2020-05-04', 3, 150);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (11, '2020-05-06', 3, 165);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (12, '2020-05-26', 4, 180);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (13, '2020-05-28', 4, 195);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (14, '2020-05-02', 4, 210);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (15, '2020-05-26', 5, 225);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-27', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-01', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-03', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (4, '2020-05-05', 1, 60);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (5, '2020-05-07', 1, 75);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (6, '2020-05-27', 2, 90);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (7, '2020-05-01', 2, 105);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (8, '2020-05-03', 2, 120);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (9, '2020-05-05', 2, 135);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-27', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-01', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-03', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (4, '2020-05-05', 1, 60);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (5, '2020-05-07', 1, 75);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (6, '2020-05-27', 2, 90);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (7, '2020-05-01', 2, 105);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (8, '2020-05-03', 2, 120);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (9, '2020-05-05', 2, 135);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Customers (customer_id, name) VALUES (1, 'User1');

INSERT INTO Customers (customer_id, name) VALUES (2, 'User2');

INSERT INTO Customers (customer_id, name) VALUES (3, 'User3');

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (1, '2020-05-28', 1, 15);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (2, '2020-05-28', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, cost) VALUES (3, '2020-05-28', 3, 45);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Customers] ([customer_id], [name]) VALUES (1, 'User1');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (2, 'User2');

INSERT INTO [Customers] ([customer_id], [name]) VALUES (3, 'User3');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (1, '2020-05-28', 1, 15);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (2, '2020-05-28', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [cost]) VALUES (3, '2020-05-28', 3, 45);
```

