---
title: "Tìm trung vị dựa trên tần suất xuất hiện"
slug: "tim-trung-vi-dua-tren-tan-suat-xuat-hien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Numbers`

| Column Name | Type |
| :--- | :--- |
| num | int |
| frequency | int |

`num` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này ghi lại tần suất xuất hiện (`frequency`) của một số nguyên `num` trong một tập hợp dữ liệu.

Viết câu lệnh SQL để tìm giá trị trung vị (**median**) của tập hợp tất cả các số và làm tròn kết quả đến **một chữ số thập phân**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Numbers`:

| num | frequency |
| :--- | :--- |
| 0 | 7 |
| 1 | 1 |
| 2 | 3 |
| 3 | 1 |

#### Kết quả đầu ra (Output):

| median |
| :--- |
| 0.0 |

#### Giải thích:

Nếu giải nén tập dữ liệu theo tần suất xuất hiện, ta có:
`[0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2, 3]`
Tổng cộng có 12 phần tử (số chẵn).
Hai phần tử nằm ở giữa là phần tử thứ 6 và thứ 7 (tính từ 1), cả hai đều có giá trị là 0.
Trung vị là: `(0 + 0) / 2 = 0.0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH CumFreq AS (
    SELECT num, frequency,
           SUM(frequency) OVER (ORDER BY num ASC) AS rk_asc,
           SUM(frequency) OVER (ORDER BY num DESC) AS rk_desc,
           SUM(frequency) OVER () AS total
    FROM Numbers
)
SELECT ROUND(AVG(num), 1) AS median
FROM CumFreq
WHERE rk_asc >= total / 2.0 AND rk_desc >= total / 2.0;
```

```sql:solution:mssql
WITH CumFreq AS (
    SELECT [num], [frequency],
           SUM([frequency]) OVER (ORDER BY [num] ASC) AS [rk_asc],
           SUM([frequency]) OVER (ORDER BY [num] DESC) AS [rk_desc],
           SUM([frequency]) OVER () AS [total]
    FROM [Numbers]
)
SELECT CAST(ROUND(AVG(1.0 * [num]), 1) AS DECIMAL(3, 1)) AS [median]
FROM CumFreq
WHERE [rk_asc] >= [total] / 2.0 AND [rk_desc] >= [total] / 2.0;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Numbers (num INT, frequency INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Numbers')
CREATE TABLE [Numbers] (
    [num] INT,
    [frequency] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Numbers (num, frequency) VALUES (0, 7);
INSERT INTO Numbers (num, frequency) VALUES (1, 1);
INSERT INTO Numbers (num, frequency) VALUES (2, 3);
INSERT INTO Numbers (num, frequency) VALUES (3, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (0, 7);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (1, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (2, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (3, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Numbers (num, frequency) VALUES (5, 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (5, 10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Numbers (num, frequency) VALUES (1, 5);
INSERT INTO Numbers (num, frequency) VALUES (2, 5);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (1, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (2, 5);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (10, 2);
INSERT INTO Numbers (num, frequency) VALUES (20, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (10, 2);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (20, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (1, 1);
INSERT INTO Numbers (num, frequency) VALUES (2, 1);
INSERT INTO Numbers (num, frequency) VALUES (3, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (1, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (2, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (3, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (100, 1000);
INSERT INTO Numbers (num, frequency) VALUES (200, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (100, 1000);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (200, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (1, 10);
INSERT INTO Numbers (num, frequency) VALUES (2, 10);
INSERT INTO Numbers (num, frequency) VALUES (3, 10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (1, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (2, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (3, 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-5, 2);
INSERT INTO Numbers (num, frequency) VALUES (0, 3);
INSERT INTO Numbers (num, frequency) VALUES (5, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-5, 2);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (0, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (5, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (1, 1);
INSERT INTO Numbers (num, frequency) VALUES (2, 2);
INSERT INTO Numbers (num, frequency) VALUES (3, 3);
INSERT INTO Numbers (num, frequency) VALUES (4, 4);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (1, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (2, 2);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (3, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (4, 4);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-14, 5);
INSERT INTO Numbers (num, frequency) VALUES (-10, 2);
INSERT INTO Numbers (num, frequency) VALUES (23, 7);
INSERT INTO Numbers (num, frequency) VALUES (31, 9);
INSERT INTO Numbers (num, frequency) VALUES (40, 7);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-14, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-10, 2);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (23, 7);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (31, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (40, 7);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-3, 11);
INSERT INTO Numbers (num, frequency) VALUES (5, 10);
INSERT INTO Numbers (num, frequency) VALUES (30, 4);
INSERT INTO Numbers (num, frequency) VALUES (41, 9);
INSERT INTO Numbers (num, frequency) VALUES (42, 10);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-3, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (5, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (30, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (41, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (42, 10);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-13, 6);
INSERT INTO Numbers (num, frequency) VALUES (-11, 6);
INSERT INTO Numbers (num, frequency) VALUES (-9, 4);
INSERT INTO Numbers (num, frequency) VALUES (6, 6);
INSERT INTO Numbers (num, frequency) VALUES (7, 6);
INSERT INTO Numbers (num, frequency) VALUES (11, 10);
INSERT INTO Numbers (num, frequency) VALUES (14, 11);
INSERT INTO Numbers (num, frequency) VALUES (21, 1);
INSERT INTO Numbers (num, frequency) VALUES (22, 13);
INSERT INTO Numbers (num, frequency) VALUES (35, 5);
INSERT INTO Numbers (num, frequency) VALUES (49, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-13, 6);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-11, 6);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-9, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (6, 6);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (7, 6);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (11, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (14, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (21, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (22, 13);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (35, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (49, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-15, 13);
INSERT INTO Numbers (num, frequency) VALUES (-11, 12);
INSERT INTO Numbers (num, frequency) VALUES (-2, 14);
INSERT INTO Numbers (num, frequency) VALUES (5, 2);
INSERT INTO Numbers (num, frequency) VALUES (9, 2);
INSERT INTO Numbers (num, frequency) VALUES (27, 12);
INSERT INTO Numbers (num, frequency) VALUES (36, 1);
INSERT INTO Numbers (num, frequency) VALUES (49, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-15, 13);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-11, 12);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-2, 14);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (5, 2);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (9, 2);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (27, 12);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (36, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (49, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-19, 9);
INSERT INTO Numbers (num, frequency) VALUES (-7, 4);
INSERT INTO Numbers (num, frequency) VALUES (-6, 4);
INSERT INTO Numbers (num, frequency) VALUES (-2, 9);
INSERT INTO Numbers (num, frequency) VALUES (1, 9);
INSERT INTO Numbers (num, frequency) VALUES (10, 13);
INSERT INTO Numbers (num, frequency) VALUES (16, 5);
INSERT INTO Numbers (num, frequency) VALUES (19, 9);
INSERT INTO Numbers (num, frequency) VALUES (23, 8);
INSERT INTO Numbers (num, frequency) VALUES (27, 10);
INSERT INTO Numbers (num, frequency) VALUES (37, 12);
INSERT INTO Numbers (num, frequency) VALUES (47, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-19, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-7, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-6, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-2, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (1, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (10, 13);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (16, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (19, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (23, 8);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (27, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (37, 12);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (47, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-15, 5);
INSERT INTO Numbers (num, frequency) VALUES (28, 3);
INSERT INTO Numbers (num, frequency) VALUES (47, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-15, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (28, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (47, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-19, 11);
INSERT INTO Numbers (num, frequency) VALUES (-14, 5);
INSERT INTO Numbers (num, frequency) VALUES (-12, 11);
INSERT INTO Numbers (num, frequency) VALUES (5, 14);
INSERT INTO Numbers (num, frequency) VALUES (14, 15);
INSERT INTO Numbers (num, frequency) VALUES (29, 11);
INSERT INTO Numbers (num, frequency) VALUES (39, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-19, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-14, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-12, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (5, 14);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (14, 15);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (29, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (39, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-18, 7);
INSERT INTO Numbers (num, frequency) VALUES (9, 9);
INSERT INTO Numbers (num, frequency) VALUES (17, 12);
INSERT INTO Numbers (num, frequency) VALUES (29, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-18, 7);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (9, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (17, 12);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (29, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-9, 15);
INSERT INTO Numbers (num, frequency) VALUES (3, 12);
INSERT INTO Numbers (num, frequency) VALUES (5, 1);
INSERT INTO Numbers (num, frequency) VALUES (15, 1);
INSERT INTO Numbers (num, frequency) VALUES (38, 4);
INSERT INTO Numbers (num, frequency) VALUES (42, 15);
INSERT INTO Numbers (num, frequency) VALUES (44, 9);
INSERT INTO Numbers (num, frequency) VALUES (48, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-9, 15);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (3, 12);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (5, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (15, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (38, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (42, 15);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (44, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (48, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-18, 5);
INSERT INTO Numbers (num, frequency) VALUES (0, 4);
INSERT INTO Numbers (num, frequency) VALUES (20, 9);
INSERT INTO Numbers (num, frequency) VALUES (24, 5);
INSERT INTO Numbers (num, frequency) VALUES (25, 13);
INSERT INTO Numbers (num, frequency) VALUES (30, 1);
INSERT INTO Numbers (num, frequency) VALUES (42, 11);
INSERT INTO Numbers (num, frequency) VALUES (44, 5);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-18, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (0, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (20, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (24, 5);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (25, 13);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (30, 1);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (42, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (44, 5);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-17, 7);
INSERT INTO Numbers (num, frequency) VALUES (-15, 9);
INSERT INTO Numbers (num, frequency) VALUES (-3, 11);
INSERT INTO Numbers (num, frequency) VALUES (-1, 10);
INSERT INTO Numbers (num, frequency) VALUES (8, 14);
INSERT INTO Numbers (num, frequency) VALUES (15, 11);
INSERT INTO Numbers (num, frequency) VALUES (23, 11);
INSERT INTO Numbers (num, frequency) VALUES (26, 4);
INSERT INTO Numbers (num, frequency) VALUES (30, 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-17, 7);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-15, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-3, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-1, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (8, 14);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (15, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (23, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (26, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (30, 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-4, 4);
INSERT INTO Numbers (num, frequency) VALUES (-1, 11);
INSERT INTO Numbers (num, frequency) VALUES (19, 3);
INSERT INTO Numbers (num, frequency) VALUES (22, 10);
INSERT INTO Numbers (num, frequency) VALUES (34, 9);
INSERT INTO Numbers (num, frequency) VALUES (37, 11);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-4, 4);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-1, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (19, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (22, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (34, 9);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (37, 11);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-3, 11);
INSERT INTO Numbers (num, frequency) VALUES (-2, 15);
INSERT INTO Numbers (num, frequency) VALUES (19, 10);
INSERT INTO Numbers (num, frequency) VALUES (35, 15);
INSERT INTO Numbers (num, frequency) VALUES (47, 3);
INSERT INTO Numbers (num, frequency) VALUES (49, 6);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-3, 11);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-2, 15);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (19, 10);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (35, 15);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (47, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (49, 6);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (-5, 14);
INSERT INTO Numbers (num, frequency) VALUES (3, 15);
INSERT INTO Numbers (num, frequency) VALUES (20, 3);
INSERT INTO Numbers (num, frequency) VALUES (48, 12);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (-5, 14);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (3, 15);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (20, 3);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (48, 12);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Numbers (num, frequency) VALUES (18, 8);
INSERT INTO Numbers (num, frequency) VALUES (20, 12);
INSERT INTO Numbers (num, frequency) VALUES (32, 15);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Numbers] ([num], [frequency]) VALUES (18, 8);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (20, 12);
INSERT INTO [Numbers] ([num], [frequency]) VALUES (32, 15);
```
