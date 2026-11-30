---
title: "Đơn hàng và khách hàng duy nhất mỗi tháng"
slug: "don-hang-va-khach-hang-duy-nhat-moi-thang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "GROUP BY", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| order_date | date |
| customer_id | int |
| invoice | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các đơn đặt hàng được thực hiện bởi `customer_id`, bao gồm ngày đặt hàng và giá trị hóa đơn (`invoice`).

Viết giải pháp SQL để tìm số lượng đơn đặt hàng (`order_count`) và số lượng khách hàng duy nhất (`customer_count`) trong mỗi tháng, chỉ xét các đơn hàng có giá trị hóa đơn (`invoice`) **lớn hơn 20**.

Định dạng tháng theo định dạng `YYYY-MM`.  
Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| order_id | order_date | customer_id | invoice |
| :--- | :--- | :--- | :--- |
| 1 | 2020-09-15 | 1 | 30 |
| 2 | 2020-09-17 | 2 | 90 |
| 3 | 2020-10-06 | 3 | 20 |
| 4 | 2020-10-21 | 3 | 102 |
| 5 | 2020-10-17 | 2 | 111 |
| 6 | 2020-10-24 | 1 | 55 |
| 7 | 2020-10-21 | 1 | 19 |
| 8 | 2020-10-26 | 3 | 42 |

#### Kết quả đầu ra (Output):

| month | order_count | customer_count |
| :--- | :--- | :--- |
| 2020-09 | 2 | 2 |
| 2020-10 | 4 | 3 |

#### Giải thích:

- Tháng 2020-09: Có 2 đơn hàng (ID 1 và 2), cả hai đều có `invoice > 20`. Có 2 khách hàng khác nhau (ID 1 và 2).
- Tháng 2020-10: Các đơn hàng có `invoice > 20` là:
  - Đơn 4 (invoice = 102, customer 3)
  - Đơn 5 (invoice = 111, customer 2)
  - Đơn 6 (invoice = 55, customer 1)
  - Đơn 8 (invoice = 42, customer 3)
  Tổng cộng có 4 đơn hàng và 3 khách hàng duy nhất (1, 2, 3).
  (Lưu ý: Đơn 3 có `invoice = 20` và đơn 7 có `invoice = 19` bị loại do không lớn hơn 20).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    DATE_FORMAT(order_date, '%Y-%m') AS month,
    COUNT(order_id) AS order_count,
    COUNT(DISTINCT customer_id) AS customer_count
FROM Orders
WHERE invoice > 20
GROUP BY DATE_FORMAT(order_date, '%Y-%m');
```

```sql:solution:mssql
SELECT
    FORMAT([order_date], 'yyyy-MM') AS [month],
    COUNT([order_id]) AS [order_count],
    COUNT(DISTINCT [customer_id]) AS [customer_count]
FROM [Orders]
WHERE [invoice] > 20
GROUP BY FORMAT([order_date], 'yyyy-MM');
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    order_date DATE,
    customer_id INT,
    invoice INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [order_date] DATE,
    [customer_id] INT,
    [invoice] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Orders (order_id, order_date, customer_id, invoice) values ('1', '2020-09-15', '1', '30');

insert into Orders (order_id, order_date, customer_id, invoice) values ('2', '2020-09-17', '2', '90');

insert into Orders (order_id, order_date, customer_id, invoice) values ('3', '2020-10-06', '3', '20');

insert into Orders (order_id, order_date, customer_id, invoice) values ('4', '2020-10-20', '3', '21');

insert into Orders (order_id, order_date, customer_id, invoice) values ('5', '2020-11-10', '1', '10');

insert into Orders (order_id, order_date, customer_id, invoice) values ('6', '2020-11-21', '2', '15');

insert into Orders (order_id, order_date, customer_id, invoice) values ('7', '2020-12-01', '4', '55');

insert into Orders (order_id, order_date, customer_id, invoice) values ('8', '2020-12-03', '4', '77');

insert into Orders (order_id, order_date, customer_id, invoice) values ('9', '2021-01-07', '3', '31');

insert into Orders (order_id, order_date, customer_id, invoice) values ('10', '2021-01-15', '2', '20');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('1', '2020-09-15', '1', '30');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('2', '2020-09-17', '2', '90');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('3', '2020-10-06', '3', '20');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('4', '2020-10-20', '3', '21');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('5', '2020-11-10', '1', '10');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('6', '2020-11-21', '2', '15');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('7', '2020-12-01', '4', '55');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('8', '2020-12-03', '4', '77');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('9', '2021-01-07', '3', '31');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('10', '2021-01-15', '2', '20');
```

```testcase:002-sample:sample:mysql
insert into Orders (order_id, order_date, customer_id, invoice) values ('1', '2020-09-15', '1', '30');

insert into Orders (order_id, order_date, customer_id, invoice) values ('1', '2020-09-15', '1', '30');

insert into Orders (order_id, order_date, customer_id, invoice) values ('2', '2020-09-17', '2', '90');

insert into Orders (order_id, order_date, customer_id, invoice) values ('2', '2020-09-17', '2', '90');

insert into Orders (order_id, order_date, customer_id, invoice) values ('3', '2020-10-06', '3', '20');

insert into Orders (order_id, order_date, customer_id, invoice) values ('3', '2020-10-06', '3', '20');

insert into Orders (order_id, order_date, customer_id, invoice) values ('4', '2020-10-20', '3', '21');

insert into Orders (order_id, order_date, customer_id, invoice) values ('4', '2020-10-20', '3', '21');

insert into Orders (order_id, order_date, customer_id, invoice) values ('5', '2020-11-10', '1', '10');

insert into Orders (order_id, order_date, customer_id, invoice) values ('5', '2020-11-10', '1', '10');

insert into Orders (order_id, order_date, customer_id, invoice) values ('6', '2020-11-21', '2', '15');

insert into Orders (order_id, order_date, customer_id, invoice) values ('6', '2020-11-21', '2', '15');

insert into Orders (order_id, order_date, customer_id, invoice) values ('7', '2020-12-01', '4', '55');

insert into Orders (order_id, order_date, customer_id, invoice) values ('7', '2020-12-01', '4', '55');

insert into Orders (order_id, order_date, customer_id, invoice) values ('8', '2020-12-03', '4', '77');

insert into Orders (order_id, order_date, customer_id, invoice) values ('8', '2020-12-03', '4', '77');

insert into Orders (order_id, order_date, customer_id, invoice) values ('9', '2021-01-07', '3', '31');

insert into Orders (order_id, order_date, customer_id, invoice) values ('9', '2021-01-07', '3', '31');

insert into Orders (order_id, order_date, customer_id, invoice) values ('10', '2021-01-15', '2', '20');

insert into Orders (order_id, order_date, customer_id, invoice) values ('10', '2021-01-15', '2', '20');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('1', '2020-09-15', '1', '30');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('1', '2020-09-15', '1', '30');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('2', '2020-09-17', '2', '90');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('2', '2020-09-17', '2', '90');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('3', '2020-10-06', '3', '20');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('3', '2020-10-06', '3', '20');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('4', '2020-10-20', '3', '21');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('4', '2020-10-20', '3', '21');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('5', '2020-11-10', '1', '10');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('5', '2020-11-10', '1', '10');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('6', '2020-11-21', '2', '15');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('6', '2020-11-21', '2', '15');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('7', '2020-12-01', '4', '55');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('7', '2020-12-01', '4', '55');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('8', '2020-12-03', '4', '77');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('8', '2020-12-03', '4', '77');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('9', '2021-01-07', '3', '31');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('9', '2021-01-07', '3', '31');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('10', '2021-01-15', '2', '20');

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('10', '2021-01-15', '2', '20');
```

```testcase:003-sample:sample:mysql
insert into Orders (order_id, order_date, customer_id, invoice) values ('1', '2020-09-15', '1', '30');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES ('1', '2020-09-15', '1', '30');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-01-01', 1, 20);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-01-01', 1, 20);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-01-01', 1, 21);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-01-01', 1, 21);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-01', 1, 50);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-02-15', 1, 60);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-01', 1, 50);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-02-15', 1, 60);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-03-01', 1, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-02', 2, 40);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-03-01', 1, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-02', 2, 40);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-01-10', 1, 100);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-02-10', 1, 100);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-03-10', 1, 100);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-01-10', 1, 100);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-02-10', 1, 100);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-03-10', 1, 100);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (7, '2020-02-04', 2, 50);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (7, '2020-02-04', 2, 50);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (7, '2020-02-04', 2, 50);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (8, '2020-03-08', 1, 55);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (7, '2020-02-04', 2, 50);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (8, '2020-03-08', 1, 55);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (7, '2020-02-04', 2, 50);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (7, '2020-02-04', 2, 50);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (7, '2020-02-04', 2, 50);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (8, '2020-03-08', 1, 55);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (7, '2020-02-04', 2, 50);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (8, '2020-03-08', 1, 55);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO Orders (order_id, order_date, customer_id, invoice) VALUES (6, '2020-01-25', 1, 45);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (1, '2020-02-05', 2, 20);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (2, '2020-03-09', 1, 25);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (3, '2020-01-13', 2, 30);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (4, '2020-02-17', 1, 35);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (5, '2020-03-21', 2, 40);

INSERT INTO [Orders] ([order_id], [order_date], [customer_id], [invoice]) VALUES (6, '2020-01-25', 1, 45);
```

