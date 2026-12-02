---
title: "Phân tích thị trường III"
slug: "phan-tich-thi-truong-iii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| seller_id | int |
| join_date | date |
| favorite_brand | varchar |

`seller_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa mã người bán (`seller_id`), ngày tham gia (`join_date`) và thương hiệu yêu thích của họ (`favorite_brand`).

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| order_date | date |
| item_id | int |
| seller_id | int |

`order_id` là khóa chính của bảng này.  
`item_id` là khóa ngoại tham chiếu đến bảng `Items`.  
`seller_id` là khóa ngoại tham chiếu đến bảng `Users`.  
Mỗi dòng chứa thông tin về đơn hàng gồm mã đơn (`order_id`), ngày đặt (`order_date`), mã mặt hàng (`item_id`) và mã người bán (`seller_id`).

Bảng: `Items`

| Column Name | Type |
| :--- | :--- |
| item_id | int |
| item_brand | varchar |

`item_id` là khóa chính của bảng này.  
Mỗi dòng chứa mã mặt hàng (`item_id`) và thương hiệu của mặt hàng đó (`item_brand`).

Viết một giải pháp SQL để tìm **người bán hàng đầu** (top seller) - người đã bán được số lượng mặt hàng **khác nhau** (unique items) nhiều nhất có thương hiệu **khác** với thương hiệu yêu thích của họ.

Nếu có nhiều người bán cùng đạt được số lượng mặt hàng khác nhau nhiều nhất này, hãy trả về tất cả những người đó.

Trả về bảng kết quả gồm `seller_id` và `num_items`, được sắp xếp theo `seller_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| seller_id | join_date | favorite_brand |
| :--- | :--- | :--- |
| 1 | 2019-01-01 | Lenovo |
| 2 | 2019-02-09 | Samsung |
| 3 | 2019-01-19 | LG |

Bảng `Orders`:

| order_id | order_date | item_id | seller_id |
| :--- | :--- | :--- | :--- |
| 1 | 2019-08-01 | 4 | 2 |
| 2 | 2019-08-02 | 2 | 3 |
| 3 | 2019-08-03 | 3 | 3 |
| 4 | 2019-08-04 | 1 | 2 |
| 5 | 2019-08-04 | 4 | 2 |

Bảng `Items`:

| item_id | item_brand |
| :--- | :--- |
| 1 | Samsung |
| 2 | Lenovo |
| 3 | LG |
| 4 | HP |

#### Kết quả đầu ra (Output):

| seller_id | num_items |
| :--- | :--- |
| 2 | 1 |
| 3 | 1 |

#### Giải thích:

- Người bán 2 (thích Samsung) đã bán:
  - Mặt hàng 4 (HP, khác Samsung): bán 2 lần.
  - Mặt hàng 1 (Samsung, trùng thương hiệu yêu thích): không tính.
  -> Số mặt hàng độc nhất khác thương hiệu yêu thích là 1 (mặt hàng 4).
- Người bán 3 (thích LG) đã bán:
  - Mặt hàng 2 (Lenovo, khác LG): tính 1.
  - Mặt hàng 3 (LG, trùng thương hiệu yêu thích): không tính.
  -> Số mặt hàng độc nhất khác thương hiệu yêu thích là 1 (mặt hàng 2).
- Cả người bán 2 và 3 cùng có 1 mặt hàng, nên cả 2 đều nằm trong danh sách trả về, sắp xếp theo `seller_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        o.seller_id,
        COUNT(DISTINCT o.item_id) AS num_items
    FROM Orders o
    JOIN Users u ON o.seller_id = u.seller_id
    JOIN Items i ON o.item_id = i.item_id
    WHERE i.item_brand <> u.favorite_brand
    GROUP BY o.seller_id
)
SELECT seller_id, num_items
FROM T
WHERE num_items = (SELECT MAX(num_items) FROM T)
ORDER BY seller_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        o.[seller_id],
        COUNT(DISTINCT o.[item_id]) AS num_items
    FROM [Orders] o
    JOIN [Users] u ON o.[seller_id] = u.[seller_id]
    JOIN [Items] i ON o.[item_id] = i.[item_id]
    WHERE i.[item_brand] <> u.[favorite_brand]
    GROUP BY o.[seller_id]
)
SELECT [seller_id], num_items
FROM T
WHERE num_items = (SELECT MAX(num_items) FROM T)
ORDER BY [seller_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    seller_id INT,
    join_date DATE,
    favorite_brand VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    order_date DATE,
    item_id INT,
    seller_id INT
);

CREATE TABLE IF NOT EXISTS Items (
    item_id INT,
    item_brand VARCHAR(10)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [seller_id] INT,
    [join_date] DATE,
    [favorite_brand] VARCHAR(10)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [order_date] DATE,
    [item_id] INT,
    [seller_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Items')
CREATE TABLE [Items] (
    [item_id] INT,
    [item_brand] VARCHAR(10)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2019-01-01', 'Lenovo');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2019-02-09', 'Samsung');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2019-01-19', 'LG');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2019-08-01', 4, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2019-08-02', 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2019-08-03', 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2019-08-04', 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2019-08-04', 4, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Lenovo');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2019-02-09', 'Samsung');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-19', 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2019-08-01', 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2019-08-02', 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2019-08-03', 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2019-08-04', 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2019-08-04', 4, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
```

```testcase:002-sample:sample:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2020-01-01', 'Apple');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2020-01-01', 'Sony');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2020-01-02', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2020-01-02', 2, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Apple');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2020-01-01', 'Apple');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2020-01-01', 'Sony');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2020-01-02', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2020-01-02', 2, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Apple');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2021-01-01', 'Nike');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2021-01-01', 'Adidas');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2021-02-01', 2, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Nike');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Puma');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2021-01-01', 'Nike');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2021-01-01', 'Adidas');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2021-02-01', 2, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Nike');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Puma');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2021-01-01', 'A');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2021-01-01', 'B');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2021-02-02', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2021-02-01', 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2021-02-02', 4, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'X');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Y');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'X');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Y');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2021-01-01', 'A');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2021-01-01', 'B');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2021-02-02', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2021-02-01', 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2021-02-02', 4, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'X');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Y');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'X');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Y');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2021-01-01', 'BrandA');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2021-02-01', 10, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2021-02-02', 10, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2021-02-03', 10, 1);
INSERT INTO Items (item_id, item_brand) VALUES (10, 'BrandB');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2021-01-01', 'BrandA');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2021-02-01', 10, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2021-02-02', 10, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2021-02-03', 10, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (10, 'BrandB');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2021-01-01', 'Fav');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2021-01-01', 'Fav');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2021-02-02', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2021-02-03', 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2021-02-01', 1, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Other1');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Other2');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Other3');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2021-01-01', 'Fav');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2021-01-01', 'Fav');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2021-02-02', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2021-02-03', 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2021-02-01', 1, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Other1');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Other2');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Other3');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2021-01-01', 'Apple');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2021-01-01', 'Dell');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Dell');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2021-01-01', 'Apple');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2021-01-01', 'Dell');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Dell');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2021-01-01', 'Sony');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Sony');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2021-01-01', 'Sony');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2021-02-01', 1, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Sony');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-01-01', 'X');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-01-01', 'Y');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2022-01-01', 'Z');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-02-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2022-02-01', 3, 3);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'M');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'N');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'P');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-01-01', 'X');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-01-01', 'Y');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2022-01-01', 'Z');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-02-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2022-02-01', 3, 3);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'M');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'N');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'P');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (999999, '2022-01-01', 'Fav');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-02-01', 888888, 999999);
INSERT INTO Items (item_id, item_brand) VALUES (888888, 'NonFav');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (999999, '2022-01-01', 'Fav');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-02-01', 888888, 999999);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (888888, 'NonFav');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-01-01', 'BrandX');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-01-01', 'BrandX');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2022-01-01', 'BrandX');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (4, '2022-01-01', 'BrandX');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-02-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2022-02-01', 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2022-02-01', 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (11, '2022-02-01', 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (12, '2022-02-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (13, '2022-02-01', 3, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Brand1');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Brand2');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Brand3');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Brand4');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-01-01', 'BrandX');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-01-01', 'BrandX');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2022-01-01', 'BrandX');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (4, '2022-01-01', 'BrandX');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-02-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2022-02-01', 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2022-02-01', 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (11, '2022-02-01', 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (12, '2022-02-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (13, '2022-02-01', 3, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Brand1');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Brand2');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Brand3');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Brand4');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-01-01', 'F1');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-01-01', 'F2');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-02-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2022-02-01', 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2022-02-01', 4, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2022-02-01', 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (6, '2022-02-01', 6, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Other');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Other');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Other');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Other');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Other');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Other');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-01-01', 'F1');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-01-01', 'F2');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-02-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2022-02-01', 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2022-02-01', 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2022-02-01', 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (6, '2022-02-01', 6, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Other');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Other');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Other');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Other');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Other');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Other');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-03-01', 'B1');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-03-01', 'B2');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-04-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-04-02', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2022-04-03', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2022-04-01', 1, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'BX');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'BY');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-03-01', 'B1');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-03-01', 'B2');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-04-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-04-02', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2022-04-03', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2022-04-01', 1, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'BX');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'BY');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-05-01', 'Coca Cola');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-05-01', 'Pepsi Co');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-06-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-06-01', 2, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Pepsi Co');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Coca Cola');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-05-01', 'Coca Cola');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-05-01', 'Pepsi Co');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-06-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-06-01', 2, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Pepsi Co');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Coca Cola');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-07-01', 'MainBrand');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-07-01', 'MainBrand');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2022-07-01', 'MainBrand');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (4, '2022-07-01', 'MainBrand');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (5, '2022-07-01', 'MainBrand');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-08-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2022-08-01', 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2022-08-01', 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2022-08-01', 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (12, '2022-08-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (13, '2022-08-01', 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (14, '2022-08-01', 4, 4);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (15, '2022-08-01', 5, 5);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'DiffBrand1');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'DiffBrand2');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'DiffBrand3');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'DiffBrand4');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'DiffBrand5');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-07-01', 'MainBrand');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-07-01', 'MainBrand');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2022-07-01', 'MainBrand');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (4, '2022-07-01', 'MainBrand');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (5, '2022-07-01', 'MainBrand');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-08-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2022-08-01', 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2022-08-01', 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2022-08-01', 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (12, '2022-08-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (13, '2022-08-01', 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (14, '2022-08-01', 4, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (15, '2022-08-01', 5, 5);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'DiffBrand1');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'DiffBrand2');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'DiffBrand3');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'DiffBrand4');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'DiffBrand5');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2022-09-01', 'B3');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-09-01', 'B1');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-09-01', 'B2');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-10-02', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-10-01', 1, 1);
INSERT INTO Items (item_id, item_brand) VALUES (2, 'X');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Y');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2022-09-01', 'B3');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-09-01', 'B1');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-09-01', 'B2');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-10-02', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-10-01', 1, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'X');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Y');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2022-11-01', 'F1');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2022-11-01', 'F2');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2022-12-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2022-12-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2022-12-01', 1, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Shared');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Only1');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2022-11-01', 'F1');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2022-11-01', 'F2');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2022-12-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2022-12-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2022-12-01', 1, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Shared');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Only1');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2023-01-01', 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2023-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2023-02-02', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2023-02-03', 3, 1);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2023-01-01', 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2023-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2023-02-02', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2023-02-03', 3, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2023-03-01', 'B');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2023-03-01', 'B');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2023-03-01', 'B');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (4, '2023-03-01', 'B');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (5, '2023-03-01', 'B');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (6, '2023-03-01', 'B');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2023-04-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2023-04-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2023-04-01', 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2023-04-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2023-04-01', 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (6, '2023-04-01', 2, 3);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'X');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Y');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2023-03-01', 'B');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2023-03-01', 'B');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2023-03-01', 'B');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (4, '2023-03-01', 'B');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (5, '2023-03-01', 'B');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (6, '2023-03-01', 'B');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2023-04-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2023-04-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2023-04-01', 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2023-04-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2023-04-01', 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (6, '2023-04-01', 2, 3);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'X');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Y');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2023-05-01', 'BrandA');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2023-05-01', 'BrandB');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2023-06-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2023-06-01', 2, 2);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'BrandC');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'BrandD');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2023-05-01', 'BrandA');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2023-05-01', 'BrandB');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2023-06-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2023-06-01', 2, 2);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'BrandC');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'BrandD');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2023-07-01', 'FAV');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (6, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (7, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (8, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (9, '2023-08-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (10, '2023-08-01', 1, 1);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'OTHER');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2023-07-01', 'FAV');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (6, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (7, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (8, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (9, '2023-08-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (10, '2023-08-01', 1, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'OTHER');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2023-09-01', 'FAV');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2023-10-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2023-10-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2023-10-01', 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2023-10-01', 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2023-10-01', 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (6, '2023-10-01', 6, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (7, '2023-10-01', 7, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (8, '2023-10-01', 8, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (9, '2023-10-01', 9, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (10, '2023-10-01', 10, 1);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'B1');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'B2');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'B3');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'B4');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'B5');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'B6');
INSERT INTO Items (item_id, item_brand) VALUES (7, 'B7');
INSERT INTO Items (item_id, item_brand) VALUES (8, 'B8');
INSERT INTO Items (item_id, item_brand) VALUES (9, 'B9');
INSERT INTO Items (item_id, item_brand) VALUES (10, 'B10');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2023-09-01', 'FAV');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2023-10-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2023-10-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2023-10-01', 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2023-10-01', 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2023-10-01', 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (6, '2023-10-01', 6, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (7, '2023-10-01', 7, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (8, '2023-10-01', 8, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (9, '2023-10-01', 9, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (10, '2023-10-01', 10, 1);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'B1');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'B2');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'B3');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'B4');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'B5');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'B6');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (7, 'B7');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (8, 'B8');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (9, 'B9');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (10, 'B10');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (30, '2023-11-01', 'F');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (20, '2023-11-01', 'F');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (10, '2023-11-01', 'F');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2023-12-01', 1, 30);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2023-12-01', 1, 20);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2023-12-01', 1, 10);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'DIFF');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (30, '2023-11-01', 'F');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (20, '2023-11-01', 'F');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (10, '2023-11-01', 'F');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2023-12-01', 1, 30);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2023-12-01', 1, 20);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2023-12-01', 1, 10);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'DIFF');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2024-01-01', 'FAV');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2024-01-01', 'FAV');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2024-01-01', 'FAV');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (4, '2024-01-01', 'FAV');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2024-02-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2024-02-01', 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2024-02-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2024-02-01', 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2024-02-01', 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2024-02-01', 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2024-02-01', 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2024-02-01', 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2024-02-01', 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2024-02-01', 4, 4);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Brand_1');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Brand_2');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Brand_3');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Brand_4');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Brand_5');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Brand_6');
INSERT INTO Items (item_id, item_brand) VALUES (7, 'Brand_7');
INSERT INTO Items (item_id, item_brand) VALUES (8, 'Brand_8');
INSERT INTO Items (item_id, item_brand) VALUES (9, 'Brand_9');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2024-01-01', 'FAV');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2024-01-01', 'FAV');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2024-01-01', 'FAV');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (4, '2024-01-01', 'FAV');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2024-02-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2024-02-01', 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2024-02-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2024-02-01', 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2024-02-01', 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2024-02-01', 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2024-02-01', 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2024-02-01', 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2024-02-01', 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2024-02-01', 4, 4);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Brand_1');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Brand_2');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Brand_3');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Brand_4');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Brand_5');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Brand_6');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (7, 'Brand_7');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (8, 'Brand_8');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (9, 'Brand_9');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (1, '2024-03-01', 'Brand1');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (2, '2024-03-01', 'Brand2');
INSERT INTO Users (seller_id, join_date, favorite_brand) VALUES (3, '2024-03-01', 'Brand3');
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (1, '2024-04-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (2, '2024-04-01', 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (3, '2024-04-01', 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (4, '2024-04-01', 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (5, '2024-04-01', 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (6, '2024-04-01', 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (7, '2024-04-01', 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (8, '2024-04-01', 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (9, '2024-04-01', 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (10, '2024-04-01', 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (11, '2024-04-01', 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (12, '2024-04-01', 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (13, '2024-04-01', 4, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (14, '2024-04-01', 5, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (15, '2024-04-01', 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (16, '2024-04-01', 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (17, '2024-04-01', 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (18, '2024-04-01', 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (19, '2024-04-01', 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, seller_id) VALUES (20, '2024-04-01', 1, 3);
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Brand1');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Brand2');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Brand3');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Brand4');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Brand5');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (1, '2024-03-01', 'Brand1');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (2, '2024-03-01', 'Brand2');
INSERT INTO [Users] ([seller_id], [join_date], [favorite_brand]) VALUES (3, '2024-03-01', 'Brand3');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (1, '2024-04-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (2, '2024-04-01', 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (3, '2024-04-01', 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (4, '2024-04-01', 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (5, '2024-04-01', 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (6, '2024-04-01', 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (7, '2024-04-01', 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (8, '2024-04-01', 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (9, '2024-04-01', 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (10, '2024-04-01', 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (11, '2024-04-01', 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (12, '2024-04-01', 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (13, '2024-04-01', 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (14, '2024-04-01', 5, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (15, '2024-04-01', 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (16, '2024-04-01', 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (17, '2024-04-01', 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (18, '2024-04-01', 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (19, '2024-04-01', 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [seller_id]) VALUES (20, '2024-04-01', 1, 3);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Brand1');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Brand2');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Brand3');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Brand4');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Brand5');
```
