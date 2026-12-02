---
title: "Người xem chuyển thành người phát trực tiếp"
slug: "nguoi-xem-chuyen-thanh-nguoi-phat-truc-tiep"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "GROUP BY"]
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

Viết một giải pháp SQL để tìm số lượng phiên phát trực tiếp (`Streamer`) đối với những người dùng có **phiên đầu tiên** tham gia với vai trò là người xem (`Viewer`).

Lưu ý:
- Chỉ xét những người dùng mà phiên đầu tiên (dựa theo thời điểm `session_start`) là `Viewer`.
- Chỉ đếm các phiên có `session_type = 'Streamer'`. Nếu người dùng không có phiên streamer nào thì không hiển thị.

Trả về bảng kết quả gồm hai cột `user_id` và `sessions_count`, được sắp xếp theo `sessions_count` **giảm dần**, sau đó theo `user_id` **giảm dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Sessions`:

| user_id | session_start | session_end | session_id | session_type |
| :--- | :--- | :--- | :--- | :--- |
| 101 | 2023-11-06 13:53:42 | 2023-11-06 14:05:42 | 375 | Viewer |
| 101 | 2023-11-22 16:45:21 | 2023-11-22 20:39:21 | 594 | Streamer |
| 102 | 2023-11-16 13:23:09 | 2023-11-16 16:10:09 | 777 | Streamer |
| 102 | 2023-11-17 13:23:09 | 2023-11-17 16:10:09 | 778 | Streamer |
| 101 | 2023-11-20 07:16:06 | 2023-11-20 08:33:06 | 315 | Streamer |
| 104 | 2023-11-27 03:10:49 | 2023-11-27 03:30:49 | 797 | Viewer |
| 103 | 2023-11-27 03:10:49 | 2023-11-27 03:30:49 | 798 | Streamer |

#### Kết quả đầu ra (Output):

| user_id | sessions_count |
| :--- | :--- |
| 101 | 2 |

#### Giải thích:

- Người dùng `101`: Phiên đầu tiên vào ngày `2023-11-06` là `Viewer`. Sau đó có 2 phiên phát trực tiếp với vai trò `Streamer` (mã 315 và 594). Do đó `sessions_count = 2`.
- Người dùng `102`: Phiên đầu tiên là `Streamer` nên bị loại.
- Người dùng `103`: Chỉ có một phiên là `Streamer`, bị loại vì phiên đầu không phải Viewer.
- Người dùng `104`: Phiên đầu tiên là `Viewer` nhưng không có phiên phát trực tiếp nào sau đó, nên không có trong kết quả.
Kết quả sắp xếp theo `sessions_count` giảm dần, rồi `user_id` giảm dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH FirstSession AS (
    SELECT
        user_id,
        session_type,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY session_start ASC) AS rn
    FROM Sessions
)
SELECT
    s.user_id,
    COUNT(*) AS sessions_count
FROM Sessions s
JOIN FirstSession fs ON s.user_id = fs.user_id
WHERE fs.rn = 1 AND fs.session_type = 'Viewer' AND s.session_type = 'Streamer'
GROUP BY s.user_id
ORDER BY sessions_count DESC, s.user_id DESC;
```

```sql:solution:mssql
WITH FirstSession AS (
    SELECT
        [user_id],
        [session_type],
        ROW_NUMBER() OVER (PARTITION BY [user_id] ORDER BY [session_start] ASC) AS rn
    FROM [Sessions]
)
SELECT
    s.[user_id],
    COUNT(*) AS sessions_count
FROM [Sessions] s
JOIN FirstSession fs ON s.[user_id] = fs.[user_id]
WHERE fs.rn = 1 AND fs.[session_type] = 'Viewer' AND s.[session_type] = 'Streamer'
GROUP BY s.[user_id]
ORDER BY sessions_count DESC, s.[user_id] DESC;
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
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-06 13:53:42', '2023-11-06 14:05:42', 375, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-22 16:45:21', '2023-11-22 20:39:21', 594, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (102, '2023-11-16 13:23:09', '2023-11-16 16:10:09', 777, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (102, '2023-11-17 13:23:09', '2023-11-17 16:10:09', 778, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (101, '2023-11-20 07:16:06', '2023-11-20 08:33:06', 315, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (104, '2023-11-27 03:10:49', '2023-11-27 03:30:49', 797, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (103, '2023-11-27 03:10:49', '2023-11-27 03:30:49', 798, 'Streamer');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-06 13:53:42', '2023-11-06 14:05:42', 375, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-22 16:45:21', '2023-11-22 20:39:21', 594, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (102, '2023-11-16 13:23:09', '2023-11-16 16:10:09', 777, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (102, '2023-11-17 13:23:09', '2023-11-17 16:10:09', 778, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (101, '2023-11-20 07:16:06', '2023-11-20 08:33:06', 315, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (104, '2023-11-27 03:10:49', '2023-11-27 03:30:49', 797, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (103, '2023-11-27 03:10:49', '2023-11-27 03:30:49', 798, 'Streamer');
```

```testcase:002-sample:sample:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-02 10:00:00', '2023-01-02 11:00:00', 2, 'Streamer');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-02 10:00:00', '2023-01-02 11:00:00', 2, 'Streamer');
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
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Streamer');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (1, '2023-01-01 10:00:00', '2023-01-01 11:00:00', 1, 'Streamer');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (6, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 61, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (6, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 62, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (106, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 63, 'Streamer');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (6, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 61, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (6, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 62, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (106, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 63, 'Streamer');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (7, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 71, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (7, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 72, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (107, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 73, 'Streamer');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (7, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 71, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (7, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 72, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (107, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 73, 'Streamer');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (8, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 81, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (8, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 82, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (108, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 83, 'Streamer');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (8, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 81, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (8, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 82, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (108, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 83, 'Streamer');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (9, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 91, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (9, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 92, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (109, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 93, 'Streamer');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (9, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 91, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (9, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 92, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (109, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 93, 'Streamer');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (10, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 101, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (10, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 102, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (110, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 103, 'Streamer');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (10, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 101, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (10, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 102, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (110, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 103, 'Streamer');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (11, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 111, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (11, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 112, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (111, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 113, 'Streamer');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (11, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 111, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (11, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 112, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (111, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 113, 'Streamer');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (12, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 121, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (12, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 122, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (112, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 123, 'Streamer');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (12, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 121, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (12, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 122, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (112, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 123, 'Streamer');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (13, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 131, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (13, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 132, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (113, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 133, 'Streamer');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (13, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 131, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (13, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 132, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (113, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 133, 'Streamer');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (14, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 141, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (14, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 142, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (114, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 143, 'Streamer');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (14, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 141, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (14, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 142, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (114, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 143, 'Streamer');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (15, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 151, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (15, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 152, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (115, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 153, 'Streamer');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (15, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 151, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (15, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 152, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (115, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 153, 'Streamer');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (16, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 161, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (16, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 162, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (116, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 163, 'Streamer');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (16, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 161, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (16, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 162, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (116, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 163, 'Streamer');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (17, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 171, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (17, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 172, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (117, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 173, 'Streamer');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (17, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 171, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (17, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 172, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (117, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 173, 'Streamer');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (18, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 181, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (18, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 182, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (118, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 183, 'Streamer');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (18, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 181, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (18, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 182, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (118, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 183, 'Streamer');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (19, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 191, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (19, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 192, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (119, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 193, 'Streamer');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (19, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 191, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (19, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 192, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (119, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 193, 'Streamer');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (20, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 201, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (20, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 202, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (120, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 203, 'Streamer');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (20, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 201, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (20, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 202, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (120, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 203, 'Streamer');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (21, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 211, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (21, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 212, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (121, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 213, 'Streamer');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (21, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 211, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (21, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 212, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (121, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 213, 'Streamer');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (22, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 221, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (22, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 222, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (122, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 223, 'Streamer');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (22, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 221, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (22, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 222, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (122, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 223, 'Streamer');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (23, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 231, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (23, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 232, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (123, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 233, 'Streamer');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (23, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 231, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (23, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 232, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (123, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 233, 'Streamer');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (24, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 241, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (24, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 242, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (124, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 243, 'Streamer');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (24, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 241, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (24, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 242, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (124, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 243, 'Streamer');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (25, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 251, 'Viewer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (25, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 252, 'Streamer');
INSERT INTO Sessions (user_id, session_start, session_end, session_id, session_type) VALUES (125, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 253, 'Streamer');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (25, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 251, 'Viewer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (25, '2023-05-02 08:00:00', '2023-05-02 09:00:00', 252, 'Streamer');
INSERT INTO [Sessions] ([user_id], [session_start], [session_end], [session_id], [session_type]) VALUES (125, '2023-05-01 08:00:00', '2023-05-01 09:00:00', 253, 'Streamer');
```
