---
title: "Phát hiện hành vi đăng bài bùng nổ"
slug: "phat-hien-hanh-vi-dang-bai-bung-no"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Posts`

| Column Name | Type |
| :--- | :--- |
| post_id | int |
| user_id | int |
| post_date | date |

`post_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã bài viết `post_id`, mã người dùng `user_id` và ngày đăng `post_date`.

Một người dùng được coi là có **hành vi đăng bài bùng nổ (bursty behavior)** nếu số bài đăng tối đa của họ trong bất kỳ **khoảng thời gian 7 ngày liên tiếp** nào ít nhất gấp đôi số bài đăng trung bình hàng tuần của họ trong suốt tháng 2 năm 2024.

Quy tắc tính toán:
- Chỉ xét các bài đăng từ ngày `2024-02-01` đến `2024-02-28`. Coi tháng 2 có đúng `4` tuần.
- `avg_weekly_posts`: Tổng số bài đăng của người dùng trong khoảng thời gian trên chia cho `4`.
- `max_7day_posts`: Số bài đăng lớn nhất của người dùng trong bất kỳ cửa sổ 7 ngày liên tiếp nào (tính từ ngày đăng bài `p1` đến `p1 + 6 ngày`).
- Điều kiện lọc: `max_7day_posts >= 2 * avg_weekly_posts`.

Viết một giải pháp SQL để tìm tất cả người dùng có hành vi đăng bài bùng nổ.

Trả về bảng kết quả gồm `user_id`, `max_7day_posts` và `avg_weekly_posts`, sắp xếp theo `user_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Posts`:

| post_id | user_id | post_date |
| :--- | :--- | :--- |
| 1 | 1 | 2024-02-27 |
| 2 | 5 | 2024-02-06 |
| 3 | 3 | 2024-02-25 |
| 4 | 3 | 2024-02-14 |
| 5 | 3 | 2024-02-06 |
| 6 | 2 | 2024-02-25 |

#### Kết quả đầu ra (Output):

| user_id | max_7day_posts | avg_weekly_posts |
| :--- | :--- | :--- |
| 1 | 1 | 0.2500 |
| 2 | 1 | 0.2500 |
| 5 | 1 | 0.2500 |

#### Giải thích:

- Người dùng 1, 2 và 5: Mỗi người chỉ đăng 1 bài trong tháng 2. `avg_weekly_posts = 1 / 4 = 0.2500`. Cửa sổ 7 ngày tối đa có 1 bài (`max_7day_posts = 1`). Vì 1 >= 2 * 0.25 = 0.5 nên cả 3 người dùng đều thỏa mãn điều kiện.
- Người dùng 3: Đăng 3 bài (vào các ngày 06, 14, 25). `avg_weekly_posts = 3 / 4 = 0.7500`. Các ngày cách nhau xa hơn 7 ngày nên trong bất kỳ khoảng 7 ngày nào họ chỉ đăng tối đa 1 bài (`max_7day_posts = 1`). Vì 1 < 2 * 0.75 = 1.5 nên người dùng 3 không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH P AS (
    SELECT p1.user_id, COUNT(1) AS cnt
    FROM Posts p1
    JOIN Posts p2
        ON p1.user_id = p2.user_id
        AND p2.post_date BETWEEN p1.post_date AND DATE_ADD(p1.post_date, INTERVAL 6 DAY)
    WHERE p1.post_date BETWEEN '2024-02-01' AND '2024-02-28'
      AND p2.post_date BETWEEN '2024-02-01' AND '2024-02-28'
    GROUP BY p1.user_id, p1.post_id
),
T AS (
    SELECT user_id, COUNT(1) / 4.0 AS avg_weekly_posts
    FROM Posts
    WHERE post_date BETWEEN '2024-02-01' AND '2024-02-28'
    GROUP BY user_id
)
SELECT
    p.user_id,
    MAX(p.cnt) AS max_7day_posts,
    t.avg_weekly_posts
FROM P p
JOIN T t ON p.user_id = t.user_id
GROUP BY p.user_id, t.avg_weekly_posts
HAVING MAX(p.cnt) >= t.avg_weekly_posts * 2
ORDER BY p.user_id ASC;
```

```sql:solution:mssql
WITH P AS (
    SELECT p1.[user_id], COUNT(1) AS cnt
    FROM [Posts] p1
    JOIN [Posts] p2
        ON p1.[user_id] = p2.[user_id]
        AND p2.[post_date] BETWEEN p1.[post_date] AND DATEADD(day, 6, p1.[post_date])
    WHERE p1.[post_date] BETWEEN '2024-02-01' AND '2024-02-28'
      AND p2.[post_date] BETWEEN '2024-02-01' AND '2024-02-28'
    GROUP BY p1.[user_id], p1.[post_id]
),
T AS (
    SELECT [user_id], COUNT(1) * 1.0 / 4.0 AS avg_weekly_posts
    FROM [Posts]
    WHERE [post_date] BETWEEN '2024-02-01' AND '2024-02-28'
    GROUP BY [user_id]
)
SELECT
    p.[user_id],
    MAX(p.cnt) AS max_7day_posts,
    t.avg_weekly_posts
FROM P p
JOIN T t ON p.[user_id] = t.[user_id]
GROUP BY p.[user_id], t.avg_weekly_posts
HAVING MAX(p.cnt) >= t.avg_weekly_posts * 2
ORDER BY p.[user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Posts (
    post_id INT,
    user_id INT,
    post_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Posts')
CREATE TABLE [Posts] (
    [post_id] INT,
    [user_id] INT,
    [post_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 1, '2024-02-27');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 5, '2024-02-06');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 3, '2024-02-25');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 3, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 3, '2024-02-06');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 2, '2024-02-25');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 1, '2024-02-27');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 5, '2024-02-06');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 3, '2024-02-25');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 3, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 3, '2024-02-06');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 2, '2024-02-25');
```

```testcase:002-sample:sample:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 10, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 10, '2024-02-02');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 10, '2024-02-03');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 10, '2024-02-04');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 10, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 10, '2024-02-02');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 10, '2024-02-03');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 10, '2024-02-04');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 1, '2024-01-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 2, '2024-03-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 1, '2024-01-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 2, '2024-03-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 100, '2024-02-29');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 100, '2024-02-29');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 1, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 1, '2024-02-08');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 1, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 1, '2024-02-22');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 1, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 1, '2024-02-08');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 1, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 1, '2024-02-22');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 2, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 2, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 2, '2024-02-02');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 2, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 2, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 2, '2024-02-02');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 7, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 7, '2024-02-02');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 7, '2024-02-03');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 7, '2024-02-04');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 7, '2024-02-05');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 7, '2024-02-06');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (7, 7, '2024-02-07');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 7, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 7, '2024-02-02');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 7, '2024-02-03');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 7, '2024-02-04');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 7, '2024-02-05');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 7, '2024-02-06');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (7, 7, '2024-02-07');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 9, '2024-02-08');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 9, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 9, '2024-02-22');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 9, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 9, '2024-02-08');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 9, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (7, 9, '2024-02-22');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (8, 9, '2024-02-01');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 9, '2024-02-08');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 9, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 9, '2024-02-22');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 9, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 9, '2024-02-08');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 9, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (7, 9, '2024-02-22');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (8, 9, '2024-02-01');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 50, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 50, '2024-02-07');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 50, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 50, '2024-02-07');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 51, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 51, '2024-02-08');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 51, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 51, '2024-02-08');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 60, '2024-02-22');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 60, '2024-02-28');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 60, '2024-02-22');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 60, '2024-02-28');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 11, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 11, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 11, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 11, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 11, '2024-02-14');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 11, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 11, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 11, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 11, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 11, '2024-02-14');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 12, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 12, '2024-02-02');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 12, '2024-02-03');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 12, '2024-02-04');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 12, '2024-02-05');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 12, '2024-02-06');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (7, 12, '2024-02-07');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (8, 12, '2024-02-08');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (9, 12, '2024-02-09');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (10, 12, '2024-02-10');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (11, 12, '2024-02-11');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (12, 12, '2024-02-12');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (13, 12, '2024-02-13');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (14, 12, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (15, 12, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (16, 12, '2024-02-16');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (17, 12, '2024-02-17');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (18, 12, '2024-02-18');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (19, 12, '2024-02-19');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (20, 12, '2024-02-20');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (21, 12, '2024-02-21');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (22, 12, '2024-02-22');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (23, 12, '2024-02-23');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (24, 12, '2024-02-24');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (25, 12, '2024-02-25');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (26, 12, '2024-02-26');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (27, 12, '2024-02-27');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (28, 12, '2024-02-28');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 12, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 12, '2024-02-02');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 12, '2024-02-03');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 12, '2024-02-04');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 12, '2024-02-05');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 12, '2024-02-06');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (7, 12, '2024-02-07');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (8, 12, '2024-02-08');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (9, 12, '2024-02-09');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (10, 12, '2024-02-10');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (11, 12, '2024-02-11');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (12, 12, '2024-02-12');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (13, 12, '2024-02-13');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (14, 12, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (15, 12, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (16, 12, '2024-02-16');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (17, 12, '2024-02-17');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (18, 12, '2024-02-18');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (19, 12, '2024-02-19');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (20, 12, '2024-02-20');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (21, 12, '2024-02-21');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (22, 12, '2024-02-22');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (23, 12, '2024-02-23');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (24, 12, '2024-02-24');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (25, 12, '2024-02-25');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (26, 12, '2024-02-26');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (27, 12, '2024-02-27');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (28, 12, '2024-02-28');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 13, '2024-02-11');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 13, '2024-02-12');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 13, '2024-02-13');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 13, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 13, '2024-02-10');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 13, '2024-02-11');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (7, 13, '2024-02-12');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (8, 13, '2024-02-13');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (9, 13, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (10, 13, '2024-02-10');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 13, '2024-02-11');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 13, '2024-02-12');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 13, '2024-02-13');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 13, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 13, '2024-02-10');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 13, '2024-02-11');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (7, 13, '2024-02-12');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (8, 13, '2024-02-13');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (9, 13, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (10, 13, '2024-02-10');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 20, '2024-02-10');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 21, '2024-02-11');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 22, '2024-02-12');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 20, '2024-02-10');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 21, '2024-02-11');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 22, '2024-02-12');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 31, '2024-02-02');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 32, '2024-02-03');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 30, '2024-02-04');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 31, '2024-02-05');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 32, '2024-02-06');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 30, '2024-02-07');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (7, 31, '2024-02-08');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (8, 32, '2024-02-09');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (9, 30, '2024-02-10');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (10, 31, '2024-02-11');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (11, 32, '2024-02-12');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (12, 30, '2024-02-13');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (13, 31, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (14, 32, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (15, 30, '2024-02-16');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 31, '2024-02-02');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 32, '2024-02-03');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 30, '2024-02-04');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 31, '2024-02-05');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 32, '2024-02-06');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 30, '2024-02-07');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (7, 31, '2024-02-08');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (8, 32, '2024-02-09');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (9, 30, '2024-02-10');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (10, 31, '2024-02-11');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (11, 32, '2024-02-12');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (12, 30, '2024-02-13');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (13, 31, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (14, 32, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (15, 30, '2024-02-16');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 40, '2024-02-05');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 40, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 40, '2024-02-25');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 40, '2024-02-05');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 40, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 40, '2024-02-25');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 41, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 41, '2024-02-02');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 41, '2024-02-28');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 41, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 41, '2024-02-02');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 41, '2024-02-28');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 70, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 70, '2024-02-04');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 70, '2024-02-07');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 70, '2024-02-10');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 70, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 70, '2024-02-04');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 70, '2024-02-07');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 70, '2024-02-10');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 80, '2024-02-06');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 80, '2024-02-07');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 80, '2024-02-08');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 80, '2024-02-20');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 80, '2024-02-21');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 80, '2024-02-06');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 80, '2024-02-07');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 80, '2024-02-08');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 80, '2024-02-20');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 80, '2024-02-21');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (0, 90, '2024-02-01');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 90, '2024-02-03');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 90, '2024-02-05');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 90, '2024-02-07');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (4, 90, '2024-02-09');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (5, 90, '2024-02-11');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (6, 90, '2024-02-13');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (7, 90, '2024-02-15');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (8, 90, '2024-02-17');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (9, 90, '2024-02-19');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (0, 90, '2024-02-01');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 90, '2024-02-03');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 90, '2024-02-05');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 90, '2024-02-07');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (4, 90, '2024-02-09');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (5, 90, '2024-02-11');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (6, 90, '2024-02-13');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (7, 90, '2024-02-15');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (8, 90, '2024-02-17');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (9, 90, '2024-02-19');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 95, '2024-02-01');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 95, '2024-02-01');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 96, '2024-02-28');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 96, '2024-02-28');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Posts (post_id, user_id, post_date) VALUES (1, 99, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (2, 99, '2024-02-14');
INSERT INTO Posts (post_id, user_id, post_date) VALUES (3, 99, '2024-02-20');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (1, 99, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (2, 99, '2024-02-14');
INSERT INTO [Posts] ([post_id], [user_id], [post_date]) VALUES (3, 99, '2024-02-20');
```
