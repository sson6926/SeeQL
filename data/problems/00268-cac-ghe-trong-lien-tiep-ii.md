---
title: "Các ghế trống liên tiếp II"
slug: "cac-ghe-trong-lien-tiep-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Cinema`

| Column Name | Type |
| :--- | :--- |
| seat_id | int |
| free | bool |

`seat_id` là khóa chính (cột có các giá trị duy nhất) của bảng này và được tự động tăng.  
Cột `free` là kiểu boolean với giá trị `1` biểu thị ghế đang trống và `0` biểu thị ghế đã có người ngồi.

Viết một giải pháp SQL để tìm chuỗi các ghế trống **liên tiếp dài nhất** trong rạp chiếu phim.

Yêu cầu:
- Chuỗi ghế trống dài nhất được xác định bởi:
  - `first_seat_id`: Mã ghế đầu tiên trong chuỗi.
  - `last_seat_id`: Mã ghế cuối cùng trong chuỗi.
  - `consecutive_seats_len`: Số lượng ghế trống liên tiếp trong chuỗi.
- Nếu có nhiều chuỗi ghế trống có cùng độ dài lớn nhất, hãy trả về tất cả các chuỗi đó.
- Sắp xếp kết quả theo `first_seat_id` theo thứ tự **tăng dần**.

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

| first_seat_id | last_seat_id | consecutive_seats_len |
| :--- | :--- | :--- |
| 3 | 5 | 3 |

#### Giải thích:

- Chuỗi ghế trống thứ nhất gồm ghế [1] có độ dài là 1.
- Ghế 2 đã có người ngồi.
- Chuỗi ghế trống thứ hai gồm các ghế [3, 4, 5] có độ dài là 3.
- Chuỗi dài nhất là từ ghế 3 đến ghế 5 với độ dài 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        seat_id,
        seat_id - ROW_NUMBER() OVER (ORDER BY seat_id) AS gid
    FROM Cinema
    WHERE free = 1
),
P AS (
    SELECT
        MIN(seat_id) AS first_seat_id,
        MAX(seat_id) AS last_seat_id,
        COUNT(1) AS consecutive_seats_len,
        RANK() OVER (ORDER BY COUNT(1) DESC) AS rk
    FROM T
    GROUP BY gid
)
SELECT
    first_seat_id,
    last_seat_id,
    consecutive_seats_len
FROM P
WHERE rk = 1
ORDER BY first_seat_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [seat_id],
        [seat_id] - ROW_NUMBER() OVER (ORDER BY [seat_id]) AS gid
    FROM [Cinema]
    WHERE [free] = 1
),
P AS (
    SELECT
        MIN([seat_id]) AS first_seat_id,
        MAX([seat_id]) AS last_seat_id,
        COUNT(1) AS consecutive_seats_len,
        RANK() OVER (ORDER BY COUNT(1) DESC) AS rk
    FROM T
    GROUP BY gid
)
SELECT
    first_seat_id,
    last_seat_id,
    consecutive_seats_len
FROM P
WHERE rk = 1
ORDER BY first_seat_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Cinema (
    seat_id INT,
    free BOOLEAN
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
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 1);
INSERT INTO Cinema (seat_id, free) VALUES (9, 0);
INSERT INTO Cinema (seat_id, free) VALUES (10, 1);
INSERT INTO Cinema (seat_id, free) VALUES (11, 1);
INSERT INTO Cinema (seat_id, free) VALUES (12, 0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 1);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 1);
INSERT INTO Cinema (seat_id, free) VALUES (11, 0);
INSERT INTO Cinema (seat_id, free) VALUES (12, 0);
INSERT INTO Cinema (seat_id, free) VALUES (13, 0);
INSERT INTO Cinema (seat_id, free) VALUES (14, 0);
INSERT INTO Cinema (seat_id, free) VALUES (15, 0);
INSERT INTO Cinema (seat_id, free) VALUES (16, 0);
INSERT INTO Cinema (seat_id, free) VALUES (17, 0);
INSERT INTO Cinema (seat_id, free) VALUES (18, 0);
INSERT INTO Cinema (seat_id, free) VALUES (19, 0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (13, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (14, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (15, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (16, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (17, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (18, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (19, 0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (10, 1);
INSERT INTO Cinema (seat_id, free) VALUES (11, 1);
INSERT INTO Cinema (seat_id, free) VALUES (12, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 1);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 1);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 1);
INSERT INTO Cinema (seat_id, free) VALUES (11, 1);
INSERT INTO Cinema (seat_id, free) VALUES (12, 1);
INSERT INTO Cinema (seat_id, free) VALUES (13, 1);
INSERT INTO Cinema (seat_id, free) VALUES (14, 1);
INSERT INTO Cinema (seat_id, free) VALUES (15, 1);
INSERT INTO Cinema (seat_id, free) VALUES (16, 1);
INSERT INTO Cinema (seat_id, free) VALUES (17, 1);
INSERT INTO Cinema (seat_id, free) VALUES (18, 1);
INSERT INTO Cinema (seat_id, free) VALUES (19, 1);
INSERT INTO Cinema (seat_id, free) VALUES (20, 1);
INSERT INTO Cinema (seat_id, free) VALUES (21, 1);
INSERT INTO Cinema (seat_id, free) VALUES (22, 1);
INSERT INTO Cinema (seat_id, free) VALUES (23, 1);
INSERT INTO Cinema (seat_id, free) VALUES (24, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (13, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (14, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (15, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (16, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (17, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (18, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (19, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (20, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (21, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (22, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (23, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (24, 1);
```

```testcase:019-hidden:hidden:mysql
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
INSERT INTO Cinema (seat_id, free) VALUES (12, 0);
INSERT INTO Cinema (seat_id, free) VALUES (13, 0);
INSERT INTO Cinema (seat_id, free) VALUES (14, 0);
INSERT INTO Cinema (seat_id, free) VALUES (15, 0);
INSERT INTO Cinema (seat_id, free) VALUES (16, 0);
INSERT INTO Cinema (seat_id, free) VALUES (17, 0);
INSERT INTO Cinema (seat_id, free) VALUES (18, 0);
INSERT INTO Cinema (seat_id, free) VALUES (19, 0);
```

```testcase:019-hidden:hidden:mssql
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
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (12, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (13, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (14, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (15, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (16, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (17, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (18, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (19, 0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 0);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 0);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
INSERT INTO Cinema (seat_id, free) VALUES (8, 1);
INSERT INTO Cinema (seat_id, free) VALUES (9, 1);
INSERT INTO Cinema (seat_id, free) VALUES (10, 1);
INSERT INTO Cinema (seat_id, free) VALUES (11, 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (8, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (9, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (10, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (11, 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 0);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 0);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
INSERT INTO Cinema (seat_id, free) VALUES (7, 1);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 1);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (100, 1);
INSERT INTO Cinema (seat_id, free) VALUES (101, 1);
INSERT INTO Cinema (seat_id, free) VALUES (102, 1);
INSERT INTO Cinema (seat_id, free) VALUES (103, 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (100, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (101, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (102, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (103, 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 0);
INSERT INTO Cinema (seat_id, free) VALUES (2, 1);
INSERT INTO Cinema (seat_id, free) VALUES (3, 1);
INSERT INTO Cinema (seat_id, free) VALUES (4, 1);
INSERT INTO Cinema (seat_id, free) VALUES (5, 1);
INSERT INTO Cinema (seat_id, free) VALUES (6, 1);
INSERT INTO Cinema (seat_id, free) VALUES (7, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 0);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (3, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (4, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (5, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (6, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (7, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Cinema (seat_id, free) VALUES (1, 1);
INSERT INTO Cinema (seat_id, free) VALUES (2, 0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (1, 1);
INSERT INTO [Cinema] ([seat_id], [free]) VALUES (2, 0);
```
