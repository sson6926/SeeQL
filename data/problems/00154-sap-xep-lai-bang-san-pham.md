---
title: "Sắp xếp lại bảng sản phẩm"
slug: "sap-xep-lai-bang-san-pham"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "UNPIVOT"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| store1 | int |
| store2 | int |
| store3 | int |

`product_id` là khóa chính của bảng này.  
Mỗi dòng trong bảng này biểu thị giá bán của sản phẩm tại 3 cửa hàng khác nhau: `store1`, `store2`, và `store3`.  
Nếu sản phẩm không có mặt tại một cửa hàng, giá bán tại cột cửa hàng đó sẽ là `null`.

Viết giải pháp SQL để sắp xếp lại (chuyển đổi từ dạng cột sang dòng - unpivot) bảng `Products` sao cho mỗi dòng có định dạng `(product_id, store, price)`. Nếu một sản phẩm không có mặt tại cửa hàng nào, **không** đưa dòng tương ứng với cặp `(product_id, store)` đó vào kết quả.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Products`:

| product_id | store1 | store2 | store3 |
| :--- | :--- | :--- | :--- |
| 0 | 95 | 100 | 105 |
| 1 | 70 | null | 80 |

#### Kết quả đầu ra (Output):

| product_id | store | price |
| :--- | :--- | :--- |
| 0 | store1 | 95 |
| 0 | store2 | 100 |
| 0 | store3 | 105 |
| 1 | store1 | 70 |
| 1 | store3 | 80 |

#### Giải thích:

- Sản phẩm 0 có mặt ở cả ba cửa hàng với giá lần lượt là 95, 100 và 105.
- Sản phẩm 1 có mặt ở store1 giá 70 và store3 giá 80; không có mặt ở store2 (bỏ qua).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT product_id, 'store1' AS store, store1 AS price FROM Products WHERE store1 IS NOT NULL
UNION ALL
SELECT product_id, 'store2' AS store, store2 AS price FROM Products WHERE store2 IS NOT NULL
UNION ALL
SELECT product_id, 'store3' AS store, store3 AS price FROM Products WHERE store3 IS NOT NULL;
```

```sql:solution:mssql
SELECT [product_id], 'store1' AS store, [store1] AS price FROM [Products] WHERE [store1] IS NOT NULL
UNION ALL
SELECT [product_id], 'store2' AS store, [store2] AS price FROM [Products] WHERE [store2] IS NOT NULL
UNION ALL
SELECT [product_id], 'store3' AS store, [store3] AS price FROM [Products] WHERE [store3] IS NOT NULL;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Products (
    product_id INT,
    store1 INT,
    store2 INT,
    store3 INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Products')
CREATE TABLE [Products] (
    [product_id] INT,
    [store1] INT,
    [store2] INT,
    [store3] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Products (product_id, store1, store2, store3) values ('0', '95', '100', '105');

insert into Products (product_id, store1, store2, store3) values ('1', '70', NULL, '80');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('0', '95', '100', '105');

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('1', '70', NULL, '80');
```

```testcase:002-sample:sample:mysql
insert into Products (product_id, store1, store2, store3) values ('0', '95', '100', '105');

insert into Products (product_id, store1, store2, store3) values ('0', '95', '100', '105');

insert into Products (product_id, store1, store2, store3) values ('1', '70', NULL, '80');

insert into Products (product_id, store1, store2, store3) values ('1', '70', NULL, '80');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('0', '95', '100', '105');

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('0', '95', '100', '105');

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('1', '70', NULL, '80');

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('1', '70', NULL, '80');
```

```testcase:003-sample:sample:mysql
insert into Products (product_id, store1, store2, store3) values ('0', '95', '100', '105');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES ('0', '95', '100', '105');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 10, 20, 30);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 10, 20, 30);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 10, NULL, NULL);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 10, NULL, NULL);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, NULL, 50, NULL);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, NULL, 50, NULL);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, NULL, NULL, 99);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, NULL, NULL, 99);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, NULL, NULL, NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, NULL, NULL, NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 0, NULL, 10);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, NULL, 0, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 0, NULL, 10);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, NULL, 0, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 100, 200, 300);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, NULL, 500, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 700, NULL, 900);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 100, 200, 300);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, NULL, 500, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 700, NULL, 900);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 106, 63, 11);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 76, 119, 173);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 22, 124, 25);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 199, 192, 162);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 106, 63, 11);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 76, 119, 173);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 22, 124, 25);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 199, 192, 162);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, NULL, NULL, 100);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 87, NULL, 133);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, NULL, 78, 53);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, NULL, NULL, 100);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 87, NULL, 133);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, NULL, 78, 53);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 151, NULL, 164);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, NULL, 13, 198);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 14, 170, NULL);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 151, NULL, 164);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, NULL, 13, 198);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 14, 170, NULL);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 113, 143, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, NULL, 60, 68);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 155, 135, 67);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 113, 143, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, NULL, 60, 68);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 155, 135, 67);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 78, NULL, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 164, 99, 69);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 51, 146, 71);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 78, NULL, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 164, 99, 69);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 51, 146, 71);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, NULL, 90, 197);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 111, 42, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, NULL, 44, 86);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 33, 128, 126);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, NULL, 90, 197);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 111, 42, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, NULL, 44, 86);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 33, 128, 126);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 138, NULL, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 62, NULL, 32);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 38, 32, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 106, 83, 29);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (5, 43, 150, 71);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (6, 127, 26, 85);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (7, 84, 197, 127);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 138, NULL, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 62, NULL, 32);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 38, 32, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 106, 83, 29);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (5, 43, 150, 71);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (6, 127, 26, 85);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (7, 84, 197, 127);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 169, NULL, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 69, 174, 197);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 169, 114, 48);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, NULL, 126, 25);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (5, 67, 69, 42);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (6, NULL, 162, 175);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (7, 30, NULL, NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 169, NULL, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 69, 174, 197);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 169, 114, 48);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, NULL, 126, 25);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (5, 67, 69, 42);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (6, NULL, 162, 175);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (7, 30, NULL, NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 172, NULL, 14);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 92, 146, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 139, NULL, 142);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 67, 21, 29);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (5, 81, NULL, 14);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 172, NULL, 14);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 92, 146, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 139, NULL, 142);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 67, 21, 29);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (5, 81, NULL, 14);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 172, 71, 130);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 26, 163, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 55, 164, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 34, NULL, 139);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (5, NULL, 60, 79);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (6, 106, 89, 199);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (7, 100, NULL, 23);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 172, 71, 130);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 26, 163, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 55, 164, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 34, NULL, 139);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (5, NULL, 60, 79);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (6, 106, 89, 199);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (7, 100, NULL, 23);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 46, 176, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, NULL, 153, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 84, 100, 14);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 90, 153, 181);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (5, NULL, NULL, 149);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (6, NULL, 161, 195);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 46, 176, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, NULL, 153, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 84, 100, 14);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 90, 153, 181);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (5, NULL, NULL, 149);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (6, NULL, 161, 195);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 94, 160, 113);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 27, 186, NULL);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 122, NULL, 169);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, NULL, 130, 109);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 94, 160, 113);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 27, 186, NULL);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 122, NULL, 169);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, NULL, 130, 109);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, NULL, NULL, 27);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 183, 145, 174);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 99, 142, 158);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, NULL, NULL, 27);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 183, 145, 174);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 99, 142, 158);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Products (product_id, store1, store2, store3) VALUES (1, 192, 74, 178);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (2, 171, NULL, 27);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (3, 10, 174, 168);

INSERT INTO Products (product_id, store1, store2, store3) VALUES (4, 102, 45, NULL);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (1, 192, 74, 178);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (2, 171, NULL, 27);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (3, 10, 174, 168);

INSERT INTO [Products] ([product_id], [store1], [store2], [store3]) VALUES (4, 102, 45, NULL);
```
