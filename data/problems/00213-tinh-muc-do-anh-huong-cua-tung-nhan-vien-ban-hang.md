---
title: "Tính mức độ ảnh hưởng của từng nhân viên bán hàng"
slug: "tinh-muc-do-anh-huong-cua-tung-nhan-vien-ban-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["LEFT JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Salesperson`

| Column Name | Type |
| :--- | :--- |
| salesperson_id | int |
| name | varchar |

`salesperson_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa mã nhân viên và tên nhân viên bán hàng.

Bảng: `Customer`

| Column Name | Type |
| :--- | :--- |
| customer_id | int |
| salesperson_id | int |

`customer_id` là khóa chính của bảng này.  
`salesperson_id` là khóa ngoại tham chiếu đến bảng `Salesperson`.  
Mỗi dòng cho biết khách hàng `customer_id` được phụ trách bởi nhân viên bán hàng `salesperson_id`.

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| sale_id | int |
| customer_id | int |
| price | int |

`sale_id` là khóa chính của bảng này.  
`customer_id` là khóa ngoại tham chiếu đến bảng `Customer`.  
Mỗi dòng thể hiện giá trị đơn hàng `price` của khách hàng `customer_id`.

Viết một giải pháp SQL để báo cáo tổng doanh số bán hàng (`total`) mà mỗi nhân viên bán hàng mang lại thông qua các khách hàng mà họ phụ trách.  
Nếu một nhân viên chưa có doanh số nào (hoặc khách hàng của họ chưa mua hàng), báo cáo giá trị là `0`.

Trả về bảng kết quả gồm ba cột `salesperson_id`, `name`, và `total` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Salesperson`:

| salesperson_id | name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |
| 3 | Charlie |

Bảng `Customer`:

| customer_id | salesperson_id |
| :--- | :--- |
| 1 | 1 |
| 2 | 1 |
| 3 | 2 |

Bảng `Sales`:

| sale_id | customer_id | price |
| :--- | :--- | :--- |
| 1 | 2 | 562 |
| 2 | 1 | 800 |
| 3 | 3 | 740 |
| 4 | 3 | 48 |

#### Kết quả đầu ra (Output):

| salesperson_id | name | total |
| :--- | :--- | :--- |
| 1 | Alice | 1362 |
| 2 | Bob | 788 |
| 3 | Charlie | 0 |

#### Giải thích:

- Alice phụ trách khách hàng 1 và 2: Doanh số = `800 + 562 = 1362`.
- Bob phụ trách khách hàng 3: Doanh số = `740 + 48 = 788`.
- Charlie không có khách hàng nào hoặc khách hàng chưa mua hàng: Doanh số = `0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    sp.salesperson_id,
    sp.name,
    COALESCE(SUM(s.price), 0) AS total
FROM Salesperson sp
LEFT JOIN Customer c ON sp.salesperson_id = c.salesperson_id
LEFT JOIN Sales s ON c.customer_id = s.customer_id
GROUP BY sp.salesperson_id, sp.name;
```

```sql:solution:mssql
SELECT
    sp.[salesperson_id],
    sp.[name],
    COALESCE(SUM(s.[price]), 0) AS total
FROM [Salesperson] sp
LEFT JOIN [Customer] c ON sp.[salesperson_id] = c.[salesperson_id]
LEFT JOIN [Sales] s ON c.[customer_id] = s.[customer_id]
GROUP BY sp.[salesperson_id], sp.[name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Salesperson (
    salesperson_id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT,
    salesperson_id INT
);

CREATE TABLE IF NOT EXISTS Sales (
    sale_id INT,
    customer_id INT,
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salesperson')
CREATE TABLE [Salesperson] (
    [salesperson_id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Customer')
CREATE TABLE [Customer] (
    [customer_id] INT,
    [salesperson_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [sale_id] INT,
    [customer_id] INT,
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES ('1', 'Alice');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('2', 'Bob');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('3', 'Jerry');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('1', '1');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('2', '1');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('3', '2');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('1', '2', '892');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('2', '1', '354');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('3', '3', '988');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('4', '3', '856');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('1', 'Alice');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('2', 'Bob');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('3', 'Jerry');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('1', '1');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('2', '1');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('3', '2');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('1', '2', '892');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('2', '1', '354');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('3', '3', '988');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('4', '3', '856');
```

```testcase:002-sample:sample:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES ('1', 'Alice');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('1', 'Alice');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('2', 'Bob');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('2', 'Bob');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('3', 'Jerry');
INSERT INTO Salesperson (salesperson_id, name) VALUES ('3', 'Jerry');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('1', '1');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('1', '1');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('2', '1');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('2', '1');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('3', '2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES ('3', '2');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('1', '2', '892');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('1', '2', '892');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('2', '1', '354');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('2', '1', '354');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('3', '3', '988');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('3', '3', '988');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('4', '3', '856');
INSERT INTO Sales (sale_id, customer_id, price) VALUES ('4', '3', '856');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('1', 'Alice');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('1', 'Alice');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('2', 'Bob');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('2', 'Bob');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('3', 'Jerry');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('3', 'Jerry');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('1', '1');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('1', '1');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('2', '1');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('2', '1');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('3', '2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES ('3', '2');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('1', '2', '892');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('1', '2', '892');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('2', '1', '354');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('2', '1', '354');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('3', '3', '988');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('3', '3', '988');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('4', '3', '856');
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES ('4', '3', '856');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES ('1', 'Alice');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES ('1', 'Alice');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Alice');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Alice');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Alice'), (2, 'Bob');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (10, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (100, 10, 500);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Alice'), (2, 'Bob');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (10, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (100, 10, 500);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (4, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (40, 4, 400);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (4, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (40, 4, 400);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Salesperson (salesperson_id, name) VALUES (4, 'Agent_4');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (4, 'Agent_4');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Salesperson (salesperson_id, name) VALUES (4, 'Agent_4');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (4, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (40, 4, 400);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (4, 'Agent_4');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (4, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (40, 4, 400);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Salesperson (salesperson_id, name) VALUES (4, 'Agent_4');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (4, 'Agent_4');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (4, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (40, 4, 400);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (4, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (40, 4, 400);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Salesperson (salesperson_id, name) VALUES (4, 'Agent_4');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (4, 'Agent_4');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (4, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (40, 4, 400);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (4, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (40, 4, 400);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Salesperson (salesperson_id, name) VALUES (4, 'Agent_4');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (4, 'Agent_4');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Salesperson (salesperson_id, name) VALUES (4, 'Agent_4');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (3, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (30, 3, 300);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (4, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (40, 4, 400);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (4, 'Agent_4');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (3, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (30, 3, 300);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (4, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (40, 4, 400);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Salesperson (salesperson_id, name) VALUES (1, 'Agent_1');
INSERT INTO Salesperson (salesperson_id, name) VALUES (2, 'Agent_2');
INSERT INTO Salesperson (salesperson_id, name) VALUES (3, 'Agent_3');
INSERT INTO Customer (customer_id, salesperson_id) VALUES (1, 2);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (10, 1, 100);
INSERT INTO Customer (customer_id, salesperson_id) VALUES (2, 1);
INSERT INTO Sales (sale_id, customer_id, price) VALUES (20, 2, 200);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (1, 'Agent_1');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (2, 'Agent_2');
INSERT INTO [Salesperson] ([salesperson_id], [name]) VALUES (3, 'Agent_3');
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (1, 2);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (10, 1, 100);
INSERT INTO [Customer] ([customer_id], [salesperson_id]) VALUES (2, 1);
INSERT INTO [Sales] ([sale_id], [customer_id], [price]) VALUES (20, 2, 200);
```

