---
title: "Giao đồ ăn ngay lập tức II"
slug: "giao-do-an-ngay-lap-tuc-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "SUBQUERY", "AGGREGATION"]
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
Bảng này lưu trữ thông tin về các đơn giao đồ ăn. Mỗi đơn hàng được đặt vào ngày `order_date` và khách hàng chọn ngày nhận hàng mong muốn là `customer_pref_delivery_date`.

Nếu ngày nhận hàng mong muốn trùng với ngày đặt hàng, đơn hàng được gọi là **giao ngay lập tức (immediate)**; ngược lại, đơn hàng đó được gọi là **đặt lịch trước (scheduled)**.

**Đơn hàng đầu tiên** của một khách hàng là đơn hàng có ngày đặt hàng (`order_date`) sớm nhất của khách hàng đó. Đảm bảo rằng mỗi khách hàng chỉ có duy nhất một đơn hàng đầu tiên (không có hai đơn cùng ngày sớm nhất).

Viết truy vấn SQL để tìm tỷ lệ phần trăm các đơn hàng giao ngay lập tức trong số các **đơn hàng đầu tiên** của tất cả các khách hàng, làm tròn đến **2 chữ số thập phân** (`immediate_percentage`).

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Delivery`:

| delivery_id | customer_id | order_date | customer_pref_delivery_date |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2019-08-01 | 2019-08-02 |
| 2 | 2 | 2019-08-02 | 2019-08-02 |
| 3 | 1 | 2019-08-11 | 2019-08-12 |
| 4 | 3 | 2019-08-24 | 2019-08-24 |
| 5 | 3 | 2019-08-21 | 2019-08-22 |
| 6 | 2 | 2019-08-11 | 2019-08-13 |
| 7 | 4 | 2019-08-09 | 2019-08-09 |

#### Kết quả đầu ra (Output):

| immediate_percentage |
| :--- |
| 50.00 |

#### Giải thích:

- Khách hàng 1: Có đơn sớm nhất là đơn 1 (ngày 01/08), đơn này được đặt lịch trước.
- Khách hàng 2: Có đơn sớm nhất là đơn 2 (ngày 02/08), đơn này được giao ngay lập tức.
- Khách hàng 3: Có đơn sớm nhất là đơn 5 (ngày 21/08), đơn này được đặt lịch trước.
- Khách hàng 4: Có đơn sớm nhất là đơn 7 (ngày 09/08), đơn này được giao ngay lập tức.
- Trong số 4 khách hàng, có 2 khách hàng có đơn hàng đầu tiên là giao ngay lập tức. Tỷ lệ là `2 / 4 * 100 = 50.00%`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH FirstOrders AS (
    SELECT
        customer_id,
        order_date,
        customer_pref_delivery_date,
        ROW_NUMBER() OVER (
            PARTITION BY customer_id
            ORDER BY order_date ASC
        ) AS rn
    FROM Delivery
)
SELECT
    ROUND(
        SUM(CASE WHEN order_date = customer_pref_delivery_date THEN 1.0 ELSE 0.0 END) / COUNT(*) * 100,
        2
    ) AS immediate_percentage
FROM FirstOrders
WHERE rn = 1;
```

```sql:solution:mssql
WITH FirstOrders AS (
    SELECT
        [customer_id],
        [order_date],
        [customer_pref_delivery_date],
        ROW_NUMBER() OVER (
            PARTITION BY [customer_id]
            ORDER BY [order_date] ASC
        ) AS rn
    FROM [Delivery]
)
SELECT
    ROUND(
        SUM(CASE WHEN [order_date] = [customer_pref_delivery_date] THEN 1.0 ELSE 0.0 END) / COUNT(*) * 100,
        2
    ) AS [immediate_percentage]
FROM FirstOrders
WHERE rn = 1;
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
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('1', '1', '2019-08-01', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('2', '2', '2019-08-02', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('3', '1', '2019-08-11', '2019-08-12');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('4', '3', '2019-08-24', '2019-08-24');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('5', '3', '2019-08-21', '2019-08-22');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('6', '2', '2019-08-11', '2019-08-13');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('7', '4', '2019-08-09', '2019-08-09');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-11', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-24', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-11', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-09', '2019-08-09');
```

```testcase:002-sample:sample:mysql
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('1', '1', '2019-08-01', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('1', '1', '2019-08-01', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('2', '2', '2019-08-02', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('2', '2', '2019-08-02', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('3', '1', '2019-08-11', '2019-08-12');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('3', '1', '2019-08-11', '2019-08-12');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('4', '3', '2019-08-24', '2019-08-24');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('4', '3', '2019-08-24', '2019-08-24');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('5', '3', '2019-08-21', '2019-08-22');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('5', '3', '2019-08-21', '2019-08-22');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('6', '2', '2019-08-11', '2019-08-13');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('6', '2', '2019-08-11', '2019-08-13');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('7', '4', '2019-08-09', '2019-08-09');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('7', '4', '2019-08-09', '2019-08-09');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-11', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-11', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-24', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-24', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-11', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-11', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-09', '2019-08-09');
```

```testcase:003-hidden:hidden:mysql
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('1', '1', '2019-08-01', '2019-08-02');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-05', '2019-08-06');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-05', '2019-08-06');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-27', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-19', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-20', '2019-08-22');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-27', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-19', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-20', '2019-08-22');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-18', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-05', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 4, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-17', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-12', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 5, '2019-08-08', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-15', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 6, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 6, '2019-08-05', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 6, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 6, '2019-08-27', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 7, '2019-08-03', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (17, 7, '2019-08-27', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (18, 7, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (19, 7, '2019-08-01', '2019-08-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-18', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-05', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 4, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-17', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-12', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 5, '2019-08-08', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-15', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 6, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 6, '2019-08-05', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 6, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 6, '2019-08-27', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 7, '2019-08-03', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (17, 7, '2019-08-27', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (18, 7, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (19, 7, '2019-08-01', '2019-08-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-14', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-09', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-23', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 4, '2019-08-02', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-07', '2019-08-07');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-14', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-09', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-23', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 4, '2019-08-02', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-07', '2019-08-07');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-27', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-01', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-12', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-10', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-07', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 3, '2019-08-23', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 4, '2019-08-05', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 4, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 5, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 5, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 5, '2019-08-02', '2019-08-02');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-27', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-01', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-12', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-10', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-07', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 3, '2019-08-23', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 4, '2019-08-05', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 4, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 5, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 5, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 5, '2019-08-02', '2019-08-02');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-24', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-23', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-03', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-13', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-09', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-10', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 4, '2019-08-04', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-23', '2019-08-23');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-24', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-23', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-03', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-13', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-09', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-10', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 4, '2019-08-04', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-23', '2019-08-23');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-08', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-10', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-27', '2019-08-27');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-08', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-10', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-27', '2019-08-27');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-03', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-16', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2019-08-21', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-16', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-20', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 4, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 5, '2019-08-20', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 5, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 5, '2019-08-06', '2019-08-06');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-03', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-16', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2019-08-21', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-16', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-20', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 4, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 5, '2019-08-20', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 5, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 5, '2019-08-06', '2019-08-06');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-25', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-20', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-09', '2019-08-11');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-25', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-20', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-09', '2019-08-11');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-16', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-12', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 4, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 4, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 4, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 5, '2019-08-19', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 5, '2019-08-07', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 5, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 5, '2019-08-11', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (17, 6, '2019-08-04', '2019-08-05');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-16', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-12', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 4, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 4, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 4, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 5, '2019-08-19', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 5, '2019-08-07', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 5, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 5, '2019-08-11', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (17, 6, '2019-08-04', '2019-08-05');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-23', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-13', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-22', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-18', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-19', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-10', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 3, '2019-08-25', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-17', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-21', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 5, '2019-08-19', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 5, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 6, '2019-08-19', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 7, '2019-08-15', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 7, '2019-08-20', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (17, 7, '2019-08-21', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (18, 7, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (19, 8, '2019-08-16', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (20, 8, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (21, 8, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (22, 8, '2019-08-10', '2019-08-12');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-23', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-13', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-22', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-18', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-19', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-10', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 3, '2019-08-25', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-17', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 5, '2019-08-19', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 5, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 6, '2019-08-19', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 7, '2019-08-15', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 7, '2019-08-20', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (17, 7, '2019-08-21', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (18, 7, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (19, 8, '2019-08-16', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (20, 8, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (21, 8, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (22, 8, '2019-08-10', '2019-08-12');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-21', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-07', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-24', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 4, '2019-08-17', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 4, '2019-08-13', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-11', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-04', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 5, '2019-08-11', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-04', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 5, '2019-08-03', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 6, '2019-08-22', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 6, '2019-08-20', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 6, '2019-08-18', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 6, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (17, 7, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (18, 7, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (19, 7, '2019-08-19', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (20, 7, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (21, 8, '2019-08-27', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (22, 8, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (23, 8, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (24, 8, '2019-08-03', '2019-08-03');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-07', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-24', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 4, '2019-08-17', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 4, '2019-08-13', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-11', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-04', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 5, '2019-08-11', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-04', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 5, '2019-08-03', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 6, '2019-08-22', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 6, '2019-08-20', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 6, '2019-08-18', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 6, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (17, 7, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (18, 7, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (19, 7, '2019-08-19', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (20, 7, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (21, 8, '2019-08-27', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (22, 8, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (23, 8, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (24, 8, '2019-08-03', '2019-08-03');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-22', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-21', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 2, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-23', '2019-08-23');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-22', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-21', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 2, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-23', '2019-08-23');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-17', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-04', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-14', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-01', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-07', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 6, '2019-08-18', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 6, '2019-08-19', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 7, '2019-08-20', '2019-08-20');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-17', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-04', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-14', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-07', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 6, '2019-08-18', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 6, '2019-08-19', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 7, '2019-08-20', '2019-08-20');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-13', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-15', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-27', '2019-08-28');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-13', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-15', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-27', '2019-08-28');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-06', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-10', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2019-08-02', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-18', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 4, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 4, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-10', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-16', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 6, '2019-08-21', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 6, '2019-08-06', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 7, '2019-08-16', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 7, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 7, '2019-08-22', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 7, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 8, '2019-08-04', '2019-08-04');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-06', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-10', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2019-08-02', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-18', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 4, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 4, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-10', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-16', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 6, '2019-08-21', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 6, '2019-08-06', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 7, '2019-08-16', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 7, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 7, '2019-08-22', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 7, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 8, '2019-08-04', '2019-08-04');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-21', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-16', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 2, '2019-08-12', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 2, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 3, '2019-08-18', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 3, '2019-08-20', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 4, '2019-08-08', '2019-08-10');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-21', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-16', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 2, '2019-08-12', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 2, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 3, '2019-08-18', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 3, '2019-08-20', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 4, '2019-08-08', '2019-08-10');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-11', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-17', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-13', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-24', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-01', '2019-08-04');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-11', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-17', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-13', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-24', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-01', '2019-08-04');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-15', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-21', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-06', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 4, '2019-08-06', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-04', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 5, '2019-08-14', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 5, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 5, '2019-08-07', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 6, '2019-08-13', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (16, 7, '2019-08-27', '2019-08-27');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-15', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-21', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-06', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 4, '2019-08-06', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-04', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 5, '2019-08-14', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 5, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 5, '2019-08-07', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 6, '2019-08-13', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (16, 7, '2019-08-27', '2019-08-27');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-25', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-18', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-20', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-18', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-21', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-10', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-26', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 4, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-25', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-21', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 5, '2019-08-19', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 5, '2019-08-22', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 5, '2019-08-16', '2019-08-17');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-25', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-18', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-20', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-18', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-21', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-10', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-26', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 4, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-25', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-21', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 5, '2019-08-19', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 5, '2019-08-22', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 5, '2019-08-16', '2019-08-17');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-02', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-07', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-16', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-06', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-03', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 2, '2019-08-22', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-07', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 3, '2019-08-24', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 4, '2019-08-12', '2019-08-14');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-02', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-07', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-16', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-06', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-03', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 2, '2019-08-22', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-07', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 3, '2019-08-24', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 4, '2019-08-12', '2019-08-14');
```