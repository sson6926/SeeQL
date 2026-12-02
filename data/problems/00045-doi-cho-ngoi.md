---
title: "Đổi chỗ ngồi"
slug: "doi-cho-ngoi"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN", "WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Seat`

| Column Name | Type |
| :--- | :--- |
| id | int |
| student | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng chứa số thứ tự ghế (`id`) và tên của học sinh (`student`) đang ngồi ở ghế đó. `id` là chuỗi số nguyên liên tiếp tăng dần bắt đầu từ 1.

Viết giải pháp SQL để hoán đổi vị trí chỗ ngồi của mỗi hai học sinh ngồi cạnh nhau liên tiếp. Nếu tổng số học sinh là một số lẻ, vị trí của học sinh ngồi ở ghế cuối cùng sẽ giữ nguyên không đổi.

Trả về bảng kết quả được sắp xếp theo `id` **tăng dần**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Seat`:

| id | student |
| :--- | :--- |
| 1 | Abbot |
| 2 | Doris |
| 3 | Emerson |
| 4 | Green |
| 5 | Jeames |

#### Kết quả đầu ra (Output):

| id | student |
| :--- | :--- |
| 1 | Doris |
| 2 | Abbot |
| 3 | Green |
| 4 | Emerson |
| 5 | Jeames |

#### Giải thích:

- Học sinh ngồi ghế 1 (Abbot) đổi chỗ với học sinh ngồi ghế 2 (Doris).
- Học sinh ngồi ghế 3 (Emerson) đổi chỗ với học sinh ngồi ghế 4 (Green).
- Tổng số học sinh là 5 (số lẻ), do đó học sinh ở ghế cuối cùng là Jeames (ghế 5) vẫn giữ nguyên vị trí.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CASE
        WHEN id % 2 = 1 AND id = (SELECT COUNT(1) FROM Seat) THEN id
        WHEN id % 2 = 1 THEN id + 1
        ELSE id - 1
    END AS id,
    student
FROM Seat
ORDER BY id;
```

```sql:solution:mssql
SELECT
    CASE
        WHEN [id] % 2 = 1 AND [id] = (SELECT COUNT(1) FROM [Seat]) THEN [id]
        WHEN [id] % 2 = 1 THEN [id] + 1
        ELSE [id] - 1
    END AS [id],
    [student]
FROM [Seat]
ORDER BY [id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Seat (
    id INT,
    student VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Seat')
CREATE TABLE [Seat] (
    [id] INT,
    [student] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Abbot');
INSERT INTO Seat (id, student) VALUES (2, 'Doris');
INSERT INTO Seat (id, student) VALUES (3, 'Emerson');
INSERT INTO Seat (id, student) VALUES (4, 'Green');
INSERT INTO Seat (id, student) VALUES (5, 'Jeames');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Abbot');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Doris');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Emerson');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Green');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Jeames');
```

```testcase:002-sample:sample:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Alice');
INSERT INTO Seat (id, student) VALUES (2, 'Bob');
INSERT INTO Seat (id, student) VALUES (3, 'Charlie');
INSERT INTO Seat (id, student) VALUES (4, 'Diana');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Alice');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bob');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Charlie');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Diana');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Solo');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Solo');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Alpha');
INSERT INTO Seat (id, student) VALUES (2, 'Beta');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Alpha');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Beta');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
INSERT INTO Seat (id, student) VALUES (13, 'Mason_13');
INSERT INTO Seat (id, student) VALUES (14, 'Nora_14');
INSERT INTO Seat (id, student) VALUES (15, 'Oscar_15');
INSERT INTO Seat (id, student) VALUES (16, 'Penny_16');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
INSERT INTO [Seat] ([id], [student]) VALUES (13, 'Mason_13');
INSERT INTO [Seat] ([id], [student]) VALUES (14, 'Nora_14');
INSERT INTO [Seat] ([id], [student]) VALUES (15, 'Oscar_15');
INSERT INTO [Seat] ([id], [student]) VALUES (16, 'Penny_16');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
INSERT INTO Seat (id, student) VALUES (13, 'Mason_13');
INSERT INTO Seat (id, student) VALUES (14, 'Nora_14');
INSERT INTO Seat (id, student) VALUES (15, 'Oscar_15');
INSERT INTO Seat (id, student) VALUES (16, 'Penny_16');
INSERT INTO Seat (id, student) VALUES (17, 'Quinn_17');
INSERT INTO Seat (id, student) VALUES (18, 'Riley_18');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
INSERT INTO [Seat] ([id], [student]) VALUES (13, 'Mason_13');
INSERT INTO [Seat] ([id], [student]) VALUES (14, 'Nora_14');
INSERT INTO [Seat] ([id], [student]) VALUES (15, 'Oscar_15');
INSERT INTO [Seat] ([id], [student]) VALUES (16, 'Penny_16');
INSERT INTO [Seat] ([id], [student]) VALUES (17, 'Quinn_17');
INSERT INTO [Seat] ([id], [student]) VALUES (18, 'Riley_18');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
INSERT INTO Seat (id, student) VALUES (13, 'Mason_13');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
INSERT INTO [Seat] ([id], [student]) VALUES (13, 'Mason_13');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
INSERT INTO Seat (id, student) VALUES (13, 'Mason_13');
INSERT INTO Seat (id, student) VALUES (14, 'Nora_14');
INSERT INTO Seat (id, student) VALUES (15, 'Oscar_15');
INSERT INTO Seat (id, student) VALUES (16, 'Penny_16');
INSERT INTO Seat (id, student) VALUES (17, 'Quinn_17');
INSERT INTO Seat (id, student) VALUES (18, 'Riley_18');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
INSERT INTO [Seat] ([id], [student]) VALUES (13, 'Mason_13');
INSERT INTO [Seat] ([id], [student]) VALUES (14, 'Nora_14');
INSERT INTO [Seat] ([id], [student]) VALUES (15, 'Oscar_15');
INSERT INTO [Seat] ([id], [student]) VALUES (16, 'Penny_16');
INSERT INTO [Seat] ([id], [student]) VALUES (17, 'Quinn_17');
INSERT INTO [Seat] ([id], [student]) VALUES (18, 'Riley_18');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
INSERT INTO Seat (id, student) VALUES (12, 'Lily_12');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
INSERT INTO [Seat] ([id], [student]) VALUES (12, 'Lily_12');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
INSERT INTO Seat (id, student) VALUES (8, 'Hannah_8');
INSERT INTO Seat (id, student) VALUES (9, 'Ian_9');
INSERT INTO Seat (id, student) VALUES (10, 'Julia_10');
INSERT INTO Seat (id, student) VALUES (11, 'Kevin_11');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
INSERT INTO [Seat] ([id], [student]) VALUES (8, 'Hannah_8');
INSERT INTO [Seat] ([id], [student]) VALUES (9, 'Ian_9');
INSERT INTO [Seat] ([id], [student]) VALUES (10, 'Julia_10');
INSERT INTO [Seat] ([id], [student]) VALUES (11, 'Kevin_11');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Seat (id, student) VALUES (1, 'Arthur_1');
INSERT INTO Seat (id, student) VALUES (2, 'Bella_2');
INSERT INTO Seat (id, student) VALUES (3, 'Colin_3');
INSERT INTO Seat (id, student) VALUES (4, 'Daisy_4');
INSERT INTO Seat (id, student) VALUES (5, 'Ethan_5');
INSERT INTO Seat (id, student) VALUES (6, 'Fiona_6');
INSERT INTO Seat (id, student) VALUES (7, 'George_7');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Seat] ([id], [student]) VALUES (1, 'Arthur_1');
INSERT INTO [Seat] ([id], [student]) VALUES (2, 'Bella_2');
INSERT INTO [Seat] ([id], [student]) VALUES (3, 'Colin_3');
INSERT INTO [Seat] ([id], [student]) VALUES (4, 'Daisy_4');
INSERT INTO [Seat] ([id], [student]) VALUES (5, 'Ethan_5');
INSERT INTO [Seat] ([id], [student]) VALUES (6, 'Fiona_6');
INSERT INTO [Seat] ([id], [student]) VALUES (7, 'George_7');
```
