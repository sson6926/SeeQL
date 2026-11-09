---
title: "Phân tích doanh số sản phẩm II"
slug: "phan-tich-doanh-so-san-pham-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| sale_id | int |
| product_id | int |
| year | int |
| quantity | int |
| price | int |

`(sale_id, year)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
`product_id` là khóa ngoại tham chiếu đến bảng `Product`.  
Mỗi dòng trong bảng này ghi nhận một giao dịch bán sản phẩm, bao gồm mã giao dịch (`sale_id`), mã sản phẩm (`product_id`), năm bán (`year`), số lượng (`quantity`), và đơn giá bán (`price`).

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sản phẩm và tên sản phẩm (`product_name`).

Viết giải pháp SQL để báo cáo tổng số lượng đã bán (`total_quantity`) cho mỗi mã sản phẩm (`product_id`) được ghi nhận trong bảng `Sales`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sales`:

| sale_id | product_id | year | quantity | price |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 100 | 2008 | 10 | 5000 |
| 2 | 100 | 2009 | 12 | 5000 |
| 7 | 200 | 2011 | 15 | 9000 |

Bảng `Product`:

| product_id | product_name |
| :--- | :--- |
| 100 | Nokia |
| 200 | Apple |
| 300 | Samsung |

#### Kết quả đầu ra (Output):

| product_id | total_quantity |
| :--- | :--- |
| 100 | 22 |
| 200 | 15 |

#### Giải thích:

- Sản phẩm 100 có 2 giao dịch với số lượng lần lượt là 10 và 12, tổng số lượng bán được là `10 + 12 = 22`.
- Sản phẩm 200 có 1 giao dịch với số lượng là 15, tổng số lượng bán được là 15.
- Sản phẩm 300 không có giao dịch bán nào nên không xuất hiện trong kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT product_id, SUM(quantity) AS total_quantity
FROM Sales
GROUP BY product_id;
```

```sql:solution:mssql
SELECT [product_id], SUM([quantity]) AS total_quantity
FROM [Sales]
GROUP BY [product_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Sales (
    sale_id INT,
    product_id INT,
    year INT,
    quantity INT,
    price INT
);

CREATE TABLE IF NOT EXISTS Product (
    product_id INT,
    product_name VARCHAR(10)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [sale_id] INT,
    [product_id] INT,
    [year] INT,
    [quantity] INT,
    [price] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_id] INT,
    [product_name] VARCHAR(10)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 100, 2008, 10, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2009, 12, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 200, 2011, 15, 9000);
INSERT INTO Product (product_id, product_name) VALUES (100, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (200, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (300, 'Samsung');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 100, 2008, 10, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2009, 12, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 200, 2011, 15, 9000);
INSERT INTO [Product] ([product_id], [product_name]) VALUES (100, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (200, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (300, 'Samsung');
```

```testcase:002-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 5, 2021, 20, 300);
INSERT INTO Product (product_id, product_name) VALUES (5, 'Book');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 5, 2021, 20, 300);
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Book');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 10, 2018, 5, 100);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 10, 2019, 8, 100);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 10, 2020, 12, 100);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 10, 2018, 5, 100);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 10, 2019, 8, 100);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 10, 2020, 12, 100);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2020, 5, 4520);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2021, 39, 4670);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2019, 28, 3350);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 4, 2021, 5, 3640);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 3, 2021, 22, 4160);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2020, 42, 4360);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 5, 2020, 1, 1260);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 3, 2020, 18, 4180);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2019, 45, 640);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2021, 29, 1480);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 1, 2019, 38, 2450);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 2, 2019, 18, 3290);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 3, 2019, 35, 3060);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 1, 2021, 27, 3590);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 3, 2019, 45, 4290);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (16, 3, 2021, 41, 4130);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (17, 2, 2021, 32, 2280);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (18, 2, 2021, 35, 4280);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2020, 5, 4520);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2021, 39, 4670);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2019, 28, 3350);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 4, 2021, 5, 3640);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 3, 2021, 22, 4160);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2020, 42, 4360);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 5, 2020, 1, 1260);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 3, 2020, 18, 4180);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2019, 45, 640);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2021, 29, 1480);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 1, 2019, 38, 2450);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 2, 2019, 18, 3290);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 3, 2019, 35, 3060);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 1, 2021, 27, 3590);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 3, 2019, 45, 4290);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (16, 3, 2021, 41, 4130);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (17, 2, 2021, 32, 2280);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (18, 2, 2021, 35, 4280);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2020, 10, 130);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2021, 1, 4730);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 5, 2020, 44, 2200);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2021, 42, 4340);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2021, 15, 930);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2019, 37, 600);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 5, 2019, 17, 2020);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2020, 10, 130);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2021, 1, 4730);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 5, 2020, 44, 2200);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2021, 42, 4340);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2021, 15, 930);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2019, 37, 600);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 5, 2019, 17, 2020);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2019, 6, 2160);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2019, 24, 360);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2021, 5, 2370);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2019, 41, 3000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2020, 20, 1720);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2021, 35, 3400);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 5, 2020, 34, 4660);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 4, 2019, 6, 1640);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 4, 2019, 28, 1100);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2019, 43, 550);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 4, 2019, 11, 770);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2020, 10, 250);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 4, 2020, 44, 3870);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2019, 6, 2160);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2019, 24, 360);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2021, 5, 2370);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2019, 41, 3000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2020, 20, 1720);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2021, 35, 3400);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 5, 2020, 34, 4660);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 4, 2019, 6, 1640);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 4, 2019, 28, 1100);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2019, 43, 550);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 4, 2019, 11, 770);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2020, 10, 250);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 4, 2020, 44, 3870);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2021, 16, 3060);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2021, 20, 3670);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2020, 2, 860);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2021, 16, 3060);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2021, 20, 3670);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2020, 2, 860);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2019, 31, 1550);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2020, 8, 1710);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 5, 2020, 46, 4250);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2019, 33, 2890);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2019, 7, 2960);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2020, 2, 640);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 5, 2020, 41, 2580);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 5, 2021, 17, 1600);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2020, 40, 1370);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 3, 2021, 15, 3030);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 4, 2020, 13, 1370);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 3, 2021, 16, 350);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2019, 32, 1040);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 2, 2020, 8, 3660);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 5, 2019, 47, 2040);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2019, 31, 1550);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2020, 8, 1710);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 5, 2020, 46, 4250);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2019, 33, 2890);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2019, 7, 2960);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2020, 2, 640);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 5, 2020, 41, 2580);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 5, 2021, 17, 1600);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2020, 40, 1370);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 3, 2021, 15, 3030);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 4, 2020, 13, 1370);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 3, 2021, 16, 350);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2019, 32, 1040);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 2, 2020, 8, 3660);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 5, 2019, 47, 2040);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 5, 2019, 8, 900);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2021, 50, 1810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2019, 13, 250);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 4, 2020, 13, 4100);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2021, 19, 3730);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2021, 30, 3340);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 4, 2021, 35, 4270);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 5, 2019, 8, 1200);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 1, 2019, 23, 250);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2019, 6, 1240);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 3, 2020, 7, 3700);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2021, 8, 1410);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 5, 2019, 8, 900);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2021, 50, 1810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2019, 13, 250);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 4, 2020, 13, 4100);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2021, 19, 3730);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2021, 30, 3340);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 4, 2021, 35, 4270);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 5, 2019, 8, 1200);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 1, 2019, 23, 250);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2019, 6, 1240);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 3, 2020, 7, 3700);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2021, 8, 1410);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2021, 50, 700);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2019, 31, 2460);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2021, 30, 3300);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 4, 2019, 36, 2810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2019, 48, 720);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2021, 43, 890);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 1, 2020, 1, 2520);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 1, 2021, 20, 2810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2021, 37, 2080);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 4, 2020, 36, 3190);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 5, 2021, 34, 880);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 1, 2021, 9, 290);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2020, 14, 2110);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 4, 2021, 18, 1820);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 4, 2020, 24, 1830);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (16, 5, 2020, 23, 1670);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (17, 3, 2019, 10, 4510);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (18, 4, 2021, 5, 4690);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2021, 50, 700);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2019, 31, 2460);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2021, 30, 3300);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 4, 2019, 36, 2810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2019, 48, 720);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2021, 43, 890);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 1, 2020, 1, 2520);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 1, 2021, 20, 2810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2021, 37, 2080);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 4, 2020, 36, 3190);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 5, 2021, 34, 880);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 1, 2021, 9, 290);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2020, 14, 2110);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 4, 2021, 18, 1820);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 4, 2020, 24, 1830);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (16, 5, 2020, 23, 1670);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (17, 3, 2019, 10, 4510);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (18, 4, 2021, 5, 4690);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 5, 2019, 3, 1800);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 4, 2021, 11, 1350);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 4, 2021, 23, 110);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 4, 2019, 24, 1360);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2021, 33, 2150);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2020, 44, 2290);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 4, 2021, 34, 4680);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2020, 39, 1850);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2021, 19, 2380);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2019, 42, 1090);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 3, 2021, 37, 2290);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2020, 26, 4020);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 3, 2020, 49, 3660);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 5, 2019, 3, 1800);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 4, 2021, 11, 1350);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 4, 2021, 23, 110);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 4, 2019, 24, 1360);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2021, 33, 2150);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2020, 44, 2290);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 4, 2021, 34, 4680);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2020, 39, 1850);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2021, 19, 2380);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2019, 42, 1090);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 3, 2021, 37, 2290);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2020, 26, 4020);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 3, 2020, 49, 3660);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2021, 40, 3340);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2020, 43, 4800);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 4, 2021, 4, 1890);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2019, 35, 2550);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 4, 2020, 18, 2180);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2019, 17, 1120);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2021, 20, 3230);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 1, 2020, 6, 3460);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 1, 2020, 5, 3810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2019, 50, 1970);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 3, 2019, 24, 460);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2021, 40, 3340);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2020, 43, 4800);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 4, 2021, 4, 1890);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2019, 35, 2550);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 4, 2020, 18, 2180);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2019, 17, 1120);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2021, 20, 3230);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 1, 2020, 6, 3460);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 1, 2020, 5, 3810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2019, 50, 1970);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 3, 2019, 24, 460);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2020, 28, 3940);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2021, 34, 2400);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2019, 15, 240);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 4, 2019, 46, 4720);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2021, 19, 1430);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 2, 2020, 43, 3940);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 4, 2021, 24, 3850);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 4, 2020, 15, 3110);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2020, 40, 2650);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2020, 15, 3280);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 5, 2021, 50, 3660);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 2, 2021, 18, 2100);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 2, 2021, 38, 1890);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 3, 2019, 16, 3870);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 1, 2021, 33, 2530);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (16, 1, 2021, 34, 1530);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (17, 3, 2019, 36, 1230);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2020, 28, 3940);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2021, 34, 2400);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2019, 15, 240);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 4, 2019, 46, 4720);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2021, 19, 1430);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 2, 2020, 43, 3940);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 4, 2021, 24, 3850);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 4, 2020, 15, 3110);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2020, 40, 2650);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2020, 15, 3280);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 5, 2021, 50, 3660);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 2, 2021, 18, 2100);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 2, 2021, 38, 1890);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 3, 2019, 16, 3870);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 1, 2021, 33, 2530);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (16, 1, 2021, 34, 1530);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (17, 3, 2019, 36, 1230);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 5, 2019, 34, 2120);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2020, 19, 730);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 5, 2020, 8, 1860);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2019, 11, 930);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 3, 2019, 47, 270);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2021, 2, 3850);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 4, 2020, 6, 2850);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 5, 2019, 34, 2120);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2020, 19, 730);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 5, 2020, 8, 1860);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2019, 11, 930);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 3, 2019, 47, 270);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2021, 2, 3850);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 4, 2020, 6, 2850);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 5, 2021, 49, 2910);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2019, 2, 2740);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2020, 20, 3110);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2020, 30, 3780);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2019, 12, 2110);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2019, 29, 1820);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 5, 2021, 47, 1550);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 3, 2021, 28, 1830);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 5, 2020, 34, 630);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 1, 2021, 46, 670);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 5, 2021, 13, 970);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2019, 30, 4870);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 4, 2019, 39, 2400);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 5, 2021, 49, 2910);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2019, 2, 2740);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2020, 20, 3110);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2020, 30, 3780);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2019, 12, 2110);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2019, 29, 1820);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 5, 2021, 47, 1550);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 3, 2021, 28, 1830);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 5, 2020, 34, 630);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 1, 2021, 46, 670);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 5, 2021, 13, 970);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2019, 30, 4870);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 4, 2019, 39, 2400);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2019, 29, 1810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2019, 31, 2790);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2019, 18, 400);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2019, 16, 4240);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2021, 19, 510);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2020, 32, 1130);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 3, 2020, 35, 4240);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 4, 2021, 34, 850);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2020, 38, 2070);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 4, 2019, 8, 3840);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 5, 2021, 26, 3640);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2019, 38, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 5, 2020, 12, 3720);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 4, 2021, 26, 3460);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2019, 29, 1810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2019, 31, 2790);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2019, 18, 400);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2019, 16, 4240);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2021, 19, 510);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2020, 32, 1130);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 3, 2020, 35, 4240);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 4, 2021, 34, 850);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2020, 38, 2070);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 4, 2019, 8, 3840);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 5, 2021, 26, 3640);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2019, 38, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 5, 2020, 12, 3720);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 4, 2021, 26, 3460);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2019, 37, 2380);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2021, 18, 2580);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 5, 2019, 12, 1840);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2019, 37, 2380);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 3, 2021, 20, 4180);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 5, 2021, 35, 4090);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 3, 2019, 15, 2630);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 4, 2021, 24, 1790);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 4, 2020, 12, 130);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 1, 2019, 1, 3030);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 3, 2021, 28, 980);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2019, 50, 4340);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 4, 2019, 37, 2970);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2019, 37, 2380);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2021, 18, 2580);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 5, 2019, 12, 1840);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2019, 37, 2380);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 3, 2021, 20, 4180);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 5, 2021, 35, 4090);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 3, 2019, 15, 2630);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 4, 2021, 24, 1790);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 4, 2020, 12, 130);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 1, 2019, 1, 3030);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 3, 2021, 28, 980);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2019, 50, 4340);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 4, 2019, 37, 2970);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2021, 19, 4370);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2019, 42, 820);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2021, 50, 120);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2020, 6, 4870);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2020, 14, 1670);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2019, 31, 1900);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2020, 15, 2740);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 5, 2021, 47, 3730);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2021, 46, 3080);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 4, 2020, 16, 3180);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 5, 2019, 35, 3290);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 5, 2019, 15, 1530);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2019, 10, 4200);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 5, 2020, 18, 3850);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 3, 2019, 33, 1750);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (16, 1, 2021, 4, 2330);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2021, 19, 4370);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2019, 42, 820);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2021, 50, 120);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2020, 6, 4870);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2020, 14, 1670);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2019, 31, 1900);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2020, 15, 2740);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 5, 2021, 47, 3730);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2021, 46, 3080);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 4, 2020, 16, 3180);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 5, 2019, 35, 3290);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 5, 2019, 15, 1530);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2019, 10, 4200);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 5, 2020, 18, 3850);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 3, 2019, 33, 1750);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (16, 1, 2021, 4, 2330);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2019, 33, 1550);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2019, 37, 3990);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 5, 2020, 25, 3890);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2019, 47, 2770);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2019, 46, 110);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2019, 5, 2730);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 5, 2021, 12, 4390);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 4, 2019, 25, 4420);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2021, 27, 1230);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 4, 2021, 36, 2280);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 1, 2019, 10, 1260);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2019, 33, 1550);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2019, 37, 3990);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 5, 2020, 25, 3890);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2019, 47, 2770);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2019, 46, 110);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2019, 5, 2730);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 5, 2021, 12, 4390);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 4, 2019, 25, 4420);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2021, 27, 1230);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 4, 2021, 36, 2280);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 1, 2019, 10, 1260);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2020, 37, 3810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2020, 49, 2700);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 4, 2021, 1, 2030);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 4, 2021, 25, 1300);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2019, 50, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 2, 2021, 14, 3150);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 1, 2020, 5, 2630);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 1, 2019, 10, 4670);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 5, 2019, 20, 1700);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 5, 2021, 22, 3190);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 2, 2020, 26, 2820);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2020, 28, 3100);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 3, 2021, 25, 1740);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 5, 2020, 29, 1710);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2020, 37, 3810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2020, 49, 2700);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 4, 2021, 1, 2030);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 4, 2021, 25, 1300);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2019, 50, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 2, 2021, 14, 3150);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 1, 2020, 5, 2630);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 1, 2019, 10, 4670);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 5, 2019, 20, 1700);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 5, 2021, 22, 3190);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 2, 2020, 26, 2820);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2020, 28, 3100);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 3, 2021, 25, 1740);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 5, 2020, 29, 1710);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2019, 5, 3840);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2019, 27, 4580);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2020, 7, 2880);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2020, 34, 2010);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2021, 32, 640);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2021, 29, 970);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 3, 2020, 38, 2160);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 5, 2019, 28, 340);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 4, 2019, 36, 730);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 3, 2020, 50, 2260);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 4, 2021, 6, 4920);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2019, 22, 770);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 5, 2020, 27, 2270);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 4, 2021, 5, 4410);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 1, 2021, 48, 910);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2019, 5, 3840);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2019, 27, 4580);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2020, 7, 2880);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2020, 34, 2010);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2021, 32, 640);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2021, 29, 970);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 3, 2020, 38, 2160);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 5, 2019, 28, 340);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 4, 2019, 36, 730);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 3, 2020, 50, 2260);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 4, 2021, 6, 4920);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2019, 22, 770);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 5, 2020, 27, 2270);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 4, 2021, 5, 4410);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 1, 2021, 48, 910);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2021, 31, 1500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 4, 2021, 14, 1340);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2019, 48, 3710);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2021, 46, 2440);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2020, 22, 4680);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2020, 31, 4330);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 4, 2021, 24, 3360);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2019, 9, 2740);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2021, 31, 1500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 4, 2021, 14, 1340);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2019, 48, 3710);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2021, 46, 2440);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2020, 22, 4680);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2020, 31, 4330);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 4, 2021, 24, 3360);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2019, 9, 2740);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2021, 46, 4270);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2019, 15, 200);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 4, 2021, 45, 1810);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2021, 28, 1940);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 4, 2019, 7, 3980);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2020, 3, 2250);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 1, 2020, 34, 4320);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 4, 2019, 4, 720);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 5, 2021, 47, 450);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 3, 2019, 39, 4410);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 3, 2021, 7, 3060);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 3, 2019, 44, 350);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2021, 46, 4270);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2019, 15, 200);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 4, 2021, 45, 1810);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2021, 28, 1940);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 4, 2019, 7, 3980);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2020, 3, 2250);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 1, 2020, 34, 4320);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 4, 2019, 4, 720);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 5, 2021, 47, 450);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 3, 2019, 39, 4410);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 3, 2021, 7, 3060);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 3, 2019, 44, 350);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2021, 26, 580);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2020, 34, 750);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2019, 34, 3580);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2020, 4, 170);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2019, 38, 3160);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2019, 36, 4680);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2019, 34, 4840);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2021, 32, 2920);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 5, 2019, 19, 2950);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 2, 2020, 47, 1080);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 5, 2019, 21, 890);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 5, 2019, 41, 3750);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 5, 2020, 20, 500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 3, 2020, 19, 4670);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2021, 26, 580);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2020, 34, 750);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2019, 34, 3580);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2020, 4, 170);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2019, 38, 3160);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2019, 36, 4680);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2019, 34, 4840);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2021, 32, 2920);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 5, 2019, 19, 2950);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 2, 2020, 47, 1080);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 5, 2019, 21, 890);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 5, 2019, 41, 3750);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 5, 2020, 20, 500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 3, 2020, 19, 4670);
```
