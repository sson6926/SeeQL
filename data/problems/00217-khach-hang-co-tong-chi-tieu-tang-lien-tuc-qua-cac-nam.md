---
title: "Khách hàng có tổng chi tiêu tăng liên tục qua các năm"
slug: "khach-hang-co-tong-chi-tieu-tang-lien-tuc-qua-cac-nam"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| customer_id | int |
| order_date | date |
| price | int |

`order_id` là khóa chính (cột chứa các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã đơn hàng `order_id`, mã khách hàng `customer_id`, ngày đặt hàng `order_date` và giá trị đơn hàng `price`.

Viết một giải pháp SQL để báo cáo mã khách hàng (`customer_id`) của những khách hàng có **tổng giá trị chi tiêu mua hàng tăng nghiêm ngặt (strictly increasing) qua từng năm**.

Quy định:
- **Tổng chi tiêu** của một khách hàng trong một năm là tổng giá trị `price` của tất cả các đơn hàng mà khách hàng đó đã thực hiện trong năm đó. Nếu trong một năm nào đó khách hàng không phát sinh đơn hàng, tổng chi tiêu của năm đó được coi là `0`.
- Năm bắt đầu xét cho mỗi khách hàng là năm có **đơn hàng đầu tiên** của khách hàng đó.
- Năm kết thúc xét cho mỗi khách hàng là năm có **đơn hàng cuối cùng** của khách hàng đó.
- Dãy chi tiêu được gọi là tăng nghiêm ngặt nếu tổng chi tiêu của mỗi năm tiếp theo đều lớn hơn năm liền trước (không bằng nhau và không giảm). Khách hàng có năm bị gián đoạn (chi tiêu bằng 0) sẽ không thỏa mãn điều kiện tăng liên tục.

Trả về bảng kết quả gồm cột `customer_id` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| order_id | customer_id | order_date | price |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2019-07-01 | 1100 |
| 2 | 1 | 2019-11-01 | 1200 |
| 3 | 1 | 2020-05-26 | 3000 |
| 4 | 1 | 2021-08-31 | 3100 |
| 5 | 1 | 2022-12-07 | 4700 |
| 6 | 2 | 2015-01-01 | 700 |
| 7 | 2 | 2017-11-07 | 1000 |
| 8 | 3 | 2017-01-01 | 900 |
| 9 | 3 | 2018-11-07 | 900 |

#### Kết quả đầu ra (Output):

| customer_id |
| :--- |
| 1 |

#### Giải thích:

- Khách hàng 1: Năm đầu tiên là 2019, năm cuối cùng là 2022.
  - 2019: `1100 + 1200 = 2300`
  - 2020: `3000`
  - 2021: `3100`
  - 2022: `4700`
  Dãy tổng chi tiêu: 2300 < 3000 < 3100 < 4700 là tăng nghiêm ngặt qua từng năm liên tiếp -> Khách hàng 1 thỏa mãn.
- Khách hàng 2: Năm đầu là 2015, năm cuối là 2017.
  - 2015: 700
  - 2016: 0 (không có đơn hàng nào)
  - 2017: 1000
  Dãy chi tiêu: 700 -> 0 -> 1000 không tăng nghiêm ngặt (do giảm về 0 vào năm 2016).
- Khách hàng 3: Năm đầu là 2017, năm cuối là 2018.
  - 2017: 900
  - 2018: 900
  Chi tiêu hai năm bằng nhau, không tăng nghiêm ngặt.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    customer_id
FROM
    (
        SELECT
            customer_id,
            YEAR(order_date) AS yr,
            SUM(price) AS total,
            YEAR(order_date) - RANK() OVER (
                PARTITION BY customer_id
                ORDER BY SUM(price)
            ) AS rk
        FROM Orders
        GROUP BY customer_id, YEAR(order_date)
    ) AS t
GROUP BY customer_id
HAVING COUNT(DISTINCT rk) = 1;
```

```sql:solution:mssql
SELECT
    [customer_id]
FROM
    (
        SELECT
            [customer_id],
            YEAR([order_date]) AS yr,
            SUM([price]) AS total,
            YEAR([order_date]) - RANK() OVER (
                PARTITION BY [customer_id]
                ORDER BY SUM([price])
            ) AS rk
        FROM [Orders]
        GROUP BY [customer_id], YEAR([order_date])
    ) AS t
GROUP BY [customer_id]
HAVING COUNT(DISTINCT rk) = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    customer_id INT,
    order_date DATE,
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [customer_id] INT,
    [order_date] DATE,
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('1', '1', '2019-07-01', '1100');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('2', '1', '2019-11-01', '1200');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('3', '1', '2020-05-26', '3000');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('4', '1', '2021-08-31', '3100');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('5', '1', '2022-12-07', '4700');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('6', '2', '2015-01-01', '700');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('7', '2', '2017-11-07', '1000');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('8', '3', '2017-01-01', '900');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('9', '3', '2018-11-07', '900');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('1', '1', '2019-07-01', '1100');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('2', '1', '2019-11-01', '1200');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('3', '1', '2020-05-26', '3000');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('4', '1', '2021-08-31', '3100');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('5', '1', '2022-12-07', '4700');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('6', '2', '2015-01-01', '700');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('7', '2', '2017-11-07', '1000');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('8', '3', '2017-01-01', '900');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('9', '3', '2018-11-07', '900');
```

```testcase:002-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('1', '1', '2019-07-01', '1100');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('1', '1', '2019-07-01', '1100');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('2', '1', '2019-11-01', '1200');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('2', '1', '2019-11-01', '1200');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('3', '1', '2020-05-26', '3000');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('3', '1', '2020-05-26', '3000');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('4', '1', '2021-08-31', '3100');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('4', '1', '2021-08-31', '3100');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('5', '1', '2022-12-07', '4700');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('5', '1', '2022-12-07', '4700');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('6', '2', '2015-01-01', '700');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('6', '2', '2015-01-01', '700');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('7', '2', '2017-11-07', '1000');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('7', '2', '2017-11-07', '1000');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('8', '3', '2017-01-01', '900');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('8', '3', '2017-01-01', '900');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('9', '3', '2018-11-07', '900');
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('9', '3', '2018-11-07', '900');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('1', '1', '2019-07-01', '1100');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('1', '1', '2019-07-01', '1100');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('2', '1', '2019-11-01', '1200');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('2', '1', '2019-11-01', '1200');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('3', '1', '2020-05-26', '3000');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('3', '1', '2020-05-26', '3000');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('4', '1', '2021-08-31', '3100');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('4', '1', '2021-08-31', '3100');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('5', '1', '2022-12-07', '4700');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('5', '1', '2022-12-07', '4700');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('6', '2', '2015-01-01', '700');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('6', '2', '2015-01-01', '700');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('7', '2', '2017-11-07', '1000');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('7', '2', '2017-11-07', '1000');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('8', '3', '2017-01-01', '900');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('8', '3', '2017-01-01', '900');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('9', '3', '2018-11-07', '900');
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('9', '3', '2018-11-07', '900');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES ('1', '1', '2019-07-01', '1100');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES ('1', '1', '2019-07-01', '1100');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-01-01', 500);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-01-01', 500);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-01-01', 500), (2, 1, '2021-01-01', 300);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-01-01', 500), (2, 1, '2021-01-01', 300);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 10, '2019-01-01', 100), (2, 10, '2020-01-01', 200), (3, 10, '2021-01-01', 300);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 10, '2019-01-01', 100), (2, 10, '2020-01-01', 200), (3, 10, '2021-01-01', 300);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2022-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2022-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (7, 3, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (9, 3, '2022-06-01', 200);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2022-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2022-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (7, 3, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (9, 3, '2022-06-01', 200);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2018-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2020-06-01', 600);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2018-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2020-06-01', 600);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2019-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2021-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2019-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2021-06-01', 600);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2019-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2021-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2019-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2021-06-01', 600);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2022-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2022-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (7, 3, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (9, 3, '2022-06-01', 600);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2022-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2022-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (7, 3, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (9, 3, '2022-06-01', 600);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2018-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2020-06-01', 200);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2018-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2020-06-01', 200);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2019-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2021-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2019-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2021-06-01', 200);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2019-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2021-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2019-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2021-06-01', 200);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2022-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2022-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (7, 3, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (9, 3, '2022-06-01', 200);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2022-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2022-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (7, 3, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (9, 3, '2022-06-01', 200);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2018-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2020-06-01', 600);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2018-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2020-06-01', 600);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2019-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2021-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2019-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2021-06-01', 600);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2019-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2021-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2019-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2021-06-01', 600);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2022-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2022-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (7, 3, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (9, 3, '2022-06-01', 600);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2022-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2022-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (7, 3, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (9, 3, '2022-06-01', 600);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2018-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2020-06-01', 200);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2018-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2020-06-01', 200);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2019-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2021-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2019-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2021-06-01', 200);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2019-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2021-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2019-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2021-06-01', 200);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2022-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2022-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (7, 3, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (9, 3, '2022-06-01', 200);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2022-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2022-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (7, 3, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (9, 3, '2022-06-01', 200);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2018-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2020-06-01', 600);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2018-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2020-06-01', 600);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2019-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2021-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2019-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2021-06-01', 600);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2019-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2021-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2019-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2021-06-01', 600);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2022-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2020-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2022-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (7, 3, '2020-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (9, 3, '2022-06-01', 600);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2022-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2020-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2022-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (7, 3, '2020-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (8, 3, '2021-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (9, 3, '2022-06-01', 600);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2018-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2020-06-01', 200);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2018-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2019-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2020-06-01', 200);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (1, 1, '2019-06-01', 200);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (3, 1, '2021-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (4, 2, '2019-06-01', 600);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO Orders (order_id, customer_id, order_date, price) VALUES (6, 2, '2021-06-01', 200);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (1, 1, '2019-06-01', 200);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (2, 1, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (3, 1, '2021-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (4, 2, '2019-06-01', 600);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (5, 2, '2020-06-01', 400);
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [price]) VALUES (6, 2, '2021-06-01', 200);
```

