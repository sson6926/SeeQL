---
title: "Doanh số bán hàng theo ngày trong tuần"
slug: "doanh-so-ban-hang-theo-ngay-trong-tuan"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "PIVOT", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| customer_id | int |
| order_date | date |
| item_id | varchar |
| quantity | int |

Tổ hợp `(order_id, item_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các đơn hàng đã đặt.  
`order_date` là ngày sản phẩm `item_id` được đặt bởi khách hàng `customer_id` với số lượng `quantity`.

Bảng: `Items`

| Column Name | Type |
| :--- | :--- |
| item_id | varchar |
| item_name | varchar |
| item_category | varchar |

`item_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`item_name` là tên của mặt hàng.  
`item_category` là danh mục của mặt hàng đó.

Bạn là chủ doanh nghiệp và muốn có báo cáo bán hàng theo từng danh mục mặt hàng (`category`) theo từng ngày trong tuần.

Viết giải pháp SQL để báo cáo số lượng mặt hàng đã được đặt theo từng danh mục cho mỗi ngày trong tuần: `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`.  
Ngay cả khi một danh mục không có đơn đặt hàng nào trong một ngày, số lượng đặt hàng vẫn phải hiển thị là `0`.

Trả về bảng kết quả gồm: `Category`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday` được sắp xếp theo `Category` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Orders`:

| order_id | customer_id | order_date | item_id | quantity |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 2020-06-01 | 1 | 10 |
| 2 | 1 | 2020-06-08 | 2 | 10 |
| 3 | 2 | 2020-06-02 | 1 | 5 |
| 4 | 3 | 2020-06-03 | 3 | 5 |
| 5 | 4 | 2020-06-04 | 4 | 1 |
| 6 | 4 | 2020-06-05 | 5 | 5 |
| 7 | 5 | 2020-06-05 | 1 | 10 |
| 8 | 5 | 2020-06-14 | 4 | 5 |
| 9 | 5 | 2020-06-21 | 3 | 5 |

Bảng `Items`:

| item_id | item_name | item_category |
| :--- | :--- | :--- |
| 1 | LC Alg. Book | Book |
| 2 | LC DB. Book | Book |
| 3 | LC T-Shirt | Phone |
| 4 | LC Phone | Phone |
| 5 | LC SmartWatch | Glasses |

#### Kết quả đầu ra (Output):

| Category | Monday | Tuesday | Wednesday | Thursday | Friday | Saturday | Sunday |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Book | 20 | 5 | 0 | 0 | 10 | 0 | 0 |
| Glasses | 0 | 0 | 0 | 0 | 5 | 0 | 0 |
| Phone | 0 | 0 | 5 | 1 | 0 | 0 | 10 |

#### Giải thích:

- Vào thứ Hai (2020-06-01 và 2020-06-08), 2 đơn hàng thuộc nhóm Book được đặt: 10 + 10 = 20.
- Vào thứ Ba (2020-06-02), 1 đơn hàng thuộc nhóm Book số lượng 5.
- Các ngày khác và nhóm hàng khác được tính tương tự.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    i.item_category AS category,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Monday' THEN o.quantity ELSE 0 END) AS Monday,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Tuesday' THEN o.quantity ELSE 0 END) AS Tuesday,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Wednesday' THEN o.quantity ELSE 0 END) AS Wednesday,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Thursday' THEN o.quantity ELSE 0 END) AS Thursday,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Friday' THEN o.quantity ELSE 0 END) AS Friday,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Saturday' THEN o.quantity ELSE 0 END) AS Saturday,
    SUM(CASE WHEN DAYNAME(o.order_date) = 'Sunday' THEN o.quantity ELSE 0 END) AS Sunday
FROM Items i
LEFT JOIN Orders o ON i.item_id = o.item_id
GROUP BY i.item_category
ORDER BY category ASC;
```

```sql:solution:mssql
SELECT
    i.[item_category] AS category,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Monday' THEN o.[quantity] ELSE 0 END) AS Monday,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Tuesday' THEN o.[quantity] ELSE 0 END) AS Tuesday,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Wednesday' THEN o.[quantity] ELSE 0 END) AS Wednesday,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Thursday' THEN o.[quantity] ELSE 0 END) AS Thursday,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Friday' THEN o.[quantity] ELSE 0 END) AS Friday,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Saturday' THEN o.[quantity] ELSE 0 END) AS Saturday,
    SUM(CASE WHEN DATENAME(weekday, o.[order_date]) = 'Sunday' THEN o.[quantity] ELSE 0 END) AS Sunday
FROM [Items] i
LEFT JOIN [Orders] o ON i.[item_id] = o.[item_id]
GROUP BY i.[item_category]
ORDER BY category ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    customer_id INT,
    order_date DATE,
    item_id VARCHAR(30),
    quantity INT
);

CREATE TABLE IF NOT EXISTS Items (
    item_id VARCHAR(30),
    item_name VARCHAR(30),
    item_category VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [customer_id] INT,
    [order_date] DATE,
    [item_id] VARCHAR(30),
    [quantity] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Items')
CREATE TABLE [Items] (
    [item_id] VARCHAR(30),
    [item_name] VARCHAR(30),
    [item_category] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-01', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '1', '2020-06-08', '2', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '2', '2020-06-02', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-03', '3', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-04', '4', '1');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '4', '2020-06-05', '5', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '5', '2020-06-05', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '5', '2020-06-14', '4', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '5', '2020-06-21', '3', '5');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'LC Alg. Book', 'Book');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'LC DB. Book', 'Book');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'LC SmarthPhone', 'Phone');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'LC Phone 2020', 'Phone');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'LC SmartGlass', 'Glasses');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'LC T-Shirt XL', 'T-shirt');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-01', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 1, '2020-06-08', '2', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 2, '2020-06-02', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-03', '3', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-04', '4', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 4, '2020-06-05', '5', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 5, '2020-06-05', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 5, '2020-06-14', '4', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 5, '2020-06-21', '3', 5);

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'LC Alg. Book', 'Book');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'LC DB. Book', 'Book');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'LC SmarthPhone', 'Phone');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'LC Phone 2020', 'Phone');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'LC SmartGlass', 'Glasses');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'LC T-Shirt XL', 'T-shirt');
```

```testcase:002-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-01', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-01', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '1', '2020-06-08', '2', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '1', '2020-06-08', '2', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '2', '2020-06-02', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '2', '2020-06-02', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-03', '3', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-03', '3', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-04', '4', '1');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-04', '4', '1');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '4', '2020-06-05', '5', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '4', '2020-06-05', '5', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '5', '2020-06-05', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '5', '2020-06-05', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '5', '2020-06-14', '4', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '5', '2020-06-14', '4', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '5', '2020-06-21', '3', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '5', '2020-06-21', '3', '5');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'LC Alg. Book', 'Book');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'LC Alg. Book', 'Book');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'LC DB. Book', 'Book');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'LC DB. Book', 'Book');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'LC SmarthPhone', 'Phone');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'LC SmarthPhone', 'Phone');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'LC Phone 2020', 'Phone');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'LC Phone 2020', 'Phone');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'LC SmartGlass', 'Glasses');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'LC SmartGlass', 'Glasses');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'LC T-Shirt XL', 'T-shirt');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'LC T-Shirt XL', 'T-shirt');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-01', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-01', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 1, '2020-06-08', '2', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 1, '2020-06-08', '2', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 2, '2020-06-02', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 2, '2020-06-02', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-03', '3', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-03', '3', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-04', '4', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-04', '4', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 4, '2020-06-05', '5', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 4, '2020-06-05', '5', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 5, '2020-06-05', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 5, '2020-06-05', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 5, '2020-06-14', '4', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 5, '2020-06-14', '4', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 5, '2020-06-21', '3', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 5, '2020-06-21', '3', 5);

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'LC Alg. Book', 'Book');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'LC Alg. Book', 'Book');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'LC DB. Book', 'Book');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'LC DB. Book', 'Book');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'LC SmarthPhone', 'Phone');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'LC SmarthPhone', 'Phone');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'LC Phone 2020', 'Phone');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'LC Phone 2020', 'Phone');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'LC SmartGlass', 'Glasses');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'LC SmartGlass', 'Glasses');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'LC T-Shirt XL', 'T-shirt');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'LC T-Shirt XL', 'T-shirt');
```

```testcase:003-sample:sample:mysql
INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-01', '1', '10');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-01', '1', 10);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Book1', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Pen1', 'Stationery');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Book1', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Pen1', 'Stationery');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Toy1', 'Toys');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-06', '1', '15');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Toy1', 'Toys');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-06', '1', 15);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Toy1', 'Toys');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-07', '1', '25');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Toy1', 'Toys');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-07', '1', 25);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Book1', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Book2', 'Books');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-01', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '2', '2020-06-01', '2', '20');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Book1', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Book2', 'Books');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-01', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 2, '2020-06-01', '2', 20);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Phone', 'Electronics');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-03', '99', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '1', '2020-06-03', '1', '5');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Phone', 'Electronics');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-03', '99', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 1, '2020-06-03', '1', 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Electronics');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '5', '2020-06-01', '2', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '5', '2020-06-06', '3', '19');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '1', '2020-06-05', '3', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '1', '2020-06-07', '1', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-01', '3', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '5', '2020-06-07', '4', '20');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '4', '2020-06-02', '4', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '3', '2020-06-05', '3', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '1', '2020-06-07', '2', '19');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '3', '2020-06-03', '2', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '2', '2020-06-04', '3', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('12', '5', '2020-06-02', '1', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('13', '3', '2020-06-01', '2', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('14', '1', '2020-06-03', '3', '3');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Electronics');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 5, '2020-06-01', '2', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 5, '2020-06-06', '3', 19);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 1, '2020-06-05', '3', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 1, '2020-06-07', '1', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-01', '3', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 5, '2020-06-07', '4', 20);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 4, '2020-06-02', '4', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 3, '2020-06-05', '3', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 1, '2020-06-07', '2', 19);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 3, '2020-06-03', '2', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 2, '2020-06-04', '3', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (12, 5, '2020-06-02', '1', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (13, 3, '2020-06-01', '2', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (14, 1, '2020-06-03', '3', 3);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Books');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '5', '2020-06-04', '4', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '3', '2020-06-01', '3', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '5', '2020-06-01', '2', '1');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-05', '1', '20');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-01', '1', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '3', '2020-06-03', '1', '16');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Books');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 5, '2020-06-04', '4', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 3, '2020-06-01', '3', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 5, '2020-06-01', '2', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-05', '1', 20);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-01', '1', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 3, '2020-06-03', '1', 16);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Sports');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '4', '2020-06-03', '3', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '1', '2020-06-07', '2', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '3', '2020-06-04', '1', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '5', '2020-06-01', '4', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '5', '2020-06-04', '2', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '5', '2020-06-06', '2', '6');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '5', '2020-06-04', '1', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '3', '2020-06-04', '4', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '1', '2020-06-03', '3', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '3', '2020-06-01', '1', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '2', '2020-06-01', '4', '17');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Sports');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 4, '2020-06-03', '3', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 1, '2020-06-07', '2', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 3, '2020-06-04', '1', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 5, '2020-06-01', '4', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 5, '2020-06-04', '2', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 5, '2020-06-06', '2', 6);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 5, '2020-06-04', '1', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 3, '2020-06-04', '4', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 1, '2020-06-03', '3', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 3, '2020-06-01', '1', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 2, '2020-06-01', '4', 17);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'Item_5', 'Books');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '4', '2020-06-06', '3', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '3', '2020-06-03', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '2', '2020-06-06', '5', '20');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '4', '2020-06-02', '4', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '5', '2020-06-01', '3', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '3', '2020-06-07', '4', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '4', '2020-06-06', '5', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '3', '2020-06-07', '2', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '5', '2020-06-02', '1', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '1', '2020-06-07', '2', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '2', '2020-06-05', '3', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('12', '3', '2020-06-06', '1', '19');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('13', '4', '2020-06-01', '2', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('14', '4', '2020-06-04', '4', '2');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'Item_5', 'Books');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 4, '2020-06-06', '3', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 3, '2020-06-03', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 2, '2020-06-06', '5', 20);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 4, '2020-06-02', '4', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 5, '2020-06-01', '3', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 3, '2020-06-07', '4', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 4, '2020-06-06', '5', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 3, '2020-06-07', '2', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 5, '2020-06-02', '1', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 1, '2020-06-07', '2', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 2, '2020-06-05', '3', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (12, 3, '2020-06-06', '1', 19);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (13, 4, '2020-06-01', '2', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (14, 4, '2020-06-04', '4', 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Home');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '3', '2020-06-01', '1', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '4', '2020-06-07', '4', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '1', '2020-06-02', '1', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-02', '1', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '2', '2020-06-05', '4', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '2', '2020-06-01', '4', '13');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '2', '2020-06-03', '3', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '2', '2020-06-01', '1', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '4', '2020-06-02', '3', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '1', '2020-06-03', '4', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '1', '2020-06-02', '4', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('12', '1', '2020-06-06', '1', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('13', '3', '2020-06-07', '1', '19');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('14', '3', '2020-06-06', '4', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('15', '3', '2020-06-03', '3', '14');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Home');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 3, '2020-06-01', '1', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 4, '2020-06-07', '4', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 1, '2020-06-02', '1', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-02', '1', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 2, '2020-06-05', '4', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 2, '2020-06-01', '4', 13);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 2, '2020-06-03', '3', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 2, '2020-06-01', '1', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 4, '2020-06-02', '3', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 1, '2020-06-03', '4', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 1, '2020-06-02', '4', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (12, 1, '2020-06-06', '1', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (13, 3, '2020-06-07', '1', 19);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (14, 3, '2020-06-06', '4', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (15, 3, '2020-06-03', '3', 14);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'Item_5', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'Item_6', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('7', 'Item_7', 'Home');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '3', '2020-06-07', '2', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '4', '2020-06-05', '4', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '5', '2020-06-04', '4', '20');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '5', '2020-06-04', '6', '16');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'Item_5', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'Item_6', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('7', 'Item_7', 'Home');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 3, '2020-06-07', '2', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 4, '2020-06-05', '4', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 5, '2020-06-04', '4', 20);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 5, '2020-06-04', '6', 16);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Electronics');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '2', '2020-06-04', '2', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '2', '2020-06-03', '1', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '3', '2020-06-06', '2', '9');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '4', '2020-06-05', '1', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-03', '2', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '3', '2020-06-07', '2', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '4', '2020-06-04', '1', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '1', '2020-06-03', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '3', '2020-06-05', '1', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '1', '2020-06-02', '2', '19');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '2', '2020-06-07', '1', '13');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('12', '5', '2020-06-01', '3', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('13', '2', '2020-06-06', '2', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('14', '3', '2020-06-04', '2', '6');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('15', '4', '2020-06-04', '2', '3');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Electronics');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 2, '2020-06-04', '2', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 2, '2020-06-03', '1', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 3, '2020-06-06', '2', 9);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 4, '2020-06-05', '1', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-03', '2', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 3, '2020-06-07', '2', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 4, '2020-06-04', '1', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 1, '2020-06-03', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 3, '2020-06-05', '1', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 1, '2020-06-02', '2', 19);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 2, '2020-06-07', '1', 13);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (12, 5, '2020-06-01', '3', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (13, 2, '2020-06-06', '2', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (14, 3, '2020-06-04', '2', 6);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (15, 4, '2020-06-04', '2', 3);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'Item_5', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'Item_6', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('7', 'Item_7', 'Electronics');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '3', '2020-06-07', '7', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '5', '2020-06-04', '3', '13');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '4', '2020-06-03', '4', '7');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-04', '5', '13');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '4', '2020-06-03', '6', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '5', '2020-06-03', '5', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '2', '2020-06-01', '3', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '4', '2020-06-01', '6', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '5', '2020-06-05', '1', '6');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '2', '2020-06-06', '7', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '2', '2020-06-03', '1', '6');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('12', '2', '2020-06-01', '2', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('13', '4', '2020-06-02', '1', '7');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'Item_5', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'Item_6', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('7', 'Item_7', 'Electronics');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 3, '2020-06-07', '7', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 5, '2020-06-04', '3', 13);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 4, '2020-06-03', '4', 7);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-04', '5', 13);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 4, '2020-06-03', '6', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 5, '2020-06-03', '5', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 2, '2020-06-01', '3', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 4, '2020-06-01', '6', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 5, '2020-06-05', '1', 6);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 2, '2020-06-06', '7', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 2, '2020-06-03', '1', 6);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (12, 2, '2020-06-01', '2', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (13, 4, '2020-06-02', '1', 7);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'Item_5', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'Item_6', 'Clothing');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '3', '2020-06-03', '2', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '2', '2020-06-03', '4', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '2', '2020-06-06', '6', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '1', '2020-06-05', '4', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '3', '2020-06-07', '3', '9');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '2', '2020-06-04', '4', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '1', '2020-06-03', '5', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '1', '2020-06-02', '6', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '1', '2020-06-01', '2', '4');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '4', '2020-06-01', '6', '9');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '2', '2020-06-07', '1', '10');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'Item_5', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'Item_6', 'Clothing');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 3, '2020-06-03', '2', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 2, '2020-06-03', '4', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 2, '2020-06-06', '6', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 1, '2020-06-05', '4', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 3, '2020-06-07', '3', 9);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 2, '2020-06-04', '4', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 1, '2020-06-03', '5', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 1, '2020-06-02', '6', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 1, '2020-06-01', '2', 4);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 4, '2020-06-01', '6', 9);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 2, '2020-06-07', '1', 10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Home');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '2', '2020-06-06', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '3', '2020-06-01', '2', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '1', '2020-06-07', '2', '7');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-04', '4', '20');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '5', '2020-06-03', '3', '1');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '3', '2020-06-07', '3', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '3', '2020-06-07', '4', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '4', '2020-06-04', '1', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '1', '2020-06-03', '1', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '2', '2020-06-05', '2', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('11', '4', '2020-06-01', '4', '6');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Home');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 2, '2020-06-06', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 3, '2020-06-01', '2', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 1, '2020-06-07', '2', 7);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-04', '4', 20);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 5, '2020-06-03', '3', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 3, '2020-06-07', '3', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 3, '2020-06-07', '4', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 4, '2020-06-04', '1', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 1, '2020-06-03', '1', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 2, '2020-06-05', '2', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (11, 4, '2020-06-01', '4', 6);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Home');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '2', '2020-06-02', '4', '9');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '5', '2020-06-01', '3', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '5', '2020-06-05', '3', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '3', '2020-06-05', '2', '6');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Home');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 2, '2020-06-02', '4', 9);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 5, '2020-06-01', '3', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 5, '2020-06-05', '3', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 3, '2020-06-05', '2', 6);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '4', '2020-06-06', '2', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '3', '2020-06-01', '3', '1');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '1', '2020-06-03', '2', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '5', '2020-06-02', '2', '5');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '1', '2020-06-03', '2', '17');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '2', '2020-06-06', '1', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '3', '2020-06-06', '3', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '1', '2020-06-07', '2', '16');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '5', '2020-06-04', '3', '17');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 4, '2020-06-06', '2', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 3, '2020-06-01', '3', 1);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 1, '2020-06-03', '2', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 5, '2020-06-02', '2', 5);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 1, '2020-06-03', '2', 17);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 2, '2020-06-06', '1', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 3, '2020-06-06', '3', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 1, '2020-06-07', '2', 16);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 5, '2020-06-04', '3', 17);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '1', '2020-06-04', '2', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '4', '2020-06-02', '2', '7');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '5', '2020-06-01', '3', '20');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '4', '2020-06-02', '2', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '3', '2020-06-07', '2', '6');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '2', '2020-06-05', '1', '9');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '1', '2020-06-02', '3', '12');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '4', '2020-06-02', '2', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '2', '2020-06-01', '3', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('10', '1', '2020-06-03', '1', '3');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 1, '2020-06-04', '2', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 4, '2020-06-02', '2', 7);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 5, '2020-06-01', '3', 20);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 4, '2020-06-02', '2', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 3, '2020-06-07', '2', 6);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 2, '2020-06-05', '1', 9);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 1, '2020-06-02', '3', 12);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 4, '2020-06-02', '2', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 2, '2020-06-01', '3', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (10, 1, '2020-06-03', '1', 3);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'Item_5', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'Item_6', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('7', 'Item_7', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('8', 'Item_8', 'Books');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '2', '2020-06-01', '6', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '3', '2020-06-03', '4', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '1', '2020-06-05', '5', '7');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '2', '2020-06-03', '2', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '5', '2020-06-03', '3', '2');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '5', '2020-06-06', '5', '9');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '1', '2020-06-01', '7', '3');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '1', '2020-06-07', '8', '19');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('9', '1', '2020-06-02', '2', '11');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'Item_5', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'Item_6', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('7', 'Item_7', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('8', 'Item_8', 'Books');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 2, '2020-06-01', '6', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 3, '2020-06-03', '4', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 1, '2020-06-05', '5', 7);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 2, '2020-06-03', '2', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 5, '2020-06-03', '3', 2);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 5, '2020-06-06', '5', 9);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 1, '2020-06-01', '7', 3);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 1, '2020-06-07', '8', 19);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (9, 1, '2020-06-02', '2', 11);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Home');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('5', 'Item_5', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('6', 'Item_6', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('7', 'Item_7', 'Sports');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('8', 'Item_8', 'Sports');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '4', '2020-06-05', '8', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '4', '2020-06-03', '8', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '3', '2020-06-03', '3', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '2', '2020-06-06', '4', '11');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '2', '2020-06-06', '4', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('6', '2', '2020-06-07', '8', '18');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('7', '5', '2020-06-02', '3', '8');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('8', '5', '2020-06-04', '2', '8');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Home');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('5', 'Item_5', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('6', 'Item_6', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('7', 'Item_7', 'Sports');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('8', 'Item_8', 'Sports');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 4, '2020-06-05', '8', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 4, '2020-06-03', '8', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 3, '2020-06-03', '3', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 2, '2020-06-06', '4', 11);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 2, '2020-06-06', '4', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (6, 2, '2020-06-07', '8', 18);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (7, 5, '2020-06-02', '3', 8);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (8, 5, '2020-06-04', '2', 8);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Items (item_id, item_name, item_category) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('2', 'Item_2', 'Books');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO Items (item_id, item_name, item_category) VALUES ('4', 'Item_4', 'Clothing');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('1', '4', '2020-06-03', '1', '15');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('2', '2', '2020-06-01', '4', '14');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('3', '3', '2020-06-02', '4', '13');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('4', '4', '2020-06-04', '3', '10');

INSERT INTO Orders (order_id, customer_id, order_date, item_id, quantity) VALUES ('5', '5', '2020-06-05', '3', '4');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('1', 'Item_1', 'Electronics');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('2', 'Item_2', 'Books');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('3', 'Item_3', 'Clothing');

INSERT INTO [Items] ([item_id], [item_name], [item_category]) VALUES ('4', 'Item_4', 'Clothing');

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (1, 4, '2020-06-03', '1', 15);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (2, 2, '2020-06-01', '4', 14);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (3, 3, '2020-06-02', '4', 13);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (4, 4, '2020-06-04', '3', 10);

INSERT INTO [Orders] ([order_id], [customer_id], [order_date], [item_id], [quantity]) VALUES (5, 5, '2020-06-05', '3', 4);
```
