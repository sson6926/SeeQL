---
title: "Các bài toán chất lượng thấp"
slug: "cac-bai-toan-chat-luong-thap"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WHERE CLAUSE", "MATH"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Problems`

| Column Name | Type |
| :--- | :--- |
| problem_id | int |
| likes | int |
| dislikes | int |

`problem_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa số lượt thích (`likes`) và số lượt không thích (`dislikes`) của một bài toán.

Một bài toán được coi là **chất lượng thấp** nếu tỷ lệ lượt thích của bài toán đó (số lượt thích chia cho tổng số lượt thích và không thích) **nhỏ hơn 60%** (tức là `< 0.6`).

Viết một giải pháp SQL để tìm mã `problem_id` của tất cả các bài toán chất lượng thấp.

Trả về bảng kết quả được sắp xếp theo `problem_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Problems`:

| problem_id | likes | dislikes |
| :--- | :--- | :--- |
| 6 | 1290 | 425 |
| 11 | 2677 | 8659 |
| 1 | 4446 | 2760 |
| 7 | 8569 | 6086 |
| 13 | 2050 | 4164 |
| 10 | 9002 | 7446 |

#### Kết quả đầu ra (Output):

| problem_id |
| :--- |
| 7 |
| 10 |
| 11 |
| 13 |

#### Giải thích:

- Bài toán 6: Tỷ lệ thích là 1290 / (1290 + 425) = 75.22% (>= 60%).
- Bài toán 11: Tỷ lệ thích là 2677 / (2677 + 8659) = 23.61% (< 60%) -> Chất lượng thấp.
- Bài toán 1: Tỷ lệ thích là 4446 / (4446 + 2760) = 61.70% (>= 60%).
- Bài toán 7: Tỷ lệ thích là 8569 / (8569 + 6086) = 58.47% (< 60%) -> Chất lượng thấp.
- Bài toán 13: Tỷ lệ thích là 2050 / (2050 + 4164) = 32.99% (< 60%) -> Chất lượng thấp.
- Bài toán 10: Tỷ lệ thích là 9002 / (9002 + 7446) = 54.73% (< 60%) -> Chất lượng thấp.
Các bài toán chất lượng thấp được sắp xếp theo `problem_id` tăng dần: 7, 10, 11, 13.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT problem_id
FROM Problems
WHERE likes / (likes + dislikes) < 0.6
ORDER BY problem_id ASC;
```

```sql:solution:mssql
SELECT [problem_id]
FROM [Problems]
WHERE CAST([likes] AS FLOAT) / ([likes] + [dislikes]) < 0.6
ORDER BY [problem_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Problems (
    problem_id INT,
    likes INT,
    dislikes INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Problems')
CREATE TABLE [Problems] (
    [problem_id] INT,
    [likes] INT,
    [dislikes] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (6, 1290, 425);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (11, 2677, 8659);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 4446, 2760);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (7, 8569, 6086);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (13, 2050, 4164);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (10, 9002, 7446);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (6, 1290, 425);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (11, 2677, 8659);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 4446, 2760);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (7, 8569, 6086);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (13, 2050, 4164);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (10, 9002, 7446);
```

```testcase:002-sample:sample:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 50, 50);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 60, 40);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 50, 50);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 60, 40);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 60, 40);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 60, 40);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 599, 401);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 599, 401);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 100, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 100, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (4, 0, 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (4, 0, 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (10, 10, 90);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (20, 20, 80);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (30, 30, 70);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (10, 10, 90);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (20, 20, 80);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (30, 30, 70);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 90, 10);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 80, 20);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 70, 30);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 90, 10);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 80, 20);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 70, 30);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 59, 41);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 60, 40);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 61, 39);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 59, 41);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 60, 40);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 61, 39);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 1, 1);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 1, 2);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 2, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 1, 1);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 1, 2);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 2, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1000, 599999, 400001);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2000, 600000, 400000);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3000, 600001, 399999);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1000, 599999, 400001);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2000, 600000, 400000);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3000, 600001, 399999);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (99, 10, 90);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (55, 10, 90);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (12, 10, 90);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (99, 10, 90);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (55, 10, 90);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (12, 10, 90);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (5, 1, 10000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (5, 1, 10000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (6, 10000, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (6, 10000, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (7, 3, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (7, 3, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (8, 6, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (8, 6, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (9, 7, 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (9, 7, 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 20, 80);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 40, 160);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 200, 800);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 20, 80);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 40, 160);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 200, 800);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 0, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 0, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 1, 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 1, 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (101, 55, 45);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (102, 65, 35);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (103, 58, 42);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (104, 62, 38);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (101, 55, 45);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (102, 65, 35);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (103, 58, 42);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (104, 62, 38);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 10, 20);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 20, 10);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 30, 40);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (4, 40, 30);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (5, 50, 60);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (6, 60, 50);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (7, 70, 80);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (8, 80, 70);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (9, 90, 100);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (10, 100, 90);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 10, 20);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 20, 10);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 30, 40);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (4, 40, 30);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (5, 50, 60);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (6, 60, 50);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (7, 70, 80);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (8, 80, 70);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (9, 90, 100);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (10, 100, 90);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (500, 12, 88);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (250, 99, 1);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (750, 45, 55);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (500, 12, 88);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (250, 99, 1);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (750, 45, 55);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (1, 5999, 4001);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (2, 6000, 4000);
INSERT INTO Problems (problem_id, likes, dislikes) VALUES (3, 6001, 3999);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (1, 5999, 4001);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (2, 6000, 4000);
INSERT INTO [Problems] ([problem_id], [likes], [dislikes]) VALUES (3, 6001, 3999);
```
