---
title: "Giao đồ ăn ngay lập tức I"
slug: "giao-do-an-ngay-lap-tuc-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "CASE WHEN"]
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
Bảng này chứa thông tin về việc giao đồ ăn cho khách hàng đặt hàng tại ngày `order_date` và chọn ngày giao hàng mong muốn tại ngày `customer_pref_delivery_date`.

Nếu ngày giao hàng mong muốn của khách hàng trùng với ngày đặt hàng, đơn hàng đó được gọi là **giao ngay lập tức (immediate)**; ngược lại, đơn hàng đó được gọi là **đặt lịch trước (scheduled)**.

Viết truy vấn SQL để tìm tỷ lệ phần trăm các đơn hàng giao ngay lập tức trên tổng số tất cả các đơn hàng, làm tròn đến **2 chữ số thập phân** (`immediate_percentage`).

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

#### Kết quả đầu ra (Output):

| immediate_percentage |
| :--- |
| 33.33 |

#### Giải thích:

- Các đơn hàng số 2 và 4 có `order_date` trùng với `customer_pref_delivery_date` nên là đơn hàng giao ngay lập tức (2 đơn).
- Các đơn hàng 1, 3, 5, 6 là đơn hàng đặt lịch trước (4 đơn).
- Tổng cộng có 6 đơn hàng, tỷ lệ giao ngay lập tức là `2 / 6 * 100 = 33.33%`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    ROUND(
        SUM(CASE WHEN order_date = customer_pref_delivery_date THEN 1.0 ELSE 0.0 END) / COUNT(*) * 100,
        2
    ) AS immediate_percentage
FROM Delivery;
```

```sql:solution:mssql
SELECT
    ROUND(
        SUM(CASE WHEN [order_date] = [customer_pref_delivery_date] THEN 1.0 ELSE 0.0 END) / COUNT(*) * 100,
        2
    ) AS [immediate_percentage]
FROM [Delivery];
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
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('2', '5', '2019-08-02', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('3', '1', '2019-08-11', '2019-08-11');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('4', '3', '2019-08-24', '2019-08-26');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('5', '4', '2019-08-21', '2019-08-22');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('6', '2', '2019-08-11', '2019-08-13');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-24', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 4, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-11', '2019-08-13');
```

```testcase:002-sample:sample:mysql
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('1', '1', '2019-08-01', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('1', '1', '2019-08-01', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('2', '5', '2019-08-02', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('2', '5', '2019-08-02', '2019-08-02');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('3', '1', '2019-08-11', '2019-08-11');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('3', '1', '2019-08-11', '2019-08-11');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('4', '3', '2019-08-24', '2019-08-26');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('4', '3', '2019-08-24', '2019-08-26');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('5', '4', '2019-08-21', '2019-08-22');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('5', '4', '2019-08-21', '2019-08-22');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('6', '2', '2019-08-11', '2019-08-13');
insert into Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) values ('6', '2', '2019-08-11', '2019-08-13');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-24', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-24', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 4, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 4, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-11', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-11', '2019-08-13');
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
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 10, '2019-08-01', '2019-08-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 10, '2019-08-01', '2019-08-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 3, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-13', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 8, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2019-08-05', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 1, '2019-08-19', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 6, '2019-08-25', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 8, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 5, '2019-08-14', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 8, '2019-08-10', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 1, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 4, '2019-08-14', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 1, '2019-08-03', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 8, '2019-08-16', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 3, '2019-08-16', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 3, '2019-08-16', '2019-08-16');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 3, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-13', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 8, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2019-08-05', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 1, '2019-08-19', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 6, '2019-08-25', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 8, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 5, '2019-08-14', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 8, '2019-08-10', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 1, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 4, '2019-08-14', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 1, '2019-08-03', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 8, '2019-08-16', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 3, '2019-08-16', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 3, '2019-08-16', '2019-08-16');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 6, '2019-08-14', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 6, '2019-08-10', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-23', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 5, '2019-08-15', '2019-08-17');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 6, '2019-08-14', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 6, '2019-08-10', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-23', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 5, '2019-08-15', '2019-08-17');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 3, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-14', '2019-08-18');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 7, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 6, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-19', '2019-08-19');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 3, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-14', '2019-08-18');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 7, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 6, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-19', '2019-08-19');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 5, '2019-08-21', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 7, '2019-08-12', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 5, '2019-08-11', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 8, '2019-08-11', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 4, '2019-08-22', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-24', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 1, '2019-08-20', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-17', '2019-08-17');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 5, '2019-08-21', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 7, '2019-08-12', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 5, '2019-08-11', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 8, '2019-08-11', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 4, '2019-08-22', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-24', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 1, '2019-08-20', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-17', '2019-08-17');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 3, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-21', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 7, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 1, '2019-08-04', '2019-08-04');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 3, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-21', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 7, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 1, '2019-08-04', '2019-08-04');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 6, '2019-08-01', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 4, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 6, '2019-08-27', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-01', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-14', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 1, '2019-08-12', '2019-08-16');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 6, '2019-08-01', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 4, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 6, '2019-08-27', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-01', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-14', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 1, '2019-08-12', '2019-08-16');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 5, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 4, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 7, '2019-08-21', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-11', '2019-08-11');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 5, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 4, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 7, '2019-08-21', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-11', '2019-08-11');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 6, '2019-08-07', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 7, '2019-08-05', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 1, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 2, '2019-08-08', '2019-08-10');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 1, '2019-08-15', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-01', '2019-08-01');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 1, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 7, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 8, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 6, '2019-08-20', '2019-08-20');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 6, '2019-08-07', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 7, '2019-08-05', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 1, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 2, '2019-08-08', '2019-08-10');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 1, '2019-08-15', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-01', '2019-08-01');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 1, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 7, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 8, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 6, '2019-08-20', '2019-08-20');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 7, '2019-08-02', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2019-08-23', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 8, '2019-08-14', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 6, '2019-08-11', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 1, '2019-08-11', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 5, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 3, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 2, '2019-08-12', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 5, '2019-08-24', '2019-08-26');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 7, '2019-08-02', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2019-08-23', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 8, '2019-08-14', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 6, '2019-08-11', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 1, '2019-08-11', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 5, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 3, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 2, '2019-08-12', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 5, '2019-08-24', '2019-08-26');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 4, '2019-08-22', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 8, '2019-08-08', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-01', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 8, '2019-08-14', '2019-08-14');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 5, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 7, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 8, '2019-08-17', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-20', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 5, '2019-08-13', '2019-08-13');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 4, '2019-08-22', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 8, '2019-08-08', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-01', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 8, '2019-08-14', '2019-08-14');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 5, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 7, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 8, '2019-08-17', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-20', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 5, '2019-08-13', '2019-08-13');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-06', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 5, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2019-08-20', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 8, '2019-08-07', '2019-08-07');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-06', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 5, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2019-08-20', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 8, '2019-08-07', '2019-08-07');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 2, '2019-08-20', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 3, '2019-08-02', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 5, '2019-08-14', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-09', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-09', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 4, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-05', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 5, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 6, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 2, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 5, '2019-08-25', '2019-08-25');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 2, '2019-08-20', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 3, '2019-08-02', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 5, '2019-08-14', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-09', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-09', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 4, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-05', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 5, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 6, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 2, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 5, '2019-08-25', '2019-08-25');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 4, '2019-08-20', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 5, '2019-08-06', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 5, '2019-08-03', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 6, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 7, '2019-08-09', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 8, '2019-08-26', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 6, '2019-08-12', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 8, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 2, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 6, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 8, '2019-08-20', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 5, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 2, '2019-08-21', '2019-08-24');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 4, '2019-08-16', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 5, '2019-08-02', '2019-08-06');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 4, '2019-08-20', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2019-08-06', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 5, '2019-08-03', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 6, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 7, '2019-08-09', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 8, '2019-08-26', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 6, '2019-08-12', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 8, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 2, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 6, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 8, '2019-08-20', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 5, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 2, '2019-08-21', '2019-08-24');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 4, '2019-08-16', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 5, '2019-08-02', '2019-08-06');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 7, '2019-08-24', '2019-08-27');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 5, '2019-08-10', '2019-08-11');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 2, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 3, '2019-08-03', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 8, '2019-08-20', '2019-08-20');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 2, '2019-08-05', '2019-08-05');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 7, '2019-08-24', '2019-08-27');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2019-08-10', '2019-08-11');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 2, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 3, '2019-08-03', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 8, '2019-08-20', '2019-08-20');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 2, '2019-08-05', '2019-08-05');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 3, '2019-08-17', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 2, '2019-08-15', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 3, '2019-08-09', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 1, '2019-08-26', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 3, '2019-08-16', '2019-08-16');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 8, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 8, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 7, '2019-08-05', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 2, '2019-08-03', '2019-08-03');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 7, '2019-08-04', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 4, '2019-08-06', '2019-08-06');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 8, '2019-08-19', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 4, '2019-08-22', '2019-08-22');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 3, '2019-08-27', '2019-08-27');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 3, '2019-08-17', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 2, '2019-08-15', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 3, '2019-08-09', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 1, '2019-08-26', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 3, '2019-08-16', '2019-08-16');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 8, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 8, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 7, '2019-08-05', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 2, '2019-08-03', '2019-08-03');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 7, '2019-08-04', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 4, '2019-08-06', '2019-08-06');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 8, '2019-08-19', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 4, '2019-08-22', '2019-08-22');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 3, '2019-08-27', '2019-08-27');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 6, '2019-08-24', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 4, '2019-08-16', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 4, '2019-08-18', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-12', '2019-08-12');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 8, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 3, '2019-08-02', '2019-08-02');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 6, '2019-08-24', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 4, '2019-08-16', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 4, '2019-08-18', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-12', '2019-08-12');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 8, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 3, '2019-08-02', '2019-08-02');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 6, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 1, '2019-08-13', '2019-08-15');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 5, '2019-08-07', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 8, '2019-08-09', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 2, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 2, '2019-08-04', '2019-08-07');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 6, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 1, '2019-08-13', '2019-08-15');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 5, '2019-08-07', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 8, '2019-08-09', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 2, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 2, '2019-08-04', '2019-08-07');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 2, '2019-08-23', '2019-08-26');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 4, '2019-08-20', '2019-08-23');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 6, '2019-08-08', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 4, '2019-08-06', '2019-08-06');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 2, '2019-08-23', '2019-08-26');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 4, '2019-08-20', '2019-08-23');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 6, '2019-08-08', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 4, '2019-08-06', '2019-08-06');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 1, '2019-08-25', '2019-08-25');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 7, '2019-08-02', '2019-08-04');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 6, '2019-08-19', '2019-08-19');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 6, '2019-08-04', '2019-08-07');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 1, '2019-08-25', '2019-08-25');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 7, '2019-08-02', '2019-08-04');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 6, '2019-08-19', '2019-08-19');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 6, '2019-08-04', '2019-08-07');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (1, 7, '2019-08-13', '2019-08-13');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (2, 5, '2019-08-17', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (3, 8, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (4, 3, '2019-08-07', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (5, 4, '2019-08-18', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (6, 8, '2019-08-05', '2019-08-09');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (7, 4, '2019-08-15', '2019-08-17');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (8, 4, '2019-08-27', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (9, 1, '2019-08-02', '2019-08-02');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (10, 8, '2019-08-19', '2019-08-21');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (11, 6, '2019-08-08', '2019-08-08');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (12, 2, '2019-08-05', '2019-08-05');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (13, 8, '2019-08-28', '2019-08-28');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (14, 4, '2019-08-05', '2019-08-07');
INSERT INTO Delivery (delivery_id, customer_id, order_date, customer_pref_delivery_date) VALUES (15, 8, '2019-08-26', '2019-08-28');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (1, 7, '2019-08-13', '2019-08-13');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (2, 5, '2019-08-17', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (3, 8, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (4, 3, '2019-08-07', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (5, 4, '2019-08-18', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (6, 8, '2019-08-05', '2019-08-09');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (7, 4, '2019-08-15', '2019-08-17');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (8, 4, '2019-08-27', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (9, 1, '2019-08-02', '2019-08-02');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (10, 8, '2019-08-19', '2019-08-21');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (11, 6, '2019-08-08', '2019-08-08');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (12, 2, '2019-08-05', '2019-08-05');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (13, 8, '2019-08-28', '2019-08-28');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (14, 4, '2019-08-05', '2019-08-07');
INSERT INTO [Delivery] ([delivery_id], [customer_id], [order_date], [customer_pref_delivery_date]) VALUES (15, 8, '2019-08-26', '2019-08-28');
```