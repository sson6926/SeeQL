---
title: "Khoảng cách ngắn nhất trên đường thẳng"
slug: "khoang-cach-ngan-nhat-tren-duong-thang"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SELF JOIN", "MATH"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Point`

| Column Name | Type |
| :--- | :--- |
| x | int |

`x` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chỉ ra vị trí của một điểm trên trục đường thẳng tọa độ X 1 chiều.  
Dữ liệu đầu vào luôn đảm bảo bảng có **ít nhất hai điểm**.

Viết truy vấn SQL để tìm khoảng cách ngắn nhất giữa hai điểm bất kỳ trong bảng `Point`.  
Đặt tên cột kết quả là `shortest`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Point`:

| x |
| :--- |
| -1 |
| 0 |
| 2 |

#### Kết quả đầu ra (Output):

| shortest |
| :--- |
| 1 |

#### Giải thích:

Khoảng cách ngắn nhất là giữa hai điểm -1 và 0: $|(-1) - 0| = 1$.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT MIN(p2.x - p1.x) AS shortest
FROM Point p1
JOIN Point p2 ON p1.x < p2.x;
```

```sql:solution:mssql
SELECT MIN(p2.[x] - p1.[x]) AS [shortest]
FROM [Point] p1
JOIN [Point] p2 ON p1.[x] < p2.[x];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Point (
    x INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Point')
CREATE TABLE [Point] (
    [x] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Point (x) VALUES (-1);
INSERT INTO Point (x) VALUES (0);
INSERT INTO Point (x) VALUES (2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Point] ([x]) VALUES (-1);
INSERT INTO [Point] ([x]) VALUES (0);
INSERT INTO [Point] ([x]) VALUES (2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Point (x) VALUES (10);
INSERT INTO Point (x) VALUES (25);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Point] ([x]) VALUES (10);
INSERT INTO [Point] ([x]) VALUES (25);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-11);
INSERT INTO Point (x) VALUES (-4);
INSERT INTO Point (x) VALUES (3);
INSERT INTO Point (x) VALUES (10);
INSERT INTO Point (x) VALUES (17);
INSERT INTO Point (x) VALUES (24);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-11);
INSERT INTO [Point] ([x]) VALUES (-4);
INSERT INTO [Point] ([x]) VALUES (3);
INSERT INTO [Point] ([x]) VALUES (10);
INSERT INTO [Point] ([x]) VALUES (17);
INSERT INTO [Point] ([x]) VALUES (24);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (2);
INSERT INTO Point (x) VALUES (9);
INSERT INTO Point (x) VALUES (16);
INSERT INTO Point (x) VALUES (23);
INSERT INTO Point (x) VALUES (30);
INSERT INTO Point (x) VALUES (37);
INSERT INTO Point (x) VALUES (44);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (2);
INSERT INTO [Point] ([x]) VALUES (9);
INSERT INTO [Point] ([x]) VALUES (16);
INSERT INTO [Point] ([x]) VALUES (23);
INSERT INTO [Point] ([x]) VALUES (30);
INSERT INTO [Point] ([x]) VALUES (37);
INSERT INTO [Point] ([x]) VALUES (44);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-50);
INSERT INTO Point (x) VALUES (-43);
INSERT INTO Point (x) VALUES (-36);
INSERT INTO Point (x) VALUES (15);
INSERT INTO Point (x) VALUES (22);
INSERT INTO Point (x) VALUES (29);
INSERT INTO Point (x) VALUES (36);
INSERT INTO Point (x) VALUES (43);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-50);
INSERT INTO [Point] ([x]) VALUES (-43);
INSERT INTO [Point] ([x]) VALUES (-36);
INSERT INTO [Point] ([x]) VALUES (15);
INSERT INTO [Point] ([x]) VALUES (22);
INSERT INTO [Point] ([x]) VALUES (29);
INSERT INTO [Point] ([x]) VALUES (36);
INSERT INTO [Point] ([x]) VALUES (43);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-44);
INSERT INTO Point (x) VALUES (-37);
INSERT INTO Point (x) VALUES (-30);
INSERT INTO Point (x) VALUES (-23);
INSERT INTO Point (x) VALUES (-16);
INSERT INTO Point (x) VALUES (28);
INSERT INTO Point (x) VALUES (35);
INSERT INTO Point (x) VALUES (42);
INSERT INTO Point (x) VALUES (49);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-44);
INSERT INTO [Point] ([x]) VALUES (-37);
INSERT INTO [Point] ([x]) VALUES (-30);
INSERT INTO [Point] ([x]) VALUES (-23);
INSERT INTO [Point] ([x]) VALUES (-16);
INSERT INTO [Point] ([x]) VALUES (28);
INSERT INTO [Point] ([x]) VALUES (35);
INSERT INTO [Point] ([x]) VALUES (42);
INSERT INTO [Point] ([x]) VALUES (49);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-45);
INSERT INTO Point (x) VALUES (-38);
INSERT INTO Point (x) VALUES (-31);
INSERT INTO Point (x) VALUES (-24);
INSERT INTO Point (x) VALUES (-17);
INSERT INTO Point (x) VALUES (-10);
INSERT INTO Point (x) VALUES (-3);
INSERT INTO Point (x) VALUES (4);
INSERT INTO Point (x) VALUES (41);
INSERT INTO Point (x) VALUES (48);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-45);
INSERT INTO [Point] ([x]) VALUES (-38);
INSERT INTO [Point] ([x]) VALUES (-31);
INSERT INTO [Point] ([x]) VALUES (-24);
INSERT INTO [Point] ([x]) VALUES (-17);
INSERT INTO [Point] ([x]) VALUES (-10);
INSERT INTO [Point] ([x]) VALUES (-3);
INSERT INTO [Point] ([x]) VALUES (4);
INSERT INTO [Point] ([x]) VALUES (41);
INSERT INTO [Point] ([x]) VALUES (48);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-46);
INSERT INTO Point (x) VALUES (-39);
INSERT INTO Point (x) VALUES (-32);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-46);
INSERT INTO [Point] ([x]) VALUES (-39);
INSERT INTO [Point] ([x]) VALUES (-32);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-33);
INSERT INTO Point (x) VALUES (-26);
INSERT INTO Point (x) VALUES (-19);
INSERT INTO Point (x) VALUES (-12);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-33);
INSERT INTO [Point] ([x]) VALUES (-26);
INSERT INTO [Point] ([x]) VALUES (-19);
INSERT INTO [Point] ([x]) VALUES (-12);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-20);
INSERT INTO Point (x) VALUES (-13);
INSERT INTO Point (x) VALUES (-6);
INSERT INTO Point (x) VALUES (1);
INSERT INTO Point (x) VALUES (8);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-20);
INSERT INTO [Point] ([x]) VALUES (-13);
INSERT INTO [Point] ([x]) VALUES (-6);
INSERT INTO [Point] ([x]) VALUES (1);
INSERT INTO [Point] ([x]) VALUES (8);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-7);
INSERT INTO Point (x) VALUES (0);
INSERT INTO Point (x) VALUES (7);
INSERT INTO Point (x) VALUES (14);
INSERT INTO Point (x) VALUES (21);
INSERT INTO Point (x) VALUES (28);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-7);
INSERT INTO [Point] ([x]) VALUES (0);
INSERT INTO [Point] ([x]) VALUES (7);
INSERT INTO [Point] ([x]) VALUES (14);
INSERT INTO [Point] ([x]) VALUES (21);
INSERT INTO [Point] ([x]) VALUES (28);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (6);
INSERT INTO Point (x) VALUES (13);
INSERT INTO Point (x) VALUES (20);
INSERT INTO Point (x) VALUES (27);
INSERT INTO Point (x) VALUES (34);
INSERT INTO Point (x) VALUES (41);
INSERT INTO Point (x) VALUES (48);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (6);
INSERT INTO [Point] ([x]) VALUES (13);
INSERT INTO [Point] ([x]) VALUES (20);
INSERT INTO [Point] ([x]) VALUES (27);
INSERT INTO [Point] ([x]) VALUES (34);
INSERT INTO [Point] ([x]) VALUES (41);
INSERT INTO [Point] ([x]) VALUES (48);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-46);
INSERT INTO Point (x) VALUES (-39);
INSERT INTO Point (x) VALUES (-32);
INSERT INTO Point (x) VALUES (19);
INSERT INTO Point (x) VALUES (26);
INSERT INTO Point (x) VALUES (33);
INSERT INTO Point (x) VALUES (40);
INSERT INTO Point (x) VALUES (47);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-46);
INSERT INTO [Point] ([x]) VALUES (-39);
INSERT INTO [Point] ([x]) VALUES (-32);
INSERT INTO [Point] ([x]) VALUES (19);
INSERT INTO [Point] ([x]) VALUES (26);
INSERT INTO [Point] ([x]) VALUES (33);
INSERT INTO [Point] ([x]) VALUES (40);
INSERT INTO [Point] ([x]) VALUES (47);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-47);
INSERT INTO Point (x) VALUES (-40);
INSERT INTO Point (x) VALUES (-33);
INSERT INTO Point (x) VALUES (-26);
INSERT INTO Point (x) VALUES (-19);
INSERT INTO Point (x) VALUES (-12);
INSERT INTO Point (x) VALUES (32);
INSERT INTO Point (x) VALUES (39);
INSERT INTO Point (x) VALUES (46);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-47);
INSERT INTO [Point] ([x]) VALUES (-40);
INSERT INTO [Point] ([x]) VALUES (-33);
INSERT INTO [Point] ([x]) VALUES (-26);
INSERT INTO [Point] ([x]) VALUES (-19);
INSERT INTO [Point] ([x]) VALUES (-12);
INSERT INTO [Point] ([x]) VALUES (32);
INSERT INTO [Point] ([x]) VALUES (39);
INSERT INTO [Point] ([x]) VALUES (46);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-48);
INSERT INTO Point (x) VALUES (-41);
INSERT INTO Point (x) VALUES (-34);
INSERT INTO Point (x) VALUES (-27);
INSERT INTO Point (x) VALUES (-20);
INSERT INTO Point (x) VALUES (-13);
INSERT INTO Point (x) VALUES (-6);
INSERT INTO Point (x) VALUES (1);
INSERT INTO Point (x) VALUES (8);
INSERT INTO Point (x) VALUES (45);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-48);
INSERT INTO [Point] ([x]) VALUES (-41);
INSERT INTO [Point] ([x]) VALUES (-34);
INSERT INTO [Point] ([x]) VALUES (-27);
INSERT INTO [Point] ([x]) VALUES (-20);
INSERT INTO [Point] ([x]) VALUES (-13);
INSERT INTO [Point] ([x]) VALUES (-6);
INSERT INTO [Point] ([x]) VALUES (1);
INSERT INTO [Point] ([x]) VALUES (8);
INSERT INTO [Point] ([x]) VALUES (45);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-42);
INSERT INTO Point (x) VALUES (-35);
INSERT INTO Point (x) VALUES (-28);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-42);
INSERT INTO [Point] ([x]) VALUES (-35);
INSERT INTO [Point] ([x]) VALUES (-28);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-29);
INSERT INTO Point (x) VALUES (-22);
INSERT INTO Point (x) VALUES (-15);
INSERT INTO Point (x) VALUES (-8);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-29);
INSERT INTO [Point] ([x]) VALUES (-22);
INSERT INTO [Point] ([x]) VALUES (-15);
INSERT INTO [Point] ([x]) VALUES (-8);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-16);
INSERT INTO Point (x) VALUES (-9);
INSERT INTO Point (x) VALUES (-2);
INSERT INTO Point (x) VALUES (5);
INSERT INTO Point (x) VALUES (12);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-16);
INSERT INTO [Point] ([x]) VALUES (-9);
INSERT INTO [Point] ([x]) VALUES (-2);
INSERT INTO [Point] ([x]) VALUES (5);
INSERT INTO [Point] ([x]) VALUES (12);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-3);
INSERT INTO Point (x) VALUES (4);
INSERT INTO Point (x) VALUES (11);
INSERT INTO Point (x) VALUES (18);
INSERT INTO Point (x) VALUES (25);
INSERT INTO Point (x) VALUES (32);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-3);
INSERT INTO [Point] ([x]) VALUES (4);
INSERT INTO [Point] ([x]) VALUES (11);
INSERT INTO [Point] ([x]) VALUES (18);
INSERT INTO [Point] ([x]) VALUES (25);
INSERT INTO [Point] ([x]) VALUES (32);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-48);
INSERT INTO Point (x) VALUES (10);
INSERT INTO Point (x) VALUES (17);
INSERT INTO Point (x) VALUES (24);
INSERT INTO Point (x) VALUES (31);
INSERT INTO Point (x) VALUES (38);
INSERT INTO Point (x) VALUES (45);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-48);
INSERT INTO [Point] ([x]) VALUES (10);
INSERT INTO [Point] ([x]) VALUES (17);
INSERT INTO [Point] ([x]) VALUES (24);
INSERT INTO [Point] ([x]) VALUES (31);
INSERT INTO [Point] ([x]) VALUES (38);
INSERT INTO [Point] ([x]) VALUES (45);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-49);
INSERT INTO Point (x) VALUES (-42);
INSERT INTO Point (x) VALUES (-35);
INSERT INTO Point (x) VALUES (-28);
INSERT INTO Point (x) VALUES (23);
INSERT INTO Point (x) VALUES (30);
INSERT INTO Point (x) VALUES (37);
INSERT INTO Point (x) VALUES (44);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-49);
INSERT INTO [Point] ([x]) VALUES (-42);
INSERT INTO [Point] ([x]) VALUES (-35);
INSERT INTO [Point] ([x]) VALUES (-28);
INSERT INTO [Point] ([x]) VALUES (23);
INSERT INTO [Point] ([x]) VALUES (30);
INSERT INTO [Point] ([x]) VALUES (37);
INSERT INTO [Point] ([x]) VALUES (44);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-50);
INSERT INTO Point (x) VALUES (-43);
INSERT INTO Point (x) VALUES (-36);
INSERT INTO Point (x) VALUES (-29);
INSERT INTO Point (x) VALUES (-22);
INSERT INTO Point (x) VALUES (-15);
INSERT INTO Point (x) VALUES (-8);
INSERT INTO Point (x) VALUES (36);
INSERT INTO Point (x) VALUES (43);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-50);
INSERT INTO [Point] ([x]) VALUES (-43);
INSERT INTO [Point] ([x]) VALUES (-36);
INSERT INTO [Point] ([x]) VALUES (-29);
INSERT INTO [Point] ([x]) VALUES (-22);
INSERT INTO [Point] ([x]) VALUES (-15);
INSERT INTO [Point] ([x]) VALUES (-8);
INSERT INTO [Point] ([x]) VALUES (36);
INSERT INTO [Point] ([x]) VALUES (43);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-44);
INSERT INTO Point (x) VALUES (-37);
INSERT INTO Point (x) VALUES (-30);
INSERT INTO Point (x) VALUES (-23);
INSERT INTO Point (x) VALUES (-16);
INSERT INTO Point (x) VALUES (-9);
INSERT INTO Point (x) VALUES (-2);
INSERT INTO Point (x) VALUES (5);
INSERT INTO Point (x) VALUES (12);
INSERT INTO Point (x) VALUES (49);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-44);
INSERT INTO [Point] ([x]) VALUES (-37);
INSERT INTO [Point] ([x]) VALUES (-30);
INSERT INTO [Point] ([x]) VALUES (-23);
INSERT INTO [Point] ([x]) VALUES (-16);
INSERT INTO [Point] ([x]) VALUES (-9);
INSERT INTO [Point] ([x]) VALUES (-2);
INSERT INTO [Point] ([x]) VALUES (5);
INSERT INTO [Point] ([x]) VALUES (12);
INSERT INTO [Point] ([x]) VALUES (49);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-38);
INSERT INTO Point (x) VALUES (-31);
INSERT INTO Point (x) VALUES (-24);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-38);
INSERT INTO [Point] ([x]) VALUES (-31);
INSERT INTO [Point] ([x]) VALUES (-24);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Point (x) VALUES (-25);
INSERT INTO Point (x) VALUES (-18);
INSERT INTO Point (x) VALUES (-11);
INSERT INTO Point (x) VALUES (-4);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Point] ([x]) VALUES (-25);
INSERT INTO [Point] ([x]) VALUES (-18);
INSERT INTO [Point] ([x]) VALUES (-11);
INSERT INTO [Point] ([x]) VALUES (-4);
```
