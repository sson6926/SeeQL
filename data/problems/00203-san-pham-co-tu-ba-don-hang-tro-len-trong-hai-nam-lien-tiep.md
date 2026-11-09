---
title: "Sản phẩm có từ ba đơn hàng trở lên trong hai năm liên tiếp"
slug: "san-pham-co-tu-ba-don-hang-tro-len-trong-hai-nam-lien-tiep"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| product_id | int |
| quantity | int |
| purchase_date | date |

`order_id` là khóa chính (cột chứa các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã đơn hàng `order_id`, mã sản phẩm được đặt `product_id`, số lượng `quantity` và ngày đặt hàng `purchase_date`.

Viết một giải pháp SQL để báo cáo mã sản phẩm (`product_id`) của tất cả các sản phẩm đã được đặt hàng **từ ba lần trở lên trong hai năm liên tiếp**.

Trả về bảng kết quả gồm cột `product_id` theo **thứ tự bất kỳ** (không trùng lặp mã sản phẩm).

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| order_id | product_id | quantity | purchase_date |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 7 | 2020-03-16 |
| 2 | 1 | 4 | 2020-12-02 |
| 3 | 1 | 9 | 2020-05-10 |
| 4 | 1 | 6 | 2021-12-23 |
| 5 | 1 | 5 | 2021-05-21 |
| 6 | 1 | 6 | 2021-10-11 |
| 7 | 2 | 6 | 2022-10-11 |

#### Kết quả đầu ra (Output):

| product_id |
| :--- |
| 1 |

#### Giải thích:

- Sản phẩm 1: Có 3 đơn hàng trong năm 2020 (các đơn 1, 2, 3) và 3 đơn hàng trong năm 2021 (các đơn 4, 5, 6). Hai năm này liên tiếp nhau (2020 và 2021), do đó sản phẩm 1 thỏa mãn điều kiện.
- Sản phẩm 2: Chỉ có 1 đơn hàng trong năm 2022, không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH P AS (
    SELECT product_id, YEAR(purchase_date) AS yr
    FROM Orders
    GROUP BY product_id, YEAR(purchase_date)
    HAVING COUNT(order_id) >= 3
)
SELECT DISTINCT p1.product_id
FROM P p1
JOIN P p2 ON p1.product_id = p2.product_id AND p1.yr = p2.yr - 1;
```

```sql:solution:mssql
WITH P AS (
    SELECT [product_id], YEAR([purchase_date]) AS yr
    FROM [Orders]
    GROUP BY [product_id], YEAR([purchase_date])
    HAVING COUNT([order_id]) >= 3
)
SELECT DISTINCT p1.[product_id]
FROM P p1
JOIN P p2 ON p1.[product_id] = p2.[product_id] AND p1.yr = p2.yr - 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    product_id INT,
    quantity INT,
    purchase_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [product_id] INT,
    [quantity] INT,
    [purchase_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('1', '1', '7', '2020-03-16');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('2', '1', '4', '2020-12-02');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('3', '1', '7', '2020-05-10');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('4', '1', '6', '2021-12-23');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('5', '1', '5', '2021-05-21');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('6', '1', '6', '2021-10-11');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('7', '2', '6', '2022-10-11');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('1', '1', '7', '2020-03-16');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('2', '1', '4', '2020-12-02');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('3', '1', '7', '2020-05-10');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('4', '1', '6', '2021-12-23');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('5', '1', '5', '2021-05-21');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('6', '1', '6', '2021-10-11');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('7', '2', '6', '2022-10-11');
```

```testcase:002-sample:sample:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('1', '1', '7', '2020-03-16');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('1', '1', '7', '2020-03-16');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('2', '1', '4', '2020-12-02');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('2', '1', '4', '2020-12-02');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('3', '1', '7', '2020-05-10');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('3', '1', '7', '2020-05-10');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('4', '1', '6', '2021-12-23');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('4', '1', '6', '2021-12-23');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('5', '1', '5', '2021-05-21');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('5', '1', '5', '2021-05-21');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('6', '1', '6', '2021-10-11');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('6', '1', '6', '2021-10-11');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('7', '2', '6', '2022-10-11');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('7', '2', '6', '2022-10-11');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('1', '1', '7', '2020-03-16');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('1', '1', '7', '2020-03-16');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('2', '1', '4', '2020-12-02');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('2', '1', '4', '2020-12-02');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('3', '1', '7', '2020-05-10');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('3', '1', '7', '2020-05-10');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('4', '1', '6', '2021-12-23');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('4', '1', '6', '2021-12-23');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('5', '1', '5', '2021-05-21');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('5', '1', '5', '2021-05-21');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('6', '1', '6', '2021-10-11');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('6', '1', '6', '2021-10-11');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('7', '2', '6', '2022-10-11');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('7', '2', '6', '2022-10-11');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES ('1', '1', '7', '2020-03-16');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES ('1', '1', '7', '2020-03-16');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 10, 5, '2021-01-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 10, 5, '2021-01-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 1, '2020-01-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 1, '2020-02-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 1, '2021-01-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 1, '2021-02-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 1, '2020-01-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 1, '2020-02-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 1, '2021-01-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 1, '2021-02-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 2, 1, '2019-01-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 2, 1, '2019-02-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 2, 1, '2019-03-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 2, 1, '2021-01-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 2, 1, '2021-02-01');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 2, 1, '2021-03-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 2, 1, '2019-01-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 2, 1, '2019-02-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 2, 1, '2019-03-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 2, 1, '2021-01-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 2, 1, '2021-02-01');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 2, 1, '2021-03-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (13, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (14, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (15, 2, 5, '2022-06-20');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO Orders (order_id, product_id, quantity, purchase_date) VALUES (12, 2, 5, '2022-06-20');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (1, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (2, 1, 10, '2018-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (3, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (4, 1, 10, '2019-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (5, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (6, 1, 10, '2020-05-15');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (7, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (8, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (9, 2, 5, '2021-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (10, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (11, 2, 5, '2022-06-20');
INSERT INTO [Orders] ([order_id], [product_id], [quantity], [purchase_date]) VALUES (12, 2, 5, '2022-06-20');
```

