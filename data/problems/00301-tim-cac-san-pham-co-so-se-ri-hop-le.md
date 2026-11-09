---
title: "Tìm các sản phẩm có số sê-ri hợp lệ"
slug: "tim-cac-san-pham-co-so-se-ri-hop-le"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["REGULAR EXPRESSION", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `products`

| Column Name | Type |
| :--- | :--- |
| product_id | int |
| product_name | varchar |
| description | varchar |

`product_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã sản phẩm, tên sản phẩm và phần mô tả của sản phẩm.

Viết một giải pháp SQL để tìm tất cả các sản phẩm có phần mô tả chứa một **mã số sê-ri (serial number) hợp lệ**. Một số sê-ri hợp lệ phải tuân theo các quy tắc sau:
- Bắt đầu bằng 2 chữ cái **`SN`** (phân biệt hoa thường, phải là chữ hoa).
- Theo sau ngay lập tức bởi đúng `4` chữ số.
- Tiếp theo là một dấu gạch nối (`-`).
- Theo sau dấu gạch nối là đúng `4` chữ số nữa.
- Số sê-ri nằm trong phần mô tả (không nhất thiết phải bắt đầu ở đầu chuỗi, nhưng phải là một từ độc lập, không bị gắn liền với các ký tự chữ cái hoặc chữ số khác).

Trả về bảng kết quả gồm các cột `product_id`, `product_name`, `description` được sắp xếp theo `product_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `products`:

| product_id | product_name | description |
| :--- | :--- | :--- |
| 1 | Widget A | This is a sample product with SN1234-5678 |
| 2 | Widget B | A product with serial SN9876-1234 in the description |
| 3 | Widget C | Product SN1234-56789 is available now |
| 4 | Widget D | No serial number here |
| 5 | Widget E | Check out SN4321-8765 in this description |

#### Kết quả đầu ra (Output):

| product_id | product_name | description |
| :--- | :--- | :--- |
| 1 | Widget A | This is a sample product with SN1234-5678 |
| 2 | Widget B | A product with serial SN9876-1234 in the description |
| 5 | Widget E | Check out SN4321-8765 in this description |

#### Giải thích:

- Sản phẩm 1: Có số sê-ri hợp lệ `SN1234-5678`.
- Sản phẩm 2: Có số sê-ri hợp lệ `SN9876-1234`.
- Sản phẩm 3: Số sê-ri không hợp lệ vì có 5 chữ số sau dấu gạch nối (`SN1234-56789`).
- Sản phẩm 4: Không có số sê-ri nào.
- Sản phẩm 5: Có số sê-ri hợp lệ `SN4321-8765`.
- Kết quả được sắp xếp theo `product_id` tăng dần (1, 2, 5).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT product_id, product_name, description
FROM products
WHERE description REGEXP '(?-i)\\bSN[0-9]{4}-[0-9]{4}\\b'
ORDER BY product_id ASC;
```

```sql:solution:mssql
SELECT [product_id], [product_name], [description]
FROM [products]
WHERE (' ' + [description] + ' ') LIKE '%[^a-zA-Z0-9]SN[0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9][^a-zA-Z0-9]%' COLLATE Latin1_General_BIN
ORDER BY [product_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS products (
    product_id INT,
    product_name VARCHAR(255),
    description VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'products')
CREATE TABLE [products] (
    [product_id] INT,
    [product_name] VARCHAR(255),
    [description] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Widget A', 'This is a sample product with SN1234-5678');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Widget B', 'A product with serial SN9876-1234 in the description');
INSERT INTO products (product_id, product_name, description) VALUES (3, 'Widget C', 'Product SN1234-56789 is available now');
INSERT INTO products (product_id, product_name, description) VALUES (4, 'Widget D', 'No serial number here');
INSERT INTO products (product_id, product_name, description) VALUES (5, 'Widget E', 'Check out SN4321-8765 in this description');
```

```testcase:001-sample:sample:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Widget A', 'This is a sample product with SN1234-5678');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Widget B', 'A product with serial SN9876-1234 in the description');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (3, 'Widget C', 'Product SN1234-56789 is available now');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (4, 'Widget D', 'No serial number here');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (5, 'Widget E', 'Check out SN4321-8765 in this description');
```

```testcase:002-sample:sample:mysql
INSERT INTO products (product_id, product_name, description) VALUES (10, 'Gadget X', 'Serial: SN0000-0000 at start');
INSERT INTO products (product_id, product_name, description) VALUES (20, 'Gadget Y', 'Ends with SN9999-9999');
INSERT INTO products (product_id, product_name, description) VALUES (30, 'Gadget Z', 'Exact SN1111-2222');
```

```testcase:002-sample:sample:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (10, 'Gadget X', 'Serial: SN0000-0000 at start');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (20, 'Gadget Y', 'Ends with SN9999-9999');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (30, 'Gadget Z', 'Exact SN1111-2222');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Solo Item', 'Contains SN2024-2025 valid code');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Solo Item', 'Contains SN2024-2025 valid code');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Solo Item', 'Contains sn2024-2025 lowercase code');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Solo Item', 'Contains sn2024-2025 lowercase code');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'P1', 'Code ASN1234-5678 has prefix');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'P2', 'Code 1SN1234-5678 has digit prefix');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'P1', 'Code ASN1234-5678 has prefix');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'P2', 'Code 1SN1234-5678 has digit prefix');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'P1', 'Code SN1234-5678X has suffix');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'P2', 'Code SN1234-56789 has 5 digits after hyphen');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'P1', 'Code SN1234-5678X has suffix');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'P2', 'Code SN1234-56789 has 5 digits after hyphen');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'P1', 'Serial SN123-4567 too few digits');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'P2', 'Serial SN12345-6789 too many digits');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'P1', 'Serial SN123-4567 too few digits');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'P2', 'Serial SN12345-6789 too many digits');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'P1', 'Serial SN1234_5678 has underscore');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'P2', 'Serial SN1234.5678 has dot');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'P1', 'Serial SN1234_5678 has underscore');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'P2', 'Serial SN1234.5678 has dot');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (100, 'Exact', 'SN1234-5678');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (100, 'Exact', 'SN1234-5678');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'P1', 'Model (SN1234-5678) in parens');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'P2', 'Model [SN8888-9999] in brackets');
INSERT INTO products (product_id, product_name, description) VALUES (3, 'P3', 'Serial: SN7777-6666!');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'P1', 'Model (SN1234-5678) in parens');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'P2', 'Model [SN8888-9999] in brackets');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (3, 'P3', 'Serial: SN7777-6666!');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (5, 'Alpha', 'SN1111-1111 is good');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Beta', 'Bad Sn1111-1111');
INSERT INTO products (product_id, product_name, description) VALUES (8, 'Gamma', 'SN2222-2222 also good');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (5, 'Alpha', 'SN1111-1111 is good');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Beta', 'Bad Sn1111-1111');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (8, 'Gamma', 'SN2222-2222 also good');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'None 1', 'No pattern here');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'None 2', 'SN-1234-5678 extra dash');
INSERT INTO products (product_id, product_name, description) VALUES (3, 'None 3', 'SN12345678 missing dash');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'None 1', 'No pattern here');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'None 2', 'SN-1234-5678 extra dash');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (3, 'None 3', 'SN12345678 missing dash');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'V1', 'SN1000-2000');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'V2', 'Item with SN3000-4000');
INSERT INTO products (product_id, product_name, description) VALUES (3, 'V3', 'SN5000-6000 end');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'V1', 'SN1000-2000');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'V2', 'Item with SN3000-4000');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (3, 'V3', 'SN5000-6000 end');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Item', 'Valid SN1234-1234');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Item', 'Invalid sn1234-1234');
INSERT INTO products (product_id, product_name, description) VALUES (3, 'Item', 'Valid SN5678-5678');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Item', 'Valid SN1234-1234');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Item', 'Invalid sn1234-1234');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (3, 'Item', 'Valid SN5678-5678');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (99999, 'Big ID', 'SN9999-9999');
INSERT INTO products (product_id, product_name, description) VALUES (100000, 'Bigger ID', 'SN0001-0002');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (99999, 'Big ID', 'SN9999-9999');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (100000, 'Bigger ID', 'SN0001-0002');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'P1', 'Hello, SN1234-5678, world');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'P2', 'Wait; SN2345-6789; okay');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'P1', 'Hello, SN1234-5678, world');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'P2', 'Wait; SN2345-6789; okay');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Double', 'Both SN1111-2222 and SN3333-4444 are valid');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Double', 'Both SN1111-2222 and SN3333-4444 are valid');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Zeros', 'Model SN0001-0005 available');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Zeros 2', 'Model SN0000-0000 is all zero');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Zeros', 'Model SN0001-0005 available');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Zeros 2', 'Model SN0000-0000 is all zero');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Mix', 'The SN1234-5678 Is Tested');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Mix 2', 'The sN1234-5678 Should Fail');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Mix', 'The SN1234-5678 Is Tested');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Mix 2', 'The sN1234-5678 Should Fail');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Spaced', 'Item    SN1234-5678    here');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Spaced 2', 'Bad  SN123-5678  here');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Spaced', 'Item    SN1234-5678    here');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Spaced 2', 'Bad  SN123-5678  here');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Line', 'Line 1 SN1234-5678 Line 2');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Line 2', 'Line 1 SN12-34 Line 2');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Line', 'Line 1 SN1234-5678 Line 2');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Line 2', 'Line 1 SN12-34 Line 2');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (50, 'Fifty', 'Has SN5050-5050');
INSERT INTO products (product_id, product_name, description) VALUES (10, 'Ten', 'Has SN1010-1010');
INSERT INTO products (product_id, product_name, description) VALUES (30, 'Thirty', 'Has SN3030-3030');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (50, 'Fifty', 'Has SN5050-5050');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (10, 'Ten', 'Has SN1010-1010');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (30, 'Thirty', 'Has SN3030-3030');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'Letters', 'SN1234-567A invalid');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'Letters 2', 'SN123A-5678 invalid');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'Letters', 'SN1234-567A invalid');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'Letters 2', 'SN123A-5678 invalid');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO products (product_id, product_name, description) VALUES (1, 'A', 'SN1234-5678');
INSERT INTO products (product_id, product_name, description) VALUES (2, 'B', 'SN1234-56789');
INSERT INTO products (product_id, product_name, description) VALUES (3, 'C', 'XSN1234-5678');
INSERT INTO products (product_id, product_name, description) VALUES (4, 'D', 'SN1234-5678Y');
INSERT INTO products (product_id, product_name, description) VALUES (5, 'E', 'sn1234-5678');
INSERT INTO products (product_id, product_name, description) VALUES (6, 'F', 'SN9999-0000');
INSERT INTO products (product_id, product_name, description) VALUES (7, 'G', 'Check SN4444-5555 now');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (1, 'A', 'SN1234-5678');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (2, 'B', 'SN1234-56789');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (3, 'C', 'XSN1234-5678');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (4, 'D', 'SN1234-5678Y');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (5, 'E', 'sn1234-5678');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (6, 'F', 'SN9999-0000');
INSERT INTO [products] ([product_id], [product_name], [description]) VALUES (7, 'G', 'Check SN4444-5555 now');
```
