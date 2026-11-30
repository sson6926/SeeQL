---
title: "Tạo liên kết hóa học"
slug: "tao-lien-ket-hoa-hoc"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CROSS JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Elements`

| Column Name | Type |
| :--- | :--- |
| symbol | varchar |
| type | enum / varchar |
| electrons | int |

`symbol` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về ký hiệu hóa học của nguyên tố `symbol`, phân loại nguyên tố `type` (gồm một trong ba loại: `'Metal'`, `'Nonmetal'`, hoặc `'Noble'`), và số lượng electron `electrons`.

Hai nguyên tố hóa học có thể tạo thành một liên kết nếu một nguyên tố thuộc loại **kim loại** (`Metal`) và nguyên tố còn lại thuộc loại **phi kim** (`Nonmetal`).

Viết một giải pháp SQL để tìm tất cả các cặp nguyên tố hợp lệ có thể tạo thành liên kết.  
Bảng kết quả gồm hai cột: `metal` (ký hiệu nguyên tố kim loại) và `nonmetal` (ký hiệu nguyên tố phi kim).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Elements`:

| symbol | type | electrons |
| :--- | :--- | :--- |
| He | Noble | 2 |
| Na | Metal | 1 |
| Ca | Metal | 2 |
| La | Metal | 3 |
| Cl | Nonmetal | 7 |
| O | Nonmetal | 6 |
| N | Nonmetal | 5 |

#### Kết quả đầu ra (Output):

| metal | nonmetal |
| :--- | :--- |
| La | Cl |
| Ca | Cl |
| Na | Cl |
| La | O |
| Ca | O |
| Na | O |
| La | N |
| Ca | N |
| Na | N |

#### Giải thích:

- Các nguyên tố kim loại: Na, Ca, La.
- Các nguyên tố phi kim: Cl, O, N.
- Nguyên tố khí hiếm (He) không tham gia tạo liên kết.
- Tích đề các giữa 3 kim loại và 3 phi kim tạo ra 9 cặp liên kết hợp lệ.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    m.symbol AS metal,
    nm.symbol AS nonmetal
FROM Elements m
CROSS JOIN Elements nm
WHERE m.type = 'Metal' AND nm.type = 'Nonmetal';
```

```sql:solution:mssql
SELECT
    m.[symbol] AS metal,
    nm.[symbol] AS nonmetal
FROM [Elements] m
CROSS JOIN [Elements] nm
WHERE m.[type] = 'Metal' AND nm.[type] = 'Nonmetal';
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Elements (
    symbol VARCHAR(2),
    type ENUM('Metal', 'Nonmetal', 'Noble'),
    electrons INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Elements')
CREATE TABLE [Elements] (
    [symbol] VARCHAR(2),
    [type] VARCHAR(10),
    [electrons] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('He', 'Noble', '0');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', '1');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ca', 'Metal', '2');
INSERT INTO Elements (symbol, type, electrons) VALUES ('La', 'Metal', '3');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', '1');
INSERT INTO Elements (symbol, type, electrons) VALUES ('O', 'Nonmetal', '2');
INSERT INTO Elements (symbol, type, electrons) VALUES ('N', 'Nonmetal', '3');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('He', 'Noble', '0');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', '1');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ca', 'Metal', '2');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('La', 'Metal', '3');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', '1');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('O', 'Nonmetal', '2');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('N', 'Nonmetal', '3');
```

```testcase:002-sample:sample:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('He', 'Noble', '0');
INSERT INTO Elements (symbol, type, electrons) VALUES ('He', 'Noble', '0');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', '1');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', '1');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ca', 'Metal', '2');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ca', 'Metal', '2');
INSERT INTO Elements (symbol, type, electrons) VALUES ('La', 'Metal', '3');
INSERT INTO Elements (symbol, type, electrons) VALUES ('La', 'Metal', '3');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', '1');
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', '1');
INSERT INTO Elements (symbol, type, electrons) VALUES ('O', 'Nonmetal', '2');
INSERT INTO Elements (symbol, type, electrons) VALUES ('O', 'Nonmetal', '2');
INSERT INTO Elements (symbol, type, electrons) VALUES ('N', 'Nonmetal', '3');
INSERT INTO Elements (symbol, type, electrons) VALUES ('N', 'Nonmetal', '3');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('He', 'Noble', '0');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('He', 'Noble', '0');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', '1');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', '1');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ca', 'Metal', '2');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ca', 'Metal', '2');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('La', 'Metal', '3');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('La', 'Metal', '3');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', '1');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', '1');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('O', 'Nonmetal', '2');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('O', 'Nonmetal', '2');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('N', 'Nonmetal', '3');
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('N', 'Nonmetal', '3');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('He', 'Noble', '0');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('He', 'Noble', '0');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('He', 'Noble', 2), ('Ne', 'Noble', 8);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('He', 'Noble', 2), ('Ne', 'Noble', 8);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1), ('Cl', 'Nonmetal', 7);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1), ('Cl', 'Nonmetal', 7);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('K', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('K', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('K', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('K', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('K', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('K', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('K', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('K', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('K', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('K', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('K', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('K', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Br', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Elements (symbol, type, electrons) VALUES ('Li', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Na', 'Metal', 1);
INSERT INTO Elements (symbol, type, electrons) VALUES ('F', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO Elements (symbol, type, electrons) VALUES ('Ar', 'Noble', 8);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Li', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Na', 'Metal', 1);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('F', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Cl', 'Nonmetal', 7);
INSERT INTO [Elements] ([symbol], [type], [electrons]) VALUES ('Ar', 'Noble', 8);
```

