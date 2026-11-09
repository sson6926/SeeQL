---
title: "Sắp xếp độc lập hai cột"
slug: "sap-xep-doc-lap-hai-cot"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Data`

| Column Name | Type |
| :--- | :--- |
| first_col | int |
| second_col | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng của bảng này chứa hai số nguyên `first_col` và `second_col`.

Viết một giải pháp SQL để sắp xếp độc lập hai cột theo quy tắc sau:
- Sắp xếp cột `first_col` theo **thứ tự tăng dần**.
- Sắp xếp cột `second_col` theo **thứ tự giảm dần**.
- Ghép hai cột lại với nhau theo vị trí hàng tương ứng (dòng thứ nhất của `first_col` đã sắp xếp đi kèm với dòng thứ nhất của `second_col` đã sắp xếp, v.v.).

Trả về bảng kết quả gồm hai cột `first_col` và `second_col`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Data`:

| first_col | second_col |
| :--- | :--- |
| 4 | 2 |
| 2 | 3 |
| 3 | 1 |
| 1 | 4 |

#### Kết quả đầu ra (Output):

| first_col | second_col |
| :--- | :--- |
| 1 | 4 |
| 2 | 3 |
| 3 | 2 |
| 4 | 1 |

#### Giải thích:

- Cột `first_col` được sắp xếp tăng dần: 1, 2, 3, 4.
- Cột `second_col` được sắp xếp giảm dần: 4, 3, 2, 1.
- Ghép theo từng dòng: (1, 4), (2, 3), (3, 2), (4, 1).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH C1 AS (
    SELECT first_col, ROW_NUMBER() OVER (ORDER BY first_col ASC) AS rn
    FROM Data
),
C2 AS (
    SELECT second_col, ROW_NUMBER() OVER (ORDER BY second_col DESC) AS rn
    FROM Data
)
SELECT c1.first_col, c2.second_col
FROM C1 c1
JOIN C2 c2 ON c1.rn = c2.rn;
```

```sql:solution:mssql
WITH C1 AS (
    SELECT [first_col], ROW_NUMBER() OVER (ORDER BY [first_col] ASC) AS rn
    FROM [Data]
),
C2 AS (
    SELECT [second_col], ROW_NUMBER() OVER (ORDER BY [second_col] DESC) AS rn
    FROM [Data]
)
SELECT c1.[first_col], c2.[second_col]
FROM C1 c1
JOIN C2 c2 ON c1.rn = c2.rn;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Data (
    first_col INT,
    second_col INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Data')
CREATE TABLE [Data] (
    [first_col] INT,
    [second_col] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Data (first_col, second_col) VALUES (4, 2);
INSERT INTO Data (first_col, second_col) VALUES (2, 3);
INSERT INTO Data (first_col, second_col) VALUES (3, 1);
INSERT INTO Data (first_col, second_col) VALUES (1, 4);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (4, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 4);
```

```testcase:002-sample:sample:mysql
INSERT INTO Data (first_col, second_col) VALUES (1, 10);
INSERT INTO Data (first_col, second_col) VALUES (2, 20);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 10);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 20);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (10, 20);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (10, 20);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (5, 1);
INSERT INTO Data (first_col, second_col) VALUES (5, 2);
INSERT INTO Data (first_col, second_col) VALUES (5, 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (1, 9);
INSERT INTO Data (first_col, second_col) VALUES (2, 9);
INSERT INTO Data (first_col, second_col) VALUES (3, 9);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 9);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 9);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 9);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (7, 7);
INSERT INTO Data (first_col, second_col) VALUES (7, 7);
INSERT INTO Data (first_col, second_col) VALUES (7, 7);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 7);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 7);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 7);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (1, 3);
INSERT INTO Data (first_col, second_col) VALUES (2, 2);
INSERT INTO Data (first_col, second_col) VALUES (3, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (-5, -10);
INSERT INTO Data (first_col, second_col) VALUES (-1, -2);
INSERT INTO Data (first_col, second_col) VALUES (0, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (-5, -10);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (-1, -2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (0, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (1000000, 500000);
INSERT INTO Data (first_col, second_col) VALUES (2000000, 300000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1000000, 500000);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2000000, 300000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (2, 1);
INSERT INTO Data (first_col, second_col) VALUES (1, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (10, 50);
INSERT INTO Data (first_col, second_col) VALUES (20, 40);
INSERT INTO Data (first_col, second_col) VALUES (30, 30);
INSERT INTO Data (first_col, second_col) VALUES (40, 20);
INSERT INTO Data (first_col, second_col) VALUES (50, 10);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (10, 50);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (20, 40);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (30, 30);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (40, 20);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (50, 10);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (1, 2);
INSERT INTO Data (first_col, second_col) VALUES (2, 1);
INSERT INTO Data (first_col, second_col) VALUES (1, 2);
INSERT INTO Data (first_col, second_col) VALUES (2, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (9, 3);
INSERT INTO Data (first_col, second_col) VALUES (2, 8);
INSERT INTO Data (first_col, second_col) VALUES (7, 1);
INSERT INTO Data (first_col, second_col) VALUES (4, 6);
INSERT INTO Data (first_col, second_col) VALUES (1, 9);
INSERT INTO Data (first_col, second_col) VALUES (5, 4);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (9, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 8);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (4, 6);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 9);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 4);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (0, 1);
INSERT INTO Data (first_col, second_col) VALUES (-1, 0);
INSERT INTO Data (first_col, second_col) VALUES (1, -1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (0, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (-1, 0);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, -1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (1, 2);
INSERT INTO Data (first_col, second_col) VALUES (1, 2);
INSERT INTO Data (first_col, second_col) VALUES (2, 1);
INSERT INTO Data (first_col, second_col) VALUES (2, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (2, 17);
INSERT INTO Data (first_col, second_col) VALUES (3, 13);
INSERT INTO Data (first_col, second_col) VALUES (5, 11);
INSERT INTO Data (first_col, second_col) VALUES (7, 7);
INSERT INTO Data (first_col, second_col) VALUES (11, 5);
INSERT INTO Data (first_col, second_col) VALUES (13, 3);
INSERT INTO Data (first_col, second_col) VALUES (17, 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 17);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 13);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 11);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 7);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (11, 5);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (13, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (17, 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (-1000, 1000);
INSERT INTO Data (first_col, second_col) VALUES (-500, 500);
INSERT INTO Data (first_col, second_col) VALUES (0, 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (-1000, 1000);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (-500, 500);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (0, 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (8, 8);
INSERT INTO Data (first_col, second_col) VALUES (7, 7);
INSERT INTO Data (first_col, second_col) VALUES (6, 6);
INSERT INTO Data (first_col, second_col) VALUES (5, 5);
INSERT INTO Data (first_col, second_col) VALUES (4, 4);
INSERT INTO Data (first_col, second_col) VALUES (3, 3);
INSERT INTO Data (first_col, second_col) VALUES (2, 2);
INSERT INTO Data (first_col, second_col) VALUES (1, 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (8, 8);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 7);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (6, 6);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 5);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (4, 4);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (1, 1);
INSERT INTO Data (first_col, second_col) VALUES (2, 2);
INSERT INTO Data (first_col, second_col) VALUES (3, 3);
INSERT INTO Data (first_col, second_col) VALUES (4, 4);
INSERT INTO Data (first_col, second_col) VALUES (5, 5);
INSERT INTO Data (first_col, second_col) VALUES (6, 6);
INSERT INTO Data (first_col, second_col) VALUES (7, 7);
INSERT INTO Data (first_col, second_col) VALUES (8, 8);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 1);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (2, 2);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (4, 4);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 5);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (6, 6);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 7);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (8, 8);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (10, 10);
INSERT INTO Data (first_col, second_col) VALUES (20, 20);
INSERT INTO Data (first_col, second_col) VALUES (10, 10);
INSERT INTO Data (first_col, second_col) VALUES (20, 20);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (10, 10);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (20, 20);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (10, 10);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (20, 20);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (5, 15);
INSERT INTO Data (first_col, second_col) VALUES (10, 25);
INSERT INTO Data (first_col, second_col) VALUES (1, 30);
INSERT INTO Data (first_col, second_col) VALUES (8, 12);
INSERT INTO Data (first_col, second_col) VALUES (3, 18);
INSERT INTO Data (first_col, second_col) VALUES (7, 22);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (5, 15);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (10, 25);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (1, 30);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (8, 12);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (3, 18);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (7, 22);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (100, 200);
INSERT INTO Data (first_col, second_col) VALUES (100, 300);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (100, 200);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (100, 300);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (200, 100);
INSERT INTO Data (first_col, second_col) VALUES (300, 100);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (200, 100);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (300, 100);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Data (first_col, second_col) VALUES (15, 82);
INSERT INTO Data (first_col, second_col) VALUES (42, 19);
INSERT INTO Data (first_col, second_col) VALUES (8, 55);
INSERT INTO Data (first_col, second_col) VALUES (99, 3);
INSERT INTO Data (first_col, second_col) VALUES (23, 71);
INSERT INTO Data (first_col, second_col) VALUES (4, 44);
INSERT INTO Data (first_col, second_col) VALUES (67, 90);
INSERT INTO Data (first_col, second_col) VALUES (31, 12);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Data] ([first_col], [second_col]) VALUES (15, 82);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (42, 19);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (8, 55);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (99, 3);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (23, 71);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (4, 44);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (67, 90);
INSERT INTO [Data] ([first_col], [second_col]) VALUES (31, 12);
```
