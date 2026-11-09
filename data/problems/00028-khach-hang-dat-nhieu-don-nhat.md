---
title: "Khách hàng đặt nhiều đơn nhất"
slug: "khach-hang-dat-nhieu-don-nhat"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `orders`

| Column Name | Type |
| :--- | :--- |
| order_number | int |
| customer_number | int |

`order_number` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về mã đơn hàng và mã khách hàng đã đặt đơn hàng đó.

Viết truy vấn SQL để tìm `customer_number` của khách hàng đã đặt **số lượng đơn hàng nhiều nhất**.

Dữ liệu đầu vào được đảm bảo rằng luôn có **duy nhất một khách hàng** đặt nhiều đơn hàng nhất.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `orders`:

| order_number | customer_number |
| :--- | :--- |
| 1 | 1 |
| 2 | 2 |
| 3 | 3 |
| 4 | 3 |

#### Kết quả đầu ra (Output):

| customer_number |
| :--- |
| 3 |

#### Giải thích:

Khách hàng có `customer_number = 3` có 2 đơn hàng (đơn 3 và 4), nhiều hơn khách hàng 1 và 2 (mỗi người chỉ có 1 đơn hàng).  
Vì vậy kết quả là `3`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT customer_number
FROM orders
GROUP BY customer_number
ORDER BY COUNT(*) DESC
LIMIT 1;
```

```sql:solution:mssql
SELECT TOP 1 [customer_number]
FROM [orders]
GROUP BY [customer_number]
ORDER BY COUNT(*) DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS orders (
    order_number INT,
    customer_number INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'orders')
CREATE TABLE [orders] (
    [order_number] INT,
    [customer_number] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 2);
INSERT INTO orders (order_number, customer_number) VALUES (3, 3);
INSERT INTO orders (order_number, customer_number) VALUES (4, 3);
```

```testcase:001-sample:sample:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 99);
```

```testcase:002-sample:sample:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 99);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 4);
INSERT INTO orders (order_number, customer_number) VALUES (2, 4);
INSERT INTO orders (order_number, customer_number) VALUES (3, 4);
INSERT INTO orders (order_number, customer_number) VALUES (4, 4);
INSERT INTO orders (order_number, customer_number) VALUES (5, 4);
INSERT INTO orders (order_number, customer_number) VALUES (6, 4);
INSERT INTO orders (order_number, customer_number) VALUES (7, 1);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 1);
INSERT INTO orders (order_number, customer_number) VALUES (11, 3);
INSERT INTO orders (order_number, customer_number) VALUES (12, 5);
INSERT INTO orders (order_number, customer_number) VALUES (13, 5);
INSERT INTO orders (order_number, customer_number) VALUES (14, 5);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (14, 5);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 5);
INSERT INTO orders (order_number, customer_number) VALUES (2, 5);
INSERT INTO orders (order_number, customer_number) VALUES (3, 5);
INSERT INTO orders (order_number, customer_number) VALUES (4, 5);
INSERT INTO orders (order_number, customer_number) VALUES (5, 5);
INSERT INTO orders (order_number, customer_number) VALUES (6, 5);
INSERT INTO orders (order_number, customer_number) VALUES (7, 5);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 1);
INSERT INTO orders (order_number, customer_number) VALUES (11, 1);
INSERT INTO orders (order_number, customer_number) VALUES (12, 1);
INSERT INTO orders (order_number, customer_number) VALUES (13, 3);
INSERT INTO orders (order_number, customer_number) VALUES (14, 4);
INSERT INTO orders (order_number, customer_number) VALUES (15, 4);
INSERT INTO orders (order_number, customer_number) VALUES (16, 6);
INSERT INTO orders (order_number, customer_number) VALUES (17, 6);
INSERT INTO orders (order_number, customer_number) VALUES (18, 6);
INSERT INTO orders (order_number, customer_number) VALUES (19, 6);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (14, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (15, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (16, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (17, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (18, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (19, 6);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 6);
INSERT INTO orders (order_number, customer_number) VALUES (2, 6);
INSERT INTO orders (order_number, customer_number) VALUES (3, 6);
INSERT INTO orders (order_number, customer_number) VALUES (4, 2);
INSERT INTO orders (order_number, customer_number) VALUES (5, 4);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 4);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 1);
INSERT INTO orders (order_number, customer_number) VALUES (5, 2);
INSERT INTO orders (order_number, customer_number) VALUES (6, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 2);
INSERT INTO orders (order_number, customer_number) VALUES (2, 2);
INSERT INTO orders (order_number, customer_number) VALUES (3, 2);
INSERT INTO orders (order_number, customer_number) VALUES (4, 2);
INSERT INTO orders (order_number, customer_number) VALUES (5, 2);
INSERT INTO orders (order_number, customer_number) VALUES (6, 3);
INSERT INTO orders (order_number, customer_number) VALUES (7, 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 1);
INSERT INTO orders (order_number, customer_number) VALUES (5, 1);
INSERT INTO orders (order_number, customer_number) VALUES (6, 1);
INSERT INTO orders (order_number, customer_number) VALUES (7, 3);
INSERT INTO orders (order_number, customer_number) VALUES (8, 4);
INSERT INTO orders (order_number, customer_number) VALUES (9, 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 5);
INSERT INTO orders (order_number, customer_number) VALUES (2, 5);
INSERT INTO orders (order_number, customer_number) VALUES (3, 5);
INSERT INTO orders (order_number, customer_number) VALUES (4, 5);
INSERT INTO orders (order_number, customer_number) VALUES (5, 5);
INSERT INTO orders (order_number, customer_number) VALUES (6, 5);
INSERT INTO orders (order_number, customer_number) VALUES (7, 5);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 1);
INSERT INTO orders (order_number, customer_number) VALUES (11, 1);
INSERT INTO orders (order_number, customer_number) VALUES (12, 2);
INSERT INTO orders (order_number, customer_number) VALUES (13, 2);
INSERT INTO orders (order_number, customer_number) VALUES (14, 2);
INSERT INTO orders (order_number, customer_number) VALUES (15, 2);
INSERT INTO orders (order_number, customer_number) VALUES (16, 2);
INSERT INTO orders (order_number, customer_number) VALUES (17, 4);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (14, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (15, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (16, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (17, 4);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 5);
INSERT INTO orders (order_number, customer_number) VALUES (2, 5);
INSERT INTO orders (order_number, customer_number) VALUES (3, 5);
INSERT INTO orders (order_number, customer_number) VALUES (4, 1);
INSERT INTO orders (order_number, customer_number) VALUES (5, 3);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 3);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 5);
INSERT INTO orders (order_number, customer_number) VALUES (2, 5);
INSERT INTO orders (order_number, customer_number) VALUES (3, 5);
INSERT INTO orders (order_number, customer_number) VALUES (4, 5);
INSERT INTO orders (order_number, customer_number) VALUES (5, 2);
INSERT INTO orders (order_number, customer_number) VALUES (6, 3);
INSERT INTO orders (order_number, customer_number) VALUES (7, 3);
INSERT INTO orders (order_number, customer_number) VALUES (8, 6);
INSERT INTO orders (order_number, customer_number) VALUES (9, 6);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 6);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 1);
INSERT INTO orders (order_number, customer_number) VALUES (5, 1);
INSERT INTO orders (order_number, customer_number) VALUES (6, 2);
INSERT INTO orders (order_number, customer_number) VALUES (7, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 2);
INSERT INTO orders (order_number, customer_number) VALUES (2, 2);
INSERT INTO orders (order_number, customer_number) VALUES (3, 2);
INSERT INTO orders (order_number, customer_number) VALUES (4, 2);
INSERT INTO orders (order_number, customer_number) VALUES (5, 2);
INSERT INTO orders (order_number, customer_number) VALUES (6, 2);
INSERT INTO orders (order_number, customer_number) VALUES (7, 1);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 1);
INSERT INTO orders (order_number, customer_number) VALUES (11, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 3);
INSERT INTO orders (order_number, customer_number) VALUES (2, 3);
INSERT INTO orders (order_number, customer_number) VALUES (3, 3);
INSERT INTO orders (order_number, customer_number) VALUES (4, 3);
INSERT INTO orders (order_number, customer_number) VALUES (5, 3);
INSERT INTO orders (order_number, customer_number) VALUES (6, 3);
INSERT INTO orders (order_number, customer_number) VALUES (7, 3);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 1);
INSERT INTO orders (order_number, customer_number) VALUES (11, 2);
INSERT INTO orders (order_number, customer_number) VALUES (12, 2);
INSERT INTO orders (order_number, customer_number) VALUES (13, 2);
INSERT INTO orders (order_number, customer_number) VALUES (14, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (14, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 2);
INSERT INTO orders (order_number, customer_number) VALUES (5, 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 5);
INSERT INTO orders (order_number, customer_number) VALUES (2, 5);
INSERT INTO orders (order_number, customer_number) VALUES (3, 5);
INSERT INTO orders (order_number, customer_number) VALUES (4, 5);
INSERT INTO orders (order_number, customer_number) VALUES (5, 1);
INSERT INTO orders (order_number, customer_number) VALUES (6, 1);
INSERT INTO orders (order_number, customer_number) VALUES (7, 3);
INSERT INTO orders (order_number, customer_number) VALUES (8, 4);
INSERT INTO orders (order_number, customer_number) VALUES (9, 4);
INSERT INTO orders (order_number, customer_number) VALUES (10, 6);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 6);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 4);
INSERT INTO orders (order_number, customer_number) VALUES (2, 4);
INSERT INTO orders (order_number, customer_number) VALUES (3, 4);
INSERT INTO orders (order_number, customer_number) VALUES (4, 4);
INSERT INTO orders (order_number, customer_number) VALUES (5, 4);
INSERT INTO orders (order_number, customer_number) VALUES (6, 1);
INSERT INTO orders (order_number, customer_number) VALUES (7, 1);
INSERT INTO orders (order_number, customer_number) VALUES (8, 2);
INSERT INTO orders (order_number, customer_number) VALUES (9, 2);
INSERT INTO orders (order_number, customer_number) VALUES (10, 2);
INSERT INTO orders (order_number, customer_number) VALUES (11, 5);
INSERT INTO orders (order_number, customer_number) VALUES (12, 5);
INSERT INTO orders (order_number, customer_number) VALUES (13, 6);
INSERT INTO orders (order_number, customer_number) VALUES (14, 6);
INSERT INTO orders (order_number, customer_number) VALUES (15, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (14, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (15, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 1);
INSERT INTO orders (order_number, customer_number) VALUES (5, 1);
INSERT INTO orders (order_number, customer_number) VALUES (6, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 2);
INSERT INTO orders (order_number, customer_number) VALUES (2, 2);
INSERT INTO orders (order_number, customer_number) VALUES (3, 2);
INSERT INTO orders (order_number, customer_number) VALUES (4, 2);
INSERT INTO orders (order_number, customer_number) VALUES (5, 2);
INSERT INTO orders (order_number, customer_number) VALUES (6, 2);
INSERT INTO orders (order_number, customer_number) VALUES (7, 2);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 3);
INSERT INTO orders (order_number, customer_number) VALUES (11, 3);
INSERT INTO orders (order_number, customer_number) VALUES (12, 3);
INSERT INTO orders (order_number, customer_number) VALUES (13, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 2);
INSERT INTO orders (order_number, customer_number) VALUES (2, 2);
INSERT INTO orders (order_number, customer_number) VALUES (3, 2);
INSERT INTO orders (order_number, customer_number) VALUES (4, 2);
INSERT INTO orders (order_number, customer_number) VALUES (5, 1);
INSERT INTO orders (order_number, customer_number) VALUES (6, 4);
INSERT INTO orders (order_number, customer_number) VALUES (7, 5);
INSERT INTO orders (order_number, customer_number) VALUES (8, 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 5);
INSERT INTO orders (order_number, customer_number) VALUES (2, 5);
INSERT INTO orders (order_number, customer_number) VALUES (3, 5);
INSERT INTO orders (order_number, customer_number) VALUES (4, 5);
INSERT INTO orders (order_number, customer_number) VALUES (5, 5);
INSERT INTO orders (order_number, customer_number) VALUES (6, 1);
INSERT INTO orders (order_number, customer_number) VALUES (7, 1);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 3);
INSERT INTO orders (order_number, customer_number) VALUES (10, 4);
INSERT INTO orders (order_number, customer_number) VALUES (11, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 3);
INSERT INTO orders (order_number, customer_number) VALUES (2, 3);
INSERT INTO orders (order_number, customer_number) VALUES (3, 3);
INSERT INTO orders (order_number, customer_number) VALUES (4, 3);
INSERT INTO orders (order_number, customer_number) VALUES (5, 3);
INSERT INTO orders (order_number, customer_number) VALUES (6, 3);
INSERT INTO orders (order_number, customer_number) VALUES (7, 1);
INSERT INTO orders (order_number, customer_number) VALUES (8, 1);
INSERT INTO orders (order_number, customer_number) VALUES (9, 1);
INSERT INTO orders (order_number, customer_number) VALUES (10, 1);
INSERT INTO orders (order_number, customer_number) VALUES (11, 4);
INSERT INTO orders (order_number, customer_number) VALUES (12, 4);
INSERT INTO orders (order_number, customer_number) VALUES (13, 5);
INSERT INTO orders (order_number, customer_number) VALUES (14, 5);
INSERT INTO orders (order_number, customer_number) VALUES (15, 5);
INSERT INTO orders (order_number, customer_number) VALUES (16, 6);
INSERT INTO orders (order_number, customer_number) VALUES (17, 6);
INSERT INTO orders (order_number, customer_number) VALUES (18, 6);
INSERT INTO orders (order_number, customer_number) VALUES (19, 6);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 3);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (10, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (11, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (12, 4);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (13, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (14, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (15, 5);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (16, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (17, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (18, 6);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (19, 6);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 1);
INSERT INTO orders (order_number, customer_number) VALUES (2, 1);
INSERT INTO orders (order_number, customer_number) VALUES (3, 1);
INSERT INTO orders (order_number, customer_number) VALUES (4, 1);
INSERT INTO orders (order_number, customer_number) VALUES (5, 1);
INSERT INTO orders (order_number, customer_number) VALUES (6, 1);
INSERT INTO orders (order_number, customer_number) VALUES (7, 1);
INSERT INTO orders (order_number, customer_number) VALUES (8, 2);
INSERT INTO orders (order_number, customer_number) VALUES (9, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (4, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (5, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (6, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (7, 1);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (8, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (9, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO orders (order_number, customer_number) VALUES (1, 2);
INSERT INTO orders (order_number, customer_number) VALUES (2, 2);
INSERT INTO orders (order_number, customer_number) VALUES (3, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (1, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (2, 2);
INSERT INTO [orders] ([order_number], [customer_number]) VALUES (3, 2);
```
