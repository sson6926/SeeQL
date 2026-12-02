---
title: "Kiểm tra tam giác"
slug: "kiem-tra-tam-giac"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Triangle`

| Column Name | Type |
| :--- | :--- |
| x | int |
| y | int |
| z | int |

`(x, y, z)` là khóa chính (sự kết hợp giữa các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa độ dài của ba đoạn thẳng `x`, `y`, `z`.

Viết truy vấn SQL để kiểm tra xem mỗi bộ ba đoạn thẳng có thể ghép thành một hình tam giác hay không.

Trả về bảng kết quả gồm các cột `x`, `y`, `z` và cột `triangle` (nhận giá trị `'Yes'` nếu tạo thành tam giác, ngược lại nhận giá trị `'No'`) theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Triangle`:

| x | y | z |
| :--- | :--- | :--- |
| 13 | 15 | 30 |
| 10 | 20 | 15 |

#### Kết quả đầu ra (Output):

| x | y | z | triangle |
| :--- | :--- | :--- | :--- |
| 13 | 15 | 30 | No |
| 10 | 20 | 15 | Yes |

#### Giải thích:

- Với bộ ba (13, 15, 30): 13 + 15 = 28 <= 30, vi phạm bất đẳng thức tam giác nên không tạo thành tam giác (`No`).
- Với bộ ba (10, 20, 15): 10 + 15 > 20, thỏa mãn bất đẳng thức tam giác nên tạo thành tam giác (`Yes`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT x, y, z,
    CASE
        WHEN x + y > z AND x + z > y AND y + z > x THEN 'Yes'
        ELSE 'No'
    END AS triangle
FROM Triangle;
```

```sql:solution:mssql
SELECT [x], [y], [z],
    CASE
        WHEN [x] + [y] > [z] AND [x] + [z] > [y] AND [y] + [z] > [x] THEN 'Yes'
        ELSE 'No'
    END AS [triangle]
FROM [Triangle];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Triangle (
    x INT,
    y INT,
    z INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Triangle')
CREATE TABLE [Triangle] (
    [x] INT,
    [y] INT,
    [z] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Triangle (x, y, z) VALUES (13, 15, 30);
INSERT INTO Triangle (x, y, z) VALUES (10, 20, 15);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 15, 30);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (10, 20, 15);
```

```testcase:002-sample:sample:mysql
INSERT INTO Triangle (x, y, z) VALUES (5, 5, 5);
INSERT INTO Triangle (x, y, z) VALUES (5, 5, 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 5, 5);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 5, 10);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (6, 8, 13);
INSERT INTO Triangle (x, y, z) VALUES (9, 9, 20);
INSERT INTO Triangle (x, y, z) VALUES (12, 10, 21);
INSERT INTO Triangle (x, y, z) VALUES (15, 11, 28);
INSERT INTO Triangle (x, y, z) VALUES (3, 12, 14);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 8, 13);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 9, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 10, 21);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 11, 28);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 12, 14);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (7, 9, 18);
INSERT INTO Triangle (x, y, z) VALUES (11, 10, 20);
INSERT INTO Triangle (x, y, z) VALUES (15, 11, 28);
INSERT INTO Triangle (x, y, z) VALUES (4, 12, 15);
INSERT INTO Triangle (x, y, z) VALUES (8, 13, 23);
INSERT INTO Triangle (x, y, z) VALUES (12, 14, 25);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (7, 9, 18);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (11, 10, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 11, 28);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (4, 12, 15);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 13, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 14, 25);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (8, 10, 17);
INSERT INTO Triangle (x, y, z) VALUES (13, 11, 26);
INSERT INTO Triangle (x, y, z) VALUES (3, 12, 14);
INSERT INTO Triangle (x, y, z) VALUES (8, 13, 23);
INSERT INTO Triangle (x, y, z) VALUES (13, 14, 26);
INSERT INTO Triangle (x, y, z) VALUES (3, 15, 20);
INSERT INTO Triangle (x, y, z) VALUES (8, 16, 23);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 10, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 11, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 12, 14);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 13, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 14, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 15, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 16, 23);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (9, 11, 22);
INSERT INTO Triangle (x, y, z) VALUES (15, 12, 26);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 11, 22);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 12, 26);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (10, 12, 21);
INSERT INTO Triangle (x, y, z) VALUES (17, 13, 32);
INSERT INTO Triangle (x, y, z) VALUES (9, 14, 22);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (10, 12, 21);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (17, 13, 32);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 14, 22);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (11, 13, 26);
INSERT INTO Triangle (x, y, z) VALUES (4, 14, 17);
INSERT INTO Triangle (x, y, z) VALUES (12, 15, 29);
INSERT INTO Triangle (x, y, z) VALUES (5, 16, 20);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (11, 13, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (4, 14, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 15, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 16, 20);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (12, 14, 25);
INSERT INTO Triangle (x, y, z) VALUES (6, 15, 23);
INSERT INTO Triangle (x, y, z) VALUES (15, 16, 30);
INSERT INTO Triangle (x, y, z) VALUES (9, 17, 28);
INSERT INTO Triangle (x, y, z) VALUES (3, 18, 20);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 14, 25);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 15, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 16, 30);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 17, 28);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 18, 20);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (13, 15, 30);
INSERT INTO Triangle (x, y, z) VALUES (8, 16, 23);
INSERT INTO Triangle (x, y, z) VALUES (3, 17, 22);
INSERT INTO Triangle (x, y, z) VALUES (13, 18, 30);
INSERT INTO Triangle (x, y, z) VALUES (8, 4, 14);
INSERT INTO Triangle (x, y, z) VALUES (3, 5, 7);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 15, 30);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 16, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 17, 22);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 18, 30);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 4, 14);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 5, 7);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (14, 16, 29);
INSERT INTO Triangle (x, y, z) VALUES (10, 17, 29);
INSERT INTO Triangle (x, y, z) VALUES (6, 18, 23);
INSERT INTO Triangle (x, y, z) VALUES (17, 4, 23);
INSERT INTO Triangle (x, y, z) VALUES (13, 5, 17);
INSERT INTO Triangle (x, y, z) VALUES (9, 6, 17);
INSERT INTO Triangle (x, y, z) VALUES (5, 7, 11);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (14, 16, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (10, 17, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 18, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (17, 4, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 5, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 6, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 7, 11);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (15, 17, 34);
INSERT INTO Triangle (x, y, z) VALUES (12, 18, 29);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 17, 34);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 18, 29);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (16, 18, 33);
INSERT INTO Triangle (x, y, z) VALUES (14, 4, 20);
INSERT INTO Triangle (x, y, z) VALUES (12, 5, 16);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (16, 18, 33);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (14, 4, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 5, 16);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (17, 4, 23);
INSERT INTO Triangle (x, y, z) VALUES (16, 5, 20);
INSERT INTO Triangle (x, y, z) VALUES (15, 6, 23);
INSERT INTO Triangle (x, y, z) VALUES (14, 7, 20);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (17, 4, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (16, 5, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 6, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (14, 7, 20);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (3, 5, 7);
INSERT INTO Triangle (x, y, z) VALUES (3, 6, 11);
INSERT INTO Triangle (x, y, z) VALUES (3, 7, 9);
INSERT INTO Triangle (x, y, z) VALUES (3, 8, 13);
INSERT INTO Triangle (x, y, z) VALUES (3, 9, 11);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 5, 7);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 6, 11);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 7, 9);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 8, 13);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 9, 11);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (4, 6, 12);
INSERT INTO Triangle (x, y, z) VALUES (5, 7, 11);
INSERT INTO Triangle (x, y, z) VALUES (6, 8, 16);
INSERT INTO Triangle (x, y, z) VALUES (7, 9, 15);
INSERT INTO Triangle (x, y, z) VALUES (8, 10, 20);
INSERT INTO Triangle (x, y, z) VALUES (9, 11, 19);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (4, 6, 12);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 7, 11);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 8, 16);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (7, 9, 15);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 10, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 11, 19);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (5, 7, 11);
INSERT INTO Triangle (x, y, z) VALUES (7, 8, 17);
INSERT INTO Triangle (x, y, z) VALUES (9, 9, 17);
INSERT INTO Triangle (x, y, z) VALUES (11, 10, 23);
INSERT INTO Triangle (x, y, z) VALUES (13, 11, 23);
INSERT INTO Triangle (x, y, z) VALUES (15, 12, 29);
INSERT INTO Triangle (x, y, z) VALUES (17, 13, 29);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 7, 11);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (7, 8, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 9, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (11, 10, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 11, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 12, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (17, 13, 29);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (6, 8, 16);
INSERT INTO Triangle (x, y, z) VALUES (9, 9, 17);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 8, 16);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 9, 17);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (7, 9, 15);
INSERT INTO Triangle (x, y, z) VALUES (11, 10, 23);
INSERT INTO Triangle (x, y, z) VALUES (15, 11, 25);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (7, 9, 15);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (11, 10, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 11, 25);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (8, 10, 20);
INSERT INTO Triangle (x, y, z) VALUES (13, 11, 23);
INSERT INTO Triangle (x, y, z) VALUES (3, 12, 17);
INSERT INTO Triangle (x, y, z) VALUES (8, 13, 20);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 10, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 11, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 12, 17);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 13, 20);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (9, 11, 19);
INSERT INTO Triangle (x, y, z) VALUES (15, 12, 29);
INSERT INTO Triangle (x, y, z) VALUES (6, 13, 18);
INSERT INTO Triangle (x, y, z) VALUES (12, 14, 28);
INSERT INTO Triangle (x, y, z) VALUES (3, 15, 17);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 11, 19);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 12, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 13, 18);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 14, 28);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 15, 17);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (10, 12, 24);
INSERT INTO Triangle (x, y, z) VALUES (17, 13, 29);
INSERT INTO Triangle (x, y, z) VALUES (9, 14, 25);
INSERT INTO Triangle (x, y, z) VALUES (16, 15, 30);
INSERT INTO Triangle (x, y, z) VALUES (8, 16, 26);
INSERT INTO Triangle (x, y, z) VALUES (15, 17, 31);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (10, 12, 24);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (17, 13, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (9, 14, 25);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (16, 15, 30);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 16, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (15, 17, 31);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (11, 13, 23);
INSERT INTO Triangle (x, y, z) VALUES (4, 14, 20);
INSERT INTO Triangle (x, y, z) VALUES (12, 15, 26);
INSERT INTO Triangle (x, y, z) VALUES (5, 16, 23);
INSERT INTO Triangle (x, y, z) VALUES (13, 17, 29);
INSERT INTO Triangle (x, y, z) VALUES (6, 18, 26);
INSERT INTO Triangle (x, y, z) VALUES (14, 4, 17);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (11, 13, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (4, 14, 20);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 15, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (5, 16, 23);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 17, 29);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 18, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (14, 4, 17);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (12, 14, 28);
INSERT INTO Triangle (x, y, z) VALUES (6, 15, 20);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (12, 14, 28);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (6, 15, 20);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Triangle (x, y, z) VALUES (13, 15, 27);
INSERT INTO Triangle (x, y, z) VALUES (8, 16, 26);
INSERT INTO Triangle (x, y, z) VALUES (3, 17, 19);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (13, 15, 27);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (8, 16, 26);
INSERT INTO [Triangle] ([x], [y], [z]) VALUES (3, 17, 19);
```
