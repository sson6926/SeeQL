---
title: "Phân tích bán sản phẩm IV"
slug: "phan-tich-ban-san-pham-iv"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| sale_id | int |
| product_id | int |
| user_id | int |
| quantity | int |

`sale_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`product_id` là khóa ngoại tham chiếu đến bảng `Product`.  
Mỗi dòng của bảng này chứa thông tin về mã giao dịch `sale_id`, mã sản phẩm `product_id`, mã người dùng đã mua `user_id` và số lượng `quantity`.

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| price | int |

`product_id` là khóa chính của bảng này.  
Mỗi dòng biểu thị đơn giá `price` của một sản phẩm.

Viết một giải pháp SQL để tìm sản phẩm mà mỗi người dùng đã chi nhiều tiền nhất để mua.  
Nếu một người dùng chi cùng số tiền cao nhất cho nhiều hơn một sản phẩm, hãy báo cáo tất cả các sản phẩm đó.

Trả về bảng kết quả gồm hai cột `user_id` và `product_id` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sales`:

| sale_id | product_id | user_id | quantity |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 101 | 10 |
| 2 | 2 | 101 | 1 |
| 3 | 3 | 102 | 3 |
| 4 | 3 | 102 | 2 |
| 5 | 2 | 103 | 3 |

Bảng `Product`:

| product_id | price |
| :--- | :--- |
| 1 | 10 |
| 2 | 25 |
| 3 | 15 |

#### Kết quả đầu ra (Output):

| user_id | product_id |
| :--- | :--- |
| 101 | 1 |
| 102 | 3 |
| 103 | 2 |

#### Giải thích:

- Người dùng 101: Chi `10 * 10 = 100` cho sản phẩm 1, và `1 * 25 = 25` cho sản phẩm 2. Số tiền chi nhiều nhất là cho sản phẩm 1.
- Người dùng 102: Mua sản phẩm 3 trong hai giao dịch với số lượng 3 và 2, tổng chi là `(3 + 2) * 15 = 75`. Do đó sản phẩm chi nhiều nhất là 3.
- Người dùng 103: Mua sản phẩm 2 với số lượng 3, chi `3 * 25 = 75`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH UserProductSpend AS (
    SELECT
        s.user_id,
        s.product_id,
        DENSE_RANK() OVER (
            PARTITION BY s.user_id
            ORDER BY SUM(s.quantity * p.price) DESC
        ) AS rk
    FROM Sales s
    JOIN Product p ON s.product_id = p.product_id
    GROUP BY s.user_id, s.product_id
)
SELECT user_id, product_id
FROM UserProductSpend
WHERE rk = 1;
```

```sql:solution:mssql
WITH UserProductSpend AS (
    SELECT
        s.[user_id],
        s.[product_id],
        DENSE_RANK() OVER (
            PARTITION BY s.[user_id]
            ORDER BY SUM(s.[quantity] * p.[price]) DESC
        ) AS rk
    FROM [Sales] s
    JOIN [Product] p ON s.[product_id] = p.[product_id]
    GROUP BY s.[user_id], s.[product_id]
)
SELECT [user_id], [product_id]
FROM UserProductSpend
WHERE rk = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Sales (
    sale_id INT,
    product_id INT,
    user_id INT,
    quantity INT
);

CREATE TABLE IF NOT EXISTS Product (
    product_id INT,
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [sale_id] INT,
    [product_id] INT,
    [user_id] INT,
    [quantity] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_id] INT,
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('1', '1', '101', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('2', '3', '101', '7');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('3', '1', '102', '9');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('4', '2', '102', '6');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('5', '3', '102', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('6', '1', '102', '6');
INSERT INTO Product (product_id, price) VALUES ('1', '10');
INSERT INTO Product (product_id, price) VALUES ('2', '25');
INSERT INTO Product (product_id, price) VALUES ('3', '15');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('1', '1', '101', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('2', '3', '101', '7');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('3', '1', '102', '9');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('4', '2', '102', '6');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('5', '3', '102', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('6', '1', '102', '6');
INSERT INTO [Product] ([product_id], [price]) VALUES ('1', '10');
INSERT INTO [Product] ([product_id], [price]) VALUES ('2', '25');
INSERT INTO [Product] ([product_id], [price]) VALUES ('3', '15');
```

```testcase:002-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('1', '1', '101', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('1', '1', '101', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('2', '3', '101', '7');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('2', '3', '101', '7');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('3', '1', '102', '9');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('3', '1', '102', '9');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('4', '2', '102', '6');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('4', '2', '102', '6');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('5', '3', '102', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('5', '3', '102', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('6', '1', '102', '6');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('6', '1', '102', '6');
INSERT INTO Product (product_id, price) VALUES ('1', '10');
INSERT INTO Product (product_id, price) VALUES ('1', '10');
INSERT INTO Product (product_id, price) VALUES ('2', '25');
INSERT INTO Product (product_id, price) VALUES ('2', '25');
INSERT INTO Product (product_id, price) VALUES ('3', '15');
INSERT INTO Product (product_id, price) VALUES ('3', '15');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('1', '1', '101', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('1', '1', '101', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('2', '3', '101', '7');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('2', '3', '101', '7');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('3', '1', '102', '9');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('3', '1', '102', '9');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('4', '2', '102', '6');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('4', '2', '102', '6');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('5', '3', '102', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('5', '3', '102', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('6', '1', '102', '6');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('6', '1', '102', '6');
INSERT INTO [Product] ([product_id], [price]) VALUES ('1', '10');
INSERT INTO [Product] ([product_id], [price]) VALUES ('1', '10');
INSERT INTO [Product] ([product_id], [price]) VALUES ('2', '25');
INSERT INTO [Product] ([product_id], [price]) VALUES ('2', '25');
INSERT INTO [Product] ([product_id], [price]) VALUES ('3', '15');
INSERT INTO [Product] ([product_id], [price]) VALUES ('3', '15');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('1', '1', '101', '10');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('1', '1', '101', '10');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 50);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 10, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 50);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 10, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20), (2, 10);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 10, 1), (2, 2, 10, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20), (2, 10);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 10, 1), (2, 2, 10, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 15);
INSERT INTO Product (product_id, price) VALUES (2, 30);
INSERT INTO Product (product_id, price) VALUES (3, 45);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 5);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 5);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 15);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 30);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 45);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 5);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 5);
```

