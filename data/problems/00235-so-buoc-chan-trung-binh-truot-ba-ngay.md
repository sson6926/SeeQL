---
title: "Số bước chân trung bình trượt ba ngày"
slug: "so-buoc-chan-trung-binh-truot-ba-ngay"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Steps`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| steps_count | int |
| steps_date | date |

Cặp `(user_id, steps_date)` là khóa chính của bảng này.  
Mỗi dòng chứa mã người dùng (`user_id`), số bước chân (`steps_count`) và ngày ghi nhận (`steps_date`).

Viết một giải pháp SQL để tính **trung bình trượt 3 ngày** (3-day rolling average) số bước chân của mỗi người dùng.

Quy tắc tính trung bình trượt n ngày:
- Đối với mỗi ngày, tính trung bình cộng số bước chân của `n` ngày **liên tiếp** kết thúc vào ngày đó (nếu có đủ dữ liệu cho cả `n` ngày liên tiếp). Nếu không có đủ `n` ngày liên tiếp, giá trị trung bình trượt của ngày đó không được xác định (không đưa vào kết quả).
- Ở đây, trung bình trượt 3 ngày chỉ được tính cho một ngày nếu người dùng đó có dữ liệu ghi nhận cho ngày đó và 2 ngày ngay trước đó (khoảng cách giữa ngày hiện tại và ngày 2 ngày trước là đúng 2 ngày).

Làm tròn trung bình trượt đến **2 chữ số thập phân**.

Trả về bảng kết quả gồm `user_id`, `steps_date` và `rolling_average`. Sắp xếp bảng kết quả theo `user_id` và `steps_date` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Steps`:

| user_id | steps_count | steps_date |
| :--- | :--- | :--- |
| 1 | 687 | 2021-09-02 |
| 1 | 395 | 2021-09-04 |
| 1 | 499 | 2021-09-05 |
| 1 | 712 | 2021-09-06 |
| 1 | 576 | 2021-09-07 |
| 2 | 153 | 2021-09-06 |
| 2 | 171 | 2021-09-07 |
| 2 | 530 | 2021-09-08 |
| 3 | 945 | 2021-09-04 |
| 3 | 120 | 2021-09-07 |
| 3 | 557 | 2021-09-08 |
| 3 | 840 | 2021-09-09 |
| 3 | 627 | 2021-09-10 |
| 5 | 382 | 2021-09-05 |
| 6 | 480 | 2021-09-01 |
| 6 | 191 | 2021-09-02 |
| 6 | 303 | 2021-09-05 |

#### Kết quả đầu ra (Output):

| user_id | steps_date | rolling_average |
| :--- | :--- | :--- |
| 1 | 2021-09-06 | 535.33 |
| 1 | 2021-09-07 | 595.67 |
| 2 | 2021-09-08 | 284.67 |
| 3 | 2021-09-09 | 505.67 |
| 3 | 2021-09-10 | 674.67 |

#### Giải thích:

- Người dùng 1:
  - Ngày 2021-09-06: 3 ngày liên tiếp là 04, 05, 06. Trung bình = (395 + 499 + 712) / 3 = 535.33.
  - Ngày 2021-09-07: 3 ngày liên tiếp là 05, 06, 07. Trung bình = (499 + 712 + 576) / 3 = 595.67.
- Người dùng 2:
  - Ngày 2021-09-08: 3 ngày liên tiếp là 06, 07, 08. Trung bình = (153 + 171 + 530) / 3 = 284.67.
- Người dùng 3:
  - Ngày 2021-09-09: 3 ngày liên tiếp là 07, 08, 09. Trung bình = (120 + 557 + 840) / 3 = 505.67.
  - Ngày 2021-09-10: 3 ngày liên tiếp là 08, 09, 10. Trung bình = (557 + 840 + 627) / 3 = 674.67.
- Người dùng 5 và 6 không có đủ 3 ngày liên tiếp nào nên không có kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        user_id,
        steps_date,
        ROUND(
            AVG(steps_count * 1.0) OVER (
                PARTITION BY user_id
                ORDER BY steps_date ASC
                ROWS 2 PRECEDING
            ),
            2
        ) AS rolling_average,
        DATEDIFF(
            steps_date,
            LAG(steps_date, 2) OVER (
                PARTITION BY user_id
                ORDER BY steps_date ASC
            )
        ) AS diff_days
    FROM Steps
)
SELECT
    user_id,
    steps_date,
    rolling_average
FROM T
WHERE diff_days = 2
ORDER BY user_id ASC, steps_date ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [user_id],
        [steps_date],
        ROUND(
            AVG([steps_count] * 1.0) OVER (
                PARTITION BY [user_id]
                ORDER BY [steps_date] ASC
                ROWS 2 PRECEDING
            ),
            2
        ) AS rolling_average,
        DATEDIFF(
            day,
            LAG([steps_date], 2) OVER (
                PARTITION BY [user_id]
                ORDER BY [steps_date] ASC
            ),
            [steps_date]
        ) AS diff_days
    FROM [Steps]
)
SELECT
    [user_id],
    [steps_date],
    rolling_average
FROM T
WHERE diff_days = 2
ORDER BY [user_id] ASC, [steps_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Steps (
    user_id INT,
    steps_count INT,
    steps_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Steps')
CREATE TABLE [Steps] (
    [user_id] INT,
    [steps_count] INT,
    [steps_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 687, '2021-09-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 395, '2021-09-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 499, '2021-09-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 712, '2021-09-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 576, '2021-09-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 153, '2021-09-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 171, '2021-09-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 530, '2021-09-08');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 945, '2021-09-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 120, '2021-09-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 557, '2021-09-08');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 840, '2021-09-09');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 627, '2021-09-10');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (5, 382, '2021-09-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 480, '2021-09-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 191, '2021-09-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 303, '2021-09-05');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 687, '2021-09-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 395, '2021-09-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 499, '2021-09-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 712, '2021-09-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 576, '2021-09-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 153, '2021-09-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 171, '2021-09-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 530, '2021-09-08');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 945, '2021-09-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 120, '2021-09-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 557, '2021-09-08');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 840, '2021-09-09');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 627, '2021-09-10');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (5, 382, '2021-09-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 480, '2021-09-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 191, '2021-09-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 303, '2021-09-05');
```

```testcase:002-sample:sample:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-01-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 200, '2023-01-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 300, '2023-01-03');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-01-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 200, '2023-01-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 300, '2023-01-03');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-02-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 200, '2023-02-02');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-02-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 200, '2023-02-02');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-03-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 200, '2023-03-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 300, '2023-03-04');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-03-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 200, '2023-03-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 300, '2023-03-04');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-04-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 200, '2023-04-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 300, '2023-04-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 400, '2023-04-04');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-04-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 200, '2023-04-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 300, '2023-04-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 400, '2023-04-04');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 500, '2023-01-30');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 600, '2023-01-31');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 700, '2023-02-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 500, '2023-01-30');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 600, '2023-01-31');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 700, '2023-02-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 1000, '2024-02-28');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 2000, '2024-02-29');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 3000, '2024-03-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 1000, '2024-02-28');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 2000, '2024-02-29');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 3000, '2024-03-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 400, '2023-12-30');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 500, '2023-12-31');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 600, '2024-01-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 400, '2023-12-30');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 500, '2023-12-31');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 600, '2024-01-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (5, 0, '2023-05-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (5, 0, '2023-05-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (5, 0, '2023-05-03');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (5, 0, '2023-05-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (5, 0, '2023-05-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (5, 0, '2023-05-03');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 50000, '2023-06-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 60000, '2023-06-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 70000, '2023-06-03');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 50000, '2023-06-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 60000, '2023-06-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 70000, '2023-06-03');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (7, 300, '2023-07-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (7, 100, '2023-07-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (7, 200, '2023-07-02');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (7, 300, '2023-07-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (7, 100, '2023-07-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (7, 200, '2023-07-02');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-08-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-08-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2023-08-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 200, '2023-08-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 200, '2023-08-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 200, '2023-08-03');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-08-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-08-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2023-08-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 200, '2023-08-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 200, '2023-08-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 200, '2023-08-03');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 100, '2023-09-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 200, '2023-09-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 300, '2023-09-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 400, '2023-09-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 500, '2023-09-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 600, '2023-09-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 700, '2023-09-07');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 100, '2023-09-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 200, '2023-09-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 300, '2023-09-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 400, '2023-09-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 500, '2023-09-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 600, '2023-09-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 700, '2023-09-07');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (999999, 100, '2023-10-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (999999, 200, '2023-10-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (999999, 300, '2023-10-03');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (999999, 100, '2023-10-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (999999, 200, '2023-10-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (999999, 300, '2023-10-03');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (9, 1, '2023-11-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (9, 2, '2023-11-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (9, 4, '2023-11-03');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (9, 1, '2023-11-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (9, 2, '2023-11-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (9, 4, '2023-11-03');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 100, '2023-12-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 200, '2023-12-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 300, '2023-12-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 400, '2023-12-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 500, '2023-12-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 600, '2023-12-08');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 100, '2023-12-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 200, '2023-12-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 300, '2023-12-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 400, '2023-12-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 500, '2023-12-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 600, '2023-12-08');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2024-01-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 100, '2024-01-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 100, '2024-01-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 100, '2024-01-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 100, '2024-01-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 100, '2024-01-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (5, 100, '2024-01-05');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2024-01-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 100, '2024-01-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 100, '2024-01-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 100, '2024-01-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 100, '2024-01-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 100, '2024-01-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (5, 100, '2024-01-05');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 10, '2024-02-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 20, '2024-02-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 30, '2024-02-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 10, '2024-02-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 20, '2024-02-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 30, '2024-02-03');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 10, '2024-02-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 20, '2024-02-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 30, '2024-02-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 10, '2024-02-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 20, '2024-02-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 30, '2024-02-03');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 550, '2024-03-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 600, '2024-03-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 650, '2024-03-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 700, '2024-03-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 750, '2024-03-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 800, '2024-03-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 850, '2024-03-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 900, '2024-03-08');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 950, '2024-03-09');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (11, 1000, '2024-03-10');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 550, '2024-03-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 600, '2024-03-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 650, '2024-03-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 700, '2024-03-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 750, '2024-03-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 800, '2024-03-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 850, '2024-03-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 900, '2024-03-08');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 950, '2024-03-09');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (11, 1000, '2024-03-10');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2024-04-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 200, '2024-04-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 150, '2024-04-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 250, '2024-04-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 200, '2024-04-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 300, '2024-04-03');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2024-04-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 200, '2024-04-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 150, '2024-04-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 250, '2024-04-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 200, '2024-04-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 300, '2024-04-03');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (12, 7777, '2024-05-10');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (12, 7777, '2024-05-11');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (12, 7777, '2024-05-12');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (12, 7777, '2024-05-10');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (12, 7777, '2024-05-11');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (12, 7777, '2024-05-12');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (13, 1000, '2024-06-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (13, 10000, '2024-06-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (13, 1000, '2024-06-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (13, 10000, '2024-06-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (13, 1000, '2024-06-05');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (13, 1000, '2024-06-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (13, 10000, '2024-06-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (13, 1000, '2024-06-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (13, 10000, '2024-06-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (13, 1000, '2024-06-05');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 500, '2024-07-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 500, '2024-07-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 500, '2024-07-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 500, '2024-07-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (5, 500, '2024-07-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (6, 500, '2024-07-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (7, 500, '2024-07-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (8, 500, '2024-07-08');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (9, 500, '2024-07-09');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (10, 500, '2024-07-10');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 500, '2024-07-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 500, '2024-07-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 500, '2024-07-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 500, '2024-07-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (5, 500, '2024-07-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (6, 500, '2024-07-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (7, 500, '2024-07-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (8, 500, '2024-07-08');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (9, 500, '2024-07-09');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (10, 500, '2024-07-10');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (14, 210, '2024-08-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (14, 220, '2024-08-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (14, 230, '2024-08-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (14, 240, '2024-08-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (14, 250, '2024-08-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (14, 260, '2024-08-06');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (14, 210, '2024-08-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (14, 220, '2024-08-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (14, 230, '2024-08-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (14, 240, '2024-08-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (14, 250, '2024-08-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (14, 260, '2024-08-06');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 100, '2024-09-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 200, '2024-09-02');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 300, '2024-09-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (1, 400, '2024-09-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 500, '2024-09-01');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 600, '2024-09-03');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (2, 700, '2024-09-04');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 800, '2024-09-05');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 900, '2024-09-06');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 1000, '2024-09-07');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 1100, '2024-09-08');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (3, 1200, '2024-09-09');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 50, '2024-09-10');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 60, '2024-09-11');
INSERT INTO Steps (user_id, steps_count, steps_date) VALUES (4, 70, '2024-09-12');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 100, '2024-09-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 200, '2024-09-02');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 300, '2024-09-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (1, 400, '2024-09-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 500, '2024-09-01');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 600, '2024-09-03');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (2, 700, '2024-09-04');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 800, '2024-09-05');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 900, '2024-09-06');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 1000, '2024-09-07');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 1100, '2024-09-08');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (3, 1200, '2024-09-09');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 50, '2024-09-10');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 60, '2024-09-11');
INSERT INTO [Steps] ([user_id], [steps_count], [steps_date]) VALUES (4, 70, '2024-09-12');
```
