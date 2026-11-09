---
title: "Các cặp tọa độ đối xứng"
slug: "cac-cap-toa-do-doi-xung"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Coordinates`

| Column Name | Type |
| :--- | :--- |
| X | int |
| Y | int |

Bảng này chứa hai tọa độ `X` và `Y`, cả hai đều là số nguyên. Bảng có thể chứa các giá trị trùng lặp.

Hai tọa độ `(X1, Y1)` và `(X2, Y2)` được gọi là **đối xứng** nếu `X1 = Y2` và `X2 = Y1` (thuộc hai dòng khác nhau trong bảng).

Viết một giải pháp SQL để xuất ra các tọa độ **duy nhất** (không trùng lặp) trong số tất cả các tọa độ đối xứng thỏa mãn điều kiện `X <= Y`.

Trả về bảng kết quả gồm hai cột `x` và `y`, được sắp xếp theo `x` tăng dần, sau đó theo `y` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Coordinates`:

| X | Y |
| :--- | :--- |
| 20 | 20 |
| 20 | 20 |
| 20 | 21 |
| 23 | 22 |
| 22 | 23 |
| 21 | 20 |

#### Kết quả đầu ra (Output):

| x | y |
| :--- | :--- |
| 20 | 20 |
| 20 | 21 |
| 22 | 23 |

#### Giải thích:

- Cặp (20, 20) và (20, 20) xuất hiện ở 2 dòng khác nhau, thỏa mãn điều kiện đối xứng (`X1 = Y2` và `X2 = Y1`), và thỏa mãn `X <= Y` (20 <= 20).
- Cặp (20, 21) và (21, 20) là đối xứng của nhau. Chỉ hiển thị (20, 21) vì 20 <= 21.
- Cặp (23, 22) và (22, 23) là đối xứng của nhau. Chỉ hiển thị (22, 23) vì 22 <= 23.
- Kết quả được sắp xếp tăng dần theo `x` rồi đến `y`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH P AS (
    SELECT
        ROW_NUMBER() OVER (ORDER BY X, Y) AS id,
        X,
        Y
    FROM Coordinates
)
SELECT DISTINCT
    p1.X AS x,
    p1.Y AS y
FROM P p1
JOIN P p2
    ON p1.X = p2.Y
    AND p1.Y = p2.X
    AND p1.id <> p2.id
    AND p1.X <= p1.Y
ORDER BY x ASC, y ASC;
```

```sql:solution:mssql
WITH P AS (
    SELECT
        ROW_NUMBER() OVER (ORDER BY [X], [Y]) AS id,
        [X],
        [Y]
    FROM [Coordinates]
)
SELECT DISTINCT
    p1.[X] AS x,
    p1.[Y] AS y
FROM P p1
JOIN P p2
    ON p1.[X] = p2.[Y]
    AND p1.[Y] = p2.[X]
    AND p1.id <> p2.id
    AND p1.[X] <= p1.[Y]
ORDER BY x ASC, y ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Coordinates (
    X INT,
    Y INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Coordinates')
CREATE TABLE [Coordinates] (
    [X] INT,
    [Y] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Coordinates (X, Y) VALUES (20, 20);
INSERT INTO Coordinates (X, Y) VALUES (20, 20);
INSERT INTO Coordinates (X, Y) VALUES (20, 21);
INSERT INTO Coordinates (X, Y) VALUES (23, 22);
INSERT INTO Coordinates (X, Y) VALUES (22, 23);
INSERT INTO Coordinates (X, Y) VALUES (21, 20);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (20, 20);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (20, 20);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (20, 21);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (23, 22);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (22, 23);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (21, 20);
```

```testcase:002-sample:sample:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 1);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (10, 10);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (10, 10);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (10, 20);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (10, 20);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (5, 5);
INSERT INTO Coordinates (X, Y) VALUES (5, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 5);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (7, 7);
INSERT INTO Coordinates (X, Y) VALUES (7, 7);
INSERT INTO Coordinates (X, Y) VALUES (7, 7);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (7, 7);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (7, 7);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (7, 7);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (-5, 10);
INSERT INTO Coordinates (X, Y) VALUES (10, -5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-5, 10);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (10, -5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (-10, -20);
INSERT INTO Coordinates (X, Y) VALUES (-20, -10);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-10, -20);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-20, -10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (0, 0);
INSERT INTO Coordinates (X, Y) VALUES (0, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (0, 0);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (0, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (0, 5);
INSERT INTO Coordinates (X, Y) VALUES (5, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (0, 5);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 3);
INSERT INTO Coordinates (X, Y) VALUES (1, 3);
INSERT INTO Coordinates (X, Y) VALUES (3, 1);
INSERT INTO Coordinates (X, Y) VALUES (3, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, 1);
INSERT INTO Coordinates (X, Y) VALUES (3, 4);
INSERT INTO Coordinates (X, Y) VALUES (4, 3);
INSERT INTO Coordinates (X, Y) VALUES (5, 6);
INSERT INTO Coordinates (X, Y) VALUES (6, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 6);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (6, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, 1);
INSERT INTO Coordinates (X, Y) VALUES (3, 5);
INSERT INTO Coordinates (X, Y) VALUES (4, 8);
INSERT INTO Coordinates (X, Y) VALUES (9, 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 5);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 8);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (9, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1000000, 2000000);
INSERT INTO Coordinates (X, Y) VALUES (2000000, 1000000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1000000, 2000000);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2000000, 1000000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (999999, 999999);
INSERT INTO Coordinates (X, Y) VALUES (999999, 999999);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (999999, 999999);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (999999, 999999);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 5);
INSERT INTO Coordinates (X, Y) VALUES (2, 4);
INSERT INTO Coordinates (X, Y) VALUES (4, 2);
INSERT INTO Coordinates (X, Y) VALUES (5, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 5);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (5, 1);
INSERT INTO Coordinates (X, Y) VALUES (4, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, 4);
INSERT INTO Coordinates (X, Y) VALUES (1, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (-3, 3);
INSERT INTO Coordinates (X, Y) VALUES (3, -3);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-3, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, -3);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 1);
INSERT INTO Coordinates (X, Y) VALUES (1, 1);
INSERT INTO Coordinates (X, Y) VALUES (2, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, 2);
INSERT INTO Coordinates (X, Y) VALUES (3, 3);
INSERT INTO Coordinates (X, Y) VALUES (3, 3);
INSERT INTO Coordinates (X, Y) VALUES (4, 4);
INSERT INTO Coordinates (X, Y) VALUES (4, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 2);
INSERT INTO Coordinates (X, Y) VALUES (3, 4);
INSERT INTO Coordinates (X, Y) VALUES (5, 6);
INSERT INTO Coordinates (X, Y) VALUES (7, 8);
INSERT INTO Coordinates (X, Y) VALUES (2, 1);
INSERT INTO Coordinates (X, Y) VALUES (9, 10);
INSERT INTO Coordinates (X, Y) VALUES (11, 12);
INSERT INTO Coordinates (X, Y) VALUES (13, 14);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 6);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (7, 8);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (9, 10);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (11, 12);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (13, 14);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (100, 101);
INSERT INTO Coordinates (X, Y) VALUES (101, 100);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (100, 101);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (101, 100);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, 3);
INSERT INTO Coordinates (X, Y) VALUES (3, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 9);
INSERT INTO Coordinates (X, Y) VALUES (2, 8);
INSERT INTO Coordinates (X, Y) VALUES (3, 7);
INSERT INTO Coordinates (X, Y) VALUES (4, 6);
INSERT INTO Coordinates (X, Y) VALUES (5, 5);
INSERT INTO Coordinates (X, Y) VALUES (9, 1);
INSERT INTO Coordinates (X, Y) VALUES (8, 2);
INSERT INTO Coordinates (X, Y) VALUES (7, 3);
INSERT INTO Coordinates (X, Y) VALUES (6, 4);
INSERT INTO Coordinates (X, Y) VALUES (5, 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 9);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 8);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 7);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 6);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 5);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (9, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (8, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (7, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (6, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (-1, -1);
INSERT INTO Coordinates (X, Y) VALUES (-1, -1);
INSERT INTO Coordinates (X, Y) VALUES (-2, 2);
INSERT INTO Coordinates (X, Y) VALUES (2, -2);
INSERT INTO Coordinates (X, Y) VALUES (0, 0);
INSERT INTO Coordinates (X, Y) VALUES (0, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-1, -1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-1, -1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (-2, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, -2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (0, 0);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (0, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Coordinates (X, Y) VALUES (1, 1);
INSERT INTO Coordinates (X, Y) VALUES (1, 1);
INSERT INTO Coordinates (X, Y) VALUES (2, 3);
INSERT INTO Coordinates (X, Y) VALUES (3, 2);
INSERT INTO Coordinates (X, Y) VALUES (4, 5);
INSERT INTO Coordinates (X, Y) VALUES (5, 4);
INSERT INTO Coordinates (X, Y) VALUES (6, 7);
INSERT INTO Coordinates (X, Y) VALUES (8, 9);
INSERT INTO Coordinates (X, Y) VALUES (9, 8);
INSERT INTO Coordinates (X, Y) VALUES (10, 10);
INSERT INTO Coordinates (X, Y) VALUES (10, 10);
INSERT INTO Coordinates (X, Y) VALUES (11, 12);
INSERT INTO Coordinates (X, Y) VALUES (13, 14);
INSERT INTO Coordinates (X, Y) VALUES (15, 16);
INSERT INTO Coordinates (X, Y) VALUES (16, 15);
INSERT INTO Coordinates (X, Y) VALUES (17, 18);
INSERT INTO Coordinates (X, Y) VALUES (19, 20);
INSERT INTO Coordinates (X, Y) VALUES (20, 19);
INSERT INTO Coordinates (X, Y) VALUES (21, 22);
INSERT INTO Coordinates (X, Y) VALUES (22, 21);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (1, 1);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (2, 3);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (3, 2);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (4, 5);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (5, 4);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (6, 7);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (8, 9);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (9, 8);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (10, 10);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (10, 10);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (11, 12);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (13, 14);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (15, 16);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (16, 15);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (17, 18);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (19, 20);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (20, 19);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (21, 22);
INSERT INTO [Coordinates] ([X], [Y]) VALUES (22, 21);
```
