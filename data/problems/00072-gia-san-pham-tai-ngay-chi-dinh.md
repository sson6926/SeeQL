---
title: "Giá sản phẩm tại ngày chỉ định"
slug: "gia-san-pham-tai-ngay-chi-dinh"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| new_price | int |
| change_date | date |

`(product_id, change_date)` là khóa chính (sự kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng ghi nhận giá của một sản phẩm đã được thay đổi thành mức giá mới `new_price` vào ngày `change_date`.

Ban đầu, giá của tất cả các sản phẩm đều là `10` trước bất kỳ lần thay đổi giá nào.

Viết truy vấn SQL để tìm giá của tất cả các sản phẩm vào ngày `2019-08-16`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | new_price | change_date |
| :--- | :--- | :--- |
| 1 | 20 | 2019-08-14 |
| 2 | 50 | 2019-08-14 |
| 1 | 30 | 2019-08-15 |
| 1 | 35 | 2019-08-16 |
| 2 | 65 | 2019-08-17 |
| 3 | 20 | 2019-08-18 |

#### Kết quả đầu ra (Output):

| product_id | price |
| :--- | :--- |
| 2 | 50 |
| 1 | 35 |
| 3 | 10 |

#### Giải thích:

- Sản phẩm 1: Có các lần đổi giá vào các ngày 14/08 (giá 20), 15/08 (giá 30) và 16/08 (giá 35). Tại ngày 2019-08-16, giá mới nhất là 35.
- Sản phẩm 2: Lần đổi giá ngày 14/08 có giá 50. Lần đổi giá ngày 17/08 diễn ra sau ngày 16/08 nên chưa có hiệu lực. Do đó, vào ngày 2019-08-16 giá là 50.
- Sản phẩm 3: Chỉ có một lần đổi giá vào ngày 18/08 (sau ngày 16/08). Vì vậy vào ngày 2019-08-16, giá của sản phẩm 3 vẫn giữ mức giá khởi điểm ban đầu là 10.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH AllProducts AS (
    SELECT DISTINCT product_id FROM Products
),
RankedPrices AS (
    SELECT
        product_id,
        new_price,
        ROW_NUMBER() OVER (
            PARTITION BY product_id
            ORDER BY change_date DESC
        ) AS rn
    FROM Products
    WHERE change_date <= '2019-08-16'
)
SELECT
    ap.product_id,
    COALESCE(rp.new_price, 10) AS price
FROM AllProducts ap
LEFT JOIN RankedPrices rp
    ON ap.product_id = rp.product_id AND rp.rn = 1;
```

```sql:solution:mssql
WITH AllProducts AS (
    SELECT DISTINCT [product_id] FROM [Products]
),
RankedPrices AS (
    SELECT
        [product_id],
        [new_price],
        ROW_NUMBER() OVER (
            PARTITION BY [product_id]
            ORDER BY [change_date] DESC
        ) AS rn
    FROM [Products]
    WHERE [change_date] <= '2019-08-16'
)
SELECT
    ap.[product_id],
    COALESCE(rp.[new_price], 10) AS [price]
FROM AllProducts ap
LEFT JOIN RankedPrices rp
    ON ap.[product_id] = rp.[product_id] AND rp.rn = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    new_price INT,
    change_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [new_price] INT,
    [change_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Products (product_id, new_price, change_date) values ('1', '20', '2019-08-14');
insert into Products (product_id, new_price, change_date) values ('2', '50', '2019-08-14');
insert into Products (product_id, new_price, change_date) values ('1', '30', '2019-08-15');
insert into Products (product_id, new_price, change_date) values ('1', '35', '2019-08-16');
insert into Products (product_id, new_price, change_date) values ('2', '65', '2019-08-17');
insert into Products (product_id, new_price, change_date) values ('3', '20', '2019-08-18');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 20, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 50, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 30, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 35, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 65, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 20, '2019-08-18');
```

```testcase:002-sample:sample:mysql
insert into Products (product_id, new_price, change_date) values ('1', '20', '2019-08-14');
insert into Products (product_id, new_price, change_date) values ('1', '20', '2019-08-14');
insert into Products (product_id, new_price, change_date) values ('2', '50', '2019-08-14');
insert into Products (product_id, new_price, change_date) values ('2', '50', '2019-08-14');
insert into Products (product_id, new_price, change_date) values ('1', '30', '2019-08-15');
insert into Products (product_id, new_price, change_date) values ('1', '30', '2019-08-15');
insert into Products (product_id, new_price, change_date) values ('1', '35', '2019-08-16');
insert into Products (product_id, new_price, change_date) values ('1', '35', '2019-08-16');
insert into Products (product_id, new_price, change_date) values ('2', '65', '2019-08-17');
insert into Products (product_id, new_price, change_date) values ('2', '65', '2019-08-17');
insert into Products (product_id, new_price, change_date) values ('3', '20', '2019-08-18');
insert into Products (product_id, new_price, change_date) values ('3', '20', '2019-08-18');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 20, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 20, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 50, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 50, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 30, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 30, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 35, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 35, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 65, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 65, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 20, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 20, '2019-08-18');
```

```testcase:003-hidden:hidden:mysql
insert into Products (product_id, new_price, change_date) values ('1', '20', '2019-08-14');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 20, '2019-08-14');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 99, '2019-08-16');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 99, '2019-08-16');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 68, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 116, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 107, '2019-08-18');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 68, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 116, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 107, '2019-08-18');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 73, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 34, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 107, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 48, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 46, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 106, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 73, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 67, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 55, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 36, '2019-08-11');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 73, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 34, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 107, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 48, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 46, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 106, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 73, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 67, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 55, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 36, '2019-08-11');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 42, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 28, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 64, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 28, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 42, '2019-08-18');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 42, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 28, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 64, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 28, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 42, '2019-08-18');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 52, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 51, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 60, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 22, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 26, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 52, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 18, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 66, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 31, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 101, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 81, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 118, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 15, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 60, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 88, '2019-08-12');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 52, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 51, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 60, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 22, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 26, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 52, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 18, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 66, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 31, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 101, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 81, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 118, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 15, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 60, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 88, '2019-08-12');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 47, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 71, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 96, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 109, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 117, '2019-08-20');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 47, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 71, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 96, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 109, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 117, '2019-08-20');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 87, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 81, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 73, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 109, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 120, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 60, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 46, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 120, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 45, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 24, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 66, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 52, '2019-08-13');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 87, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 81, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 73, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 109, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 120, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 60, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 46, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 120, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 45, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 24, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 66, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 52, '2019-08-13');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 106, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 69, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 54, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 108, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 119, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 61, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 18, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 107, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 66, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 120, '2019-08-12');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 106, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 69, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 54, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 108, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 119, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 61, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 18, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 107, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 66, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 120, '2019-08-12');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 67, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 25, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 55, '2019-08-18');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 67, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 25, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 55, '2019-08-18');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 64, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 18, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 83, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 98, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 119, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 79, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 38, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 55, '2019-08-20');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 64, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 18, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 83, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 98, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 119, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 79, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 38, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 55, '2019-08-20');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 91, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 97, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 115, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 33, '2019-08-11');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 91, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 97, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 115, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 33, '2019-08-11');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 109, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 104, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 107, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 66, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 71, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 32, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 109, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 32, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 111, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 97, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 20, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 31, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 52, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 59, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 55, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 15, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 87, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 97, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 61, '2019-08-17');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 109, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 104, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 107, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 66, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 71, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 32, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 109, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 32, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 111, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 97, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 20, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 31, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 52, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 59, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 55, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 15, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 87, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 97, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 61, '2019-08-17');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 75, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 91, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 33, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 104, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 64, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 39, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 16, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 67, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 33, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 101, '2019-08-18');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 75, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 91, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 33, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 104, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 64, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 39, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 16, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 67, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 33, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 101, '2019-08-18');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 25, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 85, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 71, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 25, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 110, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 42, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 20, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 52, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 44, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 119, '2019-08-13');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 25, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 85, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 71, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 25, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 110, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 42, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 20, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 52, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 44, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 119, '2019-08-13');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 101, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 87, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 49, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 109, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 102, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 77, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 88, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 85, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 82, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 37, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 49, '2019-08-21');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 101, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 87, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 49, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 109, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 102, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 77, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 88, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 85, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 82, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 37, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 49, '2019-08-21');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 64, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 104, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 38, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 47, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 119, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 106, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 111, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 114, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 20, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 110, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 25, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 66, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 53, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 56, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 98, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 20, '2019-08-17');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 64, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 104, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 38, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 47, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 119, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 106, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 111, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 114, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 20, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 110, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 25, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 66, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 53, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 56, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 98, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 20, '2019-08-17');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 104, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 70, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 56, '2019-08-10');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 24, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 40, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 91, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 92, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 22, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 28, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 56, '2019-08-20');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 17, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 37, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 23, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 88, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 46, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 37, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 86, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 70, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 113, '2019-08-13');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 106, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (6, 49, '2019-08-15');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 104, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 70, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 56, '2019-08-10');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 24, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 40, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 91, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 92, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 22, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 28, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 56, '2019-08-20');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 17, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 37, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 23, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 88, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 46, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 37, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 86, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 70, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 113, '2019-08-13');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 106, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (6, 49, '2019-08-15');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 85, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 30, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 68, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 24, '2019-08-15');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 118, '2019-08-16');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 85, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 30, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 68, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 24, '2019-08-15');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 118, '2019-08-16');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 110, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 19, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 49, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 35, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 50, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 59, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 21, '2019-08-11');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 32, '2019-08-20');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 110, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 19, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 49, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 35, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 50, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 59, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 21, '2019-08-11');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 32, '2019-08-20');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 115, '2019-08-17');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 16, '2019-08-12');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 32, '2019-08-18');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 109, '2019-08-14');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 115, '2019-08-17');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 16, '2019-08-12');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 32, '2019-08-18');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 109, '2019-08-14');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 38, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 94, '2019-08-21');
INSERT INTO Products (product_id, new_price, change_date) VALUES (1, 80, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (2, 106, '2019-08-19');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 94, '2019-08-22');
INSERT INTO Products (product_id, new_price, change_date) VALUES (3, 22, '2019-08-16');
INSERT INTO Products (product_id, new_price, change_date) VALUES (4, 22, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 33, '2019-08-14');
INSERT INTO Products (product_id, new_price, change_date) VALUES (5, 108, '2019-08-11');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 38, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 94, '2019-08-21');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (1, 80, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (2, 106, '2019-08-19');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 94, '2019-08-22');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (3, 22, '2019-08-16');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (4, 22, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 33, '2019-08-14');
INSERT INTO [Products] ([product_id], [new_price], [change_date]) VALUES (5, 108, '2019-08-11');
```