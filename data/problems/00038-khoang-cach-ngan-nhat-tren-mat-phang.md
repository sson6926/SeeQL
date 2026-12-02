---
title: "Khoảng cách ngắn nhất trên mặt phẳng"
slug: "khoang-cach-ngan-nhat-tren-mat-phang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CROSS JOIN", "MATH"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Point2D`

| Column Name | Type |
| :--- | :--- |
| x | int |
| y | int |

`(x, y)` là khóa chính (sự kết hợp giữa các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa tọa độ một điểm trên mặt phẳng tọa độ hai chiều X-Y.

Khoảng cách giữa hai điểm `p1(x1, y1)` và `p2(x2, y2)` được tính theo công thức:  
$\sqrt{(x2 - x1)^2 + (y2 - y1)^2}$.

Viết truy vấn SQL để tìm khoảng cách ngắn nhất giữa hai điểm phân biệt bất kỳ trong bảng `Point2D`.  
Làm tròn kết quả đến **hai chữ số thập phân** và đặt tên cột là `shortest`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Point2D`:

| x | y |
| :--- | :--- |
| -1 | -1 |
| 0 | 0 |
| -1 | -2 |

#### Kết quả đầu ra (Output):

| shortest |
| :--- |
| 1.00 |

#### Giải thích:

Khoảng cách ngắn nhất là 1.00 giữa hai điểm (-1, -1) và (-1, -2).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT ROUND(MIN(SQRT(POW(p1.x - p2.x, 2) + POW(p1.y - p2.y, 2))), 2) AS shortest
FROM Point2D p1
JOIN Point2D p2 ON p1.x != p2.x OR p1.y != p2.y;
```

```sql:solution:mssql
SELECT CAST(ROUND(MIN(SQRT(POWER(p1.[x] - p2.[x], 2) + POWER(p1.[y] - p2.[y], 2))), 2) AS NUMERIC(10, 2)) AS [shortest]
FROM [Point2D] p1
JOIN [Point2D] p2 ON p1.[x] != p2.[x] OR p1.[y] != p2.[y];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Point2D (
    x INT,
    y INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Point2D')
CREATE TABLE [Point2D] (
    [x] INT,
    [y] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Point2D (x, y) VALUES (-1, -1);
INSERT INTO Point2D (x, y) VALUES (0, 0);
INSERT INTO Point2D (x, y) VALUES (-1, -2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, -1);
INSERT INTO [Point2D] ([x], [y]) VALUES (0, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, -2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Point2D (x, y) VALUES (0, 0);
INSERT INTO Point2D (x, y) VALUES (3, 4);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (0, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (3, 4);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-4, -9);
INSERT INTO Point2D (x, y) VALUES (-1, -4);
INSERT INTO Point2D (x, y) VALUES (2, 1);
INSERT INTO Point2D (x, y) VALUES (5, 6);
INSERT INTO Point2D (x, y) VALUES (8, -9);
INSERT INTO Point2D (x, y) VALUES (-9, -4);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, -9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, -4);
INSERT INTO [Point2D] ([x], [y]) VALUES (2, 1);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, 6);
INSERT INTO [Point2D] ([x], [y]) VALUES (8, -9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-9, -4);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-2, -2);
INSERT INTO Point2D (x, y) VALUES (1, 3);
INSERT INTO Point2D (x, y) VALUES (4, 8);
INSERT INTO Point2D (x, y) VALUES (7, -7);
INSERT INTO Point2D (x, y) VALUES (-10, -2);
INSERT INTO Point2D (x, y) VALUES (-7, 3);
INSERT INTO Point2D (x, y) VALUES (-4, 8);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, -2);
INSERT INTO [Point2D] ([x], [y]) VALUES (1, 3);
INSERT INTO [Point2D] ([x], [y]) VALUES (4, 8);
INSERT INTO [Point2D] ([x], [y]) VALUES (7, -7);
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, -2);
INSERT INTO [Point2D] ([x], [y]) VALUES (-7, 3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, 8);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (0, 5);
INSERT INTO Point2D (x, y) VALUES (3, -10);
INSERT INTO Point2D (x, y) VALUES (6, -5);
INSERT INTO Point2D (x, y) VALUES (9, 0);
INSERT INTO Point2D (x, y) VALUES (-8, 5);
INSERT INTO Point2D (x, y) VALUES (-5, -10);
INSERT INTO Point2D (x, y) VALUES (-2, -5);
INSERT INTO Point2D (x, y) VALUES (1, 0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (0, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (3, -10);
INSERT INTO [Point2D] ([x], [y]) VALUES (6, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (9, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (-5, -10);
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (1, 0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (2, -8);
INSERT INTO Point2D (x, y) VALUES (5, -3);
INSERT INTO Point2D (x, y) VALUES (8, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (2, -8);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, -3);
INSERT INTO [Point2D] ([x], [y]) VALUES (8, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (4, -1);
INSERT INTO Point2D (x, y) VALUES (7, 4);
INSERT INTO Point2D (x, y) VALUES (-10, 9);
INSERT INTO Point2D (x, y) VALUES (-7, -6);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (4, -1);
INSERT INTO [Point2D] ([x], [y]) VALUES (7, 4);
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, 9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-7, -6);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (6, 6);
INSERT INTO Point2D (x, y) VALUES (9, -9);
INSERT INTO Point2D (x, y) VALUES (-8, -4);
INSERT INTO Point2D (x, y) VALUES (-5, 1);
INSERT INTO Point2D (x, y) VALUES (-2, 6);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (6, 6);
INSERT INTO [Point2D] ([x], [y]) VALUES (9, -9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, -4);
INSERT INTO [Point2D] ([x], [y]) VALUES (-5, 1);
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, 6);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (8, -7);
INSERT INTO Point2D (x, y) VALUES (-9, -2);
INSERT INTO Point2D (x, y) VALUES (-6, 3);
INSERT INTO Point2D (x, y) VALUES (-3, 8);
INSERT INTO Point2D (x, y) VALUES (0, -7);
INSERT INTO Point2D (x, y) VALUES (3, -2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (8, -7);
INSERT INTO [Point2D] ([x], [y]) VALUES (-9, -2);
INSERT INTO [Point2D] ([x], [y]) VALUES (-6, 3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-3, 8);
INSERT INTO [Point2D] ([x], [y]) VALUES (0, -7);
INSERT INTO [Point2D] ([x], [y]) VALUES (3, -2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-10, 0);
INSERT INTO Point2D (x, y) VALUES (-7, 5);
INSERT INTO Point2D (x, y) VALUES (-4, -10);
INSERT INTO Point2D (x, y) VALUES (-1, -5);
INSERT INTO Point2D (x, y) VALUES (2, 0);
INSERT INTO Point2D (x, y) VALUES (5, 5);
INSERT INTO Point2D (x, y) VALUES (8, -10);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (-7, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, -10);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (2, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (8, -10);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-8, 7);
INSERT INTO Point2D (x, y) VALUES (-5, -8);
INSERT INTO Point2D (x, y) VALUES (-2, -3);
INSERT INTO Point2D (x, y) VALUES (1, 2);
INSERT INTO Point2D (x, y) VALUES (4, 7);
INSERT INTO Point2D (x, y) VALUES (7, -8);
INSERT INTO Point2D (x, y) VALUES (-10, -3);
INSERT INTO Point2D (x, y) VALUES (-7, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, 7);
INSERT INTO [Point2D] ([x], [y]) VALUES (-5, -8);
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, -3);
INSERT INTO [Point2D] ([x], [y]) VALUES (1, 2);
INSERT INTO [Point2D] ([x], [y]) VALUES (4, 7);
INSERT INTO [Point2D] ([x], [y]) VALUES (7, -8);
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, -3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-7, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-6, -6);
INSERT INTO Point2D (x, y) VALUES (-3, -1);
INSERT INTO Point2D (x, y) VALUES (0, 4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-6, -6);
INSERT INTO [Point2D] ([x], [y]) VALUES (-3, -1);
INSERT INTO [Point2D] ([x], [y]) VALUES (0, 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-4, 1);
INSERT INTO Point2D (x, y) VALUES (-1, 6);
INSERT INTO Point2D (x, y) VALUES (2, -9);
INSERT INTO Point2D (x, y) VALUES (5, -4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, 1);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, 6);
INSERT INTO [Point2D] ([x], [y]) VALUES (2, -9);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, -4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-2, 8);
INSERT INTO Point2D (x, y) VALUES (1, -7);
INSERT INTO Point2D (x, y) VALUES (4, -2);
INSERT INTO Point2D (x, y) VALUES (7, 3);
INSERT INTO Point2D (x, y) VALUES (-10, 8);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, 8);
INSERT INTO [Point2D] ([x], [y]) VALUES (1, -7);
INSERT INTO [Point2D] ([x], [y]) VALUES (4, -2);
INSERT INTO [Point2D] ([x], [y]) VALUES (7, 3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, 8);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (0, -5);
INSERT INTO Point2D (x, y) VALUES (3, 0);
INSERT INTO Point2D (x, y) VALUES (6, 5);
INSERT INTO Point2D (x, y) VALUES (9, -10);
INSERT INTO Point2D (x, y) VALUES (-8, -5);
INSERT INTO Point2D (x, y) VALUES (-5, 0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (0, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (3, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (6, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (9, -10);
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (-5, 0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (2, 2);
INSERT INTO Point2D (x, y) VALUES (5, 7);
INSERT INTO Point2D (x, y) VALUES (8, -8);
INSERT INTO Point2D (x, y) VALUES (-9, -3);
INSERT INTO Point2D (x, y) VALUES (-6, 2);
INSERT INTO Point2D (x, y) VALUES (-3, 7);
INSERT INTO Point2D (x, y) VALUES (0, -8);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (2, 2);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, 7);
INSERT INTO [Point2D] ([x], [y]) VALUES (8, -8);
INSERT INTO [Point2D] ([x], [y]) VALUES (-9, -3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-6, 2);
INSERT INTO [Point2D] ([x], [y]) VALUES (-3, 7);
INSERT INTO [Point2D] ([x], [y]) VALUES (0, -8);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (4, 9);
INSERT INTO Point2D (x, y) VALUES (7, -6);
INSERT INTO Point2D (x, y) VALUES (-10, -1);
INSERT INTO Point2D (x, y) VALUES (-7, 4);
INSERT INTO Point2D (x, y) VALUES (-4, 9);
INSERT INTO Point2D (x, y) VALUES (-1, -6);
INSERT INTO Point2D (x, y) VALUES (2, -1);
INSERT INTO Point2D (x, y) VALUES (5, 4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (4, 9);
INSERT INTO [Point2D] ([x], [y]) VALUES (7, -6);
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, -1);
INSERT INTO [Point2D] ([x], [y]) VALUES (-7, 4);
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, 9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, -6);
INSERT INTO [Point2D] ([x], [y]) VALUES (2, -1);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (6, -4);
INSERT INTO Point2D (x, y) VALUES (9, 1);
INSERT INTO Point2D (x, y) VALUES (-8, 6);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (6, -4);
INSERT INTO [Point2D] ([x], [y]) VALUES (9, 1);
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, 6);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (8, 3);
INSERT INTO Point2D (x, y) VALUES (-9, 8);
INSERT INTO Point2D (x, y) VALUES (-6, -7);
INSERT INTO Point2D (x, y) VALUES (-3, -2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (8, 3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-9, 8);
INSERT INTO [Point2D] ([x], [y]) VALUES (-6, -7);
INSERT INTO [Point2D] ([x], [y]) VALUES (-3, -2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-10, -10);
INSERT INTO Point2D (x, y) VALUES (-7, -5);
INSERT INTO Point2D (x, y) VALUES (-4, 0);
INSERT INTO Point2D (x, y) VALUES (-1, 5);
INSERT INTO Point2D (x, y) VALUES (2, -10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-10, -10);
INSERT INTO [Point2D] ([x], [y]) VALUES (-7, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, 0);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (2, -10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-8, -3);
INSERT INTO Point2D (x, y) VALUES (-5, 2);
INSERT INTO Point2D (x, y) VALUES (-2, 7);
INSERT INTO Point2D (x, y) VALUES (1, -8);
INSERT INTO Point2D (x, y) VALUES (4, -3);
INSERT INTO Point2D (x, y) VALUES (7, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, -3);
INSERT INTO [Point2D] ([x], [y]) VALUES (-5, 2);
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, 7);
INSERT INTO [Point2D] ([x], [y]) VALUES (1, -8);
INSERT INTO [Point2D] ([x], [y]) VALUES (4, -3);
INSERT INTO [Point2D] ([x], [y]) VALUES (7, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-6, 4);
INSERT INTO Point2D (x, y) VALUES (-3, 9);
INSERT INTO Point2D (x, y) VALUES (0, -6);
INSERT INTO Point2D (x, y) VALUES (3, -1);
INSERT INTO Point2D (x, y) VALUES (6, 4);
INSERT INTO Point2D (x, y) VALUES (9, 9);
INSERT INTO Point2D (x, y) VALUES (-8, -6);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-6, 4);
INSERT INTO [Point2D] ([x], [y]) VALUES (-3, 9);
INSERT INTO [Point2D] ([x], [y]) VALUES (0, -6);
INSERT INTO [Point2D] ([x], [y]) VALUES (3, -1);
INSERT INTO [Point2D] ([x], [y]) VALUES (6, 4);
INSERT INTO [Point2D] ([x], [y]) VALUES (9, 9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-8, -6);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-4, -9);
INSERT INTO Point2D (x, y) VALUES (-1, -4);
INSERT INTO Point2D (x, y) VALUES (2, 1);
INSERT INTO Point2D (x, y) VALUES (5, 6);
INSERT INTO Point2D (x, y) VALUES (8, -9);
INSERT INTO Point2D (x, y) VALUES (-9, -4);
INSERT INTO Point2D (x, y) VALUES (-6, 1);
INSERT INTO Point2D (x, y) VALUES (-3, 6);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-4, -9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-1, -4);
INSERT INTO [Point2D] ([x], [y]) VALUES (2, 1);
INSERT INTO [Point2D] ([x], [y]) VALUES (5, 6);
INSERT INTO [Point2D] ([x], [y]) VALUES (8, -9);
INSERT INTO [Point2D] ([x], [y]) VALUES (-9, -4);
INSERT INTO [Point2D] ([x], [y]) VALUES (-6, 1);
INSERT INTO [Point2D] ([x], [y]) VALUES (-3, 6);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (-2, -2);
INSERT INTO Point2D (x, y) VALUES (1, 3);
INSERT INTO Point2D (x, y) VALUES (4, 8);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (-2, -2);
INSERT INTO [Point2D] ([x], [y]) VALUES (1, 3);
INSERT INTO [Point2D] ([x], [y]) VALUES (4, 8);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Point2D (x, y) VALUES (0, 5);
INSERT INTO Point2D (x, y) VALUES (3, -10);
INSERT INTO Point2D (x, y) VALUES (6, -5);
INSERT INTO Point2D (x, y) VALUES (9, 0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Point2D] ([x], [y]) VALUES (0, 5);
INSERT INTO [Point2D] ([x], [y]) VALUES (3, -10);
INSERT INTO [Point2D] ([x], [y]) VALUES (6, -5);
INSERT INTO [Point2D] ([x], [y]) VALUES (9, 0);
```
