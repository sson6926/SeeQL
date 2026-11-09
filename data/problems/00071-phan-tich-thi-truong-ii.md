---
title: "Phân tích thị trường II"
slug: "phan-tich-thi-truong-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "CASE WHEN"]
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
Bảng này chứa thông tin người dùng của một sàn thương mại điện tử, nơi người dùng có thể mua và bán các sản phẩm.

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

Viết truy vấn SQL để kiểm tra cho từng người bán (`seller_id`) xem món hàng thứ hai mà họ đã bán (theo thứ tự thời gian đặt hàng `order_date`) có thuộc thương hiệu yêu thích (`favorite_brand`) của họ hay không.

- Nếu người bán bán được ít hơn 2 món hàng, kết quả trả về cho người bán đó là `'no'`.
- Nếu món hàng thứ hai có thương hiệu trùng với thương hiệu yêu thích của họ, trả về `'yes'`, ngược lại trả về `'no'`.
- Đảm bảo rằng không có người bán nào bán nhiều hơn 1 món hàng trong cùng một ngày.

Tất cả người dùng trong bảng `Users` đều phải xuất hiện trong kết quả với vai trò người bán (`seller_id`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | join_date | favorite_brand |
| :--- | :--- | :--- |
| 1 | 2019-01-01 | Lenovo |
| 2 | 2019-02-09 | Samsung |
| 3 | 2019-01-19 | LG |
| 4 | 2019-05-21 | HP |

Bảng `Orders`:

| order_id | order_date | item_id | buyer_id | seller_id |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 2019-08-01 | 4 | 1 | 2 |
| 2 | 2019-08-02 | 2 | 1 | 3 |
| 3 | 2019-08-03 | 3 | 2 | 3 |
| 4 | 2019-08-04 | 1 | 4 | 2 |
| 5 | 2019-08-04 | 1 | 3 | 4 |
| 6 | 2019-08-05 | 2 | 2 | 4 |

Bảng `Items`:

| item_id | item_brand |
| :--- | :--- |
| 1 | Samsung |
| 2 | Lenovo |
| 3 | LG |
| 4 | HP |

#### Kết quả đầu ra (Output):

| seller_id | 2nd_item_fav_brand |
| :--- | :--- |
| 1 | no |
| 2 | yes |
| 3 | yes |
| 4 | no |

#### Giải thích:

- Người bán 1 không bán được món hàng nào, do đó kết quả là `'no'`.
- Người bán 2 bán đơn 1 (món 4 - HP) vào ngày 01/08 và đơn 4 (món 1 - Samsung) vào ngày 04/08. Món thứ hai là món 1 mang thương hiệu Samsung, trùng khớp với thương hiệu yêu thích của người bán 2 (Samsung), nên kết quả là `'yes'`.
- Người bán 3 bán đơn 2 (món 2 - Lenovo) vào ngày 02/08 và đơn 3 (món 3 - LG) vào ngày 03/08. Món thứ hai là LG trùng với thương hiệu yêu thích của người bán 3 (LG), nên kết quả là `'yes'`.
- Người bán 4 bán đơn 5 (món 1 - Samsung) vào ngày 04/08 và đơn 6 (món 2 - Lenovo) vào ngày 05/08. Món thứ hai là Lenovo không trùng với thương hiệu yêu thích của họ (HP), nên kết quả là `'no'`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedOrders AS (
    SELECT
        seller_id,
        item_id,
        ROW_NUMBER() OVER (
            PARTITION BY seller_id
            ORDER BY order_date ASC
        ) AS rn
    FROM Orders
)
SELECT
    u.user_id AS seller_id,
    CASE
        WHEN u.favorite_brand = i.item_brand THEN 'yes'
        ELSE 'no'
    END AS 2nd_item_fav_brand
FROM Users u
LEFT JOIN RankedOrders ro
    ON u.user_id = ro.seller_id AND ro.rn = 2
LEFT JOIN Items i
    ON ro.item_id = i.item_id;
```

```sql:solution:mssql
WITH RankedOrders AS (
    SELECT
        [seller_id],
        [item_id],
        ROW_NUMBER() OVER (
            PARTITION BY [seller_id]
            ORDER BY [order_date] ASC
        ) AS rn
    FROM [Orders]
)
SELECT
    u.[user_id] AS [seller_id],
    CASE
        WHEN u.[favorite_brand] = i.[item_brand] THEN 'yes'
        ELSE 'no'
    END AS [2nd_item_fav_brand]
FROM [Users] u
LEFT JOIN RankedOrders ro
    ON u.[user_id] = ro.[seller_id] AND ro.rn = 2
LEFT JOIN [Items] i
    ON ro.[item_id] = i.[item_id];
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
insert into Users (user_id, join_date, favorite_brand) values ('1', '2019-01-01', 'Lenovo');
insert into Users (user_id, join_date, favorite_brand) values ('2', '2019-02-09', 'Samsung');
insert into Users (user_id, join_date, favorite_brand) values ('3', '2019-01-19', 'LG');
insert into Users (user_id, join_date, favorite_brand) values ('4', '2019-05-21', 'HP');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('1', '2019-08-01', '4', '1', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('2', '2019-08-02', '2', '1', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('3', '2019-08-03', '3', '2', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('4', '2019-08-04', '1', '4', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('5', '2019-08-04', '1', '3', '4');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('6', '2019-08-05', '2', '2', '4');
insert into Items (item_id, item_brand) values ('1', 'Samsung');
insert into Items (item_id, item_brand) values ('2', 'Lenovo');
insert into Items (item_id, item_brand) values ('3', 'LG');
insert into Items (item_id, item_brand) values ('4', 'HP');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-02-09', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-19', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-05-21', 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-04', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-05', 2, 2, 4);
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
```

```testcase:002-sample:sample:mysql
insert into Users (user_id, join_date, favorite_brand) values ('1', '2019-01-01', 'Lenovo');
insert into Users (user_id, join_date, favorite_brand) values ('1', '2019-01-01', 'Lenovo');
insert into Users (user_id, join_date, favorite_brand) values ('2', '2019-02-09', 'Samsung');
insert into Users (user_id, join_date, favorite_brand) values ('2', '2019-02-09', 'Samsung');
insert into Users (user_id, join_date, favorite_brand) values ('3', '2019-01-19', 'LG');
insert into Users (user_id, join_date, favorite_brand) values ('3', '2019-01-19', 'LG');
insert into Users (user_id, join_date, favorite_brand) values ('4', '2019-05-21', 'HP');
insert into Users (user_id, join_date, favorite_brand) values ('4', '2019-05-21', 'HP');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('1', '2019-08-01', '4', '1', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('1', '2019-08-01', '4', '1', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('2', '2019-08-02', '2', '1', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('2', '2019-08-02', '2', '1', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('3', '2019-08-03', '3', '2', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('3', '2019-08-03', '3', '2', '3');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('4', '2019-08-04', '1', '4', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('4', '2019-08-04', '1', '4', '2');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('5', '2019-08-04', '1', '3', '4');
insert into Orders (order_id, order_date, item_id, buyer_id, seller_id) values ('5', '2019-08-04', '1', '3', '4');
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
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-02-09', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-02-09', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-19', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-19', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-05-21', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-05-21', 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-04', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-04', 1, 3, 4);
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
insert into Users (user_id, join_date, favorite_brand) values ('1', '2019-01-01', 'Lenovo');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Lenovo');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-01', 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (10, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 10, 2, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-01', 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (10, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 10, 2, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (7, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 7, 5, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 5, 6, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 7, 2, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 3, 1, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 5, 3, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 3, 1, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 1, 3);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (7, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 7, 5, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 5, 6, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 7, 2, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 3, 1, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 5, 3, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 3, 1, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 1, 3);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 5, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 5, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 2, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 1, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 3, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 4, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (10, '2019-08-10', 4, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (11, '2019-08-11', 4, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (12, '2019-08-12', 5, 3, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 5, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 5, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 2, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 4, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (10, '2019-08-10', 4, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (11, '2019-08-11', 4, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (12, '2019-08-12', 5, 3, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 2, 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 4, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 4, 3, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 1, 5, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 4, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 3, 2, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 1, 3);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 2, 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 4, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 4, 3, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 5, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 4, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 3, 2, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 1, 3);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Lenovo');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 2, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 4, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 3, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 3, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 4, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 6, 2, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Lenovo');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 2, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 4, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 3, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 3, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 4, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 6, 2, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 1, 1, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 1, 6, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 4, 3, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 2, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 3, 5, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 1, 1, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 1, 6, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 4, 3, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 2, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 3, 5, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 5, 6, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 5, 5, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 4, 6, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 4, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 1, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 3, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 5, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 2, 4, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 5, 6, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 5, 5, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 4, 6, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 4, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 1, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 3, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 5, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 2, 4, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 3, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 3, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 2, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 2, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 4, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 4, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 1, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 3, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 3, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 2, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 2, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 4, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 4, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 1, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (7, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 2, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 6, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 3, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 1, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 7, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 6, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 7, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 4, 2, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (7, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 6, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 1, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 7, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 6, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 7, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 4, 2, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 1, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 3, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 1, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 2, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 3, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 2, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 1, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 4, 1, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 1, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 3, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 1, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 2, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 3, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 2, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 4, 1, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 3, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 5, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 2, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 6, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 5, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 4, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 6, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 5, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 4, 3, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (10, '2019-08-10', 2, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (11, '2019-08-11', 2, 1, 5);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 3, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 5, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 2, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 6, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 5, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 4, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 6, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 5, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 4, 3, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (10, '2019-08-10', 2, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (11, '2019-08-11', 2, 1, 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 4, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 4, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 1, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 3, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 1, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 2, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 2, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 2, 2, 3);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 4, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 3, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 1, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 2, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 2, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 2, 2, 3);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Lenovo');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 5, 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 1, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 2, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 2, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 5, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 1, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 4, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (10, '2019-08-10', 6, 3, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Lenovo');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 5, 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 1, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 2, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 5, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 1, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 4, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (10, '2019-08-10', 6, 3, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 4, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 5, 5, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 1, 4, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 3, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 1, 1, 3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 5, 5, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 1, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 3, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 1, 1, 3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 1, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 5, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 1, 1, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 5, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 1, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 5, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 1, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 1, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 1, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 5, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 1, 1, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 5, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 1, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 5, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 1, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 1, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (7, 'Samsung');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 2, 4, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 1, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 6, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 5, 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 6, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 1, 4, 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (7, 'Samsung');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 2, 4, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 1, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 6, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 5, 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 6, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 1, 4, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Apple');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 1, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 1, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 4, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 1, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 2, 2, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 1, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 3, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Apple');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 1, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 1, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 4, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 1, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 2, 2, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 1, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 3, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 2, 5, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 2, 1, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 4, 4, 5);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 5, 5, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 2, 2, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 1, 6, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 5, 1, 3);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 2, 5, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 2, 1, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 4, 4, 5);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 5, 5, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 2, 2, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 1, 6, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 5, 1, 3);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'HP');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 6, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 4, 6, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 6, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 2, 5, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 4, 6, 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'HP');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 6, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 4, 6, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 6, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 2, 5, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 4, 6, 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'LG');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (5, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (6, 'Samsung');
INSERT INTO Items (item_id, item_brand) VALUES (7, 'HP');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 5, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 6, 4, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 1, 3, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 2, 2, 1);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 7, 3, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 2, 4, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 4, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 2, 1, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (9, '2019-08-09', 6, 2, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'LG');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (5, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (6, 'Samsung');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (7, 'HP');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 5, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 6, 4, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 1, 3, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 2, 2, 1);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 7, 3, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 2, 4, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 4, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 2, 1, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (9, '2019-08-09', 6, 2, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (1, '2019-01-11', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (2, '2019-01-12', 'Apple');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (3, '2019-01-13', 'LG');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO Users (user_id, join_date, favorite_brand) VALUES (6, '2019-01-16', 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (1, 'HP');
INSERT INTO Items (item_id, item_brand) VALUES (2, 'Lenovo');
INSERT INTO Items (item_id, item_brand) VALUES (3, 'Apple');
INSERT INTO Items (item_id, item_brand) VALUES (4, 'LG');
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (1, '2019-08-01', 4, 4, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (2, '2019-08-02', 3, 1, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (3, '2019-08-03', 3, 6, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (4, '2019-08-04', 2, 2, 6);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (5, '2019-08-05', 1, 5, 3);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (6, '2019-08-06', 2, 3, 2);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (7, '2019-08-07', 2, 2, 4);
INSERT INTO Orders (order_id, order_date, item_id, buyer_id, seller_id) VALUES (8, '2019-08-08', 3, 1, 4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (1, '2019-01-11', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (2, '2019-01-12', 'Apple');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (3, '2019-01-13', 'LG');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (4, '2019-01-14', 'Samsung');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (5, '2019-01-15', 'Lenovo');
INSERT INTO [Users] ([user_id], [join_date], [favorite_brand]) VALUES (6, '2019-01-16', 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (1, 'HP');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (2, 'Lenovo');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (3, 'Apple');
INSERT INTO [Items] ([item_id], [item_brand]) VALUES (4, 'LG');
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (1, '2019-08-01', 4, 4, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (2, '2019-08-02', 3, 1, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (3, '2019-08-03', 3, 6, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (4, '2019-08-04', 2, 2, 6);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (5, '2019-08-05', 1, 5, 3);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (6, '2019-08-06', 2, 3, 2);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (7, '2019-08-07', 2, 2, 4);
INSERT INTO [Orders] ([order_id], [order_date], [item_id], [buyer_id], [seller_id]) VALUES (8, '2019-08-08', 3, 1, 4);
```