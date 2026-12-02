---
title: "Các ghế trống liên tiếp"
slug: "cac-ghe-trong-lien-tiep"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Cinema`

| Column Name | Type |
| :--- | :--- |
| seat_id | int |
| free | bool |

`seat_id` là khóa chính tự tăng của bảng này.  
Mỗi dòng trong bảng này cho biết ghế thứ `seat_id` có còn trống hay không (`1` hoặc `true` biểu thị ghế đang trống, `0` hoặc `false` biểu thị ghế đã có người ngồi).

Viết truy vấn SQL để tìm tất cả các ghế còn trống liên tiếp (có từ **hai ghế trống kề nhau trở lên**) trong rạp chiếu phim.

Trả về bảng kết quả gồm cột `seat_id` sắp xếp theo `seat_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Cinema`:

| seat_id | free |
| :--- | :--- |
| 1 | 1 |
| 2 | 0 |
| 3 | 1 |
| 4 | 1 |
| 5 | 1 |

#### Kết quả đầu ra (Output):

| seat_id |
| :--- |
| 3 |
| 4 |
| 5 |

#### Giải thích:

- Ghế 1 trống nhưng các ghế liền kề không trống.
- Ghế 3, 4, 5 đều trống và đứng liền kề nhau, do đó cả 3 ghế này đều được trả về.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT a.seat_id
FROM Cinema a
JOIN Cinema b ON ABS(a.seat_id - b.seat_id) = 1
WHERE a.free = 1 AND b.free = 1
ORDER BY a.seat_id ASC;
```

```sql:solution:mssql
SELECT DISTINCT a.[seat_id]
FROM [Cinema] a
JOIN [Cinema] b ON ABS(a.[seat_id] - b.[seat_id]) = 1
WHERE a.[free] = 1 AND b.[free] = 1
ORDER BY a.[seat_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Cinema (
    seat_id INT,
    free BOOL
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Cinema')
CREATE TABLE [Cinema] (
    [seat_id] INT,
    [free] BIT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
INSERT INTO Cinema (seat_id, free) VALUES (11, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
INSERT INTO Cinema (seat_id, free) VALUES (11, 1);
INSERT INTO Cinema (seat_id, free) VALUES (12, 0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
INSERT INTO Cinema (seat_id, free) VALUES (11, 0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
INSERT INTO Cinema (seat_id, free) VALUES (11, 1);
INSERT INTO Cinema (seat_id, free) VALUES (12, 0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
INSERT INTO Cinema (seat_id, free) VALUES (11, 0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 0);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 0);
INSERT INTO Cinema (seat_id, free) VALUES (11, 1);
INSERT INTO Cinema (seat_id, free) VALUES (12, 0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
```
