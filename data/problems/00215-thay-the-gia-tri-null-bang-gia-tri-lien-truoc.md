---
title: "Thay thế giá trị null bằng giá trị liền trước"
slug: "thay-the-gia-tri-null-bang-gia-tri-lien-truoc"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `CoffeeShop`

| Column Name | Type |
| :--- | :--- |
| id | int |
| drink | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa mã đơn hàng `id` và tên thức uống được gọi `drink`. Một số dòng có giá trị `drink` bị khuyết thiếu (`null`).

Viết một giải pháp SQL để thay thế các giá trị `null` của cột `drink` bằng tên thức uống của dòng trước đó gần nhất không bị `null`.  
Đề bài đảm bảo rằng thức uống ở dòng đầu tiên của bảng luôn không phải là `null`.

Trả về bảng kết quả gồm hai cột `id` và `drink` **theo đúng thứ tự ban đầu như dữ liệu đầu vào**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `CoffeeShop`:

| id | drink |
| :--- | :--- |
| 9 | Rum and Coke |
| 6 | null |
| 7 | null |
| 3 | St Germain Spritz |
| 1 | Orange Margarita |
| 2 | null |

#### Kết quả đầu ra (Output):

| id | drink |
| :--- | :--- |
| 9 | Rum and Coke |
| 6 | Rum and Coke |
| 7 | Rum and Coke |
| 3 | St Germain Spritz |
| 1 | Orange Margarita |
| 2 | Orange Margarita |

#### Giải thích:

- Tại ID 6 và ID 7, giá trị trước đó gần nhất không null là từ ID 9 ("Rum and Coke"). Do đó cả hai được thay bằng "Rum and Coke".
- Tại ID 3 là "St Germain Spritz" (không null, giữ nguyên).
- Tại ID 1 là "Orange Margarita" (không null, giữ nguyên).
- Tại ID 2, giá trị trước đó gần nhất không null là từ ID 1 ("Orange Margarita"). Do đó thay bằng "Orange Margarita".
- Thứ tự các dòng đầu ra hoàn toàn trùng khớp với thứ tự ban đầu của đầu vào.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Numbered AS (
    SELECT id, drink, ROW_NUMBER() OVER () AS rn
    FROM CoffeeShop
),
Groups AS (
    SELECT id, drink, rn,
           COUNT(drink) OVER (ORDER BY rn ROWS UNBOUNDED PRECEDING) AS grp
    FROM Numbered
)
SELECT id,
       FIRST_VALUE(drink) OVER (PARTITION BY grp ORDER BY rn) AS drink
FROM Groups
ORDER BY rn;
```

```sql:solution:mssql
WITH Numbered AS (
    SELECT [id], [drink], ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS rn
    FROM [CoffeeShop]
),
Groups AS (
    SELECT [id], [drink], rn,
           COUNT([drink]) OVER (ORDER BY rn ROWS UNBOUNDED PRECEDING) AS grp
    FROM Numbered
)
SELECT [id],
       FIRST_VALUE([drink]) OVER (PARTITION BY grp ORDER BY rn) AS drink
FROM Groups
ORDER BY rn;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS CoffeeShop (
    id INT,
    drink VARCHAR(20)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'CoffeeShop')
CREATE TABLE [CoffeeShop] (
    [id] INT,
    [drink] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO CoffeeShop (id, drink) VALUES ('9', 'Rum and Coke');
INSERT INTO CoffeeShop (id, drink) VALUES ('6', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('7', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('3', 'St Germain Spritz');
INSERT INTO CoffeeShop (id, drink) VALUES ('1', 'Orange Margarita');
INSERT INTO CoffeeShop (id, drink) VALUES ('2', NULL);
```

```testcase:001-sample:sample:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('9', 'Rum and Coke');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('6', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('7', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('3', 'St Germain Spritz');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('1', 'Orange Margarita');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('2', NULL);
```

```testcase:002-sample:sample:mysql
INSERT INTO CoffeeShop (id, drink) VALUES ('9', 'Rum and Coke');
INSERT INTO CoffeeShop (id, drink) VALUES ('9', 'Rum and Coke');
INSERT INTO CoffeeShop (id, drink) VALUES ('6', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('6', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('7', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('7', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('3', 'St Germain Spritz');
INSERT INTO CoffeeShop (id, drink) VALUES ('3', 'St Germain Spritz');
INSERT INTO CoffeeShop (id, drink) VALUES ('1', 'Orange Margarita');
INSERT INTO CoffeeShop (id, drink) VALUES ('1', 'Orange Margarita');
INSERT INTO CoffeeShop (id, drink) VALUES ('2', NULL);
INSERT INTO CoffeeShop (id, drink) VALUES ('2', NULL);
```

```testcase:002-sample:sample:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('9', 'Rum and Coke');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('9', 'Rum and Coke');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('6', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('6', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('7', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('7', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('3', 'St Germain Spritz');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('3', 'St Germain Spritz');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('1', 'Orange Margarita');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('1', 'Orange Margarita');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('2', NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('2', NULL);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES ('9', 'Rum and Coke');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES ('9', 'Rum and Coke');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (1, 'Espresso');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (1, 'Espresso');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (1, 'Tea'), (2, NULL), (3, NULL);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (1, 'Tea'), (2, NULL), (3, NULL);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (1, 'Tea'), (2, 'Coffee'), (3, 'Water');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (1, 'Tea'), (2, 'Coffee'), (3, 'Water');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (40, 'Americano');
INSERT INTO CoffeeShop (id, drink) VALUES (50, NULL);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, 'Americano');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, NULL);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (50, 'Espresso');
INSERT INTO CoffeeShop (id, drink) VALUES (60, NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, 'Espresso');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (40, 'Americano');
INSERT INTO CoffeeShop (id, drink) VALUES (50, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (60, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (70, NULL);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, 'Americano');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (70, NULL);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (50, 'Espresso');
INSERT INTO CoffeeShop (id, drink) VALUES (60, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (70, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (80, NULL);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, 'Espresso');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (70, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (80, NULL);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (40, 'Americano');
INSERT INTO CoffeeShop (id, drink) VALUES (50, NULL);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, 'Americano');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, NULL);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (50, 'Espresso');
INSERT INTO CoffeeShop (id, drink) VALUES (60, NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, 'Espresso');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (40, 'Americano');
INSERT INTO CoffeeShop (id, drink) VALUES (50, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (60, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (70, NULL);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, 'Americano');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (70, NULL);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (50, 'Espresso');
INSERT INTO CoffeeShop (id, drink) VALUES (60, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (70, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (80, NULL);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, 'Espresso');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (70, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (80, NULL);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (40, 'Americano');
INSERT INTO CoffeeShop (id, drink) VALUES (50, NULL);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, 'Americano');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, NULL);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (50, 'Espresso');
INSERT INTO CoffeeShop (id, drink) VALUES (60, NULL);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, 'Espresso');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, NULL);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (40, 'Americano');
INSERT INTO CoffeeShop (id, drink) VALUES (50, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (60, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (70, NULL);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, 'Americano');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (70, NULL);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (50, 'Espresso');
INSERT INTO CoffeeShop (id, drink) VALUES (60, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (70, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (80, NULL);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (50, 'Espresso');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (60, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (70, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (80, NULL);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, 'Cappuccino');
INSERT INTO CoffeeShop (id, drink) VALUES (30, NULL);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, 'Cappuccino');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, NULL);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO CoffeeShop (id, drink) VALUES (10, 'Latte');
INSERT INTO CoffeeShop (id, drink) VALUES (20, NULL);
INSERT INTO CoffeeShop (id, drink) VALUES (30, 'Mocha');
INSERT INTO CoffeeShop (id, drink) VALUES (40, NULL);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (10, 'Latte');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (20, NULL);
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (30, 'Mocha');
INSERT INTO [CoffeeShop] ([id], [drink]) VALUES (40, NULL);
```

