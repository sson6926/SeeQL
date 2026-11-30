---
title: "Tốc độ tăng trưởng chi tiêu qua các năm"
slug: "toc-do-tang-truong-chi-tieu-qua-cac-nam"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `user_transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| product_id | int |
| spend | decimal |
| transaction_date | datetime |

`transaction_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã giao dịch `transaction_id`, mã sản phẩm `product_id`, số tiền chi tiêu `spend` và thời điểm giao dịch `transaction_date`.

Viết một giải pháp SQL để tính **tốc độ tăng trưởng so với cùng kỳ năm trước (Year-on-Year Growth Rate - YoY)** cho tổng chi tiêu của **từng sản phẩm**.

Bảng kết quả cần bao gồm các cột sau:
- `year`: Năm của giao dịch.
- `product_id`: Mã sản phẩm.
- `curr_year_spend`: Tổng chi tiêu của sản phẩm trong năm hiện tại.
- `prev_year_spend`: Tổng chi tiêu của sản phẩm trong năm liền trước (`year - 1`). Nếu năm liền trước không có dữ liệu chi tiêu, giá trị là `NULL`.
- `yoy_rate`: Tỷ lệ phần trăm tăng trưởng so với năm trước theo công thức:  
  `ROUND((curr_year_spend - prev_year_spend) / prev_year_spend * 100, 2)`. Nếu `prev_year_spend` là `NULL`, `yoy_rate` cũng là `NULL`.

Trả về bảng kết quả sắp xếp theo `product_id` **tăng dần**, sau đó theo `year` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `user_transactions`:

| transaction_id | product_id | spend | transaction_date |
| :--- | :--- | :--- | :--- |
| 1341 | 123424 | 1500.60 | 2019-12-31 12:00:00 |
| 1423 | 123424 | 1000.20 | 2020-12-31 12:00:00 |
| 1623 | 123424 | 1246.44 | 2021-12-31 12:00:00 |
| 1322 | 123424 | 2145.32 | 2022-12-31 12:00:00 |

#### Kết quả đầu ra (Output):

| year | product_id | curr_year_spend | prev_year_spend | yoy_rate |
| :--- | :--- | :--- | :--- | :--- |
| 2019 | 123424 | 1500.60 | null | null |
| 2020 | 123424 | 1000.20 | 1500.60 | -33.35 |
| 2021 | 123424 | 1246.44 | 1000.20 | 24.62 |
| 2022 | 123424 | 2145.32 | 1246.44 | 72.12 |

#### Giải thích:

- Đối với sản phẩm 123424:
  - Năm 2019: Tổng chi 1500.60. Không có năm trước (2018) -> `prev_year_spend = null`, `yoy_rate = null`.
  - Năm 2020: Tổng chi 1000.20. Năm 2019 chi 1500.60. YoY = (1000.20 - 1500.60) / 1500.60 * 100 = -33.35%.
  - Năm 2021: Tổng chi 1246.44. YoY = (1246.44 - 1000.20) / 1000.20 * 100 = 24.62%.
  - Năm 2022: Tổng chi 2145.32. YoY = (2145.32 - 1246.44) / 1246.44 * 100 = 72.12%.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        product_id,
        YEAR(transaction_date) AS year,
        SUM(spend) AS curr_year_spend
    FROM user_transactions
    GROUP BY product_id, YEAR(transaction_date)
),
S AS (
    SELECT
        t1.year,
        t1.product_id,
        t1.curr_year_spend,
        t2.curr_year_spend AS prev_year_spend
    FROM T t1
    LEFT JOIN T t2 ON t1.product_id = t2.product_id AND t1.year = t2.year + 1
)
SELECT
    year,
    product_id,
    curr_year_spend,
    prev_year_spend,
    ROUND((curr_year_spend - prev_year_spend) / prev_year_spend * 100, 2) AS yoy_rate
FROM S
ORDER BY product_id ASC, year ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [product_id],
        YEAR([transaction_date]) AS [year],
        SUM([spend]) AS curr_year_spend
    FROM [user_transactions]
    GROUP BY [product_id], YEAR([transaction_date])
),
S AS (
    SELECT
        t1.[year],
        t1.[product_id],
        t1.curr_year_spend,
        t2.curr_year_spend AS prev_year_spend
    FROM T t1
    LEFT JOIN T t2 ON t1.[product_id] = t2.[product_id] AND t1.[year] = t2.[year] + 1
)
SELECT
    [year],
    [product_id],
    curr_year_spend,
    prev_year_spend,
    ROUND((curr_year_spend - prev_year_spend) * 100.0 / prev_year_spend, 2) AS yoy_rate
FROM S
ORDER BY [product_id] ASC, [year] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS user_transactions (
    transaction_id INT,
    product_id INT,
    spend DECIMAL(10, 2),
    transaction_date DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'user_transactions')
CREATE TABLE [user_transactions] (
    [transaction_id] INT,
    [product_id] INT,
    [spend] DECIMAL(10, 2),
    [transaction_date] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1341, 123424, 1500.6, '2019-12-31 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1423, 123424, 1000.2, '2020-12-31 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1623, 123424, 1246.44, '2021-12-31 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1322, 123424, 2145.32, '2022-12-31 12:00:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1341, 123424, 1500.6, '2019-12-31 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1423, 123424, 1000.2, '2020-12-31 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1623, 123424, 1246.44, '2021-12-31 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1322, 123424, 2145.32, '2022-12-31 12:00:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 100, 500.0, '2021-05-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 100, 600.0, '2022-05-01 10:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 100, 500.0, '2021-05-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 100, 600.0, '2022-05-01 10:00:00');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 10, 100.0, '2020-01-01 10:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 10, 100.0, '2020-01-01 10:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 10, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 10, 100.0, '2022-01-01 10:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 10, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 10, 100.0, '2022-01-01 10:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 20, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 20, 100.0, '2021-01-01 10:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 20, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 20, 100.0, '2021-01-01 10:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 20, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 20, 200.0, '2021-01-01 10:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 20, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 20, 200.0, '2021-01-01 10:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 20, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 20, 50.0, '2021-01-01 10:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 20, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 20, 50.0, '2021-01-01 10:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 30, 50.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 30, 50.0, '2020-06-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 30, 150.0, '2021-01-01 10:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 30, 50.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 30, 50.0, '2020-06-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 30, 150.0, '2021-01-01 10:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 1, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 2, 200.0, '2020-01-01 10:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 1, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 2, 200.0, '2020-01-01 10:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 50, 100.0, '2019-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 50, 200.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 50, 300.0, '2021-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (4, 50, 400.0, '2022-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (5, 50, 500.0, '2023-01-01 10:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 50, 100.0, '2019-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 50, 200.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 50, 300.0, '2021-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (4, 50, 400.0, '2022-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (5, 50, 500.0, '2023-01-01 10:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 70, 1000.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 70, 1000.0, '2021-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 71, 500.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (4, 71, 600.0, '2021-01-01 10:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 70, 1000.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 70, 1000.0, '2021-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 71, 500.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (4, 71, 600.0, '2021-01-01 10:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 81, 10.0, '2020-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 80, 20.0, '2020-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 81, 30.0, '2021-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (4, 80, 40.0, '2021-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (5, 81, 50.0, '2021-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (6, 80, 60.0, '2022-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (7, 81, 70.0, '2022-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (8, 80, 80.0, '2022-05-01 12:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (9, 81, 90.0, '2023-05-01 12:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 81, 10.0, '2020-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 80, 20.0, '2020-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 81, 30.0, '2021-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (4, 80, 40.0, '2021-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (5, 81, 50.0, '2021-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (6, 80, 60.0, '2022-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (7, 81, 70.0, '2022-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (8, 80, 80.0, '2022-05-01 12:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (9, 81, 90.0, '2023-05-01 12:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 90, 0.01, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 90, 1000.0, '2021-01-01 10:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 90, 0.01, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 90, 1000.0, '2021-01-01 10:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 95, 123.45, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 95, 234.56, '2021-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 95, 345.67, '2022-01-01 10:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 95, 123.45, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 95, 234.56, '2021-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 95, 345.67, '2022-01-01 10:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 101, 100.0, '2019-12-31 23:59:59');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 101, 200.0, '2020-01-01 00:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 101, 100.0, '2019-12-31 23:59:59');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 101, 200.0, '2020-01-01 00:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 201, 9999.99, '2020-06-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 201, 9999.99, '2021-06-01 10:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 201, 9999.99, '2020-06-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 201, 9999.99, '2021-06-01 10:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 301, 10.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 301, 20.0, '2022-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 301, 30.0, '2023-01-01 10:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 301, 10.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 301, 20.0, '2022-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 301, 30.0, '2023-01-01 10:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 401, 50.0, '2021-03-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 401, 50.0, '2021-09-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 401, 25.0, '2022-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (4, 401, 25.0, '2022-06-01 10:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 401, 50.0, '2021-03-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 401, 50.0, '2021-09-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 401, 25.0, '2022-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (4, 401, 25.0, '2022-06-01 10:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 501, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 502, 100.0, '2021-01-01 10:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 501, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 502, 100.0, '2021-01-01 10:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 600, 100.0, '2016-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 600, 100.0, '2017-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 600, 100.0, '2018-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (4, 600, 100.0, '2019-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (5, 600, 100.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (6, 600, 100.0, '2021-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (7, 600, 100.0, '2022-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (8, 600, 100.0, '2023-01-01 10:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 600, 100.0, '2016-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 600, 100.0, '2017-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 600, 100.0, '2018-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (4, 600, 100.0, '2019-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (5, 600, 100.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (6, 600, 100.0, '2021-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (7, 600, 100.0, '2022-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (8, 600, 100.0, '2023-01-01 10:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 700, 33.33, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 700, 66.66, '2021-01-01 10:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 700, 33.33, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 700, 66.66, '2021-01-01 10:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 800, 10.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 800, 9.99, '2021-01-01 10:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 800, 10.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 800, 9.99, '2021-01-01 10:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (1, 900, 1000.0, '2020-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (2, 900, 1000.0, '2021-01-01 10:00:00');
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (3, 900, 2000.0, '2022-01-01 10:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (1, 900, 1000.0, '2020-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (2, 900, 1000.0, '2021-01-01 10:00:00');
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (3, 900, 2000.0, '2022-01-01 10:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO user_transactions (transaction_id, product_id, spend, transaction_date) VALUES (999, 999, 50.0, '2023-01-01 10:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [user_transactions] ([transaction_id], [product_id], [spend], [transaction_date]) VALUES (999, 999, 50.0, '2023-01-01 10:00:00');
```
