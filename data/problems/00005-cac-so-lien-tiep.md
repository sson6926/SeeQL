---
title: "Các số liên tiếp"
slug: "cac-so-lien-tiep"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Logs`

| Column Name | Type |
| :--- | :--- |
| id | int |
| num | int |

`id` là khóa chính tự tăng (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này ghi lại một số nguyên `num`.

Tìm tất cả các số xuất hiện ít nhất ba lần liên tiếp (tức xuất hiện liên tục trong 3 hàng có `id` liền kề nhau).

Trả về bảng kết quả gồm cột `ConsecutiveNums` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Logs`:

| id | num |
| :--- | :--- |
| 1 | 1 |
| 2 | 1 |
| 3 | 1 |
| 4 | 2 |
| 5 | 1 |
| 6 | 2 |
| 7 | 2 |

#### Kết quả đầu ra (Output):

| ConsecutiveNums |
| :--- |
| 1 |

#### Giải thích:

Số 1 là số duy nhất xuất hiện ít nhất 3 lần liên tiếp (ở các id 1, 2, 3).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT l1.num AS ConsecutiveNums
FROM Logs l1
JOIN Logs l2 ON l1.id = l2.id - 1 AND l1.num = l2.num
JOIN Logs l3 ON l2.id = l3.id - 1 AND l2.num = l3.num;
```

```sql:solution:mssql
SELECT DISTINCT l1.[num] AS [ConsecutiveNums]
FROM [Logs] l1
JOIN [Logs] l2 ON l1.[id] = l2.[id] - 1 AND l1.[num] = l2.[num]
JOIN [Logs] l3 ON l2.[id] = l3.[id] - 1 AND l2.[num] = l3.[num];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Logs (id INT, num INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Logs')
CREATE TABLE [Logs] (
    [id] INT,
    [num] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (4, 2);
INSERT INTO Logs (id, num) VALUES (5, 1);
INSERT INTO Logs (id, num) VALUES (6, 2);
INSERT INTO Logs (id, num) VALUES (7, 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 2);
INSERT INTO Logs (id, num) VALUES (4, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 2);
```

```testcase:003-sample:sample:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (4, 1);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 1);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 5);
INSERT INTO Logs (id, num) VALUES (2, 5);
INSERT INTO Logs (id, num) VALUES (3, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 5);
INSERT INTO Logs (id, num) VALUES (2, 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (4, 2);
INSERT INTO Logs (id, num) VALUES (5, 2);
INSERT INTO Logs (id, num) VALUES (6, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (5, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, -1);
INSERT INTO Logs (id, num) VALUES (2, -1);
INSERT INTO Logs (id, num) VALUES (3, -1);
INSERT INTO Logs (id, num) VALUES (4, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, -1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, -1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, -1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 0);
INSERT INTO Logs (id, num) VALUES (2, 0);
INSERT INTO Logs (id, num) VALUES (3, 0);
INSERT INTO Logs (id, num) VALUES (4, 0);
INSERT INTO Logs (id, num) VALUES (5, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 0);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 0);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 0);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 0);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 5);
INSERT INTO Logs (id, num) VALUES (2, 3);
INSERT INTO Logs (id, num) VALUES (3, 3);
INSERT INTO Logs (id, num) VALUES (4, 1);
INSERT INTO Logs (id, num) VALUES (5, 1);
INSERT INTO Logs (id, num) VALUES (6, 1);
INSERT INTO Logs (id, num) VALUES (7, 4);
INSERT INTO Logs (id, num) VALUES (8, 4);
INSERT INTO Logs (id, num) VALUES (9, 6);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 4);
INSERT INTO Logs (id, num) VALUES (12, 4);
INSERT INTO Logs (id, num) VALUES (13, 4);
INSERT INTO Logs (id, num) VALUES (14, 5);
INSERT INTO Logs (id, num) VALUES (15, 5);
INSERT INTO Logs (id, num) VALUES (16, 4);
INSERT INTO Logs (id, num) VALUES (17, 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (4, 5);
INSERT INTO Logs (id, num) VALUES (5, 4);
INSERT INTO Logs (id, num) VALUES (6, 4);
INSERT INTO Logs (id, num) VALUES (7, 4);
INSERT INTO Logs (id, num) VALUES (8, 4);
INSERT INTO Logs (id, num) VALUES (9, 4);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 4);
INSERT INTO Logs (id, num) VALUES (12, 4);
INSERT INTO Logs (id, num) VALUES (13, 4);
INSERT INTO Logs (id, num) VALUES (14, 5);
INSERT INTO Logs (id, num) VALUES (15, 5);
INSERT INTO Logs (id, num) VALUES (16, 1);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 1);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 4);
INSERT INTO Logs (id, num) VALUES (2, 6);
INSERT INTO Logs (id, num) VALUES (3, 6);
INSERT INTO Logs (id, num) VALUES (4, 4);
INSERT INTO Logs (id, num) VALUES (5, 1);
INSERT INTO Logs (id, num) VALUES (6, 1);
INSERT INTO Logs (id, num) VALUES (7, 1);
INSERT INTO Logs (id, num) VALUES (8, 1);
INSERT INTO Logs (id, num) VALUES (9, 3);
INSERT INTO Logs (id, num) VALUES (10, 3);
INSERT INTO Logs (id, num) VALUES (11, 3);
INSERT INTO Logs (id, num) VALUES (12, 3);
INSERT INTO Logs (id, num) VALUES (13, 3);
INSERT INTO Logs (id, num) VALUES (14, 3);
INSERT INTO Logs (id, num) VALUES (15, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 3);
INSERT INTO Logs (id, num) VALUES (2, 3);
INSERT INTO Logs (id, num) VALUES (3, 3);
INSERT INTO Logs (id, num) VALUES (4, 3);
INSERT INTO Logs (id, num) VALUES (5, 2);
INSERT INTO Logs (id, num) VALUES (6, 2);
INSERT INTO Logs (id, num) VALUES (7, 3);
INSERT INTO Logs (id, num) VALUES (8, 5);
INSERT INTO Logs (id, num) VALUES (9, 5);
INSERT INTO Logs (id, num) VALUES (10, 2);
INSERT INTO Logs (id, num) VALUES (11, 2);
INSERT INTO Logs (id, num) VALUES (12, 2);
INSERT INTO Logs (id, num) VALUES (13, 2);
INSERT INTO Logs (id, num) VALUES (14, 2);
INSERT INTO Logs (id, num) VALUES (15, 2);
INSERT INTO Logs (id, num) VALUES (16, 5);
INSERT INTO Logs (id, num) VALUES (17, 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 4);
INSERT INTO Logs (id, num) VALUES (2, 4);
INSERT INTO Logs (id, num) VALUES (3, 4);
INSERT INTO Logs (id, num) VALUES (4, 4);
INSERT INTO Logs (id, num) VALUES (5, 4);
INSERT INTO Logs (id, num) VALUES (6, 3);
INSERT INTO Logs (id, num) VALUES (7, 4);
INSERT INTO Logs (id, num) VALUES (8, 4);
INSERT INTO Logs (id, num) VALUES (9, 4);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 4);
INSERT INTO Logs (id, num) VALUES (12, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (4, 1);
INSERT INTO Logs (id, num) VALUES (5, 1);
INSERT INTO Logs (id, num) VALUES (6, 5);
INSERT INTO Logs (id, num) VALUES (7, 5);
INSERT INTO Logs (id, num) VALUES (8, 3);
INSERT INTO Logs (id, num) VALUES (9, 4);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 5);
INSERT INTO Logs (id, num) VALUES (12, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 2);
INSERT INTO Logs (id, num) VALUES (2, 2);
INSERT INTO Logs (id, num) VALUES (3, 2);
INSERT INTO Logs (id, num) VALUES (4, 2);
INSERT INTO Logs (id, num) VALUES (5, 2);
INSERT INTO Logs (id, num) VALUES (6, 2);
INSERT INTO Logs (id, num) VALUES (7, 4);
INSERT INTO Logs (id, num) VALUES (8, 4);
INSERT INTO Logs (id, num) VALUES (9, 4);
INSERT INTO Logs (id, num) VALUES (10, 6);
INSERT INTO Logs (id, num) VALUES (11, 1);
INSERT INTO Logs (id, num) VALUES (12, 3);
INSERT INTO Logs (id, num) VALUES (13, 6);
INSERT INTO Logs (id, num) VALUES (14, 6);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 6);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 4);
INSERT INTO Logs (id, num) VALUES (2, 4);
INSERT INTO Logs (id, num) VALUES (3, 4);
INSERT INTO Logs (id, num) VALUES (4, 4);
INSERT INTO Logs (id, num) VALUES (5, 4);
INSERT INTO Logs (id, num) VALUES (6, 4);
INSERT INTO Logs (id, num) VALUES (7, 5);
INSERT INTO Logs (id, num) VALUES (8, 5);
INSERT INTO Logs (id, num) VALUES (9, 4);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 6);
INSERT INTO Logs (id, num) VALUES (12, 6);
INSERT INTO Logs (id, num) VALUES (13, 6);
INSERT INTO Logs (id, num) VALUES (14, 6);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 6);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 6);
INSERT INTO Logs (id, num) VALUES (3, 6);
INSERT INTO Logs (id, num) VALUES (4, 6);
INSERT INTO Logs (id, num) VALUES (5, 6);
INSERT INTO Logs (id, num) VALUES (6, 5);
INSERT INTO Logs (id, num) VALUES (7, 5);
INSERT INTO Logs (id, num) VALUES (8, 5);
INSERT INTO Logs (id, num) VALUES (9, 3);
INSERT INTO Logs (id, num) VALUES (10, 3);
INSERT INTO Logs (id, num) VALUES (11, 2);
INSERT INTO Logs (id, num) VALUES (12, 2);
INSERT INTO Logs (id, num) VALUES (13, 3);
INSERT INTO Logs (id, num) VALUES (14, 3);
INSERT INTO Logs (id, num) VALUES (15, 3);
INSERT INTO Logs (id, num) VALUES (16, 4);
INSERT INTO Logs (id, num) VALUES (17, 4);
INSERT INTO Logs (id, num) VALUES (18, 4);
INSERT INTO Logs (id, num) VALUES (19, 4);
INSERT INTO Logs (id, num) VALUES (20, 2);
INSERT INTO Logs (id, num) VALUES (21, 2);
INSERT INTO Logs (id, num) VALUES (22, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (18, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (19, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (20, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (21, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (22, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 5);
INSERT INTO Logs (id, num) VALUES (2, 5);
INSERT INTO Logs (id, num) VALUES (3, 5);
INSERT INTO Logs (id, num) VALUES (4, 5);
INSERT INTO Logs (id, num) VALUES (5, 5);
INSERT INTO Logs (id, num) VALUES (6, 1);
INSERT INTO Logs (id, num) VALUES (7, 5);
INSERT INTO Logs (id, num) VALUES (8, 5);
INSERT INTO Logs (id, num) VALUES (9, 5);
INSERT INTO Logs (id, num) VALUES (10, 5);
INSERT INTO Logs (id, num) VALUES (11, 4);
INSERT INTO Logs (id, num) VALUES (12, 1);
INSERT INTO Logs (id, num) VALUES (13, 1);
INSERT INTO Logs (id, num) VALUES (14, 1);
INSERT INTO Logs (id, num) VALUES (15, 4);
INSERT INTO Logs (id, num) VALUES (16, 4);
INSERT INTO Logs (id, num) VALUES (17, 4);
INSERT INTO Logs (id, num) VALUES (18, 5);
INSERT INTO Logs (id, num) VALUES (19, 6);
INSERT INTO Logs (id, num) VALUES (20, 6);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (18, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (19, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (20, 6);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 1);
INSERT INTO Logs (id, num) VALUES (2, 1);
INSERT INTO Logs (id, num) VALUES (3, 1);
INSERT INTO Logs (id, num) VALUES (4, 1);
INSERT INTO Logs (id, num) VALUES (5, 1);
INSERT INTO Logs (id, num) VALUES (6, 4);
INSERT INTO Logs (id, num) VALUES (7, 3);
INSERT INTO Logs (id, num) VALUES (8, 3);
INSERT INTO Logs (id, num) VALUES (9, 3);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 4);
INSERT INTO Logs (id, num) VALUES (12, 4);
INSERT INTO Logs (id, num) VALUES (13, 4);
INSERT INTO Logs (id, num) VALUES (14, 5);
INSERT INTO Logs (id, num) VALUES (15, 2);
INSERT INTO Logs (id, num) VALUES (16, 3);
INSERT INTO Logs (id, num) VALUES (17, 4);
INSERT INTO Logs (id, num) VALUES (18, 4);
INSERT INTO Logs (id, num) VALUES (19, 3);
INSERT INTO Logs (id, num) VALUES (20, 3);
INSERT INTO Logs (id, num) VALUES (21, 5);
INSERT INTO Logs (id, num) VALUES (22, 5);
INSERT INTO Logs (id, num) VALUES (23, 2);
INSERT INTO Logs (id, num) VALUES (24, 2);
INSERT INTO Logs (id, num) VALUES (25, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (18, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (19, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (20, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (21, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (22, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (23, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (24, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (25, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 4);
INSERT INTO Logs (id, num) VALUES (2, 4);
INSERT INTO Logs (id, num) VALUES (3, 4);
INSERT INTO Logs (id, num) VALUES (4, 4);
INSERT INTO Logs (id, num) VALUES (5, 5);
INSERT INTO Logs (id, num) VALUES (6, 5);
INSERT INTO Logs (id, num) VALUES (7, 4);
INSERT INTO Logs (id, num) VALUES (8, 4);
INSERT INTO Logs (id, num) VALUES (9, 6);
INSERT INTO Logs (id, num) VALUES (10, 4);
INSERT INTO Logs (id, num) VALUES (11, 4);
INSERT INTO Logs (id, num) VALUES (12, 6);
INSERT INTO Logs (id, num) VALUES (13, 4);
INSERT INTO Logs (id, num) VALUES (14, 2);
INSERT INTO Logs (id, num) VALUES (15, 2);
INSERT INTO Logs (id, num) VALUES (16, 2);
INSERT INTO Logs (id, num) VALUES (17, 4);
INSERT INTO Logs (id, num) VALUES (18, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (18, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 4);
INSERT INTO Logs (id, num) VALUES (2, 2);
INSERT INTO Logs (id, num) VALUES (3, 2);
INSERT INTO Logs (id, num) VALUES (4, 3);
INSERT INTO Logs (id, num) VALUES (5, 3);
INSERT INTO Logs (id, num) VALUES (6, 6);
INSERT INTO Logs (id, num) VALUES (7, 6);
INSERT INTO Logs (id, num) VALUES (8, 6);
INSERT INTO Logs (id, num) VALUES (9, 5);
INSERT INTO Logs (id, num) VALUES (10, 5);
INSERT INTO Logs (id, num) VALUES (11, 5);
INSERT INTO Logs (id, num) VALUES (12, 4);
INSERT INTO Logs (id, num) VALUES (13, 1);
INSERT INTO Logs (id, num) VALUES (14, 2);
INSERT INTO Logs (id, num) VALUES (15, 3);
INSERT INTO Logs (id, num) VALUES (16, 6);
INSERT INTO Logs (id, num) VALUES (17, 6);
INSERT INTO Logs (id, num) VALUES (18, 6);
INSERT INTO Logs (id, num) VALUES (19, 1);
INSERT INTO Logs (id, num) VALUES (20, 1);
INSERT INTO Logs (id, num) VALUES (21, 1);
INSERT INTO Logs (id, num) VALUES (22, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 4);
INSERT INTO [Logs] ([id], [num]) VALUES (13, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (14, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (15, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (16, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (17, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (18, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (19, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (20, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (21, 1);
INSERT INTO [Logs] ([id], [num]) VALUES (22, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 3);
INSERT INTO Logs (id, num) VALUES (2, 3);
INSERT INTO Logs (id, num) VALUES (3, 3);
INSERT INTO Logs (id, num) VALUES (4, 3);
INSERT INTO Logs (id, num) VALUES (5, 2);
INSERT INTO Logs (id, num) VALUES (6, 2);
INSERT INTO Logs (id, num) VALUES (7, 2);
INSERT INTO Logs (id, num) VALUES (8, 5);
INSERT INTO Logs (id, num) VALUES (9, 4);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 4);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Logs (id, num) VALUES (1, 2);
INSERT INTO Logs (id, num) VALUES (2, 2);
INSERT INTO Logs (id, num) VALUES (3, 2);
INSERT INTO Logs (id, num) VALUES (4, 2);
INSERT INTO Logs (id, num) VALUES (5, 3);
INSERT INTO Logs (id, num) VALUES (6, 2);
INSERT INTO Logs (id, num) VALUES (7, 2);
INSERT INTO Logs (id, num) VALUES (8, 5);
INSERT INTO Logs (id, num) VALUES (9, 5);
INSERT INTO Logs (id, num) VALUES (10, 6);
INSERT INTO Logs (id, num) VALUES (11, 6);
INSERT INTO Logs (id, num) VALUES (12, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Logs] ([id], [num]) VALUES (1, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (2, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (3, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (4, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (5, 3);
INSERT INTO [Logs] ([id], [num]) VALUES (6, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (7, 2);
INSERT INTO [Logs] ([id], [num]) VALUES (8, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (9, 5);
INSERT INTO [Logs] ([id], [num]) VALUES (10, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (11, 6);
INSERT INTO [Logs] ([id], [num]) VALUES (12, 2);
```
