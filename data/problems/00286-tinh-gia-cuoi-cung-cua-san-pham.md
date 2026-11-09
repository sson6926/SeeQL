---
title: "Tính giá cuối cùng của sản phẩm"
slug: "tinh-gia-cuoi-cung-cua-san-pham"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["LEFT JOIN", "COALESCE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| category | varchar |
| price | int |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sản phẩm `product_id`, danh mục sản phẩm `category`, và giá gốc `price`.

Bảng: `Discounts`

| Column Name | Type |
| :--- | :--- |
| category | varchar |
| discount | int |

`category` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về danh mục sản phẩm và tỷ lệ phần trăm giảm giá `discount` áp dụng cho danh mục đó (ví dụ: `10` tức là giảm 10%).

Viết một giải pháp SQL để tính giá cuối cùng (**final_price**) cho mỗi sản phẩm sau khi áp dụng mức giảm giá từ danh mục của sản phẩm đó.  
Nếu danh mục của sản phẩm không có thông tin giảm giá trong bảng `Discounts`, sản phẩm đó sẽ giữ nguyên giá gốc (mức giảm giá là `0%`).

Trả về bảng kết quả gồm các cột `product_id`, `final_price`, và `category` sắp xếp theo `product_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | category | price |
| :--- | :--- | :--- |
| 1 | Electronics | 1000 |
| 2 | Clothing | 50 |
| 3 | Electronics | 1200 |
| 4 | Home | 200 |

Bảng `Discounts`:

| category | discount |
| :--- | :--- |
| Electronics | 10 |
| Clothing | 20 |

#### Kết quả đầu ra (Output):

| product_id | final_price | category |
| :--- | :--- | :--- |
| 1 | 900 | Electronics |
| 2 | 40 | Clothing |
| 3 | 1080 | Electronics |
| 4 | 200 | Home |

#### Giải thích:
- Sản phẩm 1 (Electronics): Giá gốc 1000, giảm 10% nên giá cuối cùng là $1000 \times (100 - 10) / 100 = 900$.
- Sản phẩm 2 (Clothing): Giá gốc 50, giảm 20% nên giá cuối cùng là $50 \times (100 - 20) / 100 = 40$.
- Sản phẩm 3 (Electronics): Giá gốc 1200, giảm 10% nên giá cuối cùng là $1200 \times (100 - 10) / 100 = 1080$.
- Sản phẩm 4 (Home): Danh mục "Home" không có trong bảng `Discounts`, giữ nguyên giá gốc 200.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p.product_id,
    CAST(p.price * (100 - COALESCE(d.discount, 0)) / 100 AS SIGNED) AS final_price,
    p.category
FROM Products p
LEFT JOIN Discounts d ON p.category = d.category
ORDER BY p.product_id ASC;
```

```sql:solution:mssql
SELECT
    p.[product_id],
    (p.[price] * (100 - COALESCE(d.[discount], 0))) / 100 AS final_price,
    p.[category]
FROM [Products] p
LEFT JOIN [Discounts] d ON p.[category] = d.[category]
ORDER BY p.[product_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    category VARCHAR(50),
    price INT
);

CREATE TABLE IF NOT EXISTS Discounts (
    category VARCHAR(50),
    discount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [category] VARCHAR(50),
    [price] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Discounts')
CREATE TABLE [Discounts] (
    [category] VARCHAR(50),
    [discount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Electronics', 1000);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Clothing', 50);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Electronics', 1200);
INSERT INTO Products (product_id, category, price) VALUES (4, 'Home', 200);
INSERT INTO Discounts (category, discount) VALUES ('Electronics', 10);
INSERT INTO Discounts (category, discount) VALUES ('Clothing', 20);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Electronics', 1000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Clothing', 50);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Electronics', 1200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'Home', 200);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Electronics', 10);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Clothing', 20);
```

```testcase:002-sample:sample:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Books', 100);
INSERT INTO Discounts (category, discount) VALUES ('Books', 50);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Books', 100);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Books', 50);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Sports', 300);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Sports', 300);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Promo', 250);
INSERT INTO Discounts (category, discount) VALUES ('Promo', 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Promo', 250);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Promo', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Luxury', 5000);
INSERT INTO Discounts (category, discount) VALUES ('Luxury', 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Luxury', 5000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Luxury', 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (10, 'Toys', 80);
INSERT INTO Discounts (category, discount) VALUES ('Toys', 15);
INSERT INTO Discounts (category, discount) VALUES ('Automotive', 25);
INSERT INTO Discounts (category, discount) VALUES ('Garden', 30);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (10, 'Toys', 80);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Toys', 15);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Automotive', 25);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Garden', 30);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Food', 10);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Food', 20);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Food', 30);
INSERT INTO Discounts (category, discount) VALUES ('Food', 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Food', 10);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Food', 20);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Food', 30);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Food', 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'CatA', 500);
INSERT INTO Products (product_id, category, price) VALUES (2, 'CatB', 250);
INSERT INTO Discounts (category, discount) VALUES ('CatA', 50);
INSERT INTO Discounts (category, discount) VALUES ('CatB', 20);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'CatA', 500);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'CatB', 250);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('CatA', 50);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('CatB', 20);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (999999, 'Tech', 100000);
INSERT INTO Discounts (category, discount) VALUES ('Tech', 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (999999, 'Tech', 100000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Tech', 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Cat1', 100);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Cat2', 200);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Cat3', 300);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Cat1', 100);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Cat2', 200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Cat3', 300);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'C1', 100);
INSERT INTO Discounts (category, discount) VALUES ('C1', 10);
INSERT INTO Products (product_id, category, price) VALUES (2, 'C2', 200);
INSERT INTO Discounts (category, discount) VALUES ('C2', 20);
INSERT INTO Products (product_id, category, price) VALUES (3, 'C3', 300);
INSERT INTO Discounts (category, discount) VALUES ('C3', 30);
INSERT INTO Products (product_id, category, price) VALUES (4, 'C4', 400);
INSERT INTO Discounts (category, discount) VALUES ('C4', 40);
INSERT INTO Products (product_id, category, price) VALUES (5, 'C5', 500);
INSERT INTO Discounts (category, discount) VALUES ('C5', 50);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'C1', 100);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C1', 10);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'C2', 200);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C2', 20);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'C3', 300);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C3', 30);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'C4', 400);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C4', 40);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'C5', 500);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C5', 50);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (50, 'Stationery', 40);
INSERT INTO Products (product_id, category, price) VALUES (10, 'Stationery', 80);
INSERT INTO Discounts (category, discount) VALUES ('Stationery', 25);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (50, 'Stationery', 40);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (10, 'Stationery', 80);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Stationery', 25);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Gold', 10000);
INSERT INTO Discounts (category, discount) VALUES ('Gold', 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Gold', 10000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Gold', 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (100, 'Silver', 5000);
INSERT INTO Discounts (category, discount) VALUES ('Silver', 10);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (100, 'Silver', 5000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Silver', 10);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Group1', 50);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Group2', 100);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Group0', 150);
INSERT INTO Products (product_id, category, price) VALUES (4, 'Group1', 200);
INSERT INTO Products (product_id, category, price) VALUES (5, 'Group2', 250);
INSERT INTO Products (product_id, category, price) VALUES (6, 'Group0', 300);
INSERT INTO Products (product_id, category, price) VALUES (7, 'Group1', 350);
INSERT INTO Products (product_id, category, price) VALUES (8, 'Group2', 400);
INSERT INTO Discounts (category, discount) VALUES ('Group1', 20);
INSERT INTO Discounts (category, discount) VALUES ('Group2', 40);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Group1', 50);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Group2', 100);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Group0', 150);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'Group1', 200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'Group2', 250);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (6, 'Group0', 300);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (7, 'Group1', 350);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (8, 'Group2', 400);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Group1', 20);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Group2', 40);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Freebie', 0);
INSERT INTO Discounts (category, discount) VALUES ('Freebie', 50);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Freebie', 0);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Freebie', 50);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'A', 150);
INSERT INTO Products (product_id, category, price) VALUES (2, 'B', 250);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'A', 150);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'B', 250);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Type1', 100);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Type0', 200);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Type1', 300);
INSERT INTO Products (product_id, category, price) VALUES (4, 'Type0', 400);
INSERT INTO Products (product_id, category, price) VALUES (5, 'Type1', 500);
INSERT INTO Products (product_id, category, price) VALUES (6, 'Type0', 600);
INSERT INTO Products (product_id, category, price) VALUES (7, 'Type1', 700);
INSERT INTO Products (product_id, category, price) VALUES (8, 'Type0', 800);
INSERT INTO Products (product_id, category, price) VALUES (9, 'Type1', 900);
INSERT INTO Products (product_id, category, price) VALUES (10, 'Type0', 1000);
INSERT INTO Discounts (category, discount) VALUES ('Type0', 10);
INSERT INTO Discounts (category, discount) VALUES ('Type1', 30);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Type1', 100);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Type0', 200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Type1', 300);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'Type0', 400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'Type1', 500);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (6, 'Type0', 600);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (7, 'Type1', 700);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (8, 'Type0', 800);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (9, 'Type1', 900);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (10, 'Type0', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Type0', 10);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Type1', 30);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Clearance', 1000);
INSERT INTO Discounts (category, discount) VALUES ('Clearance', 90);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Clearance', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Clearance', 90);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Home Decor', 400);
INSERT INTO Discounts (category, discount) VALUES ('Home Decor', 15);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Home Decor', 400);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Home Decor', 15);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'TierA', 1000);
INSERT INTO Products (product_id, category, price) VALUES (2, 'TierB', 1000);
INSERT INTO Products (product_id, category, price) VALUES (3, 'TierC', 1000);
INSERT INTO Discounts (category, discount) VALUES ('TierA', 10);
INSERT INTO Discounts (category, discount) VALUES ('TierB', 20);
INSERT INTO Discounts (category, discount) VALUES ('TierC', 30);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'TierA', 1000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'TierB', 1000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'TierC', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('TierA', 10);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('TierB', 20);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('TierC', 30);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'C1', 1000);
INSERT INTO Discounts (category, discount) VALUES ('C1', 5);
INSERT INTO Products (product_id, category, price) VALUES (2, 'C2', 1000);
INSERT INTO Discounts (category, discount) VALUES ('C2', 10);
INSERT INTO Products (product_id, category, price) VALUES (3, 'C3', 1000);
INSERT INTO Discounts (category, discount) VALUES ('C3', 15);
INSERT INTO Products (product_id, category, price) VALUES (4, 'C4', 1000);
INSERT INTO Discounts (category, discount) VALUES ('C4', 20);
INSERT INTO Products (product_id, category, price) VALUES (5, 'C5', 1000);
INSERT INTO Discounts (category, discount) VALUES ('C5', 25);
INSERT INTO Products (product_id, category, price) VALUES (6, 'C6', 1000);
INSERT INTO Discounts (category, discount) VALUES ('C6', 30);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'C1', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C1', 5);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'C2', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C2', 10);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'C3', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C3', 15);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'C4', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C4', 20);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'C5', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C5', 25);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (6, 'C6', 1000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('C6', 30);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Cat1', 100);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Cat2', 200);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Cat3', 300);
INSERT INTO Products (product_id, category, price) VALUES (4, 'Cat0', 400);
INSERT INTO Products (product_id, category, price) VALUES (5, 'Cat1', 500);
INSERT INTO Products (product_id, category, price) VALUES (6, 'Cat2', 600);
INSERT INTO Products (product_id, category, price) VALUES (7, 'Cat3', 700);
INSERT INTO Products (product_id, category, price) VALUES (8, 'Cat0', 800);
INSERT INTO Products (product_id, category, price) VALUES (9, 'Cat1', 900);
INSERT INTO Products (product_id, category, price) VALUES (10, 'Cat2', 1000);
INSERT INTO Products (product_id, category, price) VALUES (11, 'Cat3', 1100);
INSERT INTO Products (product_id, category, price) VALUES (12, 'Cat0', 1200);
INSERT INTO Products (product_id, category, price) VALUES (13, 'Cat1', 1300);
INSERT INTO Products (product_id, category, price) VALUES (14, 'Cat2', 1400);
INSERT INTO Products (product_id, category, price) VALUES (15, 'Cat3', 1500);
INSERT INTO Discounts (category, discount) VALUES ('Cat1', 10);
INSERT INTO Discounts (category, discount) VALUES ('Cat2', 20);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Cat1', 100);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Cat2', 200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Cat3', 300);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'Cat0', 400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'Cat1', 500);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (6, 'Cat2', 600);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (7, 'Cat3', 700);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (8, 'Cat0', 800);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (9, 'Cat1', 900);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (10, 'Cat2', 1000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (11, 'Cat3', 1100);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (12, 'Cat0', 1200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (13, 'Cat1', 1300);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (14, 'Cat2', 1400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (15, 'Cat3', 1500);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Cat1', 10);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Cat2', 20);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, category, price) VALUES (1, 'Cat1', 200);
INSERT INTO Products (product_id, category, price) VALUES (2, 'Cat2', 400);
INSERT INTO Products (product_id, category, price) VALUES (3, 'Cat3', 600);
INSERT INTO Products (product_id, category, price) VALUES (4, 'Cat4', 800);
INSERT INTO Products (product_id, category, price) VALUES (5, 'Cat0', 1000);
INSERT INTO Products (product_id, category, price) VALUES (6, 'Cat1', 1200);
INSERT INTO Products (product_id, category, price) VALUES (7, 'Cat2', 1400);
INSERT INTO Products (product_id, category, price) VALUES (8, 'Cat3', 1600);
INSERT INTO Products (product_id, category, price) VALUES (9, 'Cat4', 1800);
INSERT INTO Products (product_id, category, price) VALUES (10, 'Cat0', 2000);
INSERT INTO Products (product_id, category, price) VALUES (11, 'Cat1', 2200);
INSERT INTO Products (product_id, category, price) VALUES (12, 'Cat2', 2400);
INSERT INTO Products (product_id, category, price) VALUES (13, 'Cat3', 2600);
INSERT INTO Products (product_id, category, price) VALUES (14, 'Cat4', 2800);
INSERT INTO Products (product_id, category, price) VALUES (15, 'Cat0', 3000);
INSERT INTO Products (product_id, category, price) VALUES (16, 'Cat1', 3200);
INSERT INTO Products (product_id, category, price) VALUES (17, 'Cat2', 3400);
INSERT INTO Products (product_id, category, price) VALUES (18, 'Cat3', 3600);
INSERT INTO Products (product_id, category, price) VALUES (19, 'Cat4', 3800);
INSERT INTO Products (product_id, category, price) VALUES (20, 'Cat0', 4000);
INSERT INTO Discounts (category, discount) VALUES ('Cat0', 5);
INSERT INTO Discounts (category, discount) VALUES ('Cat1', 15);
INSERT INTO Discounts (category, discount) VALUES ('Cat2', 25);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (1, 'Cat1', 200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (2, 'Cat2', 400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (3, 'Cat3', 600);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (4, 'Cat4', 800);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (5, 'Cat0', 1000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (6, 'Cat1', 1200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (7, 'Cat2', 1400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (8, 'Cat3', 1600);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (9, 'Cat4', 1800);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (10, 'Cat0', 2000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (11, 'Cat1', 2200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (12, 'Cat2', 2400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (13, 'Cat3', 2600);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (14, 'Cat4', 2800);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (15, 'Cat0', 3000);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (16, 'Cat1', 3200);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (17, 'Cat2', 3400);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (18, 'Cat3', 3600);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (19, 'Cat4', 3800);
INSERT INTO [Products] ([product_id], [category], [price]) VALUES (20, 'Cat0', 4000);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Cat0', 5);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Cat1', 15);
INSERT INTO [Discounts] ([category], [discount]) VALUES ('Cat2', 25);
```
