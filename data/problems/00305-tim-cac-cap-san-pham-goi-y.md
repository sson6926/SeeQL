---
title: "Tìm các cặp sản phẩm gợi ý"
slug: "tim-cac-cap-san-pham-goi-y"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SELF JOIN", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `ProductPurchases`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| product_id | int |
| quantity | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng biểu thị số lượng sản phẩm `quantity` có mã `product_id` mà người dùng `user_id` đã mua.

Bảng: `ProductInfo`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| category | varchar |
| price | decimal |

`product_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về danh mục `category` và giá `price` của sản phẩm tương ứng.

Viết một giải pháp SQL để tìm tất cả các cặp sản phẩm gợi ý thỏa mãn các điều kiện sau:
1. Cả hai sản phẩm phải thuộc **cùng một danh mục** (`category`).
2. Cặp sản phẩm phải được cùng mua bởi **ít nhất `3` khách hàng khác nhau** (tức là có ít nhất 3 `user_id` riêng biệt mà mỗi người đều đã từng mua cả hai sản phẩm này).
3. Để tránh trùng lặp cặp đảo ngược, chỉ giữ lại các cặp thỏa mãn `product1_id < product2_id`.

Trả về bảng kết quả gồm các cột `product1_id`, `product2_id`, `customer_count` được sắp xếp theo:
1. `customer_count` giảm dần,
2. `product1_id` tăng dần,
3. `product2_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `ProductPurchases`:

| user_id | product_id | quantity |
| :--- | :--- | :--- |
| 1 | 101 | 2 |
| 1 | 102 | 1 |
| 1 | 201 | 3 |
| 1 | 301 | 1 |
| 2 | 101 | 1 |
| 2 | 102 | 2 |
| 2 | 103 | 1 |
| 2 | 201 | 5 |
| 3 | 101 | 2 |
| 3 | 103 | 1 |
| 3 | 301 | 4 |
| 3 | 401 | 2 |
| 4 | 101 | 1 |
| 4 | 201 | 3 |
| 4 | 301 | 1 |
| 4 | 401 | 2 |
| 5 | 102 | 2 |
| 5 | 103 | 1 |
| 5 | 201 | 2 |
| 5 | 202 | 3 |

Bảng `ProductInfo`:

| product_id | category | price |
| :--- | :--- | :--- |
| 101 | Books | 20.00 |
| 102 | Books | 25.00 |
| 103 | Books | 30.00 |
| 201 | Clothing | 45.00 |
| 202 | Clothing | 60.00 |
| 301 | Sports | 75.00 |
| 401 | Kitchen | 50.00 |

#### Kết quả đầu ra (Output):

| product1_id | product2_id | customer_count |
| :--- | :--- | :--- |
| 101 | 102 | 2 |

*(Lưu ý: Nếu ngưỡng là 3 khách hàng, các cặp thỏa mãn >= 3 mới được trả về. Trong ví dụ đề bài gốc, các cặp đạt >= 3 sẽ xuất hiện; nếu không có cặp nào đạt 3, bảng trả về rỗng).*

#### Giải thích:

- Cặp `(101, 102)` cùng thuộc danh mục `Books`. Cả hai được mua chung bởi người dùng 1 và người dùng 2 (2 khách hàng).
- Cặp `(201, 202)` thuộc danh mục `Clothing`, chỉ được mua chung bởi người dùng 5 (1 khách hàng).
- Chỉ những cặp cùng danh mục và có từ `3` khách hàng trở lên mới đủ điều kiện được đưa vào bảng kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p1.product_id AS product1_id,
    p2.product_id AS product2_id,
    COUNT(DISTINCT p1.user_id) AS customer_count
FROM ProductPurchases p1
JOIN ProductPurchases p2 ON p1.user_id = p2.user_id AND p1.product_id < p2.product_id
JOIN ProductInfo i1 ON p1.product_id = i1.product_id
JOIN ProductInfo i2 ON p2.product_id = i2.product_id AND i1.category = i2.category
GROUP BY p1.product_id, p2.product_id
HAVING customer_count >= 3
ORDER BY customer_count DESC, product1_id ASC, product2_id ASC;
```

```sql:solution:mssql
SELECT
    p1.[product_id] AS [product1_id],
    p2.[product_id] AS [product2_id],
    COUNT(DISTINCT p1.[user_id]) AS [customer_count]
FROM [ProductPurchases] p1
JOIN [ProductPurchases] p2 ON p1.[user_id] = p2.[user_id] AND p1.[product_id] < p2.[product_id]
JOIN [ProductInfo] i1 ON p1.[product_id] = i1.[product_id]
JOIN [ProductInfo] i2 ON p2.[product_id] = i2.[product_id] AND i1.[category] = i2.[category]
GROUP BY p1.[product_id], p2.[product_id]
HAVING COUNT(DISTINCT p1.[user_id]) >= 3
ORDER BY [customer_count] DESC, [product1_id] ASC, [product2_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS ProductPurchases (
    user_id INT,
    product_id INT,
    quantity INT
);

CREATE TABLE IF NOT EXISTS ProductInfo (
    product_id INT,
    category VARCHAR(100),
    price DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ProductPurchases')
CREATE TABLE [ProductPurchases] (
    [user_id] INT,
    [product_id] INT,
    [quantity] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'ProductInfo')
CREATE TABLE [ProductInfo] (
    [product_id] INT,
    [category] VARCHAR(100),
    [price] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (101, 'Books', 20.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (102, 'Books', 25.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (103, 'Books', 30.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (201, 'Clothing', 45.00);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 101, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 102, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 101, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 102, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 101, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 102, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (101, 'Books', 20.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (102, 'Books', 25.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (103, 'Books', 30.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (201, 'Clothing', 45.00);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 101, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 102, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 101, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 102, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 101, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 102, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Electronics', 100.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Electronics', 150.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Electronics', 200.00);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (10, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (10, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (20, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (20, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (30, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (30, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (40, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (40, 2, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Electronics', 100.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Electronics', 150.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Electronics', 200.00);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (10, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (10, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (20, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (20, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (30, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (30, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (40, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (40, 2, 1);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Books', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Books', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Books', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Books', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Books', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Toys', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Books', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Toys', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Food', 5);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Food', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Food', 5);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Food', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Cat', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Cat', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Cat', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Cat', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Cat', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Cat', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (10, 'A', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (20, 'A', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (30, 'A', 30);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 30, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 30, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 30, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (10, 'A', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (20, 'A', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (30, 'A', 30);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 30, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 30, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 30, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Cat1', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Cat1', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Cat2', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (4, 'Cat2', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 4, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Cat1', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Cat1', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Cat2', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (4, 'Cat2', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 4, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (10001, 'High', 500);
INSERT INTO ProductInfo (product_id, category, price) VALUES (10002, 'High', 600);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 10001, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 10002, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 10001, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 10002, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 10001, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 10002, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (10001, 'High', 500);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (10002, 'High', 600);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 10001, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 10002, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 10001, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 10002, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 10001, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 10002, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Single', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Single', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 10);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Single', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Single', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 10);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'A', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'A', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'A', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'A', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'A', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'A', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Group', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Group', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Group', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (4, 'Group', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 4, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Group', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Group', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Group', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (4, 'Group', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 4, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Z', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Z', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 0);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 0);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Z', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Z', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 0);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 0);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Dis', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Dis', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (6, 2, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Dis', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Dis', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (6, 2, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Big', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Big', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (6, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (6, 2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Big', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Big', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (6, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (6, 2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Auto', 100);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'auto', 100);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Auto', 100);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'auto', 100);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (5, 'Shoes', 50);
INSERT INTO ProductInfo (product_id, category, price) VALUES (95, 'Shoes', 50);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 5, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 95, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 5, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 95, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 5, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 95, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (5, 'Shoes', 50);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (95, 'Shoes', 50);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 5, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 95, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 5, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 95, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 5, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 95, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Gems', 99.99);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Gems', 149.50);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Gems', 99.99);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Gems', 149.50);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Drink', 2);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Drink', 3);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 5);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Drink', 2);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Drink', 3);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 5);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'T', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'T', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'T', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'T', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'T', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'T', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Solo', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Solo', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 2, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Solo', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Solo', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 2, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'EmptyP', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'EmptyP', 20);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'EmptyP', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'EmptyP', 20);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'C1', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'C1', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'C1', 30);
INSERT INTO ProductInfo (product_id, category, price) VALUES (4, 'C2', 40);
INSERT INTO ProductInfo (product_id, category, price) VALUES (5, 'C2', 50);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 5, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 5, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 5, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 3, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'C1', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'C1', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'C1', 30);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (4, 'C2', 40);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (5, 'C2', 50);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 5, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 5, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 5, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 3, 1);
```
