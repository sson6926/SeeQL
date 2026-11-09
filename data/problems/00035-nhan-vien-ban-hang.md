---
title: "Nhân viên bán hàng"
slug: "nhan-vien-ban-hang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `SalesPerson`

| Column Name | Type |
| :--- | :--- |
| sales_id | int |
| name | varchar |
| salary | int |
| commission_rate | int |
| hire_date | date |

`sales_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng chứa thông tin về mã nhân viên bán hàng, họ tên, mức lương, tỷ lệ hoa hồng và ngày vào làm việc.

Bảng: `Company`

| Column Name | Type |
| :--- | :--- |
| com_id | int |
| name | varchar |
| city | varchar |

`com_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã công ty, tên công ty và thành phố nơi công ty đặt trụ sở.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| order_date | date |
| com_id | int |
| sales_id | int |
| amount | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`com_id` là khóa ngoại tham chiếu đến cột `com_id` của bảng `Company`.  
`sales_id` là khóa ngoại tham chiếu đến cột `sales_id` của bảng `SalesPerson`.  
Mỗi dòng chứa thông tin về một đơn hàng bao gồm mã đơn hàng, ngày đặt hàng, mã công ty khách hàng, mã nhân viên phụ trách và giá trị đơn hàng.

Viết truy vấn SQL để tìm tên (`name`) của tất cả các nhân viên bán hàng **không** có bất kỳ đơn hàng nào liên quan đến công ty có tên là `"RED"`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `SalesPerson`:

| sales_id | name | salary | commission_rate | hire_date |
| :--- | :--- | :--- | :--- | :--- |
| 1 | John | 100000 | 6 | 2006-04-01 |
| 2 | Amy | 12000 | 5 | 2010-05-01 |
| 3 | Mark | 65000 | 12 | 2008-12-25 |
| 4 | Pam | 25000 | 25 | 2005-01-01 |
| 5 | Alex | 5000 | 10 | 2007-02-03 |

Bảng `Company`:

| com_id | name | city |
| :--- | :--- | :--- |
| 1 | RED | Boston |
| 2 | ORANGE | New York |
| 3 | YELLOW | Boston |
| 4 | GREEN | Austin |

Bảng `Orders`:

| order_id | order_date | com_id | sales_id | amount |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 2014-01-01 | 3 | 4 | 10000 |
| 2 | 2014-02-01 | 4 | 5 | 5000 |
| 3 | 2014-03-01 | 1 | 1 | 50000 |
| 4 | 2014-04-01 | 1 | 4 | 25000 |

#### Kết quả đầu ra (Output):

| name |
| :--- |
| Amy |
| Mark |
| Alex |

#### Giải thích:

- John phụ trách đơn hàng 3 cho công ty RED.
- Pam phụ trách đơn hàng 4 cho công ty RED.
- Các nhân viên Amy, Mark và Alex không có đơn hàng nào bán cho công ty RED.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT name
FROM SalesPerson
WHERE sales_id NOT IN (
    SELECT o.sales_id
    FROM Orders o
    JOIN Company c ON o.com_id = c.com_id
    WHERE c.name = 'RED'
);
```

```sql:solution:mssql
SELECT [name]
FROM [SalesPerson]
WHERE [sales_id] NOT IN (
    SELECT o.[sales_id]
    FROM [Orders] o
    JOIN [Company] c ON o.[com_id] = c.[com_id]
    WHERE c.[name] = 'RED'
);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS SalesPerson (
    sales_id INT,
    name VARCHAR(255),
    salary INT,
    commission_rate INT,
    hire_date DATE
);

CREATE TABLE IF NOT EXISTS Company (
    com_id INT,
    name VARCHAR(255),
    city VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    order_date DATE,
    com_id INT,
    sales_id INT,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SalesPerson')
CREATE TABLE [SalesPerson] (
    [sales_id] INT,
    [name] VARCHAR(255),
    [salary] INT,
    [commission_rate] INT,
    [hire_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Company')
CREATE TABLE [Company] (
    [com_id] INT,
    [name] VARCHAR(255),
    [city] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [order_date] DATE,
    [com_id] INT,
    [sales_id] INT,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'John', 100000, 6, '2006-04-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Amy', 12000, 5, '2010-05-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mark', 65000, 12, '2008-12-25');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Pam', 25000, 25, '2005-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Alex', 5000, 10, '2007-02-03');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'ORANGE', 'New York');
INSERT INTO Company (com_id, name, city) VALUES (3, 'YELLOW', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (4, 'GREEN', 'Austin');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2014-01-01', 3, 4, 10000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2014-02-01', 4, 5, 5000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2014-03-01', 1, 1, 50000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (4, '2014-04-01', 1, 4, 25000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'John', 100000, 6, '2006-04-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Amy', 12000, 5, '2010-05-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mark', 65000, 12, '2008-12-25');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Pam', 25000, 25, '2005-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Alex', 5000, 10, '2007-02-03');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'ORANGE', 'New York');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (3, 'YELLOW', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (4, 'GREEN', 'Austin');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2014-01-01', 3, 4, 10000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2014-02-01', 4, 5, 5000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2014-03-01', 1, 1, 50000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (4, '2014-04-01', 1, 4, 25000);
```

```testcase:002-sample:sample:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Alice', 50000, 10, '2020-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Dallas');
```

```testcase:002-sample:sample:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Alice', 50000, 10, '2020-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Dallas');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 5, 3000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 2, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 2, 4, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 1, 6, 3000);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (4, 'Donald', 50000, 9, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (5, 'Goofy', 55000, 10, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (6, 'Pluto', 60000, 11, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (7, 'Daisy', 65000, 12, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (3, '2016-01-01', 2, 5, 3000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (4, '2016-01-01', 2, 7, 4000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 1, 2, 1000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO SalesPerson (sales_id, name, salary, commission_rate, hire_date) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO Company (com_id, name, city) VALUES (1, 'RED', 'Boston');
INSERT INTO Company (com_id, name, city) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO Orders (order_id, order_date, com_id, sales_id, amount) VALUES (2, '2016-01-01', 1, 3, 2000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (1, 'Tom', 35000, 6, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (2, 'Jerry', 40000, 7, '2015-01-01');
INSERT INTO [SalesPerson] ([sales_id], [name], [salary], [commission_rate], [hire_date]) VALUES (3, 'Mickey', 45000, 8, '2015-01-01');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (1, 'RED', 'Boston');
INSERT INTO [Company] ([com_id], [name], [city]) VALUES (2, 'BLUE', 'Chicago');
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (1, '2016-01-01', 2, 1, 1000);
INSERT INTO [Orders] ([order_id], [order_date], [com_id], [sales_id], [amount]) VALUES (2, '2016-01-01', 1, 3, 2000);
```
