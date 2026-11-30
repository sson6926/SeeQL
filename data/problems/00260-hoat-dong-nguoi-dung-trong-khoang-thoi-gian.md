---
title: "Hoạt động người dùng trong khoảng thời gian"
slug: "hoat-dong-nguoi-dung-trong-khoang-thoi-gian"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Sessions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| session_start | datetime |
| session_end | datetime |
| session_id | int |
| session_type | enum |

`session_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`session_type` là kiểu ENUM nhận một trong hai giá trị (`Viewer`, `Streamer`).  
Mỗi dòng chứa thông tin về mã người dùng `user_id`, thời điểm bắt đầu phiên `session_start`, thời điểm kết thúc phiên `session_end`, mã phiên `session_id` và loại phiên `session_type`.

Viết một giải pháp SQL để tìm những **người dùng** có **ít nhất hai phiên liên tiếp cùng loại** (cùng là `Viewer` hoặc cùng là `Streamer`) với khoảng thời gian cách nhau **tối đa 12 giờ** (khoảng thời gian tính từ lúc kết thúc phiên trước `session_end` đến lúc bắt đầu phiên tiếp theo `session_start` nằm trong khoảng từ `0` đến `12` giờ).

Trả về bảng kết quả gồm cột `user_id` (không trùng lặp) được sắp xếp theo `user_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sessions`:

| user_id | session_start | session_end | session_id | session_type |
| :--- | :--- | :--- | :--- | :--- |
| 101 | 2023-11-01 08:00:00 | 2023-11-01 09:00:00 | 1 | Viewer |
| 101 | 2023-11-01 10:00:00 | 2023-11-01 11:00:00 | 2 | Streamer |
| 102 | 2023-11-01 13:00:00 | 2023-11-01 14:00:00 | 3 | Viewer |
| 102 | 2023-11-01 15:00:00 | 2023-11-01 16:00:00 | 4 | Viewer |
| 101 | 2023-11-02 09:00:00 | 2023-11-02 10:00:00 | 5 | Viewer |
| 102 | 2023-11-02 12:00:00 | 2023-11-02 13:00:00 | 6 | Streamer |
| 101 | 2023-11-02 13:00:00 | 2023-11-02 14:00:00 | 7 | Streamer |
| 102 | 2023-11-02 16:00:00 | 2023-11-02 17:00:00 | 8 | Viewer |
| 103 | 2023-11-01 08:00:00 | 2023-11-01 09:00:00 | 9 | Viewer |
| 103 | 2023-11-02 20:00:00 | 2023-11-02 23:00:00 | 10 | Viewer |
| 103 | 2023-11-03 09:00:00 | 2023-11-03 10:00:00 | 11 | Viewer |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 102 |
| 103 |

#### Giải thích:

- Người dùng `101`: Không có 2 phiên cùng loại nào cách nhau <= 12 giờ.
- Người dùng `102`: Có 2 phiên Viewer liên tiếp (phiên 3 kết thúc lúc 14:00 và phiên 4 bắt đầu lúc 15:00 cùng ngày, khoảng cách 1 giờ <= 12 giờ) -> Thỏa mãn.
- Người dùng `103`: Có 2 phiên Viewer liên tiếp (phiên 10 kết thúc lúc 23:00 ngày 02/11 và phiên 11 bắt đầu lúc 09:00 ngày 03/11, khoảng cách 10 giờ <= 12 giờ) -> Thỏa mãn.
Bảng kết quả được sắp xếp theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedSessions AS (
    SELECT
        user_id,
        session_start,
        LAG(session_end) OVER (
            PARTITION BY user_id, session_type
            ORDER BY session_start ASC
        ) AS prev_session_end
    FROM Sessions
)
SELECT DISTINCT user_id
FROM RankedSessions
WHERE prev_session_end IS NOT NULL
  AND TIMESTAMPDIFF(SECOND, prev_session_end, session_start) >= 0
  AND TIMESTAMPDIFF(SECOND, prev_session_end, session_start) <= 43200
ORDER BY user_id ASC;
```

```sql:solution:mssql
WITH RankedSessions AS (
    SELECT
        [user_id],
        [session_start],
        LAG([session_end]) OVER (
            PARTITION BY [user_id], [session_type]
            ORDER BY [session_start] ASC
        ) AS prev_session_end
    FROM [Sessions]
)
SELECT DISTINCT [user_id]
FROM RankedSessions
WHERE prev_session_end IS NOT NULL
  AND DATEDIFF(SECOND, [prev_session_end], [session_start]) >= 0
  AND DATEDIFF(SECOND, [prev_session_end], [session_start]) <= 43200
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Sessions (
    user_id INT,
    session_start DATETIME,
    session_end DATETIME,
    session_id INT,
    session_type ENUM('Viewer', 'Streamer')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Sessions')
CREATE TABLE [Sessions] (
    [user_id] INT,
    [session_start] DATETIME,
    [session_end] DATETIME,
    [session_id] INT,
    [session_type] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-01 08:00:00', '2023-11-01 09:00:00', 1, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-01 10:00:00', '2023-11-01 11:00:00', 2, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (102, '2023-11-01 13:00:00', '2023-11-01 14:00:00', 3, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (102, '2023-11-01 15:00:00', '2023-11-01 16:00:00', 4, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-02 09:00:00', '2023-11-02 10:00:00', 5, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (102, '2023-11-02 12:00:00', '2023-11-02 13:00:00', 6, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-02 13:00:00', '2023-11-02 14:00:00', 7, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (102, '2023-11-02 16:00:00', '2023-11-02 17:00:00', 8, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (103, '2023-11-01 08:00:00', '2023-11-01 09:00:00', 9, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (103, '2023-11-02 20:00:00', '2023-11-02 23:00:00', 10, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (103, '2023-11-03 09:00:00', '2023-11-03 10:00:00', 11, 'Viewer');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-01 08:00:00', '2023-11-01 09:00:00', 1, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-01 10:00:00', '2023-11-01 11:00:00', 2, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (102, '2023-11-01 13:00:00', '2023-11-01 14:00:00', 3, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (102, '2023-11-01 15:00:00', '2023-11-01 16:00:00', 4, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-02 09:00:00', '2023-11-02 10:00:00', 5, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (102, '2023-11-02 12:00:00', '2023-11-02 13:00:00', 6, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-02 13:00:00', '2023-11-02 14:00:00', 7, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (102, '2023-11-02 16:00:00', '2023-11-02 17:00:00', 8, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (103, '2023-11-01 08:00:00', '2023-11-01 09:00:00', 9, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (103, '2023-11-02 20:00:00', '2023-11-02 23:00:00', 10, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (103, '2023-11-03 09:00:00', '2023-11-03 10:00:00', 11, 'Viewer');
```

```testcase:002-sample:sample:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-01 14:00:00', '2023-01-01 15:00:00', 2, 'Streamer');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-01 14:00:00', '2023-01-01 15:00:00', 2, 'Streamer');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Viewer');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Viewer');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-02 10:00:00', '2023-01-02 11:00:00', 2, 'Viewer');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-02 10:00:00', '2023-01-02 11:00:00', 2, 'Viewer');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (6, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 61, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (6, '2023-06-01 16:00:00', '2023-06-01 18:00:00', 62, 'Viewer');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (6, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 61, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (6, '2023-06-01 16:00:00', '2023-06-01 18:00:00', 62, 'Viewer');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (7, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 71, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (7, '2023-06-01 17:00:00', '2023-06-01 19:00:00', 72, 'Viewer');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (7, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 71, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (7, '2023-06-01 17:00:00', '2023-06-01 19:00:00', 72, 'Viewer');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (8, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 81, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (8, '2023-06-01 10:00:00', '2023-06-01 12:00:00', 82, 'Viewer');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (8, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 81, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (8, '2023-06-01 10:00:00', '2023-06-01 12:00:00', 82, 'Viewer');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (9, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 91, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (9, '2023-06-01 11:00:00', '2023-06-01 13:00:00', 92, 'Viewer');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (9, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 91, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (9, '2023-06-01 11:00:00', '2023-06-01 13:00:00', 92, 'Viewer');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (10, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 101, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (10, '2023-06-01 12:00:00', '2023-06-01 14:00:00', 102, 'Viewer');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (10, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 101, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (10, '2023-06-01 12:00:00', '2023-06-01 14:00:00', 102, 'Viewer');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (11, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 111, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (11, '2023-06-01 13:00:00', '2023-06-01 15:00:00', 112, 'Viewer');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (11, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 111, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (11, '2023-06-01 13:00:00', '2023-06-01 15:00:00', 112, 'Viewer');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (12, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 121, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (12, '2023-06-01 14:00:00', '2023-06-01 16:00:00', 122, 'Viewer');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (12, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 121, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (12, '2023-06-01 14:00:00', '2023-06-01 16:00:00', 122, 'Viewer');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (13, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 131, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (13, '2023-06-01 15:00:00', '2023-06-01 17:00:00', 132, 'Viewer');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (13, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 131, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (13, '2023-06-01 15:00:00', '2023-06-01 17:00:00', 132, 'Viewer');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (14, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 141, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (14, '2023-06-01 16:00:00', '2023-06-01 18:00:00', 142, 'Viewer');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (14, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 141, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (14, '2023-06-01 16:00:00', '2023-06-01 18:00:00', 142, 'Viewer');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (15, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 151, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (15, '2023-06-01 17:00:00', '2023-06-01 19:00:00', 152, 'Viewer');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (15, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 151, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (15, '2023-06-01 17:00:00', '2023-06-01 19:00:00', 152, 'Viewer');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (16, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 161, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (16, '2023-06-01 10:00:00', '2023-06-01 12:00:00', 162, 'Viewer');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (16, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 161, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (16, '2023-06-01 10:00:00', '2023-06-01 12:00:00', 162, 'Viewer');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (17, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 171, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (17, '2023-06-01 11:00:00', '2023-06-01 13:00:00', 172, 'Viewer');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (17, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 171, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (17, '2023-06-01 11:00:00', '2023-06-01 13:00:00', 172, 'Viewer');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (18, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 181, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (18, '2023-06-01 12:00:00', '2023-06-01 14:00:00', 182, 'Viewer');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (18, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 181, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (18, '2023-06-01 12:00:00', '2023-06-01 14:00:00', 182, 'Viewer');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (19, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 191, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (19, '2023-06-01 13:00:00', '2023-06-01 15:00:00', 192, 'Viewer');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (19, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 191, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (19, '2023-06-01 13:00:00', '2023-06-01 15:00:00', 192, 'Viewer');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (20, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 201, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (20, '2023-06-01 14:00:00', '2023-06-01 16:00:00', 202, 'Viewer');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (20, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 201, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (20, '2023-06-01 14:00:00', '2023-06-01 16:00:00', 202, 'Viewer');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (21, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 211, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (21, '2023-06-01 15:00:00', '2023-06-01 17:00:00', 212, 'Viewer');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (21, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 211, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (21, '2023-06-01 15:00:00', '2023-06-01 17:00:00', 212, 'Viewer');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (22, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 221, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (22, '2023-06-01 16:00:00', '2023-06-01 18:00:00', 222, 'Viewer');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (22, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 221, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (22, '2023-06-01 16:00:00', '2023-06-01 18:00:00', 222, 'Viewer');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (23, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 231, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (23, '2023-06-01 17:00:00', '2023-06-01 19:00:00', 232, 'Viewer');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (23, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 231, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (23, '2023-06-01 17:00:00', '2023-06-01 19:00:00', 232, 'Viewer');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (24, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 241, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (24, '2023-06-01 10:00:00', '2023-06-01 12:00:00', 242, 'Viewer');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (24, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 241, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (24, '2023-06-01 10:00:00', '2023-06-01 12:00:00', 242, 'Viewer');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (25, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 251, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (25, '2023-06-01 11:00:00', '2023-06-01 13:00:00', 252, 'Viewer');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (25, '2023-06-01 08:00:00', '2023-06-01 09:00:00', 251, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (25, '2023-06-01 11:00:00', '2023-06-01 13:00:00', 252, 'Viewer');
```
