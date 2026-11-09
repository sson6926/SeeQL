---
title: "Đánh giá biểu thức logic"
slug: "danh-gia-bieu-thuc-logic"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Variables`

| Column Name | Type |
| :--- | :--- |
| name | varchar |
| value | int |

`name` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa tên các biến và giá trị số nguyên tương ứng của chúng.

Bảng: `Expressions`

| Column Name | Type |
| :--- | :--- |
| left_operand | varchar |
| operator | enum |
| right_operand | varchar |

Tổ hợp `(left_operand, operator, right_operand)` là khóa chính của bảng này.  
Bảng này chứa các biểu thức logic cần được đánh giá.  
`operator` là kiểu ENUM nhận một trong ba giá trị ('<', '>', '=').  
Các biến trong `left_operand` và `right_operand` được đảm bảo luôn tồn tại trong bảng `Variables`.

Viết giải pháp SQL để đánh giá kết quả của từng biểu thức boolean trong bảng `Expressions`.  
Nếu biểu thức đúng, trả về `'true'`, ngược lại trả về `'false'`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Variables`:

| name | value |
| :--- | :--- |
| x | 66 |
| y | 77 |

Bảng `Expressions`:

| left_operand | operator | right_operand |
| :--- | :--- | :--- |
| x | > | y |
| x | < | y |
| x | = | y |
| y | > | x |
| y | < | x |
| x | = | x |

#### Kết quả đầu ra (Output):

| left_operand | operator | right_operand | value |
| :--- | :--- | :--- | :--- |
| x | > | y | false |
| x | < | y | true |
| x | = | y | false |
| y | > | x | true |
| y | < | x | false |
| x | = | x | true |

#### Giải thích:

Vì x = 66 và y = 77:
- x > y (66 > 77) -> false
- x < y (66 < 77) -> true
- x = y (66 = 77) -> false
- y > x (77 > 66) -> true
- y < x (77 < 66) -> false
- x = x (66 = 66) -> true

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    e.left_operand,
    e.operator,
    e.right_operand,
    CASE
        WHEN e.operator = '>' AND v1.value > v2.value THEN 'true'
        WHEN e.operator = '<' AND v1.value < v2.value THEN 'true'
        WHEN e.operator = '=' AND v1.value = v2.value THEN 'true'
        ELSE 'false'
    END AS value
FROM Expressions e
JOIN Variables v1 ON e.left_operand = v1.name
JOIN Variables v2 ON e.right_operand = v2.name;
```

```sql:solution:mssql
SELECT
    e.[left_operand],
    e.[operator],
    e.[right_operand],
    CASE
        WHEN e.[operator] = '>' AND v1.[value] > v2.[value] THEN 'true'
        WHEN e.[operator] = '<' AND v1.[value] < v2.[value] THEN 'true'
        WHEN e.[operator] = '=' AND v1.[value] = v2.[value] THEN 'true'
        ELSE 'false'
    END AS value
FROM [Expressions] e
JOIN [Variables] v1 ON e.[left_operand] = v1.[name]
JOIN [Variables] v2 ON e.[right_operand] = v2.[name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Variables (
    name VARCHAR(3),
    value INT
);

CREATE TABLE IF NOT EXISTS Expressions (
    left_operand VARCHAR(3),
    operator ENUM('>', '<', '='),
    right_operand VARCHAR(3)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Variables')
CREATE TABLE [Variables] (
    [name] VARCHAR(3),
    [value] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Expressions')
CREATE TABLE [Expressions] (
    [left_operand] VARCHAR(3),
    [operator] VARCHAR(1),
    [right_operand] VARCHAR(3)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Variables (name, value) VALUES ('x', '66');

INSERT INTO Variables (name, value) VALUES ('y', '77');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '>', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '<', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '>', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '<', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'x');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('x', 66);

INSERT INTO [Variables] ([name], [value]) VALUES ('y', 77);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '>', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '<', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '=', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '>', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '<', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '=', 'x');
```

```testcase:002-sample:sample:mysql
INSERT INTO Variables (name, value) VALUES ('x', '66');

INSERT INTO Variables (name, value) VALUES ('x', '66');

INSERT INTO Variables (name, value) VALUES ('y', '77');

INSERT INTO Variables (name, value) VALUES ('y', '77');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '>', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '>', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '<', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '<', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '>', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '>', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '<', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '<', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'x');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '=', 'x');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('x', 66);

INSERT INTO [Variables] ([name], [value]) VALUES ('x', 66);

INSERT INTO [Variables] ([name], [value]) VALUES ('y', 77);

INSERT INTO [Variables] ([name], [value]) VALUES ('y', 77);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '>', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '>', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '<', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '<', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '=', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '=', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '>', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '>', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '<', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '<', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '=', 'x');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '=', 'x');
```

```testcase:003-sample:sample:mysql
INSERT INTO Variables (name, value) VALUES ('x', '66');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('x', 66);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '10');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'a');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 10);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'a');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('x', '-10');

INSERT INTO Variables (name, value) VALUES ('y', '-20');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '>', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '<', 'y');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('x', -10);

INSERT INTO [Variables] ([name], [value]) VALUES ('y', -20);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '>', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '<', 'y');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '0');

INSERT INTO Variables (name, value) VALUES ('b', '0');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'b');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 0);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 0);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'b');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('p', '5');

INSERT INTO Variables (name, value) VALUES ('q', '5');

INSERT INTO Variables (name, value) VALUES ('r', '5');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('p', '=', 'q');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('q', '=', 'r');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('p', 5);

INSERT INTO [Variables] ([name], [value]) VALUES ('q', 5);

INSERT INTO [Variables] ([name], [value]) VALUES ('r', 5);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('p', '=', 'q');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('q', '=', 'r');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('x', '1');

INSERT INTO Variables (name, value) VALUES ('y', '2');

INSERT INTO Variables (name, value) VALUES ('z', '3');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('x', '<', 'y');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('y', '<', 'z');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('z', '<', 'x');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('x', 1);

INSERT INTO [Variables] ([name], [value]) VALUES ('y', 2);

INSERT INTO [Variables] ([name], [value]) VALUES ('z', 3);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('x', '<', 'y');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('y', '<', 'z');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('z', '<', 'x');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-21');

INSERT INTO Variables (name, value) VALUES ('b', '8');

INSERT INTO Variables (name, value) VALUES ('c', '7');

INSERT INTO Variables (name, value) VALUES ('d', '20');

INSERT INTO Variables (name, value) VALUES ('e', '-43');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '<', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '<', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'c');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -21);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 8);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 7);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 20);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', -43);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '<', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '<', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'c');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '16');

INSERT INTO Variables (name, value) VALUES ('b', '-10');

INSERT INTO Variables (name, value) VALUES ('c', '-42');

INSERT INTO Variables (name, value) VALUES ('d', '16');

INSERT INTO Variables (name, value) VALUES ('e', '-28');

INSERT INTO Variables (name, value) VALUES ('f', '30');

INSERT INTO Variables (name, value) VALUES ('g', '48');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('f', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('f', '<', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('g', '=', 'f');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 16);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -10);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -42);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 16);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', -28);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', 30);

INSERT INTO [Variables] ([name], [value]) VALUES ('g', 48);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('f', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('f', '<', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('g', '=', 'f');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-32');

INSERT INTO Variables (name, value) VALUES ('b', '4');

INSERT INTO Variables (name, value) VALUES ('c', '-4');

INSERT INTO Variables (name, value) VALUES ('d', '-31');

INSERT INTO Variables (name, value) VALUES ('e', '-27');

INSERT INTO Variables (name, value) VALUES ('f', '-45');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '=', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('f', '<', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '=', 'e');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -32);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 4);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -4);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', -31);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', -27);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', -45);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '=', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('f', '<', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '=', 'e');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '35');

INSERT INTO Variables (name, value) VALUES ('b', '-44');

INSERT INTO Variables (name, value) VALUES ('c', '-16');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'b');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 35);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -44);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -16);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'b');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '24');

INSERT INTO Variables (name, value) VALUES ('b', '-19');

INSERT INTO Variables (name, value) VALUES ('c', '-46');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'c');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 24);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -19);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -46);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'c');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-41');

INSERT INTO Variables (name, value) VALUES ('b', '-45');

INSERT INTO Variables (name, value) VALUES ('c', '-25');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '>', 'a');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -41);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -45);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -25);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '>', 'a');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-1');

INSERT INTO Variables (name, value) VALUES ('b', '35');

INSERT INTO Variables (name, value) VALUES ('c', '29');

INSERT INTO Variables (name, value) VALUES ('d', '-29');

INSERT INTO Variables (name, value) VALUES ('e', '-8');

INSERT INTO Variables (name, value) VALUES ('f', '-48');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'f');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('f', '>', 'f');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'c');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -1);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 35);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 29);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', -29);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', -8);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', -48);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'f');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('f', '>', 'f');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'c');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '39');

INSERT INTO Variables (name, value) VALUES ('b', '-10');

INSERT INTO Variables (name, value) VALUES ('c', '41');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'c');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 39);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -10);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 41);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'c');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '24');

INSERT INTO Variables (name, value) VALUES ('b', '42');

INSERT INTO Variables (name, value) VALUES ('c', '22');

INSERT INTO Variables (name, value) VALUES ('d', '33');

INSERT INTO Variables (name, value) VALUES ('e', '26');

INSERT INTO Variables (name, value) VALUES ('f', '23');

INSERT INTO Variables (name, value) VALUES ('g', '17');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'g');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'f');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '=', 'f');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '>', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('f', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('f', '>', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'g');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 24);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 42);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 22);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 33);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', 26);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', 23);

INSERT INTO [Variables] ([name], [value]) VALUES ('g', 17);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'g');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'f');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '=', 'f');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '>', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('f', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('f', '>', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'g');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '41');

INSERT INTO Variables (name, value) VALUES ('b', '-6');

INSERT INTO Variables (name, value) VALUES ('c', '-39');

INSERT INTO Variables (name, value) VALUES ('d', '42');

INSERT INTO Variables (name, value) VALUES ('e', '23');

INSERT INTO Variables (name, value) VALUES ('f', '23');

INSERT INTO Variables (name, value) VALUES ('g', '46');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('g', '=', 'f');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '=', 'f');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'g');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('g', '<', 'e');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 41);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -6);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -39);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 42);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', 23);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', 23);

INSERT INTO [Variables] ([name], [value]) VALUES ('g', 46);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('g', '=', 'f');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '=', 'f');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'g');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('g', '<', 'e');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-46');

INSERT INTO Variables (name, value) VALUES ('b', '-6');

INSERT INTO Variables (name, value) VALUES ('c', '36');

INSERT INTO Variables (name, value) VALUES ('d', '0');

INSERT INTO Variables (name, value) VALUES ('e', '40');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '>', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'e');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -46);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -6);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 36);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 0);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', 40);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '>', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'e');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '22');

INSERT INTO Variables (name, value) VALUES ('b', '5');

INSERT INTO Variables (name, value) VALUES ('c', '-47');

INSERT INTO Variables (name, value) VALUES ('d', '21');

INSERT INTO Variables (name, value) VALUES ('e', '19');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'e');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'e');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', 22);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 5);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -47);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 21);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', 19);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'e');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'e');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-47');

INSERT INTO Variables (name, value) VALUES ('b', '-47');

INSERT INTO Variables (name, value) VALUES ('c', '40');

INSERT INTO Variables (name, value) VALUES ('d', '36');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'a');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -47);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', -47);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 40);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 36);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'a');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-5');

INSERT INTO Variables (name, value) VALUES ('b', '6');

INSERT INTO Variables (name, value) VALUES ('c', '-46');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '<', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'a');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -5);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 6);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', -46);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '<', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'a');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-25');

INSERT INTO Variables (name, value) VALUES ('b', '45');

INSERT INTO Variables (name, value) VALUES ('c', '37');

INSERT INTO Variables (name, value) VALUES ('d', '9');

INSERT INTO Variables (name, value) VALUES ('e', '-5');

INSERT INTO Variables (name, value) VALUES ('f', '23');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '=', 'a');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '>', 'd');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -25);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 45);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 37);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', 9);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', -5);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', 23);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '=', 'a');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '>', 'd');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Variables (name, value) VALUES ('a', '-22');

INSERT INTO Variables (name, value) VALUES ('b', '21');

INSERT INTO Variables (name, value) VALUES ('c', '47');

INSERT INTO Variables (name, value) VALUES ('d', '-4');

INSERT INTO Variables (name, value) VALUES ('e', '33');

INSERT INTO Variables (name, value) VALUES ('f', '-48');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('e', '<', 'd');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '=', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('d', '>', 'b');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('b', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '<', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('a', '>', 'c');

INSERT INTO Expressions (left_operand, operator, right_operand) VALUES ('c', '>', 'd');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Variables] ([name], [value]) VALUES ('a', -22);

INSERT INTO [Variables] ([name], [value]) VALUES ('b', 21);

INSERT INTO [Variables] ([name], [value]) VALUES ('c', 47);

INSERT INTO [Variables] ([name], [value]) VALUES ('d', -4);

INSERT INTO [Variables] ([name], [value]) VALUES ('e', 33);

INSERT INTO [Variables] ([name], [value]) VALUES ('f', -48);

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('e', '<', 'd');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '=', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('d', '>', 'b');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('b', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '<', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('a', '>', 'c');

INSERT INTO [Expressions] ([left_operand], [operator], [right_operand]) VALUES ('c', '>', 'd');
```
