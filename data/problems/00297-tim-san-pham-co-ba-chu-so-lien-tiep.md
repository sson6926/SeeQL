---
title: "Tìm sản phẩm có ba chữ số liên tiếp"
slug: "tim-san-pham-co-ba-chu-so-lien-tiep"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["REGULAR EXPRESSION", "LIKE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| name | varchar |

`product_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh sản phẩm `product_id` và tên sản phẩm `name`.

Viết một giải pháp SQL để tìm tất cả các sản phẩm có tên chứa một chuỗi gồm **đúng ba chữ số liên tiếp** (ví dụ: `123`, `567`, `003`).  
*Lưu ý*: Chuỗi ba chữ số này không được là một phần của chuỗi có 4 chữ số liên tiếp trở lên (ví dụ: `Product56789` có 5 chữ số liên tiếp nên không thỏa mãn).

Trả về bảng kết quả gồm các cột `product_id` và `name` sắp xếp theo `product_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `products`:

| product_id | name |
| :--- | :--- |
| 1 | ABC123XYZ |
| 2 | A12B34C |
| 3 | Product56789 |
| 4 | NoDigitsHere |
| 5 | 789Product |
| 6 | Item003Description |
| 7 | Product12X34 |

#### Kết quả đầu ra (Output):

| product_id | name |
| :--- | :--- |
| 1 | ABC123XYZ |
| 5 | 789Product |
| 6 | Item003Description |

#### Giải thích:
- Sản phẩm 1 ("ABC123XYZ"): Chứa đúng 3 chữ số liên tiếp "123". Thỏa mãn.
- Sản phẩm 2 ("A12B34C"): Chỉ có các cụm 2 chữ số ("12" và "34"). Không thỏa mãn.
- Sản phẩm 3 ("Product56789"): Chứa 5 chữ số liên tiếp "56789". Không thỏa mãn.
- Sản phẩm 4 ("NoDigitsHere"): Không chứa chữ số nào. Không thỏa mãn.
- Sản phẩm 5 ("789Product"): Bắt đầu bằng đúng 3 chữ số "789". Thỏa mãn.
- Sản phẩm 6 ("Item003Description"): Chứa đúng 3 chữ số "003". Thỏa mãn.
- Sản phẩm 7 ("Product12X34"): Không có cụm nào đủ 3 chữ số liên tiếp. Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    product_id,
    name
FROM products
WHERE name REGEXP '[^0-9][0-9]{3}[^0-9]'
   OR name REGEXP '^[0-9]{3}[^0-9]'
   OR name REGEXP '[^0-9][0-9]{3}$'
   OR name REGEXP '^[0-9]{3}$'
ORDER BY product_id ASC;
```

```sql:solution:mssql
SELECT
    [product_id],
    [name]
FROM [products]
WHERE [name] LIKE '%[^0-9][0-9][0-9][0-9][^0-9]%'
   OR [name] LIKE '[0-9][0-9][0-9][^0-9]%'
   OR [name] LIKE '%[^0-9][0-9][0-9][0-9]'
   OR [name] LIKE '[0-9][0-9][0-9]'
ORDER BY [product_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS products (
    product_id INT,
    name VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'products')
CREATE TABLE [products] (
    [product_id] INT,
    [name] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO products (product_id, name) VALUES (1, 'ABC123XYZ');
INSERT INTO products (product_id, name) VALUES (2, 'A12B34C');
INSERT INTO products (product_id, name) VALUES (3, 'Product56789');
INSERT INTO products (product_id, name) VALUES (4, 'NoDigitsHere');
INSERT INTO products (product_id, name) VALUES (5, '789Product');
INSERT INTO products (product_id, name) VALUES (6, 'Item003Description');
INSERT INTO products (product_id, name) VALUES (7, 'Product12X34');
```

```testcase:001-sample:sample:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'ABC123XYZ');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'A12B34C');
INSERT INTO [products] ([product_id], [name]) VALUES (3, 'Product56789');
INSERT INTO [products] ([product_id], [name]) VALUES (4, 'NoDigitsHere');
INSERT INTO [products] ([product_id], [name]) VALUES (5, '789Product');
INSERT INTO [products] ([product_id], [name]) VALUES (6, 'Item003Description');
INSERT INTO [products] ([product_id], [name]) VALUES (7, 'Product12X34');
```

```testcase:002-sample:sample:mysql
INSERT INTO products (product_id, name) VALUES (10, '999');
```

```testcase:002-sample:sample:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (10, '999');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Model1234');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Model1234');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Model12');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Model12');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'ProductCode456');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'ProductCode456');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, '123ProductCode');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, '123ProductCode');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Zero000Hero');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Zero000Hero');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Item 789 Box');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Item 789 Box');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (999999, 'Ultra999Model');
INSERT INTO products (product_id, name) VALUES (100000, 'Ultra9999Model');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (999999, 'Ultra999Model');
INSERT INTO [products] ([product_id], [name]) VALUES (100000, 'Ultra9999Model');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (20, 'Beta321');
INSERT INTO products (product_id, name) VALUES (10, 'Alpha123');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (20, 'Beta321');
INSERT INTO [products] ([product_id], [name]) VALUES (10, 'Alpha123');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'A12-B345-C');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'A12-B345-C');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Item101');
INSERT INTO products (product_id, name) VALUES (2, 'Item1002');
INSERT INTO products (product_id, name) VALUES (3, 'Item103');
INSERT INTO products (product_id, name) VALUES (4, 'Item1004');
INSERT INTO products (product_id, name) VALUES (5, 'Item105');
INSERT INTO products (product_id, name) VALUES (6, 'Item1006');
INSERT INTO products (product_id, name) VALUES (7, 'Item107');
INSERT INTO products (product_id, name) VALUES (8, 'Item1008');
INSERT INTO products (product_id, name) VALUES (9, 'Item109');
INSERT INTO products (product_id, name) VALUES (10, 'Item1010');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Item101');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'Item1002');
INSERT INTO [products] ([product_id], [name]) VALUES (3, 'Item103');
INSERT INTO [products] ([product_id], [name]) VALUES (4, 'Item1004');
INSERT INTO [products] ([product_id], [name]) VALUES (5, 'Item105');
INSERT INTO [products] ([product_id], [name]) VALUES (6, 'Item1006');
INSERT INTO [products] ([product_id], [name]) VALUES (7, 'Item107');
INSERT INTO [products] ([product_id], [name]) VALUES (8, 'Item1008');
INSERT INTO [products] ([product_id], [name]) VALUES (9, 'Item109');
INSERT INTO [products] ([product_id], [name]) VALUES (10, 'Item1010');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Item#123!');
INSERT INTO products (product_id, name) VALUES (2, 'Item#1234!');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Item#123!');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'Item#1234!');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Product1');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Product1');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Code_456_Test');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Code_456_Test');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'AlphabetSoup');
INSERT INTO products (product_id, name) VALUES (2, 'SuperDuperThing');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'AlphabetSoup');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'SuperDuperThing');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Part123And456');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Part123And456');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Model_111');
INSERT INTO products (product_id, name) VALUES (2, 'Model_222');
INSERT INTO products (product_id, name) VALUES (3, 'Model_333');
INSERT INTO products (product_id, name) VALUES (4, 'Model_444');
INSERT INTO products (product_id, name) VALUES (5, 'Model_555');
INSERT INTO products (product_id, name) VALUES (6, 'Model_666');
INSERT INTO products (product_id, name) VALUES (7, 'Model_777');
INSERT INTO products (product_id, name) VALUES (8, 'Model_888');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Model_111');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'Model_222');
INSERT INTO [products] ([product_id], [name]) VALUES (3, 'Model_333');
INSERT INTO [products] ([product_id], [name]) VALUES (4, 'Model_444');
INSERT INTO [products] ([product_id], [name]) VALUES (5, 'Model_555');
INSERT INTO [products] ([product_id], [name]) VALUES (6, 'Model_666');
INSERT INTO [products] ([product_id], [name]) VALUES (7, 'Model_777');
INSERT INTO [products] ([product_id], [name]) VALUES (8, 'Model_888');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'SuperLongProductNameWithAUniqueCode345EmbeddedInside');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'SuperLongProductNameWithAUniqueCode345EmbeddedInside');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Serial123456Code');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Serial123456Code');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Bond007Secret');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Bond007Secret');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'D1');
INSERT INTO products (product_id, name) VALUES (2, 'D12');
INSERT INTO products (product_id, name) VALUES (3, 'D123');
INSERT INTO products (product_id, name) VALUES (4, 'D1234');
INSERT INTO products (product_id, name) VALUES (5, 'D12345');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'D1');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'D12');
INSERT INTO [products] ([product_id], [name]) VALUES (3, 'D123');
INSERT INTO [products] ([product_id], [name]) VALUES (4, 'D1234');
INSERT INTO [products] ([product_id], [name]) VALUES (5, 'D12345');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'P_01_1001');
INSERT INTO products (product_id, name) VALUES (2, 'P_02_1002');
INSERT INTO products (product_id, name) VALUES (3, 'P_03_103');
INSERT INTO products (product_id, name) VALUES (4, 'P_04_1004');
INSERT INTO products (product_id, name) VALUES (5, 'P_05_1005');
INSERT INTO products (product_id, name) VALUES (6, 'P_06_106');
INSERT INTO products (product_id, name) VALUES (7, 'P_07_1007');
INSERT INTO products (product_id, name) VALUES (8, 'P_08_1008');
INSERT INTO products (product_id, name) VALUES (9, 'P_09_109');
INSERT INTO products (product_id, name) VALUES (10, 'P_10_1010');
INSERT INTO products (product_id, name) VALUES (11, 'P_11_1011');
INSERT INTO products (product_id, name) VALUES (12, 'P_12_112');
INSERT INTO products (product_id, name) VALUES (13, 'P_13_1013');
INSERT INTO products (product_id, name) VALUES (14, 'P_14_1014');
INSERT INTO products (product_id, name) VALUES (15, 'P_15_115');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'P_01_1001');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'P_02_1002');
INSERT INTO [products] ([product_id], [name]) VALUES (3, 'P_03_103');
INSERT INTO [products] ([product_id], [name]) VALUES (4, 'P_04_1004');
INSERT INTO [products] ([product_id], [name]) VALUES (5, 'P_05_1005');
INSERT INTO [products] ([product_id], [name]) VALUES (6, 'P_06_106');
INSERT INTO [products] ([product_id], [name]) VALUES (7, 'P_07_1007');
INSERT INTO [products] ([product_id], [name]) VALUES (8, 'P_08_1008');
INSERT INTO [products] ([product_id], [name]) VALUES (9, 'P_09_109');
INSERT INTO [products] ([product_id], [name]) VALUES (10, 'P_10_1010');
INSERT INTO [products] ([product_id], [name]) VALUES (11, 'P_11_1011');
INSERT INTO [products] ([product_id], [name]) VALUES (12, 'P_12_112');
INSERT INTO [products] ([product_id], [name]) VALUES (13, 'P_13_1013');
INSERT INTO [products] ([product_id], [name]) VALUES (14, 'P_14_1014');
INSERT INTO [products] ([product_id], [name]) VALUES (15, 'P_15_115');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO products (product_id, name) VALUES (1, 'Device_1_1111');
INSERT INTO products (product_id, name) VALUES (2, 'Device_2_111');
INSERT INTO products (product_id, name) VALUES (3, 'Device_3_1111');
INSERT INTO products (product_id, name) VALUES (4, 'Device_4_111');
INSERT INTO products (product_id, name) VALUES (5, 'Device_5_1111');
INSERT INTO products (product_id, name) VALUES (6, 'Device_6_111');
INSERT INTO products (product_id, name) VALUES (7, 'Device_7_1111');
INSERT INTO products (product_id, name) VALUES (8, 'Device_8_111');
INSERT INTO products (product_id, name) VALUES (9, 'Device_9_1111');
INSERT INTO products (product_id, name) VALUES (10, 'Device_10_111');
INSERT INTO products (product_id, name) VALUES (11, 'Device_11_1111');
INSERT INTO products (product_id, name) VALUES (12, 'Device_12_111');
INSERT INTO products (product_id, name) VALUES (13, 'Device_13_1111');
INSERT INTO products (product_id, name) VALUES (14, 'Device_14_111');
INSERT INTO products (product_id, name) VALUES (15, 'Device_15_1111');
INSERT INTO products (product_id, name) VALUES (16, 'Device_16_111');
INSERT INTO products (product_id, name) VALUES (17, 'Device_17_1111');
INSERT INTO products (product_id, name) VALUES (18, 'Device_18_111');
INSERT INTO products (product_id, name) VALUES (19, 'Device_19_1111');
INSERT INTO products (product_id, name) VALUES (20, 'Device_20_111');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [name]) VALUES (1, 'Device_1_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (2, 'Device_2_111');
INSERT INTO [products] ([product_id], [name]) VALUES (3, 'Device_3_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (4, 'Device_4_111');
INSERT INTO [products] ([product_id], [name]) VALUES (5, 'Device_5_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (6, 'Device_6_111');
INSERT INTO [products] ([product_id], [name]) VALUES (7, 'Device_7_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (8, 'Device_8_111');
INSERT INTO [products] ([product_id], [name]) VALUES (9, 'Device_9_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (10, 'Device_10_111');
INSERT INTO [products] ([product_id], [name]) VALUES (11, 'Device_11_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (12, 'Device_12_111');
INSERT INTO [products] ([product_id], [name]) VALUES (13, 'Device_13_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (14, 'Device_14_111');
INSERT INTO [products] ([product_id], [name]) VALUES (15, 'Device_15_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (16, 'Device_16_111');
INSERT INTO [products] ([product_id], [name]) VALUES (17, 'Device_17_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (18, 'Device_18_111');
INSERT INTO [products] ([product_id], [name]) VALUES (19, 'Device_19_1111');
INSERT INTO [products] ([product_id], [name]) VALUES (20, 'Device_20_111');
```
