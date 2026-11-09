---
title: "Giao đồ ăn ngay lập tức III"
slug: "giao-do-an-ngay-lap-tuc-iii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Delivery`

| Column Name | Type |
| :--- | :--- |
| delivery_id | int |
| customer_id | int |
| order_date | date |
| customer_pref_delivery_date | date |

`delivery_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một đơn giao đồ ăn, bao gồm mã đơn (`delivery_id`), mã khách hàng (`customer_id`), ngày đặt hàng (`order_date`) và ngày giao hàng mong muốn của khách (`customer_pref_delivery_date`).

Nếu ngày giao hàng mong muốn của khách hàng trùng với ngày đặt hàng (`customer_pref_delivery_date = order_date`), đơn hàng đó được gọi là **giao ngay lập tức** (immediate); ngược lại được gọi là **lên lịch trước** (scheduled).

Viết một giải pháp SQL để tìm tỷ lệ phần trăm đơn hàng giao ngay lập tức cho từng ngày đặt hàng (`order_date`), làm tròn kết quả đến **2 chữ số thập phân**.

Trả về bảng kết quả được sắp xếp theo `order_date` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Delivery`:

| delivery_id | customer_id | order_date | customer_pref_delivery_date |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2019-08-01 | 2019-08-02 |
| 2 | 2 | 2019-08-02 | 2019-08-02 |
| 3 | 1 | 2019-08-01 | 2019-08-01 |
| 4 | 3 | 2019-08-01 | 2019-08-01 |
| 5 | 3 | 2019-08-02 | 2019-08-03 |
| 6 | 2 | 2019-08-02 | 2019-08-02 |
| 7 | 4 | 2019-08-03 | 2019-08-03 |
| 8 | 1 | 2019-08-03 | 2019-08-03 |
| 9 | 5 | 2019-08-04 | 2019-08-05 |
| 10 | 2 | 2019-08-04 | 2019-08-05 |

#### Kết quả đầu ra (Output):

| order_date | immediate_percentage |
| :--- | :--- |
| 2019-08-01 | 66.67 |
| 2019-08-02 | 66.67 |
| 2019-08-03 | 100.00 |
| 2019-08-04 | 0.00 |

#### Giải thích:

- Ngày `2019-08-01`: Có 3 đơn (1, 3, 4), trong đó 2 đơn giao ngay (3, 4) -> 2/3 * 100 = 66.67%.
- Ngày `2019-08-02`: Có 3 đơn (2, 5, 6), trong đó 2 đơn giao ngay (2, 6) -> 2/3 * 100 = 66.67%.
- Ngày `2019-08-03`: Có 2 đơn (7, 8), cả 2 đơn đều giao ngay -> 2/2 * 100 = 100.00%.
- Ngày `2019-08-04`: Có 2 đơn (9, 10), không có đơn nào giao ngay -> 0/2 * 100 = 0.00%.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    order_date,
    ROUND(100.0 * SUM(CASE WHEN customer_pref_delivery_date = order_date THEN 1 ELSE 0 END) / COUNT(*), 2) AS immediate_percentage
FROM Delivery
GROUP BY order_date
ORDER BY order_date ASC;
```

```sql:solution:mssql
SELECT
    [order_date],
    ROUND(CAST(100.0 * SUM(CASE WHEN [customer_pref_delivery_date] = [order_date] THEN 1 ELSE 0 END) / COUNT(*) AS FLOAT), 2) AS immediate_percentage
FROM [Delivery]
GROUP BY [order_date]
ORDER BY [order_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Delivery (
    delivery_id INT,
    customer_id INT,
    order_date DATE,
    customer_pref_delivery_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Delivery')
CREATE TABLE [Delivery] (
    [delivery_id] INT,
    [customer_id] INT,
    [order_date] DATE,
    [customer_pref_delivery_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-02', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 1, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-04', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 2, '2019-08-04', '2019-08-05');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-02', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 1, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-04', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 2, '2019-08-04', '2019-08-05');
```

```testcase:002-sample:sample:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2020-01-01', '2020-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2020-01-02', '2020-01-03');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2020-01-01', '2020-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2020-01-02', '2020-01-03');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 10, '2021-05-10', '2021-05-10');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 10, '2021-05-10', '2021-05-10');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 10, '2021-05-10', '2021-05-15');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 10, '2021-05-10', '2021-05-15');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2022-03-01', '2022-03-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2022-03-01', '2022-03-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2022-03-01', '2022-03-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2022-03-01', '2022-03-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2022-03-01', '2022-03-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2022-03-01', '2022-03-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2022-03-01', '2022-03-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2022-03-01', '2022-03-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2022-03-01', '2022-03-10');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2022-03-01', '2022-03-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2022-03-01', '2022-03-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2022-03-01', '2022-03-10');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2022-04-01', '2022-04-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2022-04-01', '2022-04-02');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2022-04-01', '2022-04-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2022-04-01', '2022-04-02');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2022-05-01', '2022-05-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2022-05-01', '2022-05-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2022-05-01', '2022-05-04');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2022-05-01', '2022-05-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2022-05-01', '2022-05-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2022-05-01', '2022-05-04');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2020-02-29', '2020-02-29');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2020-02-29', '2020-03-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2020-03-01', '2020-03-01');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2020-02-29', '2020-02-29');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2020-02-29', '2020-03-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2020-03-01', '2020-03-01');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2021-12-31', '2021-12-31');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2021-12-31', '2022-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2022-01-01', '2022-01-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2021-12-31', '2021-12-31');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2021-12-31', '2022-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2022-01-01', '2022-01-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 100, '2023-01-15', '2023-01-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 100, '2023-01-15', '2023-01-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 100, '2023-01-15', '2023-01-16');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 100, '2023-01-15', '2023-01-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 100, '2023-01-15', '2023-01-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 100, '2023-01-15', '2023-01-16');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2023-06-10', '2023-06-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2023-06-01', '2023-06-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2023-06-05', '2023-06-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2023-06-01', '2023-06-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2023-06-10', '2023-06-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2023-06-01', '2023-06-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2023-06-05', '2023-06-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2023-06-01', '2023-06-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2023-07-01', '2023-07-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2023-07-02', '2023-07-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2023-07-03', '2023-07-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2023-07-04', '2023-07-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 5, '2023-07-05', '2023-07-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 6, '2023-07-06', '2023-07-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 7, '2023-07-07', '2023-07-07');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2023-07-01', '2023-07-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2023-07-02', '2023-07-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2023-07-03', '2023-07-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2023-07-04', '2023-07-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 5, '2023-07-05', '2023-07-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 6, '2023-07-06', '2023-07-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 7, '2023-07-07', '2023-07-07');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2023-08-10', '2023-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2023-08-10', '2023-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2023-08-10', '2023-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2023-08-10', '2023-08-13');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2023-08-10', '2023-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2023-08-10', '2023-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2023-08-10', '2023-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2023-08-10', '2023-08-13');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2023-08-11', '2023-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2023-08-11', '2023-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2023-08-11', '2023-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2023-08-11', '2023-08-12');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2023-08-11', '2023-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2023-08-11', '2023-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2023-08-11', '2023-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2023-08-11', '2023-08-12');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10001, 1, '2023-09-01', '2023-09-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10002, 2, '2023-09-01', '2023-09-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10003, 3, '2023-09-02', '2023-09-02');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10001, 1, '2023-09-01', '2023-09-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10002, 2, '2023-09-01', '2023-09-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10003, 3, '2023-09-02', '2023-09-02');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2023-10-01', '2023-10-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2023-10-02', '2023-10-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2023-10-03', '2023-10-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2023-10-04', '2023-10-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 1, '2023-10-05', '2023-10-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 1, '2023-10-06', '2023-10-07');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2023-10-01', '2023-10-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2023-10-02', '2023-10-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2023-10-03', '2023-10-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2023-10-04', '2023-10-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 1, '2023-10-05', '2023-10-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 1, '2023-10-06', '2023-10-07');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 10, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 20, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 30, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 40, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 50, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 60, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 70, '2023-11-11', '2023-11-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 80, '2023-11-11', '2023-11-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 90, '2023-11-11', '2023-11-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 100, '2023-11-11', '2023-11-12');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 10, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 20, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 30, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 40, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 50, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 60, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 70, '2023-11-11', '2023-11-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 80, '2023-11-11', '2023-11-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 90, '2023-11-11', '2023-11-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 100, '2023-11-11', '2023-11-12');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2023-12-01', '2023-12-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2023-12-01', '2023-12-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2023-12-01', '2023-12-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2023-12-01', '2023-12-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 5, '2023-12-01', '2023-12-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 6, '2023-12-01', '2023-12-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 1, '2023-12-02', '2023-12-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 2, '2023-12-02', '2023-12-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 3, '2023-12-02', '2023-12-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 4, '2023-12-02', '2023-12-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 5, '2023-12-02', '2023-12-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 6, '2023-12-02', '2023-12-06');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2023-12-01', '2023-12-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2023-12-01', '2023-12-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2023-12-01', '2023-12-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2023-12-01', '2023-12-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 5, '2023-12-01', '2023-12-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 6, '2023-12-01', '2023-12-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 1, '2023-12-02', '2023-12-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 2, '2023-12-02', '2023-12-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 3, '2023-12-02', '2023-12-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 4, '2023-12-02', '2023-12-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 5, '2023-12-02', '2023-12-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 6, '2023-12-02', '2023-12-06');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2015-01-01', '2015-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2025-12-31', '2026-01-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2015-01-01', '2015-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2025-12-31', '2026-01-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 101, '2024-01-01', '2024-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 101, '2024-01-01', '2024-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 101, '2024-01-01', '2024-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 101, '2024-01-01', '2024-01-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 101, '2024-01-01', '2024-01-01');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 101, '2024-01-01', '2024-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 101, '2024-01-01', '2024-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 101, '2024-01-01', '2024-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 101, '2024-01-01', '2024-01-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 101, '2024-01-01', '2024-01-01');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2024-02-01', '2024-02-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2024-02-01', '2024-02-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2024-02-01', '2024-02-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2024-02-02', '2024-02-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2024-02-03', '2024-02-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2024-02-03', '2024-02-03');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2024-02-01', '2024-02-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2024-02-01', '2024-02-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2024-02-01', '2024-02-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2024-02-02', '2024-02-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2024-02-03', '2024-02-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2024-02-03', '2024-02-03');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 5, '2024-03-15', '2024-03-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 5, '2024-03-15', '2024-03-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 5, '2024-03-15', '2024-03-15');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 5, '2024-03-15', '2024-03-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2024-03-15', '2024-03-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 5, '2024-03-15', '2024-03-15');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2024-04-01', '2024-04-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2024-04-01', '2025-04-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2024-04-02', '2024-04-02');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2024-04-01', '2024-04-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2024-04-01', '2025-04-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2024-04-02', '2024-04-02');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 2, '2024-05-02', '2024-05-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 3, '2024-05-03', '2024-05-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 4, '2024-05-04', '2024-05-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2024-05-05', '2024-05-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2024-05-01', '2024-05-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2024-05-02', '2024-05-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2024-05-03', '2024-05-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 1, '2024-05-04', '2024-05-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 2, '2024-05-05', '2024-05-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 3, '2024-05-01', '2024-05-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 4, '2024-05-02', '2024-05-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 1, '2024-05-03', '2024-05-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 2, '2024-05-04', '2024-05-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 3, '2024-05-05', '2024-05-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 4, '2024-05-01', '2024-05-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 2, '2024-05-02', '2024-05-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 3, '2024-05-03', '2024-05-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 4, '2024-05-04', '2024-05-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2024-05-05', '2024-05-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2024-05-01', '2024-05-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2024-05-02', '2024-05-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2024-05-03', '2024-05-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 1, '2024-05-04', '2024-05-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 2, '2024-05-05', '2024-05-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 3, '2024-05-01', '2024-05-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 4, '2024-05-02', '2024-05-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 1, '2024-05-03', '2024-05-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 2, '2024-05-04', '2024-05-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 3, '2024-05-05', '2024-05-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 4, '2024-05-01', '2024-05-01');
```
