---
title: "Phân tích doanh số sản phẩm III"
slug: "phan-tich-doanh-so-san-pham-iii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "WINDOW FUNCTION", "GROUP BY"]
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
`product_id` là mã sản phẩm.  
Mỗi dòng trong bảng ghi nhận một lần bán hàng gồm mã giao dịch (`sale_id`), mã sản phẩm (`product_id`), năm bán (`year`), số lượng bán (`quantity`) và đơn giá bán (`price`).

Viết giải pháp SQL để báo cáo thông tin mã sản phẩm (`product_id`), năm đầu tiên sản phẩm đó được bán (`first_year`), số lượng (`quantity`), và đơn giá (`price`) trong tất cả các giao dịch bán của **năm đầu tiên** đó.

Nếu trong năm đầu tiên một sản phẩm có nhiều giao dịch bán khác nhau, hãy báo cáo toàn bộ các giao dịch đó.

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

#### Kết quả đầu ra (Output):

| product_id | first_year | quantity | price |
| :--- | :--- | :--- | :--- |
| 100 | 2008 | 10 | 5000 |
| 200 | 2011 | 15 | 9000 |

#### Giải thích:

- Sản phẩm 100 được bán lần đầu tiên vào năm 2008 với số lượng 10 và giá 5000.
- Sản phẩm 200 được bán lần đầu tiên vào năm 2011 với số lượng 15 và giá 9000.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT product_id, year AS first_year, quantity, price
FROM Sales
WHERE (product_id, year) IN (
    SELECT product_id, MIN(year)
    FROM Sales
    GROUP BY product_id
);
```

```sql:solution:mssql
WITH RankedSales AS (
    SELECT [product_id], [year] AS first_year, [quantity], [price],
           DENSE_RANK() OVER (PARTITION BY [product_id] ORDER BY [year]) as rk
    FROM [Sales]
)
SELECT [product_id], [first_year], [quantity], [price]
FROM RankedSales
WHERE rk = 1;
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
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 100, 2008, 10, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2009, 12, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 200, 2011, 15, 9000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 100, 2008, 10, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2009, 12, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 200, 2011, 15, 9000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 100, 2010, 5, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2010, 8, 2500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2012, 10, 3000);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 100, 2010, 5, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2010, 8, 2500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2012, 10, 3000);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 5, 2019, 10, 100);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 5, 2019, 10, 100);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 300, 2016, 8, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 300, 2017, 30, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 300, 2018, 24, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 300, 2020, 11, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 300, 2017, 13, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2020, 1, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2019, 9, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 200, 2020, 27, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 200, 2019, 10, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 200, 2020, 7, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 200, 2016, 16, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 100, 2015, 27, 8000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 300, 2016, 8, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 300, 2017, 30, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 300, 2018, 24, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 300, 2020, 11, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 300, 2017, 13, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2020, 1, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2019, 9, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 200, 2020, 27, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 200, 2019, 10, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 200, 2020, 7, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 200, 2016, 16, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 100, 2015, 27, 8000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2015, 22, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 200, 2016, 12, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2019, 25, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 200, 2018, 16, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2020, 1, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 100, 2018, 30, 8000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2015, 22, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 200, 2016, 12, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2019, 25, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 200, 2018, 16, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2020, 1, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 100, 2018, 30, 8000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2019, 27, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2017, 14, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2019, 28, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 200, 2019, 29, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 100, 2020, 16, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2016, 26, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2017, 15, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 200, 2016, 18, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 200, 2017, 16, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 200, 2016, 4, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 200, 2020, 1, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 200, 2020, 3, 8000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2019, 27, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2017, 14, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2019, 28, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 200, 2019, 29, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 100, 2020, 16, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2016, 26, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2017, 15, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 200, 2016, 18, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 200, 2017, 16, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 200, 2016, 4, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 200, 2020, 1, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 200, 2020, 3, 8000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 400, 2020, 15, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 400, 2015, 21, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2020, 25, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 400, 2020, 13, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 300, 2018, 19, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 400, 2018, 17, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 300, 2018, 20, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2016, 13, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 400, 2017, 2, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 300, 2015, 17, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 100, 2017, 25, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 300, 2018, 3, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 400, 2020, 18, 8000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 400, 2020, 15, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 400, 2015, 21, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2020, 25, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 400, 2020, 13, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 300, 2018, 19, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 400, 2018, 17, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 300, 2018, 20, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2016, 13, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 400, 2017, 2, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 300, 2015, 17, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 100, 2017, 25, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 300, 2018, 3, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 400, 2020, 18, 8000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2015, 24, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 300, 2019, 27, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2020, 25, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 100, 2020, 26, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 300, 2020, 24, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 300, 2019, 20, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 300, 2018, 21, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2019, 18, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 200, 2016, 16, 1000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2015, 24, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 300, 2019, 27, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2020, 25, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 100, 2020, 26, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 300, 2020, 24, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 300, 2019, 20, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 300, 2018, 21, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2019, 18, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 200, 2016, 16, 1000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 400, 2015, 18, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2017, 17, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 500, 2016, 28, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 100, 2019, 28, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2018, 12, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 400, 2016, 3, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 400, 2019, 7, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 400, 2016, 18, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 100, 2016, 29, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 100, 2018, 24, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 500, 2015, 1, 2000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 400, 2015, 18, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2017, 17, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 500, 2016, 28, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 100, 2019, 28, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2018, 12, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 400, 2016, 3, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 400, 2019, 7, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 400, 2016, 18, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 100, 2016, 29, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 100, 2018, 24, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 500, 2015, 1, 2000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2017, 3, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 200, 2015, 5, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2015, 16, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 100, 2015, 25, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2017, 2, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2017, 22, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2018, 6, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2017, 16, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 100, 2020, 18, 1000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2017, 3, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 200, 2015, 5, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2015, 16, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 100, 2015, 25, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2017, 2, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2017, 22, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2018, 6, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2017, 16, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 100, 2020, 18, 1000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 300, 2016, 21, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 400, 2015, 19, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 400, 2015, 29, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 100, 2020, 7, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 400, 2018, 21, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2016, 16, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2020, 24, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 300, 2019, 29, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 100, 2015, 6, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 300, 2020, 15, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 300, 2017, 25, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 400, 2020, 2, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 200, 2015, 25, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 200, 2015, 27, 3500);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 300, 2016, 21, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 400, 2015, 19, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 400, 2015, 29, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 100, 2020, 7, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 400, 2018, 21, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2016, 16, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2020, 24, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 300, 2019, 29, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 100, 2015, 6, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 300, 2020, 15, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 300, 2017, 25, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 400, 2020, 2, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 200, 2015, 25, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 200, 2015, 27, 3500);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 300, 2017, 27, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 300, 2016, 7, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2018, 21, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 300, 2020, 10, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2016, 2, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2016, 11, 1000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 300, 2017, 27, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 300, 2016, 7, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2018, 21, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 300, 2020, 10, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2016, 2, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2016, 11, 1000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2017, 1, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2019, 5, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2017, 14, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 100, 2020, 22, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 100, 2015, 25, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 100, 2015, 9, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 200, 2017, 1, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2017, 10, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 200, 2018, 27, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 100, 2017, 18, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 100, 2016, 19, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 100, 2020, 12, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 100, 2015, 19, 3500);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2017, 1, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2019, 5, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2017, 14, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 100, 2020, 22, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 100, 2015, 25, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 100, 2015, 9, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 200, 2017, 1, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2017, 10, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 200, 2018, 27, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 100, 2017, 18, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 100, 2016, 19, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 100, 2020, 12, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 100, 2015, 19, 3500);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2017, 28, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2015, 3, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 300, 2018, 25, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 300, 2020, 12, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2020, 9, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 100, 2015, 30, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 200, 2017, 24, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 200, 2016, 23, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 200, 2020, 18, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 300, 2016, 8, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 300, 2015, 25, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 200, 2017, 11, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 300, 2015, 12, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 300, 2016, 17, 3500);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2017, 28, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2015, 3, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 300, 2018, 25, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 300, 2020, 12, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2020, 9, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 100, 2015, 30, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 200, 2017, 24, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 200, 2016, 23, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 200, 2020, 18, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 300, 2016, 8, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 300, 2015, 25, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 200, 2017, 11, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 300, 2015, 12, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 300, 2016, 17, 3500);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 100, 2019, 16, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 200, 2016, 17, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2016, 11, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 200, 2016, 27, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2017, 17, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 100, 2017, 30, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2018, 17, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2019, 30, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 100, 2019, 4, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 200, 2017, 7, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 200, 2016, 5, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 200, 2015, 20, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 100, 2017, 28, 3500);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 100, 2019, 16, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 200, 2016, 17, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2016, 11, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 200, 2016, 27, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2017, 17, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 100, 2017, 30, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2018, 17, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2019, 30, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 100, 2019, 4, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 200, 2017, 7, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 200, 2016, 5, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 200, 2015, 20, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 100, 2017, 28, 3500);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2017, 26, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2019, 18, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2018, 7, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 200, 2020, 1, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 100, 2018, 12, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2015, 18, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 200, 2018, 23, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2016, 19, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 100, 2016, 24, 8000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2017, 26, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2019, 18, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2018, 7, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 200, 2020, 1, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 100, 2018, 12, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2015, 18, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 200, 2018, 23, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2016, 19, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 100, 2016, 24, 8000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 500, 2016, 13, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2016, 19, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2017, 30, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 500, 2018, 8, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 300, 2015, 21, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 300, 2019, 28, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2015, 2, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 100, 2017, 1, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 500, 2019, 2, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 300, 2015, 14, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 400, 2015, 28, 8000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 500, 2016, 13, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2016, 19, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2017, 30, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 500, 2018, 8, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 300, 2015, 21, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 300, 2019, 28, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2015, 2, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 100, 2017, 1, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 500, 2019, 2, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 300, 2015, 14, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 400, 2015, 28, 8000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2016, 10, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2017, 3, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2018, 17, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 100, 2016, 4, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 100, 2015, 26, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2018, 11, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 100, 2018, 13, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 200, 2020, 8, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 200, 2019, 28, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 200, 2017, 1, 5000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2016, 10, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2017, 3, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2018, 17, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 100, 2016, 4, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 100, 2015, 26, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2018, 11, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 100, 2018, 13, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 200, 2020, 8, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 200, 2019, 28, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 200, 2017, 1, 5000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 500, 2015, 10, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 400, 2015, 16, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2015, 7, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 300, 2018, 23, 2000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 500, 2015, 10, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 400, 2015, 16, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2015, 7, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 300, 2018, 23, 2000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 300, 2019, 21, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 200, 2016, 25, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2015, 11, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 400, 2017, 3, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 300, 2018, 3, 2000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 300, 2019, 21, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 200, 2016, 25, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2015, 11, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 400, 2017, 3, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 300, 2018, 3, 2000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2019, 15, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 500, 2015, 20, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2016, 12, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 400, 2016, 27, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2017, 30, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2015, 7, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 300, 2020, 28, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 300, 2018, 1, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 300, 2020, 14, 8000);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2019, 15, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 500, 2015, 20, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2016, 12, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 400, 2016, 27, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2017, 30, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2015, 7, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 300, 2020, 28, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 300, 2018, 1, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 300, 2020, 14, 8000);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 200, 2015, 29, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2019, 22, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 200, 2015, 25, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 200, 2019, 28, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 200, 2016, 7, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2019, 21, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 200, 2015, 4, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 200, 2015, 8, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 100, 2017, 28, 5000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 200, 2015, 29, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2019, 22, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 200, 2015, 25, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 200, 2019, 28, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 200, 2016, 7, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2019, 21, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 200, 2015, 4, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 200, 2015, 8, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 100, 2017, 28, 5000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 100, 2016, 6, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2018, 18, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 100, 2016, 18, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 200, 2019, 17, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 100, 2016, 14, 1000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 100, 2016, 6, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2018, 18, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 100, 2016, 18, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 200, 2019, 17, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 100, 2016, 14, 1000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (1, 400, 2020, 26, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (2, 100, 2015, 9, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (3, 300, 2015, 17, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (4, 400, 2019, 23, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (5, 100, 2020, 18, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (6, 200, 2017, 11, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (7, 400, 2019, 29, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (8, 300, 2018, 11, 5000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (9, 300, 2019, 23, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (10, 300, 2019, 18, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (11, 200, 2018, 23, 3500);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (12, 400, 2018, 4, 8000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (13, 200, 2020, 9, 1000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (14, 100, 2015, 8, 2000);
INSERT INTO Sales (sale_id, product_id, year, quantity, price) VALUES (15, 400, 2018, 2, 2000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (1, 400, 2020, 26, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (2, 100, 2015, 9, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (3, 300, 2015, 17, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (4, 400, 2019, 23, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (5, 100, 2020, 18, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (6, 200, 2017, 11, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (7, 400, 2019, 29, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (8, 300, 2018, 11, 5000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (9, 300, 2019, 23, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (10, 300, 2019, 18, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (11, 200, 2018, 23, 3500);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (12, 400, 2018, 4, 8000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (13, 200, 2020, 9, 1000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (14, 100, 2015, 8, 2000);
INSERT INTO [Sales] ([sale_id], [product_id], [year], [quantity], [price]) VALUES (15, 400, 2018, 2, 2000);
```
