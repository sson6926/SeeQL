---
title: "Phân tích doanh số sản phẩm I"
slug: "phan-tich-doanh-so-san-pham-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "BASIC"]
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

Viết giải pháp SQL để báo cáo tên sản phẩm (`product_name`), năm bán (`year`), và đơn giá (`price`) cho mỗi giao dịch bán trong bảng `Sales`.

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

| product_name | year | price |
| :--- | :--- | :--- |
| Nokia | 2008 | 5000 |
| Nokia | 2009 | 5000 |
| Apple | 2011 | 9000 |

#### Giải thích:

- Giao dịch 1 bán sản phẩm 100 (Nokia) năm 2008 với đơn giá 5000.
- Giao dịch 2 bán sản phẩm 100 (Nokia) năm 2009 với đơn giá 5000.
- Giao dịch 7 bán sản phẩm 200 (Apple) năm 2011 với đơn giá 9000.
- Sản phẩm 300 (Samsung) chưa có giao dịch bán nào nên không xuất hiện trong kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT p.product_name, s.year, s.price
FROM Sales s
JOIN Product p ON s.product_id = p.product_id;
```

```sql:solution:mssql
SELECT p.[product_name], s.[year], s.[price]
FROM [Sales] s
JOIN [Product] p ON s.[product_id] = p.[product_id];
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
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 50, 2020, 2, 1200);
INSERT INTO Product (product_id, product_name) VALUES (50, 'Dell');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 50, 2020, 2, 1200);
INSERT INTO [Product] ([product_id], [product_name]) VALUES (50, 'Dell');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (10, 'Sony');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (10, 'Sony');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2022, 5, 100);
INSERT INTO Product (product_id, product_name) VALUES (1, 'Pen');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2022, 5, 100);
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Pen');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2018, 21, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2018, 49, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2021, 47, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2022, 19, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2021, 2, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2018, 28, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2020, 18, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 1, 2021, 45, 12000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2018, 21, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2018, 49, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2021, 47, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2022, 19, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2021, 2, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2018, 28, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2020, 18, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 1, 2021, 45, 12000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 6, 2018, 37, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2022, 35, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2021, 15, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2022, 28, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 4, 2021, 49, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2022, 2, 12000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 6, 2018, 37, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2022, 35, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2021, 15, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2022, 28, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 4, 2021, 49, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2022, 2, 12000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2018, 20, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2020, 45, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2020, 5, 8000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2018, 20, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2020, 45, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2020, 5, 8000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2020, 46, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2020, 29, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2018, 46, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2021, 42, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 3, 2022, 5, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2021, 22, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 3, 2018, 43, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2020, 7, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2018, 12, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 2, 2022, 28, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 2, 2020, 46, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 3, 2019, 30, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 3, 2021, 37, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 3, 2021, 40, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 2, 2022, 8, 5000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2020, 46, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2020, 29, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2018, 46, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2021, 42, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 3, 2022, 5, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2021, 22, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 3, 2018, 43, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2020, 7, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2018, 12, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 2, 2022, 28, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 2, 2020, 46, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 3, 2019, 30, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 3, 2021, 37, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 3, 2021, 40, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 2, 2022, 8, 5000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2021, 47, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2022, 47, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2019, 3, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2021, 29, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 5, 2018, 27, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2018, 29, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 1, 2021, 38, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 3, 2021, 11, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 5, 2019, 49, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 2, 2022, 20, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 2, 2018, 8, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 1, 2018, 6, 1000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2021, 47, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2022, 47, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2019, 3, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2021, 29, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 5, 2018, 27, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2018, 29, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 1, 2021, 38, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 3, 2021, 11, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 5, 2019, 49, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 2, 2022, 20, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 2, 2018, 8, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 1, 2018, 6, 1000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2022, 45, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2019, 31, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 6, 2020, 21, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2019, 9, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2018, 3, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 6, 2020, 7, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 4, 2019, 4, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 3, 2022, 18, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2020, 36, 1000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2022, 45, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2019, 31, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 6, 2020, 21, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2019, 9, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2018, 3, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 6, 2020, 7, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 4, 2019, 4, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 3, 2022, 18, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2020, 36, 1000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2018, 31, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2019, 16, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2021, 21, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2019, 20, 12000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2018, 31, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2019, 16, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2021, 21, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2019, 20, 12000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2020, 29, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2021, 16, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2018, 46, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2020, 46, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2018, 38, 2500);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2020, 29, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2021, 16, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2018, 46, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2020, 46, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2018, 38, 2500);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2018, 24, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2018, 18, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2021, 20, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2022, 31, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2021, 11, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 2, 2021, 7, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 3, 2018, 13, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2018, 4, 12000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2018, 24, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2018, 18, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2021, 20, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2022, 31, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2021, 11, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 2, 2021, 7, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 3, 2018, 13, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2018, 4, 12000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2018, 35, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2018, 20, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2018, 14, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2021, 3, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2020, 46, 12000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2018, 35, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2018, 20, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2018, 14, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2021, 3, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2020, 46, 12000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2018, 31, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2022, 34, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 2, 2020, 16, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2019, 17, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2022, 26, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2018, 48, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 3, 2022, 1, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2019, 1, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 1, 2020, 25, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 1, 2018, 23, 8000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2018, 31, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2022, 34, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 2, 2020, 16, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2019, 17, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2022, 26, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2018, 48, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 3, 2022, 1, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2019, 1, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 1, 2020, 25, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 1, 2018, 23, 8000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2021, 12, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2022, 50, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2019, 15, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 5, 2022, 11, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2022, 17, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2020, 45, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2020, 22, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 3, 2022, 23, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2021, 35, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 2, 2021, 27, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 2, 2022, 23, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 3, 2020, 29, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2022, 40, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 4, 2020, 38, 5000);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2021, 12, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2022, 50, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2019, 15, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 5, 2022, 11, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2022, 17, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2020, 45, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2020, 22, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 3, 2022, 23, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2021, 35, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 2, 2021, 27, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 2, 2022, 23, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 3, 2020, 29, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2022, 40, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 4, 2020, 38, 5000);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2020, 6, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2020, 21, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2022, 10, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2018, 7, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 3, 2021, 46, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2020, 24, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2018, 35, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 3, 2020, 17, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2018, 48, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 3, 2020, 36, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 1, 2021, 45, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 1, 2021, 27, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2019, 20, 1000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2020, 6, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2020, 21, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2022, 10, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2018, 7, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 3, 2021, 46, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2020, 24, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2018, 35, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 3, 2020, 17, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2018, 48, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 3, 2020, 36, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 1, 2021, 45, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 1, 2021, 27, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2019, 20, 1000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2019, 20, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2018, 8, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2022, 38, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2020, 21, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2019, 24, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 2, 2019, 26, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 1, 2022, 36, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 1, 2019, 13, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2020, 9, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 2, 2018, 44, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 1, 2022, 9, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 2, 2020, 40, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2022, 29, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 2, 2019, 15, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 2, 2018, 1, 12000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2019, 20, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2018, 8, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2022, 38, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2020, 21, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2019, 24, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 2, 2019, 26, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 1, 2022, 36, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 1, 2019, 13, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2020, 9, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 2, 2018, 44, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 1, 2022, 9, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 2, 2020, 40, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2022, 29, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 2, 2019, 15, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 2, 2018, 1, 12000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2019, 5, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 4, 2020, 37, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 3, 2018, 38, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 3, 2021, 42, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 4, 2021, 39, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 4, 2022, 5, 8000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2019, 5, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 4, 2020, 37, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 3, 2018, 38, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 3, 2021, 42, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 4, 2021, 39, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 4, 2022, 5, 8000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2022, 6, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 6, 2019, 6, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2019, 4, 2500);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2022, 6, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 6, 2019, 6, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2019, 4, 2500);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2018, 20, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2018, 15, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2018, 8, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2018, 31, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2021, 28, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 2, 2020, 17, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 2, 2020, 42, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2021, 45, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 2, 2022, 35, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 2, 2022, 27, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 2, 2019, 6, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 4, 2020, 37, 8000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2018, 20, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2018, 15, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2018, 8, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2018, 31, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2021, 28, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 2, 2020, 17, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 2, 2020, 42, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2021, 45, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 2, 2022, 35, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 2, 2022, 27, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 2, 2019, 6, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 4, 2020, 37, 8000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 4, 2020, 40, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 3, 2019, 20, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2019, 5, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 6, 2019, 14, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 6, 2021, 48, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 2, 2018, 38, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 6, 2021, 46, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 5, 2018, 43, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 3, 2019, 25, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 4, 2020, 23, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 3, 2018, 29, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 6, 2019, 41, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 1, 2022, 34, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 1, 2022, 43, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 3, 2019, 34, 2500);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 4, 2020, 40, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 3, 2019, 20, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2019, 5, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 6, 2019, 14, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 6, 2021, 48, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 2, 2018, 38, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 6, 2021, 46, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 5, 2018, 43, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 3, 2019, 25, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 4, 2020, 23, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 3, 2018, 29, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 6, 2019, 41, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 1, 2022, 34, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 1, 2022, 43, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 3, 2019, 34, 2500);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 2, 2021, 7, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 1, 2018, 2, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2020, 35, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 1, 2021, 14, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 2, 2020, 24, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 1, 2022, 26, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 1, 2018, 45, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 2, 2022, 43, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 1, 2018, 15, 8000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 2, 2021, 7, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 1, 2018, 2, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2020, 35, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 1, 2021, 14, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 2, 2020, 24, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 1, 2022, 26, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 1, 2018, 45, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 2, 2022, 43, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 1, 2018, 15, 8000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 3, 2018, 44, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 2, 2022, 11, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 1, 2020, 37, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2018, 31, 12000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 1, 2022, 13, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 3, 2018, 30, 1000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 3, 2018, 44, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 2, 2022, 11, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 1, 2020, 37, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2018, 31, 12000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 1, 2022, 13, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 3, 2018, 30, 1000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES (1, 'Nokia');
INSERT INTO Product (product_id, product_name) VALUES (2, 'Apple');
INSERT INTO Product (product_id, product_name) VALUES (3, 'Samsung');
INSERT INTO Product (product_id, product_name) VALUES (4, 'Sony');
INSERT INTO Product (product_id, product_name) VALUES (5, 'Dell');
INSERT INTO Product (product_id, product_name) VALUES (6, 'HP');
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 1, 2022, 35, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 5, 2018, 20, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 4, 2021, 48, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 2, 2019, 34, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 4, 2021, 43, 5000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Nokia');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Apple');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Samsung');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Sony');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Dell');
INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'HP');
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 1, 2022, 35, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 5, 2018, 20, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 4, 2021, 48, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 2, 2019, 34, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 4, 2021, 43, 5000);
```
