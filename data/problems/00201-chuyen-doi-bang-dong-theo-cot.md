---
title: "Chuyển đổi bảng động theo cột"
slug: "chuyen-doi-bang-dong-theo-cot"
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
| store | varchar |
| price | int |

`(product_id, store)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này biểu thị giá bán của sản phẩm `product_id` tại cửa hàng `store`.  
Sẽ có tối đa 30 cửa hàng khác nhau xuất hiện trong bảng.  
`price` là giá bán của sản phẩm tại cửa hàng đó.

Hãy cài đặt thủ tục lưu trữ (stored procedure) `PivotProducts` để tái cấu trúc bảng `Products` sao cho:
- Mỗi dòng chứa mã của một sản phẩm (`product_id`) cùng với giá bán của nó tại mỗi cửa hàng.
- Nếu một sản phẩm không được bán tại cửa hàng nào đó, giá trị hiển thị sẽ là `null`.
- Các cột của bảng kết quả tương ứng với tên từng cửa hàng, và các cột cửa hàng này phải được sắp xếp theo **thứ tự bảng chữ cái (lexicographical order)** từ trái sang phải.

Thủ tục cần trả về bảng sau khi đã được chuyển đổi cấu trúc (pivot).  
Các dòng kết quả có thể được trả về theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | store | price |
| :--- | :--- | :--- |
| 1 | Shop | 110 |
| 1 | LC_Store | 100 |
| 2 | Nozama | 200 |
| 2 | Souq | 190 |
| 3 | Shop | 1000 |
| 3 | Souq | 1900 |

#### Kết quả đầu ra (Output):

| product_id | LC_Store | Nozama | Shop | Souq |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 100 | null | 110 | null |
| 2 | null | 200 | null | 190 |
| 3 | null | null | 1000 | 1900 |

#### Giải thích:

- Các cửa hàng xuất hiện trong dữ liệu là: `LC_Store`, `Nozama`, `Shop`, `Souq`. Sắp xếp theo thứ tự chữ cái ta được thứ tự các cột: `LC_Store`, `Nozama`, `Shop`, `Souq`.
- Sản phẩm 1 được bán tại `LC_Store` giá 100, `Shop` giá 110; không bán tại `Nozama` và `Souq` (hiển thị `null`).
- Sản phẩm 2 được bán tại `Nozama` giá 200, `Souq` giá 190; các cửa hàng còn lại là `null`.
- Sản phẩm 3 được bán tại `Shop` giá 1000, `Souq` giá 1900; các cửa hàng còn lại là `null`.

```sql:starter:mysql
CREATE PROCEDURE PivotProducts()
BEGIN
    # Viết câu truy vấn MySQL của bạn bên dưới

END
```

```sql:starter:mssql
CREATE PROCEDURE PivotProducts AS
BEGIN
    -- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới

END
```

```sql:solution:mysql
CREATE PROCEDURE PivotProducts()
BEGIN
    SET group_concat_max_len = 5000;
    SELECT GROUP_CONCAT(DISTINCT 'MAX(CASE WHEN store = '',
               store,
               '' THEN price ELSE NULL END) AS ',
               store
               ORDER BY store) INTO @sql
    FROM Products;
    SET @sql = CONCAT('SELECT product_id, ',
                    @sql,
                    ' FROM Products GROUP BY product_id');
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
END
```

```sql:solution:mssql
CREATE PROCEDURE PivotProducts AS
BEGIN
    DECLARE @cols NVARCHAR(MAX);
    DECLARE @sql NVARCHAR(MAX);

    SELECT @cols = STRING_AGG(QUOTENAME(store), ',') WITHIN GROUP (ORDER BY store)
    FROM (SELECT DISTINCT store FROM Products) AS stores;

    SET @sql = 'SELECT product_id, ' + @cols + ' FROM (SELECT product_id, store, price FROM Products) AS SourceTable PIVOT (MAX(price) FOR store IN (' + @cols + ')) AS PivotTable';

    EXEC sp_executesql @sql;
END;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    store VARCHAR(7),
    price INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [store] VARCHAR(7),
    [price] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Products (product_id, store, price) VALUES ('1', 'Shop', '110');
INSERT INTO Products (product_id, store, price) VALUES ('1', 'LC_Store', '100');
INSERT INTO Products (product_id, store, price) VALUES ('2', 'Nozama', '200');
INSERT INTO Products (product_id, store, price) VALUES ('2', 'Souq', '190');
INSERT INTO Products (product_id, store, price) VALUES ('3', 'Shop', '1000');
INSERT INTO Products (product_id, store, price) VALUES ('3', 'Souq', '1900');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'Shop', '110');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'LC_Store', '100');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('2', 'Nozama', '200');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('2', 'Souq', '190');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('3', 'Shop', '1000');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('3', 'Souq', '1900');
```

```testcase:002-sample:sample:mysql
INSERT INTO Products (product_id, store, price) VALUES ('1', 'Shop', '110');
INSERT INTO Products (product_id, store, price) VALUES ('1', 'Shop', '110');
INSERT INTO Products (product_id, store, price) VALUES ('1', 'LC_Store', '100');
INSERT INTO Products (product_id, store, price) VALUES ('1', 'LC_Store', '100');
INSERT INTO Products (product_id, store, price) VALUES ('2', 'Nozama', '200');
INSERT INTO Products (product_id, store, price) VALUES ('2', 'Nozama', '200');
INSERT INTO Products (product_id, store, price) VALUES ('2', 'Souq', '190');
INSERT INTO Products (product_id, store, price) VALUES ('2', 'Souq', '190');
INSERT INTO Products (product_id, store, price) VALUES ('3', 'Shop', '1000');
INSERT INTO Products (product_id, store, price) VALUES ('3', 'Shop', '1000');
INSERT INTO Products (product_id, store, price) VALUES ('3', 'Souq', '1900');
INSERT INTO Products (product_id, store, price) VALUES ('3', 'Souq', '1900');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'Shop', '110');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'Shop', '110');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'LC_Store', '100');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'LC_Store', '100');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('2', 'Nozama', '200');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('2', 'Nozama', '200');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('2', 'Souq', '190');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('2', 'Souq', '190');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('3', 'Shop', '1000');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('3', 'Shop', '1000');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('3', 'Souq', '1900');
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('3', 'Souq', '1900');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES ('1', 'Shop', '110');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES ('1', 'Shop', '110');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Shop', 50);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Shop', 50);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'StoreA', 100);
INSERT INTO Products (product_id, store, price) VALUES (1, 'StoreB', 200);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'StoreA', 100);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'StoreB', 200);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Alpha', 10);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Alpha', 20);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Alpha', 30);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Alpha', 10);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Alpha', 20);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Alpha', 30);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (10, 'Beta', 15);
INSERT INTO Products (product_id, store, price) VALUES (10, 'Gamma', 25);
INSERT INTO Products (product_id, store, price) VALUES (20, 'Beta', 35);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (10, 'Beta', 15);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (10, 'Gamma', 25);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (20, 'Beta', 35);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 105);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 105);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 105);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 115);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 125);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 125);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 125);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 135);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 145);
INSERT INTO Products (product_id, store, price) VALUES (5, 'BestBuy', 145);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Costco', 145);
INSERT INTO Products (product_id, store, price) VALUES (6, 'Amazon', 155);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 105);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 105);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 105);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 115);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'BestBuy', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Costco', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'Amazon', 155);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 110);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 120);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 120);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Costco', 120);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Ebay', 120);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 110);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 120);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 120);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Costco', 120);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Ebay', 120);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 115);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 115);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 115);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Ebay', 115);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Target', 115);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 125);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 135);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 135);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 135);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Ebay', 135);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Target', 135);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 115);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 115);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 115);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Ebay', 115);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Target', 115);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Ebay', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Target', 135);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 120);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 130);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 130);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 140);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 150);
INSERT INTO Products (product_id, store, price) VALUES (4, 'BestBuy', 150);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 120);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 130);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 130);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 140);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 150);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'BestBuy', 150);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 125);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 125);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 125);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 135);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 145);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 145);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 145);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 155);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 165);
INSERT INTO Products (product_id, store, price) VALUES (5, 'BestBuy', 165);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Costco', 165);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 125);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'BestBuy', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Costco', 165);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 130);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 140);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 140);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Costco', 140);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Ebay', 140);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 150);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 160);
INSERT INTO Products (product_id, store, price) VALUES (4, 'BestBuy', 160);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Costco', 160);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Ebay', 160);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 170);
INSERT INTO Products (product_id, store, price) VALUES (6, 'Amazon', 180);
INSERT INTO Products (product_id, store, price) VALUES (6, 'BestBuy', 180);
INSERT INTO Products (product_id, store, price) VALUES (6, 'Costco', 180);
INSERT INTO Products (product_id, store, price) VALUES (6, 'Ebay', 180);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 130);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 140);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 140);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Costco', 140);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Ebay', 140);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 150);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'BestBuy', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Costco', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Ebay', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 170);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'Amazon', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'BestBuy', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'Costco', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'Ebay', 180);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 135);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 135);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 135);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Ebay', 135);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Target', 135);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 145);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Ebay', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Target', 135);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 145);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 140);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 150);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 150);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 160);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 140);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 150);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 150);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 160);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 145);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 145);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 145);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 155);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 165);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 165);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 165);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 175);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 145);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 175);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 150);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 160);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 160);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Costco', 160);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Ebay', 160);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 170);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 180);
INSERT INTO Products (product_id, store, price) VALUES (4, 'BestBuy', 180);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Costco', 180);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Ebay', 180);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 190);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 150);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Costco', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Ebay', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 170);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'BestBuy', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Costco', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Ebay', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 190);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 155);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 155);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 155);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Ebay', 155);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Target', 155);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 165);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 175);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 175);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 175);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Ebay', 175);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Target', 175);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 185);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 195);
INSERT INTO Products (product_id, store, price) VALUES (5, 'BestBuy', 195);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Costco', 195);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Ebay', 195);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Target', 195);
INSERT INTO Products (product_id, store, price) VALUES (6, 'Amazon', 205);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Ebay', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Target', 155);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Ebay', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Target', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'BestBuy', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Costco', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Ebay', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Target', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'Amazon', 205);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 160);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 170);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 170);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 160);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 170);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 170);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 165);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 165);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 165);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 175);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 185);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 185);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 185);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 165);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 185);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 170);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 180);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 180);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Costco', 180);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Ebay', 180);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 190);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 200);
INSERT INTO Products (product_id, store, price) VALUES (4, 'BestBuy', 200);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Costco', 200);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Ebay', 200);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 170);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Costco', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Ebay', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 190);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 200);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'BestBuy', 200);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Costco', 200);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Ebay', 200);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 175);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 175);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 175);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Ebay', 175);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Target', 175);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 185);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 195);
INSERT INTO Products (product_id, store, price) VALUES (3, 'BestBuy', 195);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Costco', 195);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Ebay', 195);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Target', 195);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 205);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 215);
INSERT INTO Products (product_id, store, price) VALUES (5, 'BestBuy', 215);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Costco', 215);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Ebay', 215);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Target', 215);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Ebay', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Target', 175);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'BestBuy', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Costco', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Ebay', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Target', 195);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 205);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 215);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'BestBuy', 215);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Costco', 215);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Ebay', 215);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Target', 215);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 180);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 190);
INSERT INTO Products (product_id, store, price) VALUES (2, 'BestBuy', 190);
INSERT INTO Products (product_id, store, price) VALUES (3, 'Amazon', 200);
INSERT INTO Products (product_id, store, price) VALUES (4, 'Amazon', 210);
INSERT INTO Products (product_id, store, price) VALUES (4, 'BestBuy', 210);
INSERT INTO Products (product_id, store, price) VALUES (5, 'Amazon', 220);
INSERT INTO Products (product_id, store, price) VALUES (6, 'Amazon', 230);
INSERT INTO Products (product_id, store, price) VALUES (6, 'BestBuy', 230);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 180);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 190);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'BestBuy', 190);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (3, 'Amazon', 200);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'Amazon', 210);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (4, 'BestBuy', 210);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (5, 'Amazon', 220);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'Amazon', 230);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (6, 'BestBuy', 230);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, store, price) VALUES (1, 'Amazon', 185);
INSERT INTO Products (product_id, store, price) VALUES (1, 'BestBuy', 185);
INSERT INTO Products (product_id, store, price) VALUES (1, 'Costco', 185);
INSERT INTO Products (product_id, store, price) VALUES (2, 'Amazon', 195);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Amazon', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'BestBuy', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (1, 'Costco', 185);
INSERT INTO [Products] ([product_id], [store], [price]) VALUES (2, 'Amazon', 195);
```

