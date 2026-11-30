---
title: "Tìm các cửa hàng mất cân đối tồn kho"
slug: "tim-cac-cua-hang-mat-can-doi-ton-kho"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `stores`

| Column Name | Type |
| :--- | :--- |
| store_id | int |
| store_name | varchar |
| location | varchar |

`store_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã cửa hàng, tên cửa hàng và địa điểm.

Bảng: `inventory`

| Column Name | Type |
| :--- | :--- |
| inventory_id | int |
| store_id | int |
| product_name | varchar |
| quantity | int |
| price | decimal |

`inventory_id` là khóa chính của bảng này.  
Mỗi dòng lưu thông tin về lượng tồn kho `quantity` và đơn giá `price` của một sản phẩm tại một cửa hàng cụ thể.

Viết một giải pháp SQL để tìm các cửa hàng bị **mất cân đối tồn kho (inventory imbalance)** - tức là các cửa hàng có sản phẩm đắt nhất lại có số lượng tồn kho thấp hơn sản phẩm rẻ nhất:
- Với mỗi cửa hàng, xác định sản phẩm có đơn giá cao nhất `most_expensive` và số lượng của nó.
- Xác định sản phẩm có đơn giá thấp nhất `cheapest` và số lượng của nó.
- Cửa hàng bị mất cân đối nếu số lượng sản phẩm đắt nhất **nhỏ hơn** số lượng sản phẩm rẻ nhất (`most_expensive_quantity < cheapest_quantity`).
- Tính tỷ lệ mất cân đối `imbalance_ratio = (cheapest_quantity / most_expensive_quantity)`, làm tròn đến `2` chữ số thập phân.
- Chỉ xét các cửa hàng có **ít nhất 3 sản phẩm khác nhau**.

Trả về bảng kết quả gồm `store_id`, `store_name`, `most_expensive_product`, `cheapest_product`, `imbalance_ratio` sắp xếp theo `imbalance_ratio` giảm dần, sau đó theo `store_name` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ranked AS (
    SELECT 
        i.*,
        s.store_name,
        ROW_NUMBER() OVER (PARTITION BY i.store_id ORDER BY i.price DESC, i.inventory_id ASC) AS rank_desc,
        ROW_NUMBER() OVER (PARTITION BY i.store_id ORDER BY i.price ASC, i.inventory_id ASC) AS rank_asc,
        COUNT(*) OVER (PARTITION BY i.store_id) AS prod_count
    FROM inventory i
    JOIN stores s ON i.store_id = s.store_id
),
expensive AS (
    SELECT store_id, store_name, product_name AS most_expensive_product, quantity AS max_p_qty
    FROM ranked WHERE rank_desc = 1 AND prod_count >= 3
),
cheap AS (
    SELECT store_id, product_name AS cheapest_product, quantity AS min_p_qty
    FROM ranked WHERE rank_asc = 1 AND prod_count >= 3
)
SELECT 
    e.store_id,
    e.store_name,
    e.most_expensive_product,
    c.cheapest_product,
    ROUND(c.min_p_qty / e.max_p_qty, 2) AS imbalance_ratio
FROM expensive e
JOIN cheap c ON e.store_id = c.store_id
WHERE e.max_p_qty < c.min_p_qty
ORDER BY imbalance_ratio DESC, e.store_name ASC;
```

```sql:solution:mssql
WITH ranked AS (
    SELECT 
        i.inventory_id,
        i.store_id,
        i.product_name,
        i.quantity,
        i.price,
        s.store_name,
        ROW_NUMBER() OVER (PARTITION BY i.store_id ORDER BY i.price DESC, i.inventory_id ASC) AS rank_desc,
        ROW_NUMBER() OVER (PARTITION BY i.store_id ORDER BY i.price ASC, i.inventory_id ASC) AS rank_asc,
        COUNT(*) OVER (PARTITION BY i.store_id) AS prod_count
    FROM inventory i
    JOIN stores s ON i.store_id = s.store_id
),
expensive AS (
    SELECT store_id, store_name, product_name AS most_expensive_product, quantity AS max_p_qty
    FROM ranked WHERE rank_desc = 1 AND prod_count >= 3
),
cheap AS (
    SELECT store_id, product_name AS cheapest_product, quantity AS min_p_qty
    FROM ranked WHERE rank_asc = 1 AND prod_count >= 3
)
SELECT 
    e.store_id,
    e.store_name,
    e.most_expensive_product,
    c.cheapest_product,
    ROUND(CAST(c.min_p_qty AS FLOAT) / e.max_p_qty, 2) AS imbalance_ratio
FROM expensive e
JOIN cheap c ON e.store_id = c.store_id
WHERE e.max_p_qty < c.min_p_qty
ORDER BY imbalance_ratio DESC, e.store_name ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS stores (
    store_id INT,
    store_name VARCHAR(255),
    location VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS inventory (
    inventory_id INT,
    store_id INT,
    product_name VARCHAR(255),
    quantity INT,
    price DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'stores')
CREATE TABLE [stores] (
    [store_id] INT,
    [store_name] VARCHAR(255),
    [location] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'inventory')
CREATE TABLE [inventory] (
    [inventory_id] INT,
    [store_id] INT,
    [product_name] VARCHAR(255),
    [quantity] INT,
    [price] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (1, 'Downtown Tech', 'New York');
INSERT INTO stores (store_id, store_name, location) VALUES (2, 'Suburb Mall', 'Chicago');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (1, 1, 'Laptop', 5, 999.99);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (2, 1, 'Mouse', 50, 19.99);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (3, 1, 'Keyboard', 20, 49.99);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (4, 2, 'Phone', 30, 699.99);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (5, 2, 'Cable', 10, 9.99);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (6, 2, 'Case', 15, 14.99);
```

```testcase:001-sample:sample:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (1, 'Downtown Tech', 'New York');
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (2, 'Suburb Mall', 'Chicago');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (1, 1, 'Laptop', 5, 999.99);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (2, 1, 'Mouse', 50, 19.99);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (3, 1, 'Keyboard', 20, 49.99);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (4, 2, 'Phone', 30, 699.99);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (5, 2, 'Cable', 10, 9.99);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (6, 2, 'Case', 15, 14.99);
```

```testcase:002-sample:sample:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (3, 'ElectroHub', 'Seattle');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (10, 3, 'Monitor', 2, 300.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (11, 3, 'Pad', 100, 5.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (12, 3, 'Webcam', 10, 50.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (3, 'ElectroHub', 'Seattle');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (10, 3, 'Monitor', 2, 300.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (11, 3, 'Pad', 100, 5.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (12, 3, 'Webcam', 10, 50.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (40, 'Store 4', 'City 4');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (41, 40, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (42, 40, 'Product Cheap', 18, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (43, 40, 'Product Medium', 15, 100.00);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (40, 'Store 4', 'City 4');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (41, 40, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (42, 40, 'Product Cheap', 18, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (43, 40, 'Product Medium', 15, 100.00);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (50, 'Store 5', 'City 5');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (51, 50, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (52, 50, 'Product Cheap', 20, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (53, 50, 'Product Medium', 15, 100.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (50, 'Store 5', 'City 5');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (51, 50, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (52, 50, 'Product Cheap', 20, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (53, 50, 'Product Medium', 15, 100.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (60, 'Store 6', 'City 6');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (61, 60, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (62, 60, 'Product Cheap', 22, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (63, 60, 'Product Medium', 15, 100.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (60, 'Store 6', 'City 6');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (61, 60, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (62, 60, 'Product Cheap', 22, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (63, 60, 'Product Medium', 15, 100.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (70, 'Store 7', 'City 7');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (71, 70, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (72, 70, 'Product Cheap', 24, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (73, 70, 'Product Medium', 15, 100.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (70, 'Store 7', 'City 7');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (71, 70, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (72, 70, 'Product Cheap', 24, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (73, 70, 'Product Medium', 15, 100.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (80, 'Store 8', 'City 8');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (81, 80, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (82, 80, 'Product Cheap', 26, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (83, 80, 'Product Medium', 15, 100.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (80, 'Store 8', 'City 8');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (81, 80, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (82, 80, 'Product Cheap', 26, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (83, 80, 'Product Medium', 15, 100.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (90, 'Store 9', 'City 9');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (91, 90, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (92, 90, 'Product Cheap', 28, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (93, 90, 'Product Medium', 15, 100.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (90, 'Store 9', 'City 9');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (91, 90, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (92, 90, 'Product Cheap', 28, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (93, 90, 'Product Medium', 15, 100.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (100, 'Store 10', 'City 10');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (101, 100, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (102, 100, 'Product Cheap', 30, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (103, 100, 'Product Medium', 15, 100.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (100, 'Store 10', 'City 10');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (101, 100, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (102, 100, 'Product Cheap', 30, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (103, 100, 'Product Medium', 15, 100.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (110, 'Store 11', 'City 11');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (111, 110, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (112, 110, 'Product Cheap', 32, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (113, 110, 'Product Medium', 15, 100.00);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (110, 'Store 11', 'City 11');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (111, 110, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (112, 110, 'Product Cheap', 32, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (113, 110, 'Product Medium', 15, 100.00);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (120, 'Store 12', 'City 12');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (121, 120, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (122, 120, 'Product Cheap', 34, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (123, 120, 'Product Medium', 15, 100.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (120, 'Store 12', 'City 12');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (121, 120, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (122, 120, 'Product Cheap', 34, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (123, 120, 'Product Medium', 15, 100.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (130, 'Store 13', 'City 13');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (131, 130, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (132, 130, 'Product Cheap', 36, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (133, 130, 'Product Medium', 15, 100.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (130, 'Store 13', 'City 13');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (131, 130, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (132, 130, 'Product Cheap', 36, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (133, 130, 'Product Medium', 15, 100.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (140, 'Store 14', 'City 14');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (141, 140, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (142, 140, 'Product Cheap', 38, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (143, 140, 'Product Medium', 15, 100.00);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (140, 'Store 14', 'City 14');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (141, 140, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (142, 140, 'Product Cheap', 38, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (143, 140, 'Product Medium', 15, 100.00);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (150, 'Store 15', 'City 15');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (151, 150, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (152, 150, 'Product Cheap', 40, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (153, 150, 'Product Medium', 15, 100.00);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (150, 'Store 15', 'City 15');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (151, 150, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (152, 150, 'Product Cheap', 40, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (153, 150, 'Product Medium', 15, 100.00);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (160, 'Store 16', 'City 16');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (161, 160, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (162, 160, 'Product Cheap', 42, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (163, 160, 'Product Medium', 15, 100.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (160, 'Store 16', 'City 16');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (161, 160, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (162, 160, 'Product Cheap', 42, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (163, 160, 'Product Medium', 15, 100.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (170, 'Store 17', 'City 17');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (171, 170, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (172, 170, 'Product Cheap', 44, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (173, 170, 'Product Medium', 15, 100.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (170, 'Store 17', 'City 17');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (171, 170, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (172, 170, 'Product Cheap', 44, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (173, 170, 'Product Medium', 15, 100.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (180, 'Store 18', 'City 18');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (181, 180, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (182, 180, 'Product Cheap', 46, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (183, 180, 'Product Medium', 15, 100.00);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (180, 'Store 18', 'City 18');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (181, 180, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (182, 180, 'Product Cheap', 46, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (183, 180, 'Product Medium', 15, 100.00);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (190, 'Store 19', 'City 19');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (191, 190, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (192, 190, 'Product Cheap', 48, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (193, 190, 'Product Medium', 15, 100.00);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (190, 'Store 19', 'City 19');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (191, 190, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (192, 190, 'Product Cheap', 48, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (193, 190, 'Product Medium', 15, 100.00);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (200, 'Store 20', 'City 20');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (201, 200, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (202, 200, 'Product Cheap', 50, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (203, 200, 'Product Medium', 15, 100.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (200, 'Store 20', 'City 20');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (201, 200, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (202, 200, 'Product Cheap', 50, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (203, 200, 'Product Medium', 15, 100.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (210, 'Store 21', 'City 21');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (211, 210, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (212, 210, 'Product Cheap', 52, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (213, 210, 'Product Medium', 15, 100.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (210, 'Store 21', 'City 21');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (211, 210, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (212, 210, 'Product Cheap', 52, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (213, 210, 'Product Medium', 15, 100.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (220, 'Store 22', 'City 22');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (221, 220, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (222, 220, 'Product Cheap', 54, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (223, 220, 'Product Medium', 15, 100.00);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (220, 'Store 22', 'City 22');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (221, 220, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (222, 220, 'Product Cheap', 54, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (223, 220, 'Product Medium', 15, 100.00);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (230, 'Store 23', 'City 23');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (231, 230, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (232, 230, 'Product Cheap', 56, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (233, 230, 'Product Medium', 15, 100.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (230, 'Store 23', 'City 23');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (231, 230, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (232, 230, 'Product Cheap', 56, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (233, 230, 'Product Medium', 15, 100.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (240, 'Store 24', 'City 24');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (241, 240, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (242, 240, 'Product Cheap', 58, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (243, 240, 'Product Medium', 15, 100.00);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (240, 'Store 24', 'City 24');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (241, 240, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (242, 240, 'Product Cheap', 58, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (243, 240, 'Product Medium', 15, 100.00);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO stores (store_id, store_name, location) VALUES (250, 'Store 25', 'City 25');
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (251, 250, 'Product Expensive', 4, 1500.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (252, 250, 'Product Cheap', 60, 10.00);
INSERT INTO inventory (inventory_id, store_id, product_name, quantity, price) VALUES (253, 250, 'Product Medium', 15, 100.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [stores] ([store_id], [store_name], [location]) VALUES (250, 'Store 25', 'City 25');
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (251, 250, 'Product Expensive', 4, 1500.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (252, 250, 'Product Cheap', 60, 10.00);
INSERT INTO [inventory] ([inventory_id], [store_id], [product_name], [quantity], [price]) VALUES (253, 250, 'Product Medium', 15, 100.00);
```
