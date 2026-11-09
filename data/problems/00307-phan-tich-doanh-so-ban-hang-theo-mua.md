---
title: "Phân tích doanh số bán hàng theo mùa"
slug: "phan-tich-doanh-so-ban-hang-theo-mua"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE FUNCTION", "GROUP BY", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| category | varchar |

`product_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sản phẩm, tên sản phẩm và danh mục `category`.

Bảng: `sales`

| Column Name | Type |
| :--- | :--- |
| sale_id | int |
| product_id | int |
| sale_date | date |
| quantity | int |
| price | decimal |

`sale_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một giao dịch bán hàng, bao gồm ngày bán `sale_date`, số lượng bán `quantity` và đơn giá `price` của sản phẩm.

Các mùa trong năm được định nghĩa dựa vào tháng bán hàng (`MONTH(sale_date)`):
- **Winter (Mùa đông)**: Tháng 12, Tháng 1, Tháng 2
- **Spring (Mùa xuân)**: Tháng 3, Tháng 4, Tháng 5
- **Summer (Mùa hè)**: Tháng 6, Tháng 7, Tháng 8
- **Fall (Mùa thu)**: Tháng 9, Tháng 10, Tháng 11

Viết một giải pháp SQL để tìm danh mục sản phẩm bán chạy nhất trong **từng mùa**:
1. Tính tổng số lượng bán (`total_quantity`) và tổng doanh thu (`total_revenue = quantity * price`) cho từng danh mục trong từng mùa.
2. Danh mục bán chạy nhất của mỗi mùa là danh mục có **tổng số lượng bán cao nhất**. Nếu có nhiều danh mục hòa nhau về số lượng, chọn danh mục có **tổng doanh thu cao hơn**. (Nếu vẫn hòa, giữ lại tất cả các danh mục hòa).

Trả về bảng kết quả gồm các cột `season`, `category`, `total_quantity`, `total_revenue` được sắp xếp theo `season` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `products`:

| product_id | product_name | category |
| :--- | :--- | :--- |
| 1 | Thermal Jacket | Apparel |
| 2 | Sun Hat | Apparel |
| 3 | Ice Cream Maker | Appliances |
| 4 | Space Heater | Appliances |

Bảng `sales`:

| sale_id | product_id | sale_date | quantity | price |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 2023-01-15 | 10 | 50.00 |
| 2 | 4 | 2023-02-10 | 15 | 40.00 |
| 3 | 2 | 2023-06-20 | 25 | 20.00 |
| 4 | 3 | 2023-07-05 | 20 | 100.00 |

#### Kết quả đầu ra (Output):

| season | category | total_quantity | total_revenue |
| :--- | :--- | :--- | :--- |
| Summer | Apparel | 25 | 500.00 |
| Winter | Appliances | 15 | 600.00 |

#### Giải thích:

- Vào mùa đông (Tháng 1 & Tháng 2):
  - `Apparel`: bán được 10 cái (sản phẩm 1) với doanh thu 500.00.
  - `Appliances`: bán được 15 cái (sản phẩm 4) với doanh thu 600.00.
  - Danh mục hàng đầu mùa đông là `Appliances` với 15 sản phẩm.
- Vào mùa hè (Tháng 6 & Tháng 7):
  - `Apparel`: bán được 25 cái (sản phẩm 2) với doanh thu 500.00.
  - `Appliances`: bán được 20 cái (sản phẩm 3) với doanh thu 2000.00.
  - Danh mục hàng đầu mùa hè là `Apparel` với 25 sản phẩm.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH SeasonalSales AS (
    SELECT
        CASE
            WHEN MONTH(s.sale_date) IN (12, 1, 2) THEN 'Winter'
            WHEN MONTH(s.sale_date) IN (3, 4, 5) THEN 'Spring'
            WHEN MONTH(s.sale_date) IN (6, 7, 8) THEN 'Summer'
            WHEN MONTH(s.sale_date) IN (9, 10, 11) THEN 'Fall'
        END AS season,
        p.category,
        SUM(s.quantity) AS total_quantity,
        SUM(s.quantity * s.price) AS total_revenue
    FROM sales s
    JOIN products p ON s.product_id = p.product_id
    GROUP BY 1, 2
),
TopCategoryPerSeason AS (
    SELECT
        season,
        category,
        total_quantity,
        total_revenue,
        RANK() OVER (
            PARTITION BY season
            ORDER BY total_quantity DESC, total_revenue DESC
        ) AS rk
    FROM SeasonalSales
)
SELECT season, category, total_quantity, total_revenue
FROM TopCategoryPerSeason
WHERE rk = 1
ORDER BY season ASC;
```

```sql:solution:mssql
WITH SeasonalSales AS (
    SELECT
        CASE
            WHEN MONTH(s.[sale_date]) IN (12, 1, 2) THEN 'Winter'
            WHEN MONTH(s.[sale_date]) IN (3, 4, 5) THEN 'Spring'
            WHEN MONTH(s.[sale_date]) IN (6, 7, 8) THEN 'Summer'
            WHEN MONTH(s.[sale_date]) IN (9, 10, 11) THEN 'Fall'
        END AS season,
        p.[category],
        SUM(s.[quantity]) AS total_quantity,
        SUM(s.[quantity] * s.[price]) AS total_revenue
    FROM [sales] s
    JOIN [products] p ON s.[product_id] = p.[product_id]
    GROUP BY
        CASE
            WHEN MONTH(s.[sale_date]) IN (12, 1, 2) THEN 'Winter'
            WHEN MONTH(s.[sale_date]) IN (3, 4, 5) THEN 'Spring'
            WHEN MONTH(s.[sale_date]) IN (6, 7, 8) THEN 'Summer'
            WHEN MONTH(s.[sale_date]) IN (9, 10, 11) THEN 'Fall'
        END,
        p.[category]
),
TopCategoryPerSeason AS (
    SELECT
        season,
        category,
        total_quantity,
        total_revenue,
        RANK() OVER (
            PARTITION BY season
            ORDER BY total_quantity DESC, total_revenue DESC
        ) AS rk
    FROM SeasonalSales
)
SELECT season, category, total_quantity, total_revenue
FROM TopCategoryPerSeason
WHERE rk = 1
ORDER BY season ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS products (
    product_id INT,
    product_name VARCHAR(255),
    category VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS sales (
    sale_id INT,
    product_id INT,
    sale_date DATE,
    quantity INT,
    price DECIMAL(10, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'products')
CREATE TABLE [products] (
    [product_id] INT,
    [product_name] VARCHAR(255),
    [category] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'sales')
CREATE TABLE [sales] (
    [sale_id] INT,
    [product_id] INT,
    [sale_date] DATE,
    [quantity] INT,
    [price] DECIMAL(10, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Thermal Jacket', 'Apparel');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Sun Hat', 'Apparel');
INSERT INTO products (product_id, product_name, category) VALUES (3, 'Ice Cream Maker', 'Appliances');
INSERT INTO products (product_id, product_name, category) VALUES (4, 'Space Heater', 'Appliances');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-01-15', 10, 50.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 4, '2023-02-10', 15, 40.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (3, 2, '2023-06-20', 25, 20.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (4, 3, '2023-07-05', 20, 100.00);
```

```testcase:001-sample:sample:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Thermal Jacket', 'Apparel');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Sun Hat', 'Apparel');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (3, 'Ice Cream Maker', 'Appliances');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (4, 'Space Heater', 'Appliances');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-01-15', 10, 50.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 4, '2023-02-10', 15, 40.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (3, 2, '2023-06-20', 25, 20.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (4, 3, '2023-07-05', 20, 100.00);
```

```testcase:002-sample:sample:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Winter Coat', 'Clothing');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Spring Flowers', 'Garden');
INSERT INTO products (product_id, product_name, category) VALUES (3, 'Summer Shorts', 'Clothing');
INSERT INTO products (product_id, product_name, category) VALUES (4, 'Autumn Leaves Bag', 'Garden');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-12-15', 30, 100.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-04-10', 50, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (3, 3, '2023-07-01', 40, 25.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (4, 4, '2023-10-05', 20, 15.00);
```

```testcase:002-sample:sample:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Winter Coat', 'Clothing');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Spring Flowers', 'Garden');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (3, 'Summer Shorts', 'Clothing');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (4, 'Autumn Leaves Bag', 'Garden');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-12-15', 30, 100.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-04-10', 50, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (3, 3, '2023-07-01', 40, 25.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (4, 4, '2023-10-05', 20, 15.00);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Snowboard', 'Sports');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-01-01', 5, 200.00);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Snowboard', 'Sports');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-01-01', 5, 200.00);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Seeds', 'Garden');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-03-15', 10, 5.00);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Seeds', 'Garden');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-03-15', 10, 5.00);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Swimsuit', 'Apparel');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-08-30', 8, 30.00);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Swimsuit', 'Apparel');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-08-30', 8, 30.00);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Rake', 'Tools');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-11-20', 12, 15.00);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Rake', 'Tools');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-11-20', 12, 15.00);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Book', 'Media');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Vinyl', 'Music');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-01-10', 10, 15.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-01-12', 10, 25.00);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Book', 'Media');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Vinyl', 'Music');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-01-10', 10, 15.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-01-12', 10, 25.00);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'P1', 'CatA');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'P2', 'CatB');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-06-10', 10, 20.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-06-15', 10, 20.00);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'P1', 'CatA');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'P2', 'CatB');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-06-10', 10, 20.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-06-15', 10, 20.00);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Jeans', 'Clothing');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Shirt', 'Clothing');
INSERT INTO products (product_id, product_name, category) VALUES (3, 'Apple', 'Food');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-04-01', 10, 40.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-04-02', 15, 20.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (3, 3, '2023-04-03', 20, 2.00);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Jeans', 'Clothing');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Shirt', 'Clothing');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (3, 'Apple', 'Food');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-04-01', 10, 40.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-04-02', 15, 20.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (3, 3, '2023-04-03', 20, 2.00);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Leap Item', 'Special');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2024-02-29', 5, 100.00);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Leap Item', 'Special');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2024-02-29', 5, 100.00);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Christmas Tree', 'Holiday');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-12-01', 50, 60.00);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Christmas Tree', 'Holiday');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-12-01', 50, 60.00);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Fan', 'Cooling');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2022-07-01', 10, 50.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 1, '2023-07-01', 15, 50.00);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Fan', 'Cooling');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2022-07-01', 10, 50.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 1, '2023-07-01', 15, 50.00);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Free Sample', 'Promo');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Actual Product', 'Retail');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-05-01', 0, 0.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-05-02', 5, 10.00);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Free Sample', 'Promo');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Actual Product', 'Retail');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-05-01', 0, 0.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-05-02', 5, 10.00);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Gasoline', 'Energy');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-09-15', 100, 3.45);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Gasoline', 'Energy');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-09-15', 100, 3.45);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Unsold', 'Deadstock');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Sold', 'Active');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 2, '2023-01-10', 5, 10.00);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Unsold', 'Deadstock');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Sold', 'Active');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 2, '2023-01-10', 5, 10.00);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'P_Spring', 'S_Cat');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'P_Fall', 'F_Cat');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-03-20', 30, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-11-10', 40, 10.00);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'P_Spring', 'S_Cat');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'P_Fall', 'F_Cat');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-03-20', 30, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-11-10', 40, 10.00);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (99999, 'Big P', 'Mega');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (88888, 99999, '2023-08-15', 1000, 50.00);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (99999, 'Big P', 'Mega');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (88888, 99999, '2023-08-15', 1000, 50.00);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Winter End', 'CatW');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Spring Start', 'CatS');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-02-28', 10, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-03-01', 10, 10.00);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Winter End', 'CatW');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Spring Start', 'CatS');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-02-28', 10, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-03-01', 10, 10.00);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Spring End', 'CatSp');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Summer Start', 'CatSu');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-05-31', 10, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-06-01', 10, 10.00);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Spring End', 'CatSp');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Summer Start', 'CatSu');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-05-31', 10, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-06-01', 10, 10.00);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Summer End', 'CatSu');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Fall Start', 'CatFa');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-08-31', 10, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-09-01', 10, 10.00);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Summer End', 'CatSu');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Fall Start', 'CatFa');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-08-31', 10, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-09-01', 10, 10.00);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'Fall End', 'CatFa');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'Winter Start', 'CatWi');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-11-30', 10, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-12-01', 10, 10.00);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'Fall End', 'CatFa');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'Winter Start', 'CatWi');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-11-30', 10, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-12-01', 10, 10.00);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'A1', 'Alpha');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'B1', 'Beta');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-01-05', 20, 10.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-01-15', 25, 8.00);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'A1', 'Alpha');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'B1', 'Beta');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-01-05', 20, 10.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-01-15', 25, 8.00);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'No Sale', 'None');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'No Sale', 'None');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, category) VALUES (1, 'P1', 'Electronics');
INSERT INTO products (product_id, product_name, category) VALUES (2, 'P2', 'Apparel');
INSERT INTO products (product_id, product_name, category) VALUES (3, 'P3', 'Groceries');
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (1, 1, '2023-01-10', 10, 100.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (2, 2, '2023-02-15', 30, 20.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (3, 3, '2023-04-10', 50, 5.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (4, 1, '2023-05-15', 20, 100.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (5, 2, '2023-07-20', 40, 25.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (6, 3, '2023-08-05', 40, 6.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (7, 1, '2023-10-12', 35, 120.00);
INSERT INTO sales (sale_id, product_id, sale_date, quantity, price) VALUES (8, 2, '2023-11-25', 15, 30.00);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (1, 'P1', 'Electronics');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (2, 'P2', 'Apparel');
INSERT INTO [products] ([product_id], [product_name], [category]) VALUES (3, 'P3', 'Groceries');
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (1, 1, '2023-01-10', 10, 100.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (2, 2, '2023-02-15', 30, 20.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (3, 3, '2023-04-10', 50, 5.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (4, 1, '2023-05-15', 20, 100.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (5, 2, '2023-07-20', 40, 25.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (6, 3, '2023-08-05', 40, 6.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (7, 1, '2023-10-12', 35, 120.00);
INSERT INTO [sales] ([sale_id], [product_id], [sale_date], [quantity], [price]) VALUES (8, 2, '2023-11-25', 15, 30.00);
```
