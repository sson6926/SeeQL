---
title: "Phân tích thị trường I"
slug: "phan-tich-thi-truong-i"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| join_date | date |
| favorite_brand | varchar |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về những người dùng tham gia nền tảng mua sắm trực tuyến, nơi họ có thể mua và bán các mặt hàng.

Bảng: `Orders`

| Column Name | Type |
| :--- | :--- |
| order_id | int |
| order_date | date |
| item_id | int |
| buyer_id | int |
| seller_id | int |

`order_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`item_id` là khóa ngoại tham chiếu đến bảng `Items`.  
`buyer_id` và `seller_id` là các khóa ngoại tham chiếu đến bảng `Users`.

Bảng: `Items`

| Column Name | Type |
| :--- | :--- |
| item_id | int |
| item_brand | varchar |

`item_id` là khóa chính (cột có giá trị duy nhất) của bảng này.

Viết truy vấn SQL để tìm cho mỗi người dùng: ngày tham gia (`join_date`) và số lượng đơn hàng mà họ đã đặt mua với vai trò là người mua (`buyer_id`) trong năm `2019` (`orders_in_2019`).

Tất cả người dùng trong bảng `Users` đều phải xuất hiện trong kết quả (nếu không có đơn mua nào trong năm 2019 thì `orders_in_2019` hiển thị là `0`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | join_date | favorite_brand |
| :--- | :--- | :--- |
| 1 | 2018-01-01 | Lenovo |
| 2 | 2018-02-09 | Samsung |
| 3 | 2018-01-19 | LG |
| 4 | 2018-05-21 | HP |

Bảng `Orders`:

| order_id | order_date | item_id | buyer_id | seller_id |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 2019-08-01 | 4 | 1 | 2 |
| 2 | 2018-08-02 | 2 | 1 | 3 |
| 3 | 2019-08-03 | 3 | 2 | 3 |
| 4 | 2018-08-04 | 1 | 4 | 2 |
| 5 | 2018-08-04 | 1 | 3 | 4 |
| 6 | 2019-08-05 | 2 | 2 | 4 |

Bảng `Items`:

| item_id | item_brand |
| :--- | :--- |
| 1 | Samsung |
| 2 | Lenovo |
| 3 | LG |
| 4 | HP |

#### Kết quả đầu ra (Output):

| buyer_id | join_date | orders_in_2019 |
| :--- | :--- | :--- |
| 1 | 2018-01-01 | 1 |
| 2 | 2018-02-09 | 2 |
| 3 | 2018-01-19 | 0 |
| 4 | 2018-05-21 | 0 |

#### Giải thích:

- Người dùng 1 đặt 2 đơn hàng, nhưng chỉ có đơn 1 đặt vào năm 2019 (`orders_in_2019 = 1`).
- Người dùng 2 đặt đơn 3 và đơn 6, cả hai đều vào năm 2019 (`orders_in_2019 = 2`).
- Người dùng 3 và 4 không có đơn đặt mua nào trong năm 2019 (`orders_in_2019 = 0`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    u.user_id AS buyer_id,
    u.join_date,
    COUNT(o.order_id) AS orders_in_2019
FROM Users u
LEFT JOIN Orders o
    ON u.user_id = o.buyer_id
    AND o.order_date >= '2019-01-01'
    AND o.order_date <= '2019-12-31'
GROUP BY u.user_id, u.join_date;
```

```sql:solution:mssql
SELECT
    u.[user_id] AS [buyer_id],
    u.[join_date],
    COUNT(o.[order_id]) AS [orders_in_2019]
FROM [Users] u
LEFT JOIN [Orders] o
    ON u.[user_id] = o.[buyer_id]
    AND o.[order_date] >= '2019-01-01'
    AND o.[order_date] <= '2019-12-31'
GROUP BY u.[user_id], u.[join_date];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    join_date DATE,
    favorite_brand VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INT,
    order_date DATE,
    item_id INT,
    buyer_id INT,
    seller_id INT
);

CREATE TABLE IF NOT EXISTS Items (
    item_id INT,
    item_brand VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [join_date] DATE,
    [favorite_brand] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Orders')
CREATE TABLE [Orders] (
    [order_id] INT,
    [order_date] DATE,
    [item_id] INT,
    [buyer_id] INT,
    [seller_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Items')
CREATE TABLE [Items] (
    [item_id] INT,
    [item_brand] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Users (user_id, join_date, favorite_brand) values ('1', '2018-01-01', 'Lenovo');
insert into Users (user_id, join_date, favorite_brand) values ('2', '2018-02-09', 'Samsung');
insert into Users (user_id, join_date, favorite_brand) values ('3', '2018-01-19', 'LG');
insert into Users (user_id, join_date, favorite_brand) values ('4', '2018-05-21', 'HP');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('1', '2019-08-01', '4', '1', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('2', '2018-08-02', '2', '1', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('3', '2019-08-03', '3', '2', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('4', '2018-08-04', '1', '4', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('5', '2018-08-04', '1', '3', '4');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('6', '2019-08-05', '2', '2', '4');
insert into Items (item_id, item_brand) values ('1', 'Samsung');
insert into Items (item_id, item_brand) values ('2', 'Lenovo');
insert into Items (item_id, item_brand) values ('3', 'LG');
insert into Items (item_id, item_brand) values ('4', 'HP');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-01', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-02-09', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-19', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-05-21', 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-08-02', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-08-04', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-08-04', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-05', 2, 2, 4);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
```

```testcase:002-sample:sample:mysql
insert into Users (user_id, join_date, favorite_brand) values ('1', '2018-01-01', 'Lenovo');
insert into Users (user_id, join_date, favorite_brand) values ('1', '2018-01-01', 'Lenovo');
insert into Users (user_id, join_date, favorite_brand) values ('2', '2018-02-09', 'Samsung');
insert into Users (user_id, join_date, favorite_brand) values ('2', '2018-02-09', 'Samsung');
insert into Users (user_id, join_date, favorite_brand) values ('3', '2018-01-19', 'LG');
insert into Users (user_id, join_date, favorite_brand) values ('3', '2018-01-19', 'LG');
insert into Users (user_id, join_date, favorite_brand) values ('4', '2018-05-21', 'HP');
insert into Users (user_id, join_date, favorite_brand) values ('4', '2018-05-21', 'HP');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('1', '2019-08-01', '4', '1', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('1', '2019-08-01', '4', '1', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('2', '2018-08-02', '2', '1', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('2', '2018-08-02', '2', '1', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('3', '2019-08-03', '3', '2', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('3', '2019-08-03', '3', '2', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('4', '2018-08-04', '1', '4', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('4', '2018-08-04', '1', '4', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('5', '2018-08-04', '1', '3', '4');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('5', '2018-08-04', '1', '3', '4');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('6', '2019-08-05', '2', '2', '4');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('6', '2019-08-05', '2', '2', '4');
insert into Items (item_id, item_brand) values ('1', 'Samsung');
insert into Items (item_id, item_brand) values ('1', 'Samsung');
insert into Items (item_id, item_brand) values ('2', 'Lenovo');
insert into Items (item_id, item_brand) values ('2', 'Lenovo');
insert into Items (item_id, item_brand) values ('3', 'LG');
insert into Items (item_id, item_brand) values ('3', 'LG');
insert into Items (item_id, item_brand) values ('4', 'HP');
insert into Items (item_id, item_brand) values ('4', 'HP');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-01', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-01', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-02-09', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-02-09', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-19', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-19', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-05-21', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-05-21', 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-08-02', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-08-02', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-08-04', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-08-04', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-08-04', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-08-04', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-05', 2, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-05', 2, 2, 4);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
```

```testcase:003-hidden:hidden:mysql
insert into Users (user_id, join_date, favorite_brand) values ('1', '2018-01-01', 'Lenovo');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-01', 'Lenovo');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-01', 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-04-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-02-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-01-15', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Sony');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-04-10', 2, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2018-06-10', 4, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-03-10', 2, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2018-01-10', 1, 1, 3);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-04-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-02-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-15', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Sony');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-04-10', 2, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-06-10', 4, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-03-10', 2, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-01-10', 1, 1, 3);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-01-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-04-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-06-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Sony');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2018-04-10', 5, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2018-05-10', 2, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-05-10', 6, 2, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-02-10', 5, 3, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2018-04-10', 1, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-03-10', 6, 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-01-10', 3, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2020-03-10', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2020-04-10', 6, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (10, '2019-05-10', 1, 4, 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-01-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-04-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-06-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Sony');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2018-04-10', 5, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-05-10', 2, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-05-10', 6, 2, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-02-10', 5, 3, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-04-10', 1, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-03-10', 6, 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-01-10', 3, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2020-03-10', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2020-04-10', 6, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (10, '2019-05-10', 1, 4, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-06-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-07-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-03-15', 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Sony');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-02-10', 2, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2018-03-10', 3, 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-01-10', 1, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-02-10', 3, 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2018-05-10', 4, 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2018-03-10', 3, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2018-01-10', 3, 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2018-08-10', 4, 3, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-06-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-07-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-03-15', 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Sony');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-02-10', 2, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-03-10', 3, 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-01-10', 1, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-02-10', 3, 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-05-10', 4, 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2018-03-10', 3, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2018-01-10', 3, 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2018-08-10', 4, 3, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-02-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-01-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-06-15', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-02-10', 4, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-01-10', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2018-09-10', 4, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-04-10', 2, 1, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-02-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-06-15', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-02-10', 4, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-01-10', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2018-09-10', 4, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-04-10', 2, 1, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-01-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-07-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-06-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-08-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-03-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2018-07-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (7, '2018-01-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Lenovo');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-05-10', 2, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-04-10', 1, 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-08-10', 2, 4, 7);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-07-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-06-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-08-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-03-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2018-07-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (7, '2018-01-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Lenovo');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-05-10', 2, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-04-10', 1, 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-08-10', 2, 4, 7);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-01-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-05-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-01-15', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-08-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-06-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2018-04-15', 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-06-10', 3, 4, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-02-10', 1, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2018-05-10', 4, 5, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-04-10', 1, 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-03-10', 3, 6, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2018-08-10', 3, 6, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-05-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-15', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-08-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-06-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2018-04-15', 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-06-10', 3, 4, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-02-10', 1, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2018-05-10', 4, 5, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-04-10', 1, 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-03-10', 3, 6, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2018-08-10', 3, 6, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-01-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-09-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-05-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-06-15', 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-07-10', 1, 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-03-10', 2, 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2018-04-10', 1, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2018-07-10', 3, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2018-08-10', 3, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-10', 2, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-01-10', 3, 2, 3);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-09-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-05-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-06-15', 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-07-10', 1, 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-03-10', 2, 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2018-04-10', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-07-10', 3, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-08-10', 3, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-10', 2, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-01-10', 3, 2, 3);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-05-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-04-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-04-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-05-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2018-01-10', 2, 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-02-10', 1, 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2018-01-10', 4, 5, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-03-10', 2, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2018-05-10', 2, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2020-02-10', 3, 1, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-05-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-04-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-04-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-05-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2018-01-10', 2, 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-02-10', 1, 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2018-01-10', 4, 5, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-03-10', 2, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2018-05-10', 2, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2020-02-10', 3, 1, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-09-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-05-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-03-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-09-15', 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2018-04-10', 1, 4, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-02-10', 3, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2018-03-10', 3, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-03-10', 1, 4, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2020-03-10', 4, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2020-05-10', 6, 3, 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-09-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-05-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-03-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-09-15', 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2018-04-10', 1, 4, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-02-10', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2018-03-10', 3, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-03-10', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2020-03-10', 4, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2020-05-10', 6, 3, 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-03-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-08-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-09-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-08-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-04-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2018-07-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (7, '2018-04-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-02-10', 3, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2018-08-10', 5, 6, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-05-10', 1, 7, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-01-10', 4, 2, 7);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-07-10', 1, 7, 7);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-03-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-08-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-09-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-08-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-04-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2018-07-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (7, '2018-04-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-02-10', 3, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-08-10', 5, 6, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-05-10', 1, 7, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-01-10', 4, 2, 7);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-07-10', 1, 7, 7);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-01-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-09-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-04-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-02-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-04-10', 2, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-08-10', 2, 4, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-08-10', 4, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2018-03-10', 1, 5, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-01-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-09-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-04-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-02-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-04-10', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-08-10', 2, 4, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-08-10', 4, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-03-10', 1, 5, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-09-15', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-07-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-05-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2018-05-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (7, '2018-06-15', 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-01-10', 1, 2, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-07-10', 5, 5, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-05-10', 4, 2, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-09-15', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-07-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-05-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2018-05-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (7, '2018-06-15', 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-01-10', 1, 2, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-07-10', 5, 5, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-05-10', 4, 2, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-02-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-02-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-09-10', 1, 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-07-10', 2, 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-07-10', 3, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-06-10', 2, 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2020-08-10', 3, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2020-07-10', 3, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-04-10', 3, 1, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2020-06-10', 1, 1, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-02-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-02-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-09-10', 1, 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-07-10', 2, 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-07-10', 3, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-06-10', 2, 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2020-08-10', 3, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2020-07-10', 3, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-04-10', 3, 1, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2020-06-10', 1, 1, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-04-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-08-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-01-15', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-07-10', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-05-10', 3, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-04-10', 5, 3, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-04-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-08-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-15', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-07-10', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-05-10', 3, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-04-10', 5, 3, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-06-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-09-15', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-04-15', 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Sony');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2018-06-10', 4, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2018-02-10', 1, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-05-10', 4, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-05-10', 1, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2020-05-10', 5, 4, 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-06-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-09-15', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-04-15', 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Sony');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2018-06-10', 4, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-02-10', 1, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-05-10', 4, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-05-10', 1, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2020-05-10', 5, 4, 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-09-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-04-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-01-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-04-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-09-15', 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-06-10', 6, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-10', 3, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-08-10', 6, 4, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-09-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-04-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-01-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-04-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-09-15', 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-06-10', 6, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-10', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-08-10', 6, 4, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-03-15', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-04-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-02-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2018-06-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-05-10', 4, 4, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2018-08-10', 4, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2018-08-10', 5, 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2020-05-10', 3, 4, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-10', 5, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-09-10', 3, 6, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2018-05-10', 1, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-01-10', 2, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2018-09-10', 1, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (10, '2019-01-10', 3, 5, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-03-15', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-04-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-02-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2018-06-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-05-10', 4, 4, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2018-08-10', 4, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2018-08-10', 5, 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2020-05-10', 3, 4, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-10', 5, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-09-10', 3, 6, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2018-05-10', 1, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-01-10', 2, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2018-09-10', 1, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (10, '2019-01-10', 3, 5, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-01-15', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-09-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2018-07-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2018-08-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2018-06-15', 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-08-10', 1, 6, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-10', 4, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-10', 1, 6, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-05-10', 3, 1, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-05-10', 3, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2018-03-10', 2, 2, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-05-10', 1, 2, 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-01-15', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-09-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2018-07-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2018-08-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2018-06-15', 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-08-10', 1, 6, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-10', 4, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-10', 1, 6, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-05-10', 3, 1, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-05-10', 3, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2018-03-10', 2, 2, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-05-10', 1, 2, 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-01-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-03-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-05-15', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2018-09-10', 4, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2020-02-10', 5, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-03-10', 3, 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2018-07-10', 1, 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2020-07-10', 4, 2, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-07-10', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-06-10', 4, 3, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-01-10', 2, 1, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-01-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-03-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-05-15', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2018-09-10', 4, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2020-02-10', 5, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-03-10', 3, 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-07-10', 1, 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2020-07-10', 4, 2, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-07-10', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-06-10', 4, 3, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-01-10', 2, 1, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2018-05-15', 'Sony');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2018-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Sony');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2020-01-10', 3, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-02-10', 3, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2020-03-10', 2, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2018-05-10', 3, 1, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2018-05-15', 'Sony');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2018-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2018-04-15', 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Sony');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2020-01-10', 3, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-02-10', 3, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2020-03-10', 2, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2018-05-10', 3, 1, 1);
```