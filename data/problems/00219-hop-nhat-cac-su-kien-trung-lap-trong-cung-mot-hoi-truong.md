---
title: "Hợp nhất các sự kiện trùng lặp trong cùng một hội trường"
slug: "hop-nhat-cac-su-kien-trung-lap-trong-cung-mot-hoi-truong"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `HallEvents`

| Column Name | Type |
| :--- | :--- |
| hall_id | int |
| start_day | date |
| end_day | date |

Bảng này có thể chứa các dòng trùng lặp hoàn toàn.  
Mỗi dòng của bảng cho biết một sự kiện diễn ra tại hội trường `hall_id` bắt đầu từ ngày `start_day` và kết thúc vào ngày `end_day` (bao gồm cả hai ngày này). Dữ liệu đảm bảo `start_day <= end_day`.

Viết một giải pháp SQL để hợp nhất tất cả các sự kiện có khoảng thời gian trùng lặp (hoặc tiếp nối liên tục) được tổ chức trong **cùng một hội trường**.  
Hai sự kiện được coi là trùng lặp nếu chúng có ít nhất một ngày chung giao nhau.

Trả về bảng kết quả gồm ba cột `hall_id`, `start_day`, và `end_day` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `HallEvents`:

| hall_id | start_day | end_day |
| :--- | :--- | :--- |
| 1 | 2023-01-13 | 2023-01-14 |
| 1 | 2023-01-14 | 2023-01-17 |
| 1 | 2023-01-18 | 2023-01-25 |
| 2 | 2022-12-09 | 2022-12-23 |
| 2 | 2022-12-13 | 2022-12-17 |
| 3 | 2022-12-01 | 2022-12-11 |

#### Kết quả đầu ra (Output):

| hall_id | start_day | end_day |
| :--- | :--- | :--- |
| 1 | 2023-01-13 | 2023-01-17 |
| 1 | 2023-01-18 | 2023-01-25 |
| 2 | 2022-12-09 | 2022-12-23 |
| 3 | 2022-12-01 | 2022-12-11 |

#### Giải thích:

- Hội trường 1:
  - Sự kiện từ `2023-01-13` đến `2023-01-14` và sự kiện từ `2023-01-14` đến `2023-01-17` trùng nhau ngày `2023-01-14`. Do đó hợp nhất thành `[2023-01-13, 2023-01-17]`.
  - Sự kiện thứ ba diễn ra từ `2023-01-18` đến `2023-01-25` không giao với khoảng trước đó nên giữ nguyên.
- Hội trường 2:
  - Sự kiện `[2022-12-13, 2022-12-17]` nằm hoàn toàn bên trong khoảng `[2022-12-09, 2022-12-23]`. Do đó hợp nhất thành `[2022-12-09, 2022-12-23]`.
- Hội trường 3: Chỉ có một sự kiện duy nhất nên giữ nguyên.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH S AS (
    SELECT
        hall_id,
        start_day,
        end_day,
        MAX(end_day) OVER (
            PARTITION BY hall_id
            ORDER BY start_day, end_day
            ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
        ) AS prev_max_end
    FROM HallEvents
),
T AS (
    SELECT
        hall_id,
        start_day,
        end_day,
        CASE
            WHEN prev_max_end IS NULL OR start_day > prev_max_end THEN 1
            ELSE 0
        END AS is_start
    FROM S
),
G AS (
    SELECT
        hall_id,
        start_day,
        end_day,
        SUM(is_start) OVER (
            PARTITION BY hall_id
            ORDER BY start_day, end_day
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS grp
    FROM T
)
SELECT
    hall_id,
    MIN(start_day) AS start_day,
    MAX(end_day) AS end_day
FROM G
GROUP BY hall_id, grp;
```

```sql:solution:mssql
WITH S AS (
    SELECT
        [hall_id],
        [start_day],
        [end_day],
        MAX([end_day]) OVER (
            PARTITION BY [hall_id]
            ORDER BY [start_day], [end_day]
            ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING
        ) AS prev_max_end
    FROM [HallEvents]
),
T AS (
    SELECT
        [hall_id],
        [start_day],
        [end_day],
        CASE
            WHEN prev_max_end IS NULL OR [start_day] > prev_max_end THEN 1
            ELSE 0
        END AS is_start
    FROM S
),
G AS (
    SELECT
        [hall_id],
        [start_day],
        [end_day],
        SUM(is_start) OVER (
            PARTITION BY [hall_id]
            ORDER BY [start_day], [end_day]
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ) AS grp
    FROM T
)
SELECT
    [hall_id],
    MIN([start_day]) AS start_day,
    MAX([end_day]) AS end_day
FROM G
GROUP BY [hall_id], grp;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS HallEvents (
    hall_id INT,
    start_day DATE,
    end_day DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'HallEvents')
CREATE TABLE [HallEvents] (
    [hall_id] INT,
    [start_day] DATE,
    [end_day] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-13', '2023-01-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-14', '2023-01-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-18', '2023-01-25');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('2', '2022-12-09', '2022-12-23');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('2', '2022-12-13', '2022-12-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('3', '2022-12-01', '2023-01-30');
```

```testcase:001-sample:sample:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-13', '2023-01-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-14', '2023-01-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-18', '2023-01-25');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('2', '2022-12-09', '2022-12-23');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('2', '2022-12-13', '2022-12-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('3', '2022-12-01', '2023-01-30');
```

```testcase:002-sample:sample:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-13', '2023-01-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-13', '2023-01-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-14', '2023-01-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-14', '2023-01-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-18', '2023-01-25');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-18', '2023-01-25');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('2', '2022-12-09', '2022-12-23');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('2', '2022-12-09', '2022-12-23');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('2', '2022-12-13', '2022-12-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('2', '2022-12-13', '2022-12-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('3', '2022-12-01', '2023-01-30');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('3', '2022-12-01', '2023-01-30');
```

```testcase:002-sample:sample:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-13', '2023-01-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-13', '2023-01-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-14', '2023-01-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-14', '2023-01-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-18', '2023-01-25');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-18', '2023-01-25');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('2', '2022-12-09', '2022-12-23');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('2', '2022-12-09', '2022-12-23');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('2', '2022-12-13', '2022-12-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('2', '2022-12-13', '2022-12-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('3', '2022-12-01', '2023-01-30');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('3', '2022-12-01', '2023-01-30');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES ('1', '2023-01-13', '2023-01-14');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES ('1', '2023-01-13', '2023-01-14');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-01-01', '2023-01-05');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-01-01', '2023-01-05');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-01-01', '2023-01-02'), (1, '2023-01-05', '2023-01-06');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-01-01', '2023-01-02'), (1, '2023-01-05', '2023-01-06');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-01-01', '2023-01-05'), (1, '2023-01-01', '2023-01-05');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-01-01', '2023-01-05'), (1, '2023-01-01', '2023-01-05');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-15', '2023-02-17');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-15', '2023-02-17');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-20');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-20');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-19');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-19');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-19');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-19');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-18');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-18');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-15', '2023-02-18');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-18');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-18');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-15', '2023-02-18');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-17');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-17');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-20');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-20');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-20');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-20');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-19');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-19');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-15', '2023-02-19');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-19');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-19');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-15', '2023-02-19');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-18');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-18');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-17');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-17');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-20');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-20');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-15', '2023-02-20');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-20');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-20');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-15', '2023-02-20');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-19');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-19');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-18');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-18');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-18');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-18');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-17');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-15', '2023-02-17');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-17');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-15', '2023-02-17');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-20');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-20');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-19');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-09');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-19');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-19');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-09');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-19');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-18');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-18');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-05', '2023-02-10');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (3, '2023-02-15', '2023-02-18');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-18');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-18');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-05', '2023-02-10');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (3, '2023-02-15', '2023-02-18');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-17');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-07');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-12');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-17');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (1, '2023-02-15', '2023-02-20');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-05', '2023-02-08');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO HallEvents (hall_id, start_day, end_day) VALUES (2, '2023-02-15', '2023-02-20');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (1, '2023-02-15', '2023-02-20');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-05', '2023-02-08');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-10', '2023-02-14');
INSERT INTO [HallEvents] ([hall_id], [start_day], [end_day]) VALUES (2, '2023-02-15', '2023-02-20');
```

