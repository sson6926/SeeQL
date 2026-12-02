---
title: "Phân tích bán sản phẩm V"
slug: "phan-tich-ban-san-pham-v"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "ORDER BY"]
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
Mỗi dòng của bảng này chứa thông tin về mã giao dịch `sale_id`, mã sản phẩm `product_id`, mã người dùng `user_id` và số lượng `quantity`.

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| price | int |

`product_id` là khóa chính của bảng này.  
Mỗi dòng biểu thị đơn giá `price` của một sản phẩm.

Viết một giải pháp SQL để báo cáo tổng số tiền chi tiêu của mỗi người dùng (`spending`).  
Sắp xếp bảng kết quả theo `spending` giảm dần. Nếu có hai hoặc nhiều người dùng có cùng mức chi tiêu, sắp xếp theo `user_id` tăng dần.

Trả về bảng kết quả gồm hai cột `user_id` và `spending`.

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

| user_id | spending |
| :--- | :--- |
| 101 | 125 |
| 102 | 75 |
| 103 | 75 |

#### Giải thích:

- Người dùng 101: Chi `10 * 10 + 1 * 25 = 125`.
- Người dùng 102: Chi `(3 + 2) * 15 = 75`.
- Người dùng 103: Chi `3 * 25 = 75`.
- Do người dùng 102 và 103 có cùng mức chi tiêu 75, ta sắp xếp theo `user_id` tăng dần nên 102 đứng trước 103.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s.user_id,
    SUM(s.quantity * p.price) AS spending
FROM Sales s
JOIN Product p ON s.product_id = p.product_id
GROUP BY s.user_id
ORDER BY spending DESC, s.user_id ASC;
```

```sql:solution:mssql
SELECT
    s.[user_id],
    SUM(s.[quantity] * p.[price]) AS spending
FROM [Sales] s
JOIN [Product] p ON s.[product_id] = p.[product_id]
GROUP BY s.[user_id]
ORDER BY spending DESC, s.[user_id] ASC;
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
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('2', '2', '101', '1');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('3', '3', '102', '3');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('4', '3', '102', '2');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('5', '2', '103', '3');
INSERT INTO Product (product_id, price) VALUES ('1', '10');
INSERT INTO Product (product_id, price) VALUES ('2', '25');
INSERT INTO Product (product_id, price) VALUES ('3', '15');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('1', '1', '101', '10');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('2', '2', '101', '1');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('3', '3', '102', '3');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('4', '3', '102', '2');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('5', '2', '103', '3');
INSERT INTO [Product] ([product_id], [price]) VALUES ('1', '10');
INSERT INTO [Product] ([product_id], [price]) VALUES ('2', '25');
INSERT INTO [Product] ([product_id], [price]) VALUES ('3', '15');
```

```testcase:002-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('1', '1', '101', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('1', '1', '101', '10');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('2', '2', '101', '1');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('2', '2', '101', '1');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('3', '3', '102', '3');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('3', '3', '102', '3');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('4', '3', '102', '2');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('4', '3', '102', '2');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('5', '2', '103', '3');
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES ('5', '2', '103', '3');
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
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('2', '2', '101', '1');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('2', '2', '101', '1');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('3', '3', '102', '3');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('3', '3', '102', '3');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('4', '3', '102', '2');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('4', '3', '102', '2');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('5', '2', '103', '3');
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES ('5', '2', '103', '3');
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
INSERT INTO Product (product_id, price) VALUES (1, 100);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 5, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 100);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 5, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 10), (2, 20);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2), (2, 2, 2, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 10), (2, 20);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2), (2, 2, 2, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (13, 1, 5, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (14, 2, 5, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (15, 3, 5, 4);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (13, 1, 5, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (14, 2, 5, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (15, 3, 5, 4);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (13, 1, 5, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (14, 2, 5, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (15, 3, 5, 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (13, 1, 5, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (14, 2, 5, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (15, 3, 5, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (13, 1, 5, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (14, 2, 5, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (15, 3, 5, 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (13, 1, 5, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (14, 2, 5, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (15, 3, 5, 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (13, 1, 5, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (14, 2, 5, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (15, 3, 5, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (13, 1, 5, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (14, 2, 5, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (15, 3, 5, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (10, 1, 4, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (11, 2, 4, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (12, 3, 4, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (13, 1, 5, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (14, 2, 5, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (15, 3, 5, 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (10, 1, 4, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (11, 2, 4, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (12, 3, 4, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (13, 1, 5, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (14, 2, 5, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (15, 3, 5, 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, price) VALUES (1, 20);
INSERT INTO Product (product_id, price) VALUES (2, 40);
INSERT INTO Product (product_id, price) VALUES (3, 60);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (1, 1, 1, 4);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (2, 2, 1, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (3, 3, 1, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (4, 1, 2, 1);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (5, 2, 2, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (6, 3, 2, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (7, 1, 3, 2);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (8, 2, 3, 3);
INSERT INTO Sales (sale_id, product_id, user_id, quantity) VALUES (9, 3, 3, 4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [price]) VALUES (1, 20);
INSERT INTO [Product] ([product_id], [price]) VALUES (2, 40);
INSERT INTO [Product] ([product_id], [price]) VALUES (3, 60);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (1, 1, 1, 4);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (2, 2, 1, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (3, 3, 1, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (4, 1, 2, 1);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (5, 2, 2, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (6, 3, 2, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (7, 1, 3, 2);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (8, 2, 3, 3);
INSERT INTO [Sales] ([sale_id], [product_id], [user_id], [quantity]) VALUES (9, 3, 3, 4);
```

