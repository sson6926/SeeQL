---
title: "Số duy nhất lớn nhất"
slug: "so-duy-nhat-lon-nhat"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "SUBQUERY", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `MyNumbers`

| Column Name | Type |
| :--- | :--- |
| num | int |

Bảng này có thể chứa các giá trị trùng lặp. Mỗi dòng trong bảng chứa một số nguyên.

Một **số đơn lẻ** (single number) là một số chỉ xuất hiện đúng một lần duy nhất trong bảng `MyNumbers`.

Viết giải pháp SQL để tìm số đơn lẻ lớn nhất. Nếu không có số đơn lẻ nào tồn tại trong bảng, trả về giá trị `null`.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `MyNumbers`:

| num |
| :--- |
| 8 |
| 8 |
| 3 |
| 3 |
| 1 |
| 4 |
| 5 |
| 6 |

#### Kết quả đầu ra (Output):

| num |
| :--- |
| 6 |

#### Giải thích:

Các số đơn lẻ trong bảng (chỉ xuất hiện đúng 1 lần) là: 1, 4, 5, 6.  
Số lớn nhất trong các số này là 6, do đó trả về 6.

---

### Ví dụ minh họa (Example 2)

#### Dữ liệu đầu vào (Input):

Bảng `MyNumbers`:

| num |
| :--- |
| 8 |
| 8 |
| 7 |
| 7 |
| 3 |
| 3 |
| 3 |

#### Kết quả đầu ra (Output):

| num |
| :--- |
| null |

#### Giải thích:

Không có số nào trong bảng chỉ xuất hiện một lần duy nhất (8 và 7 xuất hiện 2 lần, 3 xuất hiện 3 lần). Vì vậy trả về `null`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT MAX(num) AS num
FROM (
    SELECT num
    FROM MyNumbers
    GROUP BY num
    HAVING COUNT(1) = 1
) AS t;
```

```sql:solution:mssql
SELECT MAX(num) AS num
FROM (
    SELECT num
    FROM MyNumbers
    GROUP BY num
    HAVING COUNT(1) = 1
) AS t;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS MyNumbers (
    num INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'MyNumbers')
CREATE TABLE [MyNumbers] (
    [num] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO MyNumbers (num) VALUES (8);
INSERT INTO MyNumbers (num) VALUES (8);
INSERT INTO MyNumbers (num) VALUES (3);
INSERT INTO MyNumbers (num) VALUES (3);
INSERT INTO MyNumbers (num) VALUES (1);
INSERT INTO MyNumbers (num) VALUES (4);
INSERT INTO MyNumbers (num) VALUES (5);
INSERT INTO MyNumbers (num) VALUES (6);
```

```testcase:001-sample:sample:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (8);
INSERT INTO [MyNumbers] ([num]) VALUES (8);
INSERT INTO [MyNumbers] ([num]) VALUES (3);
INSERT INTO [MyNumbers] ([num]) VALUES (3);
INSERT INTO [MyNumbers] ([num]) VALUES (1);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
INSERT INTO [MyNumbers] ([num]) VALUES (5);
INSERT INTO [MyNumbers] ([num]) VALUES (6);
```

```testcase:002-sample:sample:mysql
INSERT INTO MyNumbers (num) VALUES (8);
INSERT INTO MyNumbers (num) VALUES (8);
INSERT INTO MyNumbers (num) VALUES (7);
INSERT INTO MyNumbers (num) VALUES (7);
INSERT INTO MyNumbers (num) VALUES (3);
INSERT INTO MyNumbers (num) VALUES (3);
INSERT INTO MyNumbers (num) VALUES (3);
```

```testcase:002-sample:sample:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (8);
INSERT INTO [MyNumbers] ([num]) VALUES (8);
INSERT INTO [MyNumbers] ([num]) VALUES (7);
INSERT INTO [MyNumbers] ([num]) VALUES (7);
INSERT INTO [MyNumbers] ([num]) VALUES (3);
INSERT INTO [MyNumbers] ([num]) VALUES (3);
INSERT INTO [MyNumbers] ([num]) VALUES (3);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (42);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (42);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (1);
INSERT INTO MyNumbers (num) VALUES (1);
INSERT INTO MyNumbers (num) VALUES (2);
INSERT INTO MyNumbers (num) VALUES (2);
INSERT INTO MyNumbers (num) VALUES (5);
INSERT INTO MyNumbers (num) VALUES (5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (1);
INSERT INTO [MyNumbers] ([num]) VALUES (1);
INSERT INTO [MyNumbers] ([num]) VALUES (2);
INSERT INTO [MyNumbers] ([num]) VALUES (2);
INSERT INTO [MyNumbers] ([num]) VALUES (5);
INSERT INTO [MyNumbers] ([num]) VALUES (5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (44);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (195);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (195);
INSERT INTO MyNumbers (num) VALUES (195);
INSERT INTO MyNumbers (num) VALUES (195);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (44);
INSERT INTO MyNumbers (num) VALUES (195);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (44);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (195);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (195);
INSERT INTO [MyNumbers] ([num]) VALUES (195);
INSERT INTO [MyNumbers] ([num]) VALUES (195);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (44);
INSERT INTO [MyNumbers] ([num]) VALUES (195);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (159);
INSERT INTO MyNumbers (num) VALUES (167);
INSERT INTO MyNumbers (num) VALUES (-5);
INSERT INTO MyNumbers (num) VALUES (-36);
INSERT INTO MyNumbers (num) VALUES (159);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (159);
INSERT INTO [MyNumbers] ([num]) VALUES (167);
INSERT INTO [MyNumbers] ([num]) VALUES (-5);
INSERT INTO [MyNumbers] ([num]) VALUES (-36);
INSERT INTO [MyNumbers] ([num]) VALUES (159);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (147);
INSERT INTO MyNumbers (num) VALUES (102);
INSERT INTO MyNumbers (num) VALUES (46);
INSERT INTO MyNumbers (num) VALUES (102);
INSERT INTO MyNumbers (num) VALUES (-38);
INSERT INTO MyNumbers (num) VALUES (97);
INSERT INTO MyNumbers (num) VALUES (102);
INSERT INTO MyNumbers (num) VALUES (97);
INSERT INTO MyNumbers (num) VALUES (97);
INSERT INTO MyNumbers (num) VALUES (76);
INSERT INTO MyNumbers (num) VALUES (46);
INSERT INTO MyNumbers (num) VALUES (102);
INSERT INTO MyNumbers (num) VALUES (-38);
INSERT INTO MyNumbers (num) VALUES (163);
INSERT INTO MyNumbers (num) VALUES (-18);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (147);
INSERT INTO [MyNumbers] ([num]) VALUES (102);
INSERT INTO [MyNumbers] ([num]) VALUES (46);
INSERT INTO [MyNumbers] ([num]) VALUES (102);
INSERT INTO [MyNumbers] ([num]) VALUES (-38);
INSERT INTO [MyNumbers] ([num]) VALUES (97);
INSERT INTO [MyNumbers] ([num]) VALUES (102);
INSERT INTO [MyNumbers] ([num]) VALUES (97);
INSERT INTO [MyNumbers] ([num]) VALUES (97);
INSERT INTO [MyNumbers] ([num]) VALUES (76);
INSERT INTO [MyNumbers] ([num]) VALUES (46);
INSERT INTO [MyNumbers] ([num]) VALUES (102);
INSERT INTO [MyNumbers] ([num]) VALUES (-38);
INSERT INTO [MyNumbers] ([num]) VALUES (163);
INSERT INTO [MyNumbers] ([num]) VALUES (-18);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (-8);
INSERT INTO MyNumbers (num) VALUES (149);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (-38);
INSERT INTO MyNumbers (num) VALUES (180);
INSERT INTO MyNumbers (num) VALUES (167);
INSERT INTO MyNumbers (num) VALUES (85);
INSERT INTO MyNumbers (num) VALUES (-8);
INSERT INTO MyNumbers (num) VALUES (-38);
INSERT INTO MyNumbers (num) VALUES (44);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (149);
INSERT INTO MyNumbers (num) VALUES (44);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (135);
INSERT INTO MyNumbers (num) VALUES (167);
INSERT INTO MyNumbers (num) VALUES (-8);
INSERT INTO MyNumbers (num) VALUES (149);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (34);
INSERT INTO MyNumbers (num) VALUES (44);
INSERT INTO MyNumbers (num) VALUES (149);
INSERT INTO MyNumbers (num) VALUES (34);
INSERT INTO MyNumbers (num) VALUES (-38);
INSERT INTO MyNumbers (num) VALUES (-38);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (-8);
INSERT INTO [MyNumbers] ([num]) VALUES (149);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (-38);
INSERT INTO [MyNumbers] ([num]) VALUES (180);
INSERT INTO [MyNumbers] ([num]) VALUES (167);
INSERT INTO [MyNumbers] ([num]) VALUES (85);
INSERT INTO [MyNumbers] ([num]) VALUES (-8);
INSERT INTO [MyNumbers] ([num]) VALUES (-38);
INSERT INTO [MyNumbers] ([num]) VALUES (44);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (149);
INSERT INTO [MyNumbers] ([num]) VALUES (44);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (135);
INSERT INTO [MyNumbers] ([num]) VALUES (167);
INSERT INTO [MyNumbers] ([num]) VALUES (-8);
INSERT INTO [MyNumbers] ([num]) VALUES (149);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (34);
INSERT INTO [MyNumbers] ([num]) VALUES (44);
INSERT INTO [MyNumbers] ([num]) VALUES (149);
INSERT INTO [MyNumbers] ([num]) VALUES (34);
INSERT INTO [MyNumbers] ([num]) VALUES (-38);
INSERT INTO [MyNumbers] ([num]) VALUES (-38);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (181);
INSERT INTO MyNumbers (num) VALUES (181);
INSERT INTO MyNumbers (num) VALUES (-50);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (181);
INSERT INTO [MyNumbers] ([num]) VALUES (181);
INSERT INTO [MyNumbers] ([num]) VALUES (-50);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (189);
INSERT INTO MyNumbers (num) VALUES (77);
INSERT INTO MyNumbers (num) VALUES (77);
INSERT INTO MyNumbers (num) VALUES (189);
INSERT INTO MyNumbers (num) VALUES (189);
INSERT INTO MyNumbers (num) VALUES (133);
INSERT INTO MyNumbers (num) VALUES (165);
INSERT INTO MyNumbers (num) VALUES (169);
INSERT INTO MyNumbers (num) VALUES (-28);
INSERT INTO MyNumbers (num) VALUES (-20);
INSERT INTO MyNumbers (num) VALUES (169);
INSERT INTO MyNumbers (num) VALUES (169);
INSERT INTO MyNumbers (num) VALUES (77);
INSERT INTO MyNumbers (num) VALUES (169);
INSERT INTO MyNumbers (num) VALUES (165);
INSERT INTO MyNumbers (num) VALUES (165);
INSERT INTO MyNumbers (num) VALUES (189);
INSERT INTO MyNumbers (num) VALUES (169);
INSERT INTO MyNumbers (num) VALUES (-28);
INSERT INTO MyNumbers (num) VALUES (165);
INSERT INTO MyNumbers (num) VALUES (189);
INSERT INTO MyNumbers (num) VALUES (77);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (189);
INSERT INTO [MyNumbers] ([num]) VALUES (77);
INSERT INTO [MyNumbers] ([num]) VALUES (77);
INSERT INTO [MyNumbers] ([num]) VALUES (189);
INSERT INTO [MyNumbers] ([num]) VALUES (189);
INSERT INTO [MyNumbers] ([num]) VALUES (133);
INSERT INTO [MyNumbers] ([num]) VALUES (165);
INSERT INTO [MyNumbers] ([num]) VALUES (169);
INSERT INTO [MyNumbers] ([num]) VALUES (-28);
INSERT INTO [MyNumbers] ([num]) VALUES (-20);
INSERT INTO [MyNumbers] ([num]) VALUES (169);
INSERT INTO [MyNumbers] ([num]) VALUES (169);
INSERT INTO [MyNumbers] ([num]) VALUES (77);
INSERT INTO [MyNumbers] ([num]) VALUES (169);
INSERT INTO [MyNumbers] ([num]) VALUES (165);
INSERT INTO [MyNumbers] ([num]) VALUES (165);
INSERT INTO [MyNumbers] ([num]) VALUES (189);
INSERT INTO [MyNumbers] ([num]) VALUES (169);
INSERT INTO [MyNumbers] ([num]) VALUES (-28);
INSERT INTO [MyNumbers] ([num]) VALUES (165);
INSERT INTO [MyNumbers] ([num]) VALUES (189);
INSERT INTO [MyNumbers] ([num]) VALUES (77);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (160);
INSERT INTO MyNumbers (num) VALUES (148);
INSERT INTO MyNumbers (num) VALUES (200);
INSERT INTO MyNumbers (num) VALUES (200);
INSERT INTO MyNumbers (num) VALUES (200);
INSERT INTO MyNumbers (num) VALUES (200);
INSERT INTO MyNumbers (num) VALUES (160);
INSERT INTO MyNumbers (num) VALUES (160);
INSERT INTO MyNumbers (num) VALUES (160);
INSERT INTO MyNumbers (num) VALUES (160);
INSERT INTO MyNumbers (num) VALUES (-2);
INSERT INTO MyNumbers (num) VALUES (200);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (160);
INSERT INTO [MyNumbers] ([num]) VALUES (148);
INSERT INTO [MyNumbers] ([num]) VALUES (200);
INSERT INTO [MyNumbers] ([num]) VALUES (200);
INSERT INTO [MyNumbers] ([num]) VALUES (200);
INSERT INTO [MyNumbers] ([num]) VALUES (200);
INSERT INTO [MyNumbers] ([num]) VALUES (160);
INSERT INTO [MyNumbers] ([num]) VALUES (160);
INSERT INTO [MyNumbers] ([num]) VALUES (160);
INSERT INTO [MyNumbers] ([num]) VALUES (160);
INSERT INTO [MyNumbers] ([num]) VALUES (-2);
INSERT INTO [MyNumbers] ([num]) VALUES (200);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (145);
INSERT INTO MyNumbers (num) VALUES (145);
INSERT INTO MyNumbers (num) VALUES (145);
INSERT INTO MyNumbers (num) VALUES (-11);
INSERT INTO MyNumbers (num) VALUES (-49);
INSERT INTO MyNumbers (num) VALUES (-11);
INSERT INTO MyNumbers (num) VALUES (6);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (-49);
INSERT INTO MyNumbers (num) VALUES (145);
INSERT INTO MyNumbers (num) VALUES (145);
INSERT INTO MyNumbers (num) VALUES (129);
INSERT INTO MyNumbers (num) VALUES (-11);
INSERT INTO MyNumbers (num) VALUES (-17);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (145);
INSERT INTO [MyNumbers] ([num]) VALUES (145);
INSERT INTO [MyNumbers] ([num]) VALUES (145);
INSERT INTO [MyNumbers] ([num]) VALUES (-11);
INSERT INTO [MyNumbers] ([num]) VALUES (-49);
INSERT INTO [MyNumbers] ([num]) VALUES (-11);
INSERT INTO [MyNumbers] ([num]) VALUES (6);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (-49);
INSERT INTO [MyNumbers] ([num]) VALUES (145);
INSERT INTO [MyNumbers] ([num]) VALUES (145);
INSERT INTO [MyNumbers] ([num]) VALUES (129);
INSERT INTO [MyNumbers] ([num]) VALUES (-11);
INSERT INTO [MyNumbers] ([num]) VALUES (-17);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (1);
INSERT INTO MyNumbers (num) VALUES (97);
INSERT INTO MyNumbers (num) VALUES (127);
INSERT INTO MyNumbers (num) VALUES (18);
INSERT INTO MyNumbers (num) VALUES (-39);
INSERT INTO MyNumbers (num) VALUES (-16);
INSERT INTO MyNumbers (num) VALUES (18);
INSERT INTO MyNumbers (num) VALUES (127);
INSERT INTO MyNumbers (num) VALUES (1);
INSERT INTO MyNumbers (num) VALUES (87);
INSERT INTO MyNumbers (num) VALUES (97);
INSERT INTO MyNumbers (num) VALUES (18);
INSERT INTO MyNumbers (num) VALUES (18);
INSERT INTO MyNumbers (num) VALUES (127);
INSERT INTO MyNumbers (num) VALUES (-39);
INSERT INTO MyNumbers (num) VALUES (18);
INSERT INTO MyNumbers (num) VALUES (97);
INSERT INTO MyNumbers (num) VALUES (1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (1);
INSERT INTO [MyNumbers] ([num]) VALUES (97);
INSERT INTO [MyNumbers] ([num]) VALUES (127);
INSERT INTO [MyNumbers] ([num]) VALUES (18);
INSERT INTO [MyNumbers] ([num]) VALUES (-39);
INSERT INTO [MyNumbers] ([num]) VALUES (-16);
INSERT INTO [MyNumbers] ([num]) VALUES (18);
INSERT INTO [MyNumbers] ([num]) VALUES (127);
INSERT INTO [MyNumbers] ([num]) VALUES (1);
INSERT INTO [MyNumbers] ([num]) VALUES (87);
INSERT INTO [MyNumbers] ([num]) VALUES (97);
INSERT INTO [MyNumbers] ([num]) VALUES (18);
INSERT INTO [MyNumbers] ([num]) VALUES (18);
INSERT INTO [MyNumbers] ([num]) VALUES (127);
INSERT INTO [MyNumbers] ([num]) VALUES (-39);
INSERT INTO [MyNumbers] ([num]) VALUES (18);
INSERT INTO [MyNumbers] ([num]) VALUES (97);
INSERT INTO [MyNumbers] ([num]) VALUES (1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (166);
INSERT INTO MyNumbers (num) VALUES (166);
INSERT INTO MyNumbers (num) VALUES (28);
INSERT INTO MyNumbers (num) VALUES (166);
INSERT INTO MyNumbers (num) VALUES (135);
INSERT INTO MyNumbers (num) VALUES (166);
INSERT INTO MyNumbers (num) VALUES (105);
INSERT INTO MyNumbers (num) VALUES (90);
INSERT INTO MyNumbers (num) VALUES (135);
INSERT INTO MyNumbers (num) VALUES (135);
INSERT INTO MyNumbers (num) VALUES (135);
INSERT INTO MyNumbers (num) VALUES (166);
INSERT INTO MyNumbers (num) VALUES (82);
INSERT INTO MyNumbers (num) VALUES (4);
INSERT INTO MyNumbers (num) VALUES (90);
INSERT INTO MyNumbers (num) VALUES (183);
INSERT INTO MyNumbers (num) VALUES (135);
INSERT INTO MyNumbers (num) VALUES (82);
INSERT INTO MyNumbers (num) VALUES (90);
INSERT INTO MyNumbers (num) VALUES (90);
INSERT INTO MyNumbers (num) VALUES (4);
INSERT INTO MyNumbers (num) VALUES (196);
INSERT INTO MyNumbers (num) VALUES (105);
INSERT INTO MyNumbers (num) VALUES (90);
INSERT INTO MyNumbers (num) VALUES (4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (166);
INSERT INTO [MyNumbers] ([num]) VALUES (166);
INSERT INTO [MyNumbers] ([num]) VALUES (28);
INSERT INTO [MyNumbers] ([num]) VALUES (166);
INSERT INTO [MyNumbers] ([num]) VALUES (135);
INSERT INTO [MyNumbers] ([num]) VALUES (166);
INSERT INTO [MyNumbers] ([num]) VALUES (105);
INSERT INTO [MyNumbers] ([num]) VALUES (90);
INSERT INTO [MyNumbers] ([num]) VALUES (135);
INSERT INTO [MyNumbers] ([num]) VALUES (135);
INSERT INTO [MyNumbers] ([num]) VALUES (135);
INSERT INTO [MyNumbers] ([num]) VALUES (166);
INSERT INTO [MyNumbers] ([num]) VALUES (82);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
INSERT INTO [MyNumbers] ([num]) VALUES (90);
INSERT INTO [MyNumbers] ([num]) VALUES (183);
INSERT INTO [MyNumbers] ([num]) VALUES (135);
INSERT INTO [MyNumbers] ([num]) VALUES (82);
INSERT INTO [MyNumbers] ([num]) VALUES (90);
INSERT INTO [MyNumbers] ([num]) VALUES (90);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
INSERT INTO [MyNumbers] ([num]) VALUES (196);
INSERT INTO [MyNumbers] ([num]) VALUES (105);
INSERT INTO [MyNumbers] ([num]) VALUES (90);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (35);
INSERT INTO MyNumbers (num) VALUES (33);
INSERT INTO MyNumbers (num) VALUES (41);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (33);
INSERT INTO MyNumbers (num) VALUES (33);
INSERT INTO MyNumbers (num) VALUES (-25);
INSERT INTO MyNumbers (num) VALUES (-25);
INSERT INTO MyNumbers (num) VALUES (-25);
INSERT INTO MyNumbers (num) VALUES (128);
INSERT INTO MyNumbers (num) VALUES (33);
INSERT INTO MyNumbers (num) VALUES (-25);
INSERT INTO MyNumbers (num) VALUES (-25);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (35);
INSERT INTO [MyNumbers] ([num]) VALUES (33);
INSERT INTO [MyNumbers] ([num]) VALUES (41);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (33);
INSERT INTO [MyNumbers] ([num]) VALUES (33);
INSERT INTO [MyNumbers] ([num]) VALUES (-25);
INSERT INTO [MyNumbers] ([num]) VALUES (-25);
INSERT INTO [MyNumbers] ([num]) VALUES (-25);
INSERT INTO [MyNumbers] ([num]) VALUES (128);
INSERT INTO [MyNumbers] ([num]) VALUES (33);
INSERT INTO [MyNumbers] ([num]) VALUES (-25);
INSERT INTO [MyNumbers] ([num]) VALUES (-25);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (-5);
INSERT INTO MyNumbers (num) VALUES (151);
INSERT INTO MyNumbers (num) VALUES (-5);
INSERT INTO MyNumbers (num) VALUES (4);
INSERT INTO MyNumbers (num) VALUES (-5);
INSERT INTO MyNumbers (num) VALUES (4);
INSERT INTO MyNumbers (num) VALUES (4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (-5);
INSERT INTO [MyNumbers] ([num]) VALUES (151);
INSERT INTO [MyNumbers] ([num]) VALUES (-5);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
INSERT INTO [MyNumbers] ([num]) VALUES (-5);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
INSERT INTO [MyNumbers] ([num]) VALUES (4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (-16);
INSERT INTO MyNumbers (num) VALUES (-26);
INSERT INTO MyNumbers (num) VALUES (28);
INSERT INTO MyNumbers (num) VALUES (28);
INSERT INTO MyNumbers (num) VALUES (-37);
INSERT INTO MyNumbers (num) VALUES (28);
INSERT INTO MyNumbers (num) VALUES (96);
INSERT INTO MyNumbers (num) VALUES (96);
INSERT INTO MyNumbers (num) VALUES (-37);
INSERT INTO MyNumbers (num) VALUES (163);
INSERT INTO MyNumbers (num) VALUES (42);
INSERT INTO MyNumbers (num) VALUES (96);
INSERT INTO MyNumbers (num) VALUES (28);
INSERT INTO MyNumbers (num) VALUES (-26);
INSERT INTO MyNumbers (num) VALUES (-26);
INSERT INTO MyNumbers (num) VALUES (81);
INSERT INTO MyNumbers (num) VALUES (-24);
INSERT INTO MyNumbers (num) VALUES (96);
INSERT INTO MyNumbers (num) VALUES (-37);
INSERT INTO MyNumbers (num) VALUES (-37);
INSERT INTO MyNumbers (num) VALUES (96);
INSERT INTO MyNumbers (num) VALUES (-37);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (-16);
INSERT INTO [MyNumbers] ([num]) VALUES (-26);
INSERT INTO [MyNumbers] ([num]) VALUES (28);
INSERT INTO [MyNumbers] ([num]) VALUES (28);
INSERT INTO [MyNumbers] ([num]) VALUES (-37);
INSERT INTO [MyNumbers] ([num]) VALUES (28);
INSERT INTO [MyNumbers] ([num]) VALUES (96);
INSERT INTO [MyNumbers] ([num]) VALUES (96);
INSERT INTO [MyNumbers] ([num]) VALUES (-37);
INSERT INTO [MyNumbers] ([num]) VALUES (163);
INSERT INTO [MyNumbers] ([num]) VALUES (42);
INSERT INTO [MyNumbers] ([num]) VALUES (96);
INSERT INTO [MyNumbers] ([num]) VALUES (28);
INSERT INTO [MyNumbers] ([num]) VALUES (-26);
INSERT INTO [MyNumbers] ([num]) VALUES (-26);
INSERT INTO [MyNumbers] ([num]) VALUES (81);
INSERT INTO [MyNumbers] ([num]) VALUES (-24);
INSERT INTO [MyNumbers] ([num]) VALUES (96);
INSERT INTO [MyNumbers] ([num]) VALUES (-37);
INSERT INTO [MyNumbers] ([num]) VALUES (-37);
INSERT INTO [MyNumbers] ([num]) VALUES (96);
INSERT INTO [MyNumbers] ([num]) VALUES (-37);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (-29);
INSERT INTO MyNumbers (num) VALUES (-29);
INSERT INTO MyNumbers (num) VALUES (-29);
INSERT INTO MyNumbers (num) VALUES (41);
INSERT INTO MyNumbers (num) VALUES (-29);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (-29);
INSERT INTO [MyNumbers] ([num]) VALUES (-29);
INSERT INTO [MyNumbers] ([num]) VALUES (-29);
INSERT INTO [MyNumbers] ([num]) VALUES (41);
INSERT INTO [MyNumbers] ([num]) VALUES (-29);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (33);
INSERT INTO MyNumbers (num) VALUES (41);
INSERT INTO MyNumbers (num) VALUES (112);
INSERT INTO MyNumbers (num) VALUES (56);
INSERT INTO MyNumbers (num) VALUES (56);
INSERT INTO MyNumbers (num) VALUES (-35);
INSERT INTO MyNumbers (num) VALUES (56);
INSERT INTO MyNumbers (num) VALUES (33);
INSERT INTO MyNumbers (num) VALUES (56);
INSERT INTO MyNumbers (num) VALUES (41);
INSERT INTO MyNumbers (num) VALUES (112);
INSERT INTO MyNumbers (num) VALUES (6);
INSERT INTO MyNumbers (num) VALUES (-35);
INSERT INTO MyNumbers (num) VALUES (-45);
INSERT INTO MyNumbers (num) VALUES (41);
INSERT INTO MyNumbers (num) VALUES (6);
INSERT INTO MyNumbers (num) VALUES (56);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (33);
INSERT INTO [MyNumbers] ([num]) VALUES (41);
INSERT INTO [MyNumbers] ([num]) VALUES (112);
INSERT INTO [MyNumbers] ([num]) VALUES (56);
INSERT INTO [MyNumbers] ([num]) VALUES (56);
INSERT INTO [MyNumbers] ([num]) VALUES (-35);
INSERT INTO [MyNumbers] ([num]) VALUES (56);
INSERT INTO [MyNumbers] ([num]) VALUES (33);
INSERT INTO [MyNumbers] ([num]) VALUES (56);
INSERT INTO [MyNumbers] ([num]) VALUES (41);
INSERT INTO [MyNumbers] ([num]) VALUES (112);
INSERT INTO [MyNumbers] ([num]) VALUES (6);
INSERT INTO [MyNumbers] ([num]) VALUES (-35);
INSERT INTO [MyNumbers] ([num]) VALUES (-45);
INSERT INTO [MyNumbers] ([num]) VALUES (41);
INSERT INTO [MyNumbers] ([num]) VALUES (6);
INSERT INTO [MyNumbers] ([num]) VALUES (56);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (105);
INSERT INTO MyNumbers (num) VALUES (152);
INSERT INTO MyNumbers (num) VALUES (75);
INSERT INTO MyNumbers (num) VALUES (110);
INSERT INTO MyNumbers (num) VALUES (-3);
INSERT INTO MyNumbers (num) VALUES (75);
INSERT INTO MyNumbers (num) VALUES (110);
INSERT INTO MyNumbers (num) VALUES (75);
INSERT INTO MyNumbers (num) VALUES (75);
INSERT INTO MyNumbers (num) VALUES (110);
INSERT INTO MyNumbers (num) VALUES (110);
INSERT INTO MyNumbers (num) VALUES (75);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (105);
INSERT INTO [MyNumbers] ([num]) VALUES (152);
INSERT INTO [MyNumbers] ([num]) VALUES (75);
INSERT INTO [MyNumbers] ([num]) VALUES (110);
INSERT INTO [MyNumbers] ([num]) VALUES (-3);
INSERT INTO [MyNumbers] ([num]) VALUES (75);
INSERT INTO [MyNumbers] ([num]) VALUES (110);
INSERT INTO [MyNumbers] ([num]) VALUES (75);
INSERT INTO [MyNumbers] ([num]) VALUES (75);
INSERT INTO [MyNumbers] ([num]) VALUES (110);
INSERT INTO [MyNumbers] ([num]) VALUES (110);
INSERT INTO [MyNumbers] ([num]) VALUES (75);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (146);
INSERT INTO MyNumbers (num) VALUES (158);
INSERT INTO MyNumbers (num) VALUES (181);
INSERT INTO MyNumbers (num) VALUES (-31);
INSERT INTO MyNumbers (num) VALUES (-31);
INSERT INTO MyNumbers (num) VALUES (62);
INSERT INTO MyNumbers (num) VALUES (-31);
INSERT INTO MyNumbers (num) VALUES (181);
INSERT INTO MyNumbers (num) VALUES (146);
INSERT INTO MyNumbers (num) VALUES (62);
INSERT INTO MyNumbers (num) VALUES (158);
INSERT INTO MyNumbers (num) VALUES (-31);
INSERT INTO MyNumbers (num) VALUES (-31);
INSERT INTO MyNumbers (num) VALUES (181);
INSERT INTO MyNumbers (num) VALUES (158);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (146);
INSERT INTO [MyNumbers] ([num]) VALUES (158);
INSERT INTO [MyNumbers] ([num]) VALUES (181);
INSERT INTO [MyNumbers] ([num]) VALUES (-31);
INSERT INTO [MyNumbers] ([num]) VALUES (-31);
INSERT INTO [MyNumbers] ([num]) VALUES (62);
INSERT INTO [MyNumbers] ([num]) VALUES (-31);
INSERT INTO [MyNumbers] ([num]) VALUES (181);
INSERT INTO [MyNumbers] ([num]) VALUES (146);
INSERT INTO [MyNumbers] ([num]) VALUES (62);
INSERT INTO [MyNumbers] ([num]) VALUES (158);
INSERT INTO [MyNumbers] ([num]) VALUES (-31);
INSERT INTO [MyNumbers] ([num]) VALUES (-31);
INSERT INTO [MyNumbers] ([num]) VALUES (181);
INSERT INTO [MyNumbers] ([num]) VALUES (158);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (117);
INSERT INTO MyNumbers (num) VALUES (-28);
INSERT INTO MyNumbers (num) VALUES (172);
INSERT INTO MyNumbers (num) VALUES (172);
INSERT INTO MyNumbers (num) VALUES (172);
INSERT INTO MyNumbers (num) VALUES (117);
INSERT INTO MyNumbers (num) VALUES (-48);
INSERT INTO MyNumbers (num) VALUES (172);
INSERT INTO MyNumbers (num) VALUES (-48);
INSERT INTO MyNumbers (num) VALUES (-28);
INSERT INTO MyNumbers (num) VALUES (172);
INSERT INTO MyNumbers (num) VALUES (-28);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (117);
INSERT INTO [MyNumbers] ([num]) VALUES (-28);
INSERT INTO [MyNumbers] ([num]) VALUES (172);
INSERT INTO [MyNumbers] ([num]) VALUES (172);
INSERT INTO [MyNumbers] ([num]) VALUES (172);
INSERT INTO [MyNumbers] ([num]) VALUES (117);
INSERT INTO [MyNumbers] ([num]) VALUES (-48);
INSERT INTO [MyNumbers] ([num]) VALUES (172);
INSERT INTO [MyNumbers] ([num]) VALUES (-48);
INSERT INTO [MyNumbers] ([num]) VALUES (-28);
INSERT INTO [MyNumbers] ([num]) VALUES (172);
INSERT INTO [MyNumbers] ([num]) VALUES (-28);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (89);
INSERT INTO MyNumbers (num) VALUES (62);
INSERT INTO MyNumbers (num) VALUES (120);
INSERT INTO MyNumbers (num) VALUES (22);
INSERT INTO MyNumbers (num) VALUES (89);
INSERT INTO MyNumbers (num) VALUES (-43);
INSERT INTO MyNumbers (num) VALUES (-35);
INSERT INTO MyNumbers (num) VALUES (-35);
INSERT INTO MyNumbers (num) VALUES (62);
INSERT INTO MyNumbers (num) VALUES (-43);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (89);
INSERT INTO [MyNumbers] ([num]) VALUES (62);
INSERT INTO [MyNumbers] ([num]) VALUES (120);
INSERT INTO [MyNumbers] ([num]) VALUES (22);
INSERT INTO [MyNumbers] ([num]) VALUES (89);
INSERT INTO [MyNumbers] ([num]) VALUES (-43);
INSERT INTO [MyNumbers] ([num]) VALUES (-35);
INSERT INTO [MyNumbers] ([num]) VALUES (-35);
INSERT INTO [MyNumbers] ([num]) VALUES (62);
INSERT INTO [MyNumbers] ([num]) VALUES (-43);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO MyNumbers (num) VALUES (-42);
INSERT INTO MyNumbers (num) VALUES (-30);
INSERT INTO MyNumbers (num) VALUES (-39);
INSERT INTO MyNumbers (num) VALUES (143);
INSERT INTO MyNumbers (num) VALUES (51);
INSERT INTO MyNumbers (num) VALUES (88);
INSERT INTO MyNumbers (num) VALUES (-39);
INSERT INTO MyNumbers (num) VALUES (88);
INSERT INTO MyNumbers (num) VALUES (-30);
INSERT INTO MyNumbers (num) VALUES (150);
INSERT INTO MyNumbers (num) VALUES (150);
INSERT INTO MyNumbers (num) VALUES (-19);
INSERT INTO MyNumbers (num) VALUES (51);
INSERT INTO MyNumbers (num) VALUES (150);
INSERT INTO MyNumbers (num) VALUES (51);
INSERT INTO MyNumbers (num) VALUES (-30);
INSERT INTO MyNumbers (num) VALUES (51);
INSERT INTO MyNumbers (num) VALUES (150);
INSERT INTO MyNumbers (num) VALUES (-30);
INSERT INTO MyNumbers (num) VALUES (-39);
INSERT INTO MyNumbers (num) VALUES (143);
INSERT INTO MyNumbers (num) VALUES (143);
INSERT INTO MyNumbers (num) VALUES (143);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [MyNumbers] ([num]) VALUES (-42);
INSERT INTO [MyNumbers] ([num]) VALUES (-30);
INSERT INTO [MyNumbers] ([num]) VALUES (-39);
INSERT INTO [MyNumbers] ([num]) VALUES (143);
INSERT INTO [MyNumbers] ([num]) VALUES (51);
INSERT INTO [MyNumbers] ([num]) VALUES (88);
INSERT INTO [MyNumbers] ([num]) VALUES (-39);
INSERT INTO [MyNumbers] ([num]) VALUES (88);
INSERT INTO [MyNumbers] ([num]) VALUES (-30);
INSERT INTO [MyNumbers] ([num]) VALUES (150);
INSERT INTO [MyNumbers] ([num]) VALUES (150);
INSERT INTO [MyNumbers] ([num]) VALUES (-19);
INSERT INTO [MyNumbers] ([num]) VALUES (51);
INSERT INTO [MyNumbers] ([num]) VALUES (150);
INSERT INTO [MyNumbers] ([num]) VALUES (51);
INSERT INTO [MyNumbers] ([num]) VALUES (-30);
INSERT INTO [MyNumbers] ([num]) VALUES (51);
INSERT INTO [MyNumbers] ([num]) VALUES (150);
INSERT INTO [MyNumbers] ([num]) VALUES (-30);
INSERT INTO [MyNumbers] ([num]) VALUES (-39);
INSERT INTO [MyNumbers] ([num]) VALUES (143);
INSERT INTO [MyNumbers] ([num]) VALUES (143);
INSERT INTO [MyNumbers] ([num]) VALUES (143);
```
