---
title: "Tìm nhân viên liên tục cải thiện hiệu suất"
slug: "tim-nhan-vien-lien-tuc-cai-thien-hieu-suat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "HAVING", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |

`employee_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã nhân viên và họ tên nhân viên.

Bảng: `performance_reviews`

| Column Name | Type |
| :--- | :--- |
| review_id | int |
| employee_id | int |
| review_date | date |
| rating | int |

`review_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng đại diện cho một kỳ đánh giá hiệu suất của một nhân viên. Điểm số đánh giá `rating` có thang điểm từ 1 đến 5 (1 là kém nhất, 5 là xuất sắc nhất).

Viết một giải pháp SQL để tìm các nhân viên **liên tục cải thiện hiệu suất** trong **3 kỳ đánh giá gần đây nhất**:
- Nhân viên phải có **ít nhất 3 kỳ đánh giá** để được xem xét.
- Lấy đúng **3 kỳ đánh giá gần nhất** theo thời gian `review_date` của từng nhân viên.
- Điểm đánh giá trong 3 kỳ gần nhất này phải **tăng nghiêm ngặt** theo thời gian (kỳ sau có điểm cao hơn kỳ trước: $rating_1 < rating_2 < rating_3$).
- Tính điểm cải thiện (`improvement_score`) bằng hiệu giữa điểm của kỳ gần đây nhất và điểm của kỳ đầu tiên trong 3 kỳ gần nhất ($rating_3 - rating_1$).

Trả về bảng kết quả gồm các cột `employee_id`, `name`, `improvement_score` được sắp xếp theo:
1. `improvement_score` giảm dần,
2. `name` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `employees`:

| employee_id | name |
| :--- | :--- |
| 1 | Alice Johnson |
| 2 | Bob Smith |
| 3 | Carol Davis |
| 4 | David Wilson |
| 5 | Emma Brown |

Bảng `performance_reviews`:

| review_id | employee_id | review_date | rating |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2023-01-15 | 2 |
| 2 | 1 | 2023-06-15 | 3 |
| 3 | 1 | 2023-12-15 | 4 |
| 4 | 2 | 2023-02-01 | 3 |
| 5 | 2 | 2023-07-01 | 3 |
| 6 | 2 | 2023-11-01 | 4 |
| 7 | 3 | 2023-03-10 | 1 |
| 8 | 3 | 2023-08-10 | 3 |
| 9 | 3 | 2023-12-10 | 5 |
| 10 | 4 | 2023-05-01 | 4 |
| 11 | 4 | 2023-10-01 | 5 |

#### Kết quả đầu ra (Output):

| employee_id | name | improvement_score |
| :--- | :--- | :--- |
| 3 | Carol Davis | 4 |
| 1 | Alice Johnson | 2 |

#### Giải thích:

- Carol Davis (ID 3): Có 3 kỳ đánh giá với điểm số lần lượt là 1 -> 3 -> 5. Tăng nghiêm ngặt (1 < 3 < 5). Điểm cải thiện = 5 - 1 = 4.
- Alice Johnson (ID 1): Có 3 kỳ đánh giá với điểm số lần lượt là 2 -> 3 -> 4. Tăng nghiêm ngặt (2 < 3 < 4). Điểm cải thiện = 4 - 2 = 2.
- Bob Smith (ID 2): Điểm số 3 -> 3 -> 4 (không tăng nghiêm ngặt ở kỳ 1 và 2).
- David Wilson (ID 4): Chỉ có 2 kỳ đánh giá (yêu cầu ít nhất 3 kỳ).
- Emma Brown (ID 5): Không có kỳ đánh giá nào.
- Sắp xếp: Carol Davis có điểm cải thiện 4 xếp trước Alice Johnson có điểm cải thiện 2.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ranked_reviews AS (
    SELECT
        employee_id,
        rating,
        ROW_NUMBER() OVER (
            PARTITION BY employee_id
            ORDER BY review_date DESC
        ) AS rn
    FROM performance_reviews
),
last_three AS (
    SELECT
        employee_id,
        MAX(CASE WHEN rn = 1 THEN rating END) AS r1,
        MAX(CASE WHEN rn = 2 THEN rating END) AS r2,
        MAX(CASE WHEN rn = 3 THEN rating END) AS r3,
        COUNT(*) AS total_reviews
    FROM ranked_reviews
    WHERE rn <= 3
    GROUP BY employee_id
)
SELECT
    e.employee_id,
    e.name,
    (t.r1 - t.r3) AS improvement_score
FROM last_three t
JOIN employees e ON t.employee_id = e.employee_id
WHERE t.total_reviews = 3
  AND t.r1 > t.r2
  AND t.r2 > t.r3
ORDER BY improvement_score DESC, e.name ASC;
```

```sql:solution:mssql
WITH ranked_reviews AS (
    SELECT
        [employee_id],
        [rating],
        ROW_NUMBER() OVER (
            PARTITION BY [employee_id]
            ORDER BY [review_date] DESC
        ) AS rn
    FROM [performance_reviews]
),
last_three AS (
    SELECT
        [employee_id],
        MAX(CASE WHEN rn = 1 THEN [rating] END) AS r1,
        MAX(CASE WHEN rn = 2 THEN [rating] END) AS r2,
        MAX(CASE WHEN rn = 3 THEN [rating] END) AS r3,
        COUNT(*) AS total_reviews
    FROM ranked_reviews
    WHERE rn <= 3
    GROUP BY [employee_id]
)
SELECT
    e.[employee_id],
    e.[name],
    (t.r1 - t.r3) AS [improvement_score]
FROM last_three t
JOIN [employees] e ON t.[employee_id] = e.[employee_id]
WHERE t.total_reviews = 3
  AND t.r1 > t.r2
  AND t.r2 > t.r3
ORDER BY [improvement_score] DESC, e.[name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS employees (
    employee_id INT,
    name VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS performance_reviews (
    review_id INT,
    employee_id INT,
    review_date DATE,
    rating INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'employees')
CREATE TABLE [employees] (
    [employee_id] INT,
    [name] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'performance_reviews')
CREATE TABLE [performance_reviews] (
    [review_id] INT,
    [employee_id] INT,
    [review_date] DATE,
    [rating] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Alice Johnson');
INSERT INTO employees (employee_id, name) VALUES (2, 'Bob Smith');
INSERT INTO employees (employee_id, name) VALUES (3, 'Carol Davis');
INSERT INTO employees (employee_id, name) VALUES (4, 'David Wilson');
INSERT INTO employees (employee_id, name) VALUES (5, 'Emma Brown');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-15', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-06-15', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-12-15', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 2, '2023-02-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 2, '2023-07-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (6, 2, '2023-11-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (7, 3, '2023-03-10', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (8, 3, '2023-08-10', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (9, 3, '2023-12-10', 5);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (10, 4, '2023-05-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (11, 4, '2023-10-01', 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Alice Johnson');
INSERT INTO [employees] ([employee_id], [name]) VALUES (2, 'Bob Smith');
INSERT INTO [employees] ([employee_id], [name]) VALUES (3, 'Carol Davis');
INSERT INTO [employees] ([employee_id], [name]) VALUES (4, 'David Wilson');
INSERT INTO [employees] ([employee_id], [name]) VALUES (5, 'Emma Brown');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-15', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-06-15', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-12-15', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 2, '2023-02-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 2, '2023-07-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (6, 2, '2023-11-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (7, 3, '2023-03-10', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (8, 3, '2023-08-10', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (9, 3, '2023-12-10', 5);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (10, 4, '2023-05-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (11, 4, '2023-10-01', 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Veteran');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2021-01-01', 5);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2022-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 1, '2024-01-01', 3);
```

```testcase:002-sample:sample:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Veteran');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2021-01-01', 5);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2022-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 1, '2024-01-01', 3);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Declining');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 5);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Declining');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 5);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Small Step');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Small Step');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Big Jump');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Big Jump');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Zara');
INSERT INTO employees (employee_id, name) VALUES (2, 'Adam');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 2, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 2, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (6, 2, '2023-03-01', 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Zara');
INSERT INTO [employees] ([employee_id], [name]) VALUES (2, 'Adam');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 2, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 2, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (6, 2, '2023-03-01', 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'One');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 5);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'One');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 5);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Two');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 4);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Two');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 4);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Plateau');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Plateau');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Plateau End');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Plateau End');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 3);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Dip');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Dip');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Late Bloomer');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2021-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2022-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 1, '2023-01-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 1, '2024-01-01', 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Late Bloomer');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2021-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2022-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 1, '2023-01-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 1, '2024-01-01', 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Fading');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2021-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2022-01-01', 5);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 1, '2023-01-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 1, '2024-01-01', 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Fading');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2021-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2022-01-01', 5);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 1, '2023-01-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 1, '2024-01-01', 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Max');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 5);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Max');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Min');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Min');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Unordered');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-03-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-02-01', 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Unordered');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-03-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-02-01', 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (500000, 'Big ID');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 500000, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 500000, '2023-02-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 500000, '2023-03-01', 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (500000, 'Big ID');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 500000, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 500000, '2023-02-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 500000, '2023-03-01', 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'E1');
INSERT INTO employees (employee_id, name) VALUES (2, 'E2');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 2, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 2, '2023-02-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (6, 2, '2023-03-01', 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'E1');
INSERT INTO [employees] ([employee_id], [name]) VALUES (2, 'E2');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 2, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 2, '2023-02-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (6, 2, '2023-03-01', 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'DQ1');
INSERT INTO employees (employee_id, name) VALUES (2, 'DQ2');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-03-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 2, '2023-01-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 2, '2023-02-01', 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'DQ1');
INSERT INTO [employees] ([employee_id], [name]) VALUES (2, 'DQ2');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-02-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-03-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 2, '2023-01-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 2, '2023-02-01', 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Annual');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-04-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-08-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-12-01', 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Annual');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-04-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-08-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-12-01', 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'No Reviews');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'No Reviews');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Steady');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2021-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2022-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-01-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 1, '2023-06-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 1, '2023-12-01', 5);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Steady');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2021-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2022-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-01-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 1, '2023-06-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 1, '2023-12-01', 5);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO employees (employee_id, name) VALUES (1, 'Aaron');
INSERT INTO employees (employee_id, name) VALUES (2, 'Bella');
INSERT INTO employees (employee_id, name) VALUES (3, 'Chris');
INSERT INTO employees (employee_id, name) VALUES (4, 'Diana');
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (2, 1, '2023-04-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (3, 1, '2023-08-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (4, 2, '2023-01-01', 2);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (5, 2, '2023-04-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (6, 2, '2023-08-01', 5);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (7, 3, '2023-01-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (8, 3, '2023-04-01', 3);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (9, 3, '2023-08-01', 4);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (10, 4, '2023-01-01', 1);
INSERT INTO performance_reviews (review_id, employee_id, review_date, rating) VALUES (11, 4, '2023-04-01', 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [employees] ([employee_id], [name]) VALUES (1, 'Aaron');
INSERT INTO [employees] ([employee_id], [name]) VALUES (2, 'Bella');
INSERT INTO [employees] ([employee_id], [name]) VALUES (3, 'Chris');
INSERT INTO [employees] ([employee_id], [name]) VALUES (4, 'Diana');
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (1, 1, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (2, 1, '2023-04-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (3, 1, '2023-08-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (4, 2, '2023-01-01', 2);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (5, 2, '2023-04-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (6, 2, '2023-08-01', 5);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (7, 3, '2023-01-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (8, 3, '2023-04-01', 3);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (9, 3, '2023-08-01', 4);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (10, 4, '2023-01-01', 1);
INSERT INTO [performance_reviews] ([review_id], [employee_id], [review_date], [rating]) VALUES (11, 4, '2023-04-01', 2);
```
