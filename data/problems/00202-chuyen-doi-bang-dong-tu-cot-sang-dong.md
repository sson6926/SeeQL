---
title: "Chuyển đổi bảng động từ cột sang dòng"
slug: "chuyen-doi-bang-dong-tu-cot-sang-dong"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STORED PROCEDURE", "DYNAMIC SQL"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| store_1 | int |
| store_2 | int |
| ... | int |
| store_n | int |

`product_id` là khóa chính của bảng này.  
Mỗi dòng trong bảng này biểu thị giá bán của sản phẩm tại `n` cửa hàng khác nhau.  
Nếu sản phẩm không có mặt tại một cửa hàng nào đó, giá tại cột của cửa hàng đó sẽ là `null`.  
Tên các cột cửa hàng có thể thay đổi tùy thuộc vào bộ dữ liệu kiểm thử (tối thiểu 1 cửa hàng và tối đa 30 cửa hàng).

Hãy cài đặt thủ tục lưu trữ `UnpivotProducts` để tái cấu trúc bảng `Products` sao cho mỗi dòng gồm mã sản phẩm (`product_id`), tên cửa hàng mà sản phẩm được bán (`store`) và giá bán tại cửa hàng đó (`price`).  
Nếu sản phẩm không có sẵn tại một cửa hàng (giá trị `null`), **không** đưa dòng tương ứng vào kết quả.  
Bảng kết quả gồm ba cột: `product_id`, `store`, và `price`.

Thủ tục cần trả về bảng sau khi đã được chuyển đổi cấu trúc (unpivot).  
Các dòng kết quả có thể được trả về theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | LC_Store | Nozama | Shop | Souq |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 100 | null | 110 | null |
| 2 | null | 200 | null | 190 |
| 3 | null | null | 1000 | 1900 |

#### Kết quả đầu ra (Output):

| product_id | store | price |
| :--- | :--- | :--- |
| 1 | LC_Store | 100 |
| 1 | Shop | 110 |
| 2 | Nozama | 200 |
| 2 | Souq | 190 |
| 3 | Shop | 1000 |
| 3 | Souq | 1900 |

#### Giải thích:

- Sản phẩm 1 được bán tại `LC_Store` (giá 100) và `Shop` (giá 110).
- Sản phẩm 2 được bán tại `Nozama` (giá 200) và `Souq` (giá 190).
- Sản phẩm 3 được bán tại `Shop` (giá 1000) và `Souq` (giá 1900).
- Tất cả các trường hợp giá trị `null` đều được loại bỏ khỏi kết quả.

```sql:starter:mysql
CREATE PROCEDURE UnpivotProducts()
BEGIN
    # Viết câu truy vấn MySQL của bạn bên dưới

END
```

```sql:starter:mssql
CREATE PROCEDURE UnpivotProducts AS
BEGIN
    -- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới

END
```

```sql:solution:mysql
CREATE PROCEDURE UnpivotProducts()
BEGIN
    SET group_concat_max_len = 5000;
    WITH
        t AS (
            SELECT column_name
            FROM information_schema.columns
            WHERE
                table_schema = DATABASE()
                AND table_name = 'Products'
                AND column_name != 'product_id'
        )
    SELECT
        GROUP_CONCAT(
            'SELECT product_id, '',
            column_name,
            '' AS store, ',
            column_name,
            ' AS price FROM Products WHERE ',
            column_name,
            ' IS NOT NULL' SEPARATOR ' UNION '
        ) INTO @sql FROM t;
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
END;
```

```sql:solution:mssql
CREATE PROCEDURE UnpivotProducts AS
BEGIN
    DECLARE @cols NVARCHAR(MAX);
    DECLARE @sql NVARCHAR(MAX);

    SELECT @cols = STRING_AGG(QUOTENAME(c.name), ',')
    FROM sys.columns c
    JOIN sys.tables t ON c.object_id = t.object_id
    WHERE t.name = 'Products' AND c.name != 'product_id';

    SET @sql = 'SELECT product_id, store, price FROM (SELECT * FROM Products) p UNPIVOT (price FOR store IN (' + @cols + ')) AS unpvt WHERE price IS NOT NULL';

    EXEC sp_executesql @sql;
END;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    LC_Store INT,
    Nozama INT,
    Shop INT,
    Souq INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [LC_Store] INT,
    [Nozama] INT,
    [Shop] INT,
    [Souq] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('1', '100', NULL, '110', NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('2', NULL, '200', NULL, '190');
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('3', NULL, NULL, '1000', '1900');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('1', '100', NULL, '110', NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('2', NULL, '200', NULL, '190');
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('3', NULL, NULL, '1000', '1900');
```

```testcase:002-sample:sample:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('1', '100', NULL, '110', NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('1', '100', NULL, '110', NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('2', NULL, '200', NULL, '190');
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('2', NULL, '200', NULL, '190');
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('3', NULL, NULL, '1000', '1900');
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('3', NULL, NULL, '1000', '1900');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('1', '100', NULL, '110', NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('1', '100', NULL, '110', NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('2', NULL, '200', NULL, '190');
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('2', NULL, '200', NULL, '190');
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('3', NULL, NULL, '1000', '1900');
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('3', NULL, NULL, '1000', '1900');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES ('1', '100', NULL, '110', NULL);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES ('1', '100', NULL, '110', NULL);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 100, 200, 300, 400);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 100, 200, 300, 400);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, NULL, 500);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, NULL, 500);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 50, NULL, 60, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, 70, NULL, 80);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 50, NULL, 60, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, 70, NULL, 80);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, 27, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, NULL, 54, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, 45, 87, NULL, 121);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, NULL, NULL, 84, NULL);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, 27, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, NULL, 54, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, 45, 87, NULL, 121);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, NULL, NULL, 84, NULL);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, 67, NULL, 91);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, NULL, NULL, 69, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, 55, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (6, NULL, 127, 99, NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, 67, NULL, 91);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, NULL, NULL, 69, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, 55, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (6, NULL, 127, 99, NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, 47, NULL, 61);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, 47, NULL, 61);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, 27, NULL, 31);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, NULL, NULL, NULL);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, 27, NULL, 31);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, NULL, NULL, NULL);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, 67, 54, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, 45, NULL, NULL, 121);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, 67, 54, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, 45, NULL, NULL, 121);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, 47, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, NULL, NULL, 91);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, NULL, NULL, 69, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, 55, 107, NULL, NULL);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, 47, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, NULL, NULL, 91);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, NULL, NULL, 69, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, 55, 107, NULL, NULL);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, 27, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, NULL, NULL, 61);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, NULL, 54, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, 45, 87, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, NULL, NULL, 84, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (6, 65, NULL, NULL, 181);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, 27, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, NULL, NULL, 61);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, NULL, 54, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, 45, 87, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, NULL, NULL, 84, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (6, 65, NULL, NULL, 181);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, NULL, NULL, 31);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, NULL, 39, NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, NULL, NULL, 31);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, NULL, 39, NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, 47, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, NULL, 54, NULL);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, 47, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, NULL, 54, NULL);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, 27, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, NULL, NULL, 91);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, NULL, 87, 69, NULL);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, 27, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, NULL, NULL, 91);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, NULL, 87, 69, NULL);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, NULL, NULL, 61);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, 67, 54, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, 45, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, NULL, NULL, 84, NULL);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, NULL, NULL, 61);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, 67, 54, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, 45, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, NULL, NULL, 84, NULL);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, NULL, NULL, 31);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, 47, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, NULL, NULL, 69, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, 55, 107, NULL, 151);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (6, NULL, NULL, 99, NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, NULL, NULL, 31);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, 47, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, NULL, NULL, 69, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, 55, 107, NULL, 151);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (6, NULL, NULL, 99, NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, 27, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, NULL, NULL, NULL);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, 27, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, NULL, NULL, NULL);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, 67, NULL, 91);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, 67, NULL, 91);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, 47, NULL, 61);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, NULL, 54, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, 45, NULL, NULL, NULL);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, 47, NULL, 61);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, NULL, 54, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, 45, NULL, NULL, NULL);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, 27, NULL, 31);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, 35, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, NULL, 87, 69, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, 55, NULL, NULL, 151);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, 27, NULL, 31);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, NULL, 39, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, 35, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, NULL, 87, 69, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, 55, NULL, NULL, 151);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, 25, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (3, NULL, 67, 54, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (4, 45, NULL, NULL, 121);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (5, NULL, NULL, 84, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (6, 65, 127, NULL, NULL);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, NULL, NULL, 24, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, 25, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (3, NULL, 67, 54, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (4, 45, NULL, NULL, 121);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (5, NULL, NULL, 84, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (6, 65, 127, NULL, NULL);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO Products (product_id, LC_Store, Nozama, Shop, Souq) VALUES (2, NULL, 47, 39, NULL);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (1, 15, NULL, NULL, NULL);
INSERT INTO [Products] ([product_id], [LC_Store], [Nozama], [Shop], [Souq]) VALUES (2, NULL, 47, 39, NULL);
```

