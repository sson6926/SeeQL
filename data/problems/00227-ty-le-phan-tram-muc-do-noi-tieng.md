---
title: "Tỷ lệ phần trăm mức độ nổi tiếng"
slug: "ty-le-phan-tram-muc-do-noi-tieng"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "UNION", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Friends`

| Column Name | Type |
| :--- | :--- |
| user1 | int |
| user2 | int |

Cặp `(user1, user2)` là khóa chính (sự kết hợp các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mối quan hệ bạn bè giữa `user1` và `user2` (mối quan hệ bạn bè là hai chiều, tức nếu `user1` là bạn của `user2` thì `user2` cũng là bạn của `user1`).

Viết một giải pháp SQL để tìm tỷ lệ phần trăm mức độ nổi tiếng (`percentage_popularity`) cho từng người dùng trên mạng xã hội.

Tỷ lệ phần trăm mức độ nổi tiếng được định nghĩa là: tổng số bạn bè của người dùng đó chia cho tổng số người dùng trên toàn bộ nền tảng, sau đó nhân với 100 và làm tròn đến **2 chữ số thập phân**.

Tổng số người dùng trên nền tảng là số lượng người dùng khác nhau xuất hiện trong bảng (dù ở cột `user1` hay `user2`).

Trả về bảng kết quả được sắp xếp theo `user1` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Friends`:

| user1 | user2 |
| :--- | :--- |
| 2 | 1 |
| 1 | 3 |
| 4 | 1 |
| 1 | 5 |
| 1 | 6 |
| 2 | 6 |
| 7 | 2 |
| 8 | 3 |
| 3 | 9 |

#### Kết quả đầu ra (Output):

| user1 | percentage_popularity |
| :--- | :--- |
| 1 | 55.56 |
| 2 | 33.33 |
| 3 | 33.33 |
| 4 | 11.11 |
| 5 | 11.11 |
| 6 | 22.22 |
| 7 | 11.11 |
| 8 | 11.11 |
| 9 | 11.11 |

#### Giải thích:

Có tổng cộng 9 người dùng khác nhau trên nền tảng (từ 1 đến 9).
- Người dùng 1 có bạn là 2, 3, 4, 5, 6 (5 bạn bè) -> (5/9) * 100 = 55.56%.
- Người dùng 2 có bạn là 1, 6, 7 (3 bạn bè) -> (3/9) * 100 = 33.33%.
- Người dùng 3 có bạn là 1, 8, 9 (3 bạn bè) -> (3/9) * 100 = 33.33%.
- Người dùng 6 có bạn là 1, 2 (2 bạn bè) -> (2/9) * 100 = 22.22%.
- Các người dùng 4, 5, 7, 8, 9 mỗi người có 1 bạn bè -> (1/9) * 100 = 11.11%.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH F AS (
    SELECT user1, user2 FROM Friends
    UNION
    SELECT user2 AS user1, user1 AS user2 FROM Friends
),
T AS (
    SELECT COUNT(DISTINCT user1) AS cnt FROM F
)
SELECT
    user1,
    ROUND(COUNT(*) * 100.0 / (SELECT cnt FROM T), 2) AS percentage_popularity
FROM F
GROUP BY user1
ORDER BY user1 ASC;
```

```sql:solution:mssql
WITH F AS (
    SELECT [user1], [user2] FROM [Friends]
    UNION
    SELECT [user2] AS [user1], [user1] AS [user2] FROM [Friends]
),
T AS (
    SELECT COUNT(DISTINCT [user1]) AS cnt FROM F
)
SELECT
    [user1],
    ROUND(COUNT(*) * 100.0 / (SELECT cnt FROM T), 2) AS percentage_popularity
FROM F
GROUP BY [user1]
ORDER BY [user1] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Friends (
    user1 INT,
    user2 INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Friends')
CREATE TABLE [Friends] (
    [user1] INT,
    [user2] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Friends (user1, user2) VALUES (2, 1);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (4, 1);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (1, 6);
INSERT INTO Friends (user1, user2) VALUES (2, 6);
INSERT INTO Friends (user1, user2) VALUES (7, 2);
INSERT INTO Friends (user1, user2) VALUES (8, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 9);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 1);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 1);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (7, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (8, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 9);
```

```testcase:002-sample:sample:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 1);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 1);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (2, 4);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
INSERT INTO Friends (user1, user2) VALUES (4, 5);
INSERT INTO Friends (user1, user2) VALUES (5, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1000001, 1000002);
INSERT INTO Friends (user1, user2) VALUES (1000002, 1000003);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1000001, 1000002);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1000002, 1000003);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
INSERT INTO Friends (user1, user2) VALUES (4, 5);
INSERT INTO Friends (user1, user2) VALUES (5, 6);
INSERT INTO Friends (user1, user2) VALUES (6, 7);
INSERT INTO Friends (user1, user2) VALUES (7, 8);
INSERT INTO Friends (user1, user2) VALUES (8, 9);
INSERT INTO Friends (user1, user2) VALUES (9, 10);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (6, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (7, 8);
INSERT INTO [Friends] ([user1], [user2]) VALUES (8, 9);
INSERT INTO [Friends] ([user1], [user2]) VALUES (9, 10);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (1, 6);
INSERT INTO Friends (user1, user2) VALUES (1, 7);
INSERT INTO Friends (user1, user2) VALUES (1, 8);
INSERT INTO Friends (user1, user2) VALUES (1, 9);
INSERT INTO Friends (user1, user2) VALUES (1, 10);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 8);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 9);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 10);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (2, 5);
INSERT INTO Friends (user1, user2) VALUES (2, 6);
INSERT INTO Friends (user1, user2) VALUES (2, 7);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 7);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (5, 2);
INSERT INTO Friends (user1, user2) VALUES (9, 1);
INSERT INTO Friends (user1, user2) VALUES (7, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (9, 1);
INSERT INTO [Friends] ([user1], [user2]) VALUES (7, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 1);
INSERT INTO Friends (user1, user2) VALUES (4, 5);
INSERT INTO Friends (user1, user2) VALUES (5, 6);
INSERT INTO Friends (user1, user2) VALUES (6, 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 1);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (6, 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (2, 4);
INSERT INTO Friends (user1, user2) VALUES (2, 5);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
INSERT INTO Friends (user1, user2) VALUES (3, 5);
INSERT INTO Friends (user1, user2) VALUES (4, 5);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 5);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (10, 20);
INSERT INTO Friends (user1, user2) VALUES (30, 40);
INSERT INTO Friends (user1, user2) VALUES (50, 60);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (10, 20);
INSERT INTO [Friends] ([user1], [user2]) VALUES (30, 40);
INSERT INTO [Friends] ([user1], [user2]) VALUES (50, 60);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (1, 6);
INSERT INTO Friends (user1, user2) VALUES (1, 7);
INSERT INTO Friends (user1, user2) VALUES (1, 8);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 8);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (1, 6);
INSERT INTO Friends (user1, user2) VALUES (2, 5);
INSERT INTO Friends (user1, user2) VALUES (2, 7);
INSERT INTO Friends (user1, user2) VALUES (3, 6);
INSERT INTO Friends (user1, user2) VALUES (3, 8);
INSERT INTO Friends (user1, user2) VALUES (4, 7);
INSERT INTO Friends (user1, user2) VALUES (4, 8);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 8);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 8);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (2, 4);
INSERT INTO Friends (user1, user2) VALUES (2, 5);
INSERT INTO Friends (user1, user2) VALUES (3, 6);
INSERT INTO Friends (user1, user2) VALUES (3, 7);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 7);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (3, 1);
INSERT INTO Friends (user1, user2) VALUES (3, 4);
INSERT INTO Friends (user1, user2) VALUES (4, 5);
INSERT INTO Friends (user1, user2) VALUES (5, 6);
INSERT INTO Friends (user1, user2) VALUES (6, 4);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 1);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (6, 4);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (1, 5);
INSERT INTO Friends (user1, user2) VALUES (1, 6);
INSERT INTO Friends (user1, user2) VALUES (1, 7);
INSERT INTO Friends (user1, user2) VALUES (1, 8);
INSERT INTO Friends (user1, user2) VALUES (1, 9);
INSERT INTO Friends (user1, user2) VALUES (1, 10);
INSERT INTO Friends (user1, user2) VALUES (1, 11);
INSERT INTO Friends (user1, user2) VALUES (1, 12);
INSERT INTO Friends (user1, user2) VALUES (1, 13);
INSERT INTO Friends (user1, user2) VALUES (1, 14);
INSERT INTO Friends (user1, user2) VALUES (1, 15);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 8);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 9);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 10);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 11);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 12);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 13);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 14);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 15);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (2, 3);
INSERT INTO Friends (user1, user2) VALUES (2, 5);
INSERT INTO Friends (user1, user2) VALUES (3, 6);
INSERT INTO Friends (user1, user2) VALUES (4, 5);
INSERT INTO Friends (user1, user2) VALUES (5, 6);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 6);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (100, 200);
INSERT INTO Friends (user1, user2) VALUES (200, 500);
INSERT INTO Friends (user1, user2) VALUES (500, 900);
INSERT INTO Friends (user1, user2) VALUES (900, 100);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (100, 200);
INSERT INTO [Friends] ([user1], [user2]) VALUES (200, 500);
INSERT INTO [Friends] ([user1], [user2]) VALUES (500, 900);
INSERT INTO [Friends] ([user1], [user2]) VALUES (900, 100);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Friends (user1, user2) VALUES (1, 2);
INSERT INTO Friends (user1, user2) VALUES (1, 3);
INSERT INTO Friends (user1, user2) VALUES (1, 4);
INSERT INTO Friends (user1, user2) VALUES (2, 5);
INSERT INTO Friends (user1, user2) VALUES (2, 6);
INSERT INTO Friends (user1, user2) VALUES (3, 7);
INSERT INTO Friends (user1, user2) VALUES (4, 8);
INSERT INTO Friends (user1, user2) VALUES (5, 9);
INSERT INTO Friends (user1, user2) VALUES (6, 10);
INSERT INTO Friends (user1, user2) VALUES (7, 11);
INSERT INTO Friends (user1, user2) VALUES (8, 12);
INSERT INTO Friends (user1, user2) VALUES (9, 1);
INSERT INTO Friends (user1, user2) VALUES (10, 2);
INSERT INTO Friends (user1, user2) VALUES (11, 3);
INSERT INTO Friends (user1, user2) VALUES (12, 4);
INSERT INTO Friends (user1, user2) VALUES (5, 6);
INSERT INTO Friends (user1, user2) VALUES (7, 8);
INSERT INTO Friends (user1, user2) VALUES (9, 10);
INSERT INTO Friends (user1, user2) VALUES (11, 12);
INSERT INTO Friends (user1, user2) VALUES (1, 12);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 5);
INSERT INTO [Friends] ([user1], [user2]) VALUES (2, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (3, 7);
INSERT INTO [Friends] ([user1], [user2]) VALUES (4, 8);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 9);
INSERT INTO [Friends] ([user1], [user2]) VALUES (6, 10);
INSERT INTO [Friends] ([user1], [user2]) VALUES (7, 11);
INSERT INTO [Friends] ([user1], [user2]) VALUES (8, 12);
INSERT INTO [Friends] ([user1], [user2]) VALUES (9, 1);
INSERT INTO [Friends] ([user1], [user2]) VALUES (10, 2);
INSERT INTO [Friends] ([user1], [user2]) VALUES (11, 3);
INSERT INTO [Friends] ([user1], [user2]) VALUES (12, 4);
INSERT INTO [Friends] ([user1], [user2]) VALUES (5, 6);
INSERT INTO [Friends] ([user1], [user2]) VALUES (7, 8);
INSERT INTO [Friends] ([user1], [user2]) VALUES (9, 10);
INSERT INTO [Friends] ([user1], [user2]) VALUES (11, 12);
INSERT INTO [Friends] ([user1], [user2]) VALUES (1, 12);
```
