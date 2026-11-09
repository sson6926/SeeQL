---
title: "Tổng doanh số bán hàng theo năm"
slug: "tong-doanh-so-ban-hang-theo-nam"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "DATE TIME", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Product`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`product_name` là tên của sản phẩm.

Bảng: `Sales`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| period_start | date |
| period_end | date |
| average_daily_sales | int |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`period_start` và `period_end` thể hiện ngày bắt đầu và ngày kết thúc của khoảng thời gian bán hàng (tính cả hai ngày này).  
Cột `average_daily_sales` lưu giá trị doanh số bán trung bình mỗi ngày của sản phẩm trong khoảng thời gian đó.  
Thời gian bán hàng của các sản phẩm nằm trong khoảng từ năm 2018 đến năm 2020.

Viết giải pháp SQL để báo cáo tổng doanh số bán hàng (`total_amount`) của từng sản phẩm cho từng năm báo cáo (`report_year` từ '2018' đến '2020'). Chỉ trả về các năm mà sản phẩm có phát sinh doanh số.

Tổng doanh số bán hàng trong một năm được tính bằng: `average_daily_sales` nhân với số ngày bán hàng của sản phẩm đó trong năm tương ứng.

Trả về bảng kết quả được sắp xếp theo `product_id` và `report_year` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Product`:

| product_id | product_name |
| :--- | :--- |
| 1 | LC Phone |
| 2 | LC T-Shirt |
| 3 | LC Keychain |

Bảng `Sales`:

| product_id | period_start | period_end | average_daily_sales |
| :--- | :--- | :--- | :--- |
| 1 | 2019-01-25 | 2019-02-28 | 100 |
| 2 | 2018-12-01 | 2020-01-01 | 10 |
| 3 | 2019-12-01 | 2020-01-31 | 1 |

#### Kết quả đầu ra (Output):

| product_id | product_name | report_year | total_amount |
| :--- | :--- | :--- | :--- |
| 1 | LC Phone | 2019 | 3500 |
| 2 | LC T-Shirt | 2018 | 310 |
| 2 | LC T-Shirt | 2019 | 3650 |
| 2 | LC T-Shirt | 2020 | 10 |
| 3 | LC Keychain | 2019 | 31 |
| 3 | LC Keychain | 2020 | 31 |

#### Giải thích:

- Sản phẩm 1 được bán từ 2019-01-25 đến 2019-02-28 (35 ngày trong năm 2019). Doanh số: 35 * 100 = 3500.
- Sản phẩm 2:
  - Năm 2018: 31 ngày (tháng 12), doanh số: 31 * 10 = 310.
  - Năm 2019: 365 ngày (cả năm), doanh số: 365 * 10 = 3650.
  - Năm 2020: 1 ngày (2020-01-01), doanh số: 1 * 10 = 10.
- Sản phẩm 3:
  - Năm 2019: 31 ngày (tháng 12), doanh số: 31 * 1 = 31.
  - Năm 2020: 31 ngày (tháng 1), doanh số: 31 * 1 = 31.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s.product_id,
    p.product_name,
    y.report_year,
    s.average_daily_sales * (
        DATEDIFF(
            LEAST(s.period_end, y.year_end),
            GREATEST(s.period_start, y.year_start)
        ) + 1
    ) AS total_amount
FROM Sales s
JOIN Product p ON s.product_id = p.product_id
JOIN (
    SELECT '2018' AS report_year, CAST('2018-01-01' AS DATE) AS year_start, CAST('2018-12-31' AS DATE) AS year_end
    UNION ALL
    SELECT '2019' AS report_year, CAST('2019-01-01' AS DATE) AS year_start, CAST('2019-12-31' AS DATE) AS year_end
    UNION ALL
    SELECT '2020' AS report_year, CAST('2020-01-01' AS DATE) AS year_start, CAST('2020-12-31' AS DATE) AS year_end
) y ON s.period_start <= y.year_end AND s.period_end >= y.year_start
ORDER BY s.product_id, y.report_year;
```

```sql:solution:mssql
SELECT
    s.[product_id],
    p.[product_name],
    y.[report_year],
    s.[average_daily_sales] * (
        DATEDIFF(
            day,
            CASE WHEN s.[period_start] > y.[year_start] THEN s.[period_start] ELSE y.[year_start] END,
            CASE WHEN s.[period_end] < y.[year_end] THEN s.[period_end] ELSE y.[year_end] END
        ) + 1
    ) AS total_amount
FROM [Sales] s
JOIN [Product] p ON s.[product_id] = p.[product_id]
JOIN (
    SELECT '2018' AS report_year, CAST('2018-01-01' AS DATE) AS year_start, CAST('2018-12-31' AS DATE) AS year_end
    UNION ALL
    SELECT '2019' AS report_year, CAST('2019-01-01' AS DATE) AS year_start, CAST('2019-12-31' AS DATE) AS year_end
    UNION ALL
    SELECT '2020' AS report_year, CAST('2020-01-01' AS DATE) AS year_start, CAST('2020-12-31' AS DATE) AS year_end
) y ON s.[period_start] <= y.[year_end] AND s.[period_end] >= y.[year_start]
ORDER BY s.[product_id], y.[report_year];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Product (
    product_id INT,
    product_name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Sales (
    product_id INT,
    period_start DATE,
    period_end DATE,
    average_daily_sales INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Product')
CREATE TABLE [Product] (
    [product_id] INT,
    [product_name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sales')
CREATE TABLE [Sales] (
    [product_id] INT,
    [period_start] DATE,
    [period_end] DATE,
    [average_daily_sales] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'LC Phone ');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'LC T-Shirt');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'LC Keychain');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-01-25', '2019-02-28', '100');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2020-01-01', '10');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-12-01', '2020-01-31', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'LC Phone ');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'LC T-Shirt');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'LC Keychain');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-01-25', '2019-02-28', 100);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2020-01-01', 10);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-12-01', '2020-01-31', 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'LC Phone ');

INSERT INTO Product (product_id, product_name) VALUES ('1', 'LC Phone ');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'LC T-Shirt');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'LC T-Shirt');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'LC Keychain');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'LC Keychain');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-01-25', '2019-02-28', '100');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-01-25', '2019-02-28', '100');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2020-01-01', '10');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2020-01-01', '10');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-12-01', '2020-01-31', '1');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-12-01', '2020-01-31', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'LC Phone ');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'LC Phone ');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'LC T-Shirt');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'LC T-Shirt');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'LC Keychain');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'LC Keychain');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-01-25', '2019-02-28', 100);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-01-25', '2019-02-28', 100);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2020-01-01', 10);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2020-01-01', 10);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-12-01', '2020-01-31', 1);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-12-01', '2020-01-31', 1);
```

```testcase:003-sample:sample:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'LC Phone ');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'LC Phone ');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Keyboard');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-05-10', '2018-05-10', '50');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Keyboard');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-05-10', '2018-05-10', 50);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Mouse');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-01-01', '2019-12-31', '20');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Mouse');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-01-01', '2019-12-31', 20);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Monitor');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2020-01-01', '2020-12-31', '10');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Monitor');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2020-01-01', '2020-12-31', 10);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Laptop');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-06-01', '2020-06-01', '5');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Laptop');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-06-01', '2020-06-01', 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'P1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'P2');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-01-01', '2018-01-10', '100');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2020-12-25', '2020-12-31', '200');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'P1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'P2');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-01-01', '2018-01-10', 100);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2020-12-25', '2020-12-31', 200);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Phone_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Tablet_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Pen_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2020-02-01', '2020-02-29', '22');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2019-02-15', '50');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2020-03-01', '2020-12-31', '73');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Phone_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Tablet_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Pen_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2020-02-01', '2020-02-29', 22);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2019-02-15', 50);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2020-03-01', '2020-12-31', 73);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Desk_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Phone_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Bottle_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Tablet_4');

INSERT INTO Product (product_id, product_name) VALUES ('5', 'Desk_5');

INSERT INTO Product (product_id, product_name) VALUES ('6', 'Phone_6');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-01-01', '2019-12-31', '70');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-01-01', '2019-12-31', '24');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2018-05-01', '2020-05-01', '30');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2018-12-01', '2019-02-15', '11');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('5', '2018-12-01', '2019-02-15', '78');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('6', '2018-05-01', '2020-05-01', '65');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Desk_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Phone_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Bottle_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Tablet_4');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Desk_5');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'Phone_6');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-01-01', '2019-12-31', 70);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-01-01', '2019-12-31', 24);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2018-05-01', '2020-05-01', 30);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2018-12-01', '2019-02-15', 11);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (5, '2018-12-01', '2019-02-15', 78);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (6, '2018-05-01', '2020-05-01', 65);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Tablet_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Watch_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Watch_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-01-01', '2019-12-31', '19');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2020-03-01', '2020-12-31', '81');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2018-04-15', '2018-11-20', '32');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Tablet_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Watch_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Watch_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-01-01', '2019-12-31', 19);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2020-03-01', '2020-12-31', 81);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2018-04-15', '2018-11-20', 32);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Chair_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Book_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Phone_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Lamp_4');

INSERT INTO Product (product_id, product_name) VALUES ('5', 'Book_5');

INSERT INTO Product (product_id, product_name) VALUES ('6', 'Book_6');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2020-02-01', '2020-02-29', '49');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-01-01', '2019-12-31', '55');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2020-03-01', '2020-12-31', '51');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2018-12-01', '2019-02-15', '47');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('5', '2018-04-15', '2018-11-20', '76');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('6', '2019-10-10', '2020-01-20', '56');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Chair_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Book_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Phone_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Lamp_4');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Book_5');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'Book_6');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2020-02-01', '2020-02-29', 49);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-01-01', '2019-12-31', 55);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2020-03-01', '2020-12-31', 51);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2018-12-01', '2019-02-15', 47);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (5, '2018-04-15', '2018-11-20', 76);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (6, '2019-10-10', '2020-01-20', 56);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Tablet_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Pen_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Watch_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-05-01', '2020-05-01', '86');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2020-02-01', '2020-02-29', '82');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-01-01', '2019-12-31', '58');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Tablet_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Pen_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Watch_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-05-01', '2020-05-01', 86);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2020-02-01', '2020-02-29', 82);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-01-01', '2019-12-31', 58);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Book_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Book_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Lamp_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Tablet_4');

INSERT INTO Product (product_id, product_name) VALUES ('5', 'Chair_5');

INSERT INTO Product (product_id, product_name) VALUES ('6', 'Pen_6');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2020-03-01', '2020-12-31', '32');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-01-01', '2019-12-31', '80');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-01-01', '2019-12-31', '48');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2018-01-01', '2018-03-31', '51');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('5', '2018-05-01', '2020-05-01', '23');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('6', '2018-04-15', '2018-11-20', '100');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Book_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Book_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Lamp_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Tablet_4');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Chair_5');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'Pen_6');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2020-03-01', '2020-12-31', 32);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-01-01', '2019-12-31', 80);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-01-01', '2019-12-31', 48);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2018-01-01', '2018-03-31', 51);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (5, '2018-05-01', '2020-05-01', 23);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (6, '2018-04-15', '2018-11-20', 100);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Bottle_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Lamp_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Watch_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Lamp_4');

INSERT INTO Product (product_id, product_name) VALUES ('5', 'Bottle_5');

INSERT INTO Product (product_id, product_name) VALUES ('6', 'Phone_6');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-10-10', '2020-01-20', '54');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-03-01', '2019-09-30', '41');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-03-01', '2019-09-30', '85');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2019-03-01', '2019-09-30', '67');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('5', '2018-12-01', '2019-02-15', '19');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('6', '2018-05-01', '2020-05-01', '69');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Bottle_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Lamp_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Watch_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Lamp_4');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Bottle_5');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'Phone_6');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-10-10', '2020-01-20', 54);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-03-01', '2019-09-30', 41);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-03-01', '2019-09-30', 85);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2019-03-01', '2019-09-30', 67);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (5, '2018-12-01', '2019-02-15', 19);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (6, '2018-05-01', '2020-05-01', 69);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Desk_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Bottle_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Chair_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-04-15', '2018-11-20', '31');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-10-10', '2020-01-20', '20');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2018-04-15', '2018-11-20', '100');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Desk_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Bottle_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Chair_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-04-15', '2018-11-20', 31);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-10-10', '2020-01-20', 20);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2018-04-15', '2018-11-20', 100);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Desk_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Bag_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Watch_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2020-03-01', '2020-12-31', '36');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-10-10', '2020-01-20', '94');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2020-03-01', '2020-12-31', '96');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Desk_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Bag_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Watch_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2020-03-01', '2020-12-31', 36);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-10-10', '2020-01-20', 94);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2020-03-01', '2020-12-31', 96);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Bottle_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Pen_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Watch_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-03-01', '2019-09-30', '88');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-03-01', '2019-09-30', '3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-03-01', '2019-09-30', '60');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Bottle_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Pen_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Watch_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-03-01', '2019-09-30', 88);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-03-01', '2019-09-30', 3);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-03-01', '2019-09-30', 60);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Book_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Chair_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Bottle_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Desk_4');

INSERT INTO Product (product_id, product_name) VALUES ('5', 'Bottle_5');

INSERT INTO Product (product_id, product_name) VALUES ('6', 'Bottle_6');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2019-03-01', '2019-09-30', '34');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2019-02-15', '92');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2018-05-01', '2020-05-01', '18');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2019-10-10', '2020-01-20', '36');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('5', '2019-03-01', '2019-09-30', '24');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('6', '2019-03-01', '2019-09-30', '91');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Book_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Chair_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Bottle_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Desk_4');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Bottle_5');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (6, 'Bottle_6');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2019-03-01', '2019-09-30', 34);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2019-02-15', 92);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2018-05-01', '2020-05-01', 18);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2019-10-10', '2020-01-20', 36);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (5, '2019-03-01', '2019-09-30', 24);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (6, '2019-03-01', '2019-09-30', 91);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Chair_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Chair_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Lamp_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-04-15', '2018-11-20', '61');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2019-02-15', '36');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2018-12-01', '2019-02-15', '8');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Chair_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Chair_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Lamp_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-04-15', '2018-11-20', 61);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2019-02-15', 36);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2018-12-01', '2019-02-15', 8);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Lamp_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Phone_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Chair_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-12-01', '2019-02-15', '58');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2020-03-01', '2020-12-31', '62');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2020-02-01', '2020-02-29', '70');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Lamp_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Phone_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Chair_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-12-01', '2019-02-15', 58);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2020-03-01', '2020-12-31', 62);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2020-02-01', '2020-02-29', 70);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Watch_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Book_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Desk_3');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-05-01', '2020-05-01', '88');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-12-01', '2019-02-15', '92');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-10-10', '2020-01-20', '75');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Watch_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Book_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Desk_3');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-05-01', '2020-05-01', 88);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-12-01', '2019-02-15', 92);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-10-10', '2020-01-20', 75);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Tablet_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Book_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Tablet_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Desk_4');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-12-01', '2019-02-15', '62');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2018-04-15', '2018-11-20', '12');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-03-01', '2019-09-30', '57');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2019-10-10', '2020-01-20', '65');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Tablet_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Book_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Tablet_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Desk_4');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-12-01', '2019-02-15', 62);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2018-04-15', '2018-11-20', 12);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-03-01', '2019-09-30', 57);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2019-10-10', '2020-01-20', 65);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Product (product_id, product_name) VALUES ('1', 'Tablet_1');

INSERT INTO Product (product_id, product_name) VALUES ('2', 'Pen_2');

INSERT INTO Product (product_id, product_name) VALUES ('3', 'Lamp_3');

INSERT INTO Product (product_id, product_name) VALUES ('4', 'Chair_4');

INSERT INTO Product (product_id, product_name) VALUES ('5', 'Book_5');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('1', '2018-12-01', '2019-02-15', '61');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('2', '2019-10-10', '2020-01-20', '13');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('3', '2019-10-10', '2020-01-20', '71');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('4', '2018-04-15', '2018-11-20', '16');

INSERT INTO Sales (product_id, period_start, period_end, average_daily_sales) VALUES ('5', '2018-12-01', '2019-02-15', '100');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Product] ([product_id], [product_name]) VALUES (1, 'Tablet_1');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (2, 'Pen_2');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (3, 'Lamp_3');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (4, 'Chair_4');

INSERT INTO [Product] ([product_id], [product_name]) VALUES (5, 'Book_5');

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (1, '2018-12-01', '2019-02-15', 61);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (2, '2019-10-10', '2020-01-20', 13);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (3, '2019-10-10', '2020-01-20', 71);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (4, '2018-04-15', '2018-11-20', 16);

INSERT INTO [Sales] ([product_id], [period_start], [period_end], [average_daily_sales]) VALUES (5, '2018-12-01', '2019-02-15', 100);
```
