---
title: "Tìm các cặp danh mục gợi ý"
slug: "tim-cac-cap-danh-muc-goi-y"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SELF JOIN", "GROUP BY", "CTE", "HAVING"]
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
Mỗi dòng của bảng này chứa thông tin về mã người dùng `user_id`, mã sản phẩm `product_id` và số lượng đã mua `quantity`.

Bảng: `ProductInfo`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| category | varchar |
| price | decimal |

`product_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sản phẩm, danh mục sản phẩm `category` và đơn giá `price`.

Viết một giải pháp SQL để tìm các cặp **danh mục sản phẩm** gợi ý thỏa mãn các điều kiện sau:
1. Hai danh mục trong cặp phải khác nhau (`category1 < category2`).
2. Cặp danh mục phải được cùng mua bởi **ít nhất `3` khách hàng khác nhau** (tức là có ít nhất 3 `user_id` riêng biệt mà mỗi người đều từng mua ít nhất một sản phẩm thuộc `category1` và ít nhất một sản phẩm thuộc `category2`).
3. Đếm số lượng khách hàng đã mua cả hai danh mục này (`customer_count`).

Trả về bảng kết quả gồm các cột `category1`, `category2`, `customer_count` được sắp xếp theo:
1. `customer_count` giảm dần,
2. `category1` tăng dần,
3. `category2` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `ProductPurchases`:

| user_id | product_id | quantity |
| :--- | :--- | :--- |
| 1 | 101 | 2 |
| 1 | 201 | 1 |
| 2 | 101 | 1 |
| 2 | 202 | 1 |
| 3 | 102 | 3 |
| 3 | 201 | 2 |
| 4 | 301 | 1 |

Bảng `ProductInfo`:

| product_id | category | price |
| :--- | :--- | :--- |
| 101 | Books | 20.00 |
| 102 | Books | 25.00 |
| 201 | Electronics | 100.00 |
| 202 | Electronics | 150.00 |
| 301 | Clothing | 50.00 |

#### Kết quả đầu ra (Output):

| category1 | category2 | customer_count |
| :--- | :--- | :--- |
| Books | Electronics | 3 |

#### Giải thích:

- Người dùng 1 mua sản phẩm 101 (`Books`) và 201 (`Electronics`).
- Người dùng 2 mua sản phẩm 101 (`Books`) và 202 (`Electronics`).
- Người dùng 3 mua sản phẩm 102 (`Books`) và 201 (`Electronics`).
- Tổng cộng có 3 người dùng (ID 1, 2, 3) đều mua cả hai danh mục `Books` và `Electronics`. Thỏa mãn điều kiện `>= 3` khách hàng.
- Người dùng 4 chỉ mua sản phẩm thuộc danh mục `Clothing`, không kết hợp đủ cặp với người khác.
- Cặp duy nhất đủ điều kiện là `('Books', 'Electronics')` với `customer_count = 3`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH user_category AS (
    SELECT DISTINCT p.user_id, i.category
    FROM ProductPurchases p
    JOIN ProductInfo i ON p.product_id = i.product_id
),
pair_per_user AS (
    SELECT
        a.user_id,
        a.category AS category1,
        b.category AS category2
    FROM user_category a
    JOIN user_category b ON a.user_id = b.user_id AND a.category < b.category
)
SELECT
    category1,
    category2,
    COUNT(DISTINCT user_id) AS customer_count
FROM pair_per_user
GROUP BY category1, category2
HAVING customer_count >= 3
ORDER BY customer_count DESC, category1 ASC, category2 ASC;
```

```sql:solution:mssql
WITH user_category AS (
    SELECT DISTINCT p.[user_id], i.[category]
    FROM [ProductPurchases] p
    JOIN [ProductInfo] i ON p.[product_id] = i.[product_id]
),
pair_per_user AS (
    SELECT
        a.[user_id],
        a.[category] AS category1,
        b.[category] AS category2
    FROM user_category a
    JOIN user_category b ON a.[user_id] = b.[user_id] AND a.[category] < b.[category]
)
SELECT
    category1,
    category2,
    COUNT(DISTINCT [user_id]) AS customer_count
FROM pair_per_user
GROUP BY category1, category2
HAVING COUNT(DISTINCT [user_id]) >= 3
ORDER BY customer_count DESC, category1 ASC, category2 ASC;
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
INSERT INTO ProductInfo (product_id, category, price) VALUES (201, 'Electronics', 100.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (202, 'Electronics', 150.00);
INSERT INTO ProductInfo (product_id, category, price) VALUES (301, 'Clothing', 50.00);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 101, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 201, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 101, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 202, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 102, 3);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 201, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 301, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (101, 'Books', 20.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (102, 'Books', 25.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (201, 'Electronics', 100.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (202, 'Electronics', 150.00);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (301, 'Clothing', 50.00);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 101, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 201, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 101, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 202, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 102, 3);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 201, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 301, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'A', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'B', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'C', 30);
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

```testcase:002-sample:sample:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'A', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'B', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'C', 30);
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

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'CatA', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'CatB', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'CatA', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'CatB', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'OnlyCat', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'OnlyCat', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'OnlyCat', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'OnlyCat', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Food', 5);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Food', 6);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Drink', 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Food', 5);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Food', 6);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Drink', 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Zeta', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Alpha', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Beta', 10);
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
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Zeta', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Alpha', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Beta', 10);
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
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'C1', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'C2', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'C3', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'C1', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'C2', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'C3', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Cat1', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Cat2', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 2, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Cat1', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Cat2', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 2, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (10, 'Tech', 100);
INSERT INTO ProductInfo (product_id, category, price) VALUES (20, 'Home', 50);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (100001, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (100001, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (100002, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (100002, 20, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (100003, 10, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (100003, 20, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (10, 'Tech', 100);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (20, 'Home', 50);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (100001, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (100001, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (100002, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (100002, 20, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (100003, 10, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (100003, 20, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Music', 15);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Movies', 20);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Music', 15);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Movies', 20);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Apparel', 30);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Footwear', 60);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 0);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 0);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Apparel', 30);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Footwear', 60);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 0);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 0);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'A', 1);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'B', 2);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'C', 3);
INSERT INTO ProductInfo (product_id, category, price) VALUES (4, 'D', 4);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'A', 1);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'B', 2);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'C', 3);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (4, 'D', 4);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Z', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'M', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'A', 10);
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

```testcase:014-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Z', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'M', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'A', 10);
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

```testcase:015-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Multi', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Multi', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Multi', 30);
INSERT INTO ProductInfo (product_id, category, price) VALUES (4, 'Single', 40);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 4, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Multi', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Multi', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Multi', 30);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (4, 'Single', 40);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 4, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Garden', 25);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Patio', 45);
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
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Garden', 25);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Patio', 45);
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
```

```testcase:017-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Home Decor', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Kitchen Dining', 35);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Home Decor', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Kitchen Dining', 35);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Valid', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 999, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 999, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Valid', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 999, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 999, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Solo', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Solo', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'A', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'B', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 2);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 3);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'A', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'B', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 2);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 3);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'X', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Y', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (10, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (10, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (20, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (20, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (30, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (30, 2, 1);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'X', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Y', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (10, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (10, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (20, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (20, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (30, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (30, 2, 1);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'A', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'B', 10);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'C', 10);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 3, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'A', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'B', 10);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'C', 10);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 3, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Books', 10);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Books', 10);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO ProductInfo (product_id, category, price) VALUES (1, 'Books', 20);
INSERT INTO ProductInfo (product_id, category, price) VALUES (2, 'Electronics', 100);
INSERT INTO ProductInfo (product_id, category, price) VALUES (3, 'Clothing', 50);
INSERT INTO ProductInfo (product_id, category, price) VALUES (4, 'Home', 80);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (1, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (2, 4, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 2, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (3, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (4, 3, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 1, 1);
INSERT INTO ProductPurchases (user_id, product_id, quantity) VALUES (5, 3, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (1, 'Books', 20);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (2, 'Electronics', 100);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (3, 'Clothing', 50);
INSERT INTO [ProductInfo] ([product_id], [category], [price]) VALUES (4, 'Home', 80);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (1, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (2, 4, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 2, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (3, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (4, 3, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 1, 1);
INSERT INTO [ProductPurchases] ([user_id], [product_id], [quantity]) VALUES (5, 3, 1);
```
