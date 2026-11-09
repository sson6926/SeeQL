---
title: "Phân loại tam giác theo độ dài cạnh"
slug: "phan-loai-tam-giac-theo-do-dai-canh"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Triangles`

| Column Name | Type |
| :--- | :--- |
| A | int |
| B | int |
| C | int |

`(A, B, C)` là khóa chính (bộ 3 cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa độ dài 3 cạnh của một hình tam giác tiềm năng: `A`, `B`, và `C`.

Viết một giải pháp SQL để phân loại hình học cho từng dòng thành một trong các loại sau:
- **`Not A Triangle`**: Nếu 3 cạnh không thể tạo thành một tam giác (tổng độ dài của 2 cạnh bất kỳ nhỏ hơn hoặc bằng cạnh còn lại: `A + B <= C` hoặc `A + C <= B` hoặc `B + C <= A`).
- **`Equilateral`**: Tam giác đều (cả 3 cạnh có độ dài bằng nhau: `A = B` và `B = C`).
- **`Isosceles`**: Tam giác cân (có đúng 2 cạnh bằng nhau).
- **`Scalene`**: Tam giác thường (cả 3 cạnh có độ dài đôi một khác nhau).

Trả về bảng kết quả gồm cột `triangle_type` theo đúng thứ tự các dòng trong bảng đầu vào.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Triangles`:

| A | B | C |
| :--- | :--- | :--- |
| 20 | 20 | 23 |
| 20 | 20 | 20 |
| 20 | 21 | 22 |
| 13 | 14 | 30 |

#### Kết quả đầu ra (Output):

| triangle_type |
| :--- |
| Isosceles |
| Equilateral |
| Scalene |
| Not A Triangle |

#### Giải thích:

- Dòng 1: Cạnh 20, 20, 23 có hai cạnh bằng nhau và thỏa mãn bất đẳng thức tam giác -> `Isosceles`.
- Dòng 2: Cạnh 20, 20, 20 có cả 3 cạnh bằng nhau -> `Equilateral`.
- Dòng 3: Cạnh 20, 21, 22 có 3 cạnh đôi một khác nhau -> `Scalene`.
- Dòng 4: Cạnh 13, 14, 30 có `13 + 14 = 27 <= 30` nên không thể tạo thành tam giác -> `Not A Triangle`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CASE
        WHEN A + B <= C OR A + C <= B OR B + C <= A THEN 'Not A Triangle'
        WHEN A = B AND B = C THEN 'Equilateral'
        WHEN A = B OR B = C OR A = C THEN 'Isosceles'
        ELSE 'Scalene'
    END AS triangle_type
FROM Triangles;
```

```sql:solution:mssql
SELECT
    CASE
        WHEN [A] + [B] <= [C] OR [A] + [C] <= [B] OR [B] + [C] <= [A] THEN 'Not A Triangle'
        WHEN [A] = [B] AND [B] = [C] THEN 'Equilateral'
        WHEN [A] = [B] OR [B] = [C] OR [A] = [C] THEN 'Isosceles'
        ELSE 'Scalene'
    END AS triangle_type
FROM [Triangles];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Triangles (
    A INT,
    B INT,
    C INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Triangles')
CREATE TABLE [Triangles] (
    [A] INT,
    [B] INT,
    [C] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Triangles (A, B, C) VALUES (20, 20, 23);
INSERT INTO Triangles (A, B, C) VALUES (20, 20, 20);
INSERT INTO Triangles (A, B, C) VALUES (20, 21, 22);
INSERT INTO Triangles (A, B, C) VALUES (13, 14, 30);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 20, 23);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 20, 20);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 21, 22);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (13, 14, 30);
```

```testcase:002-sample:sample:mysql
INSERT INTO Triangles (A, B, C) VALUES (3, 4, 5);
INSERT INTO Triangles (A, B, C) VALUES (1, 1, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (3, 4, 5);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (1, 1, 2);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (10, 10, 10);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (10, 10, 10);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (10, 10, 25);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (10, 10, 25);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (12, 18, 24);
INSERT INTO Triangles (A, B, C) VALUES (12, 12, 12);
INSERT INTO Triangles (A, B, C) VALUES (12, 12, 18);
INSERT INTO Triangles (A, B, C) VALUES (12, 18, 35);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (12, 18, 24);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (12, 12, 12);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (12, 12, 18);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (12, 18, 35);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (14, 21, 28);
INSERT INTO Triangles (A, B, C) VALUES (14, 14, 14);
INSERT INTO Triangles (A, B, C) VALUES (14, 14, 21);
INSERT INTO Triangles (A, B, C) VALUES (14, 21, 40);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (14, 21, 28);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (14, 14, 14);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (14, 14, 21);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (14, 21, 40);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (16, 24, 32);
INSERT INTO Triangles (A, B, C) VALUES (16, 16, 16);
INSERT INTO Triangles (A, B, C) VALUES (16, 16, 24);
INSERT INTO Triangles (A, B, C) VALUES (16, 24, 45);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (16, 24, 32);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (16, 16, 16);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (16, 16, 24);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (16, 24, 45);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (18, 27, 36);
INSERT INTO Triangles (A, B, C) VALUES (18, 18, 18);
INSERT INTO Triangles (A, B, C) VALUES (18, 18, 27);
INSERT INTO Triangles (A, B, C) VALUES (18, 27, 50);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (18, 27, 36);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (18, 18, 18);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (18, 18, 27);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (18, 27, 50);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (20, 30, 40);
INSERT INTO Triangles (A, B, C) VALUES (20, 20, 20);
INSERT INTO Triangles (A, B, C) VALUES (20, 20, 30);
INSERT INTO Triangles (A, B, C) VALUES (20, 30, 55);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 30, 40);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 20, 20);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 20, 30);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (20, 30, 55);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (22, 33, 44);
INSERT INTO Triangles (A, B, C) VALUES (22, 22, 22);
INSERT INTO Triangles (A, B, C) VALUES (22, 22, 33);
INSERT INTO Triangles (A, B, C) VALUES (22, 33, 60);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (22, 33, 44);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (22, 22, 22);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (22, 22, 33);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (22, 33, 60);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (24, 36, 48);
INSERT INTO Triangles (A, B, C) VALUES (24, 24, 24);
INSERT INTO Triangles (A, B, C) VALUES (24, 24, 36);
INSERT INTO Triangles (A, B, C) VALUES (24, 36, 65);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (24, 36, 48);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (24, 24, 24);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (24, 24, 36);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (24, 36, 65);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (26, 39, 52);
INSERT INTO Triangles (A, B, C) VALUES (26, 26, 26);
INSERT INTO Triangles (A, B, C) VALUES (26, 26, 39);
INSERT INTO Triangles (A, B, C) VALUES (26, 39, 70);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (26, 39, 52);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (26, 26, 26);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (26, 26, 39);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (26, 39, 70);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (28, 42, 56);
INSERT INTO Triangles (A, B, C) VALUES (28, 28, 28);
INSERT INTO Triangles (A, B, C) VALUES (28, 28, 42);
INSERT INTO Triangles (A, B, C) VALUES (28, 42, 75);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (28, 42, 56);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (28, 28, 28);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (28, 28, 42);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (28, 42, 75);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (30, 45, 60);
INSERT INTO Triangles (A, B, C) VALUES (30, 30, 30);
INSERT INTO Triangles (A, B, C) VALUES (30, 30, 45);
INSERT INTO Triangles (A, B, C) VALUES (30, 45, 80);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (30, 45, 60);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (30, 30, 30);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (30, 30, 45);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (30, 45, 80);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (32, 48, 64);
INSERT INTO Triangles (A, B, C) VALUES (32, 32, 32);
INSERT INTO Triangles (A, B, C) VALUES (32, 32, 48);
INSERT INTO Triangles (A, B, C) VALUES (32, 48, 85);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (32, 48, 64);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (32, 32, 32);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (32, 32, 48);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (32, 48, 85);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (34, 51, 68);
INSERT INTO Triangles (A, B, C) VALUES (34, 34, 34);
INSERT INTO Triangles (A, B, C) VALUES (34, 34, 51);
INSERT INTO Triangles (A, B, C) VALUES (34, 51, 90);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (34, 51, 68);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (34, 34, 34);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (34, 34, 51);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (34, 51, 90);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (36, 54, 72);
INSERT INTO Triangles (A, B, C) VALUES (36, 36, 36);
INSERT INTO Triangles (A, B, C) VALUES (36, 36, 54);
INSERT INTO Triangles (A, B, C) VALUES (36, 54, 95);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (36, 54, 72);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (36, 36, 36);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (36, 36, 54);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (36, 54, 95);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (38, 57, 76);
INSERT INTO Triangles (A, B, C) VALUES (38, 38, 38);
INSERT INTO Triangles (A, B, C) VALUES (38, 38, 57);
INSERT INTO Triangles (A, B, C) VALUES (38, 57, 100);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (38, 57, 76);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (38, 38, 38);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (38, 38, 57);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (38, 57, 100);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (40, 60, 80);
INSERT INTO Triangles (A, B, C) VALUES (40, 40, 40);
INSERT INTO Triangles (A, B, C) VALUES (40, 40, 60);
INSERT INTO Triangles (A, B, C) VALUES (40, 60, 105);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (40, 60, 80);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (40, 40, 40);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (40, 40, 60);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (40, 60, 105);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (42, 63, 84);
INSERT INTO Triangles (A, B, C) VALUES (42, 42, 42);
INSERT INTO Triangles (A, B, C) VALUES (42, 42, 63);
INSERT INTO Triangles (A, B, C) VALUES (42, 63, 110);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (42, 63, 84);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (42, 42, 42);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (42, 42, 63);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (42, 63, 110);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (44, 66, 88);
INSERT INTO Triangles (A, B, C) VALUES (44, 44, 44);
INSERT INTO Triangles (A, B, C) VALUES (44, 44, 66);
INSERT INTO Triangles (A, B, C) VALUES (44, 66, 115);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (44, 66, 88);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (44, 44, 44);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (44, 44, 66);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (44, 66, 115);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (46, 69, 92);
INSERT INTO Triangles (A, B, C) VALUES (46, 46, 46);
INSERT INTO Triangles (A, B, C) VALUES (46, 46, 69);
INSERT INTO Triangles (A, B, C) VALUES (46, 69, 120);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (46, 69, 92);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (46, 46, 46);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (46, 46, 69);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (46, 69, 120);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (48, 72, 96);
INSERT INTO Triangles (A, B, C) VALUES (48, 48, 48);
INSERT INTO Triangles (A, B, C) VALUES (48, 48, 72);
INSERT INTO Triangles (A, B, C) VALUES (48, 72, 125);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (48, 72, 96);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (48, 48, 48);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (48, 48, 72);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (48, 72, 125);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Triangles (A, B, C) VALUES (50, 75, 100);
INSERT INTO Triangles (A, B, C) VALUES (50, 50, 50);
INSERT INTO Triangles (A, B, C) VALUES (50, 50, 75);
INSERT INTO Triangles (A, B, C) VALUES (50, 75, 130);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (50, 75, 100);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (50, 50, 50);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (50, 50, 75);
INSERT INTO [Triangles] ([A], [B], [C]) VALUES (50, 75, 130);
```
