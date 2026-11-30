---
title: "Lời mời kết bạn II: Ai có nhiều bạn nhất"
slug: "loi-moi-ket-ban-ii-ai-co-nhieu-ban-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `RequestAccepted`

| Column Name | Type |
| :--- | :--- |
| requester_id | int |
| accepter_id | int |
| accept_date | date |

`(requester_id, accepter_id)` là khóa chính (sự kết hợp giữa các cột có giá trị duy nhất) của bảng này.  
Bảng này chứa mã của người gửi lời mời, mã của người chấp nhận lời mời và ngày lời mời được chấp nhận.

Viết truy vấn SQL để tìm người có **nhiều bạn nhất** và **số lượng bạn bè** của người đó.

Dữ liệu đầu vào được đảm bảo rằng luôn có **duy nhất một người** có nhiều bạn nhất.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `RequestAccepted`:

| requester_id | accepter_id | accept_date |
| :--- | :--- | :--- |
| 1 | 2 | 2016-06-03 |
| 1 | 3 | 2016-06-08 |
| 2 | 3 | 2016-06-08 |
| 3 | 4 | 2016-06-09 |

#### Kết quả đầu ra (Output):

| id | num |
| :--- | :--- |
| 3 | 3 |

#### Giải thích:

Người có `id = 3` là bạn với người 1, 2 và 4, tổng cộng có 3 người bạn, nhiều hơn bất kỳ ai khác.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH friends AS (
    SELECT requester_id AS id FROM RequestAccepted
    UNION ALL
    SELECT accepter_id AS id FROM RequestAccepted
)
SELECT id, COUNT(*) AS num
FROM friends
GROUP BY id
ORDER BY num DESC
LIMIT 1;
```

```sql:solution:mssql
WITH friends AS (
    SELECT requester_id AS id FROM [RequestAccepted]
    UNION ALL
    SELECT accepter_id AS id FROM [RequestAccepted]
)
SELECT TOP 1 [id], COUNT(*) AS [num]
FROM friends
GROUP BY [id]
ORDER BY [num] DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS RequestAccepted (
    requester_id INT,
    accepter_id INT,
    accept_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'RequestAccepted')
CREATE TABLE [RequestAccepted] (
    [requester_id] INT,
    [accepter_id] INT,
    [accept_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-06-08');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-08');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-09');
```

```testcase:001-sample:sample:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-06-08');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-08');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-09');
```

```testcase:002-sample:sample:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-06-02');
```

```testcase:002-sample:sample:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-06-02');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 7, '2016-07-01');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 7, '2016-07-01');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (7, 8, '2016-07-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (7, 8, '2016-07-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (7, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (7, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 5, '2016-07-01');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 5, '2016-07-01');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (7, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (8, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (7, 8, '2016-07-01');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (7, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (8, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (7, 8, '2016-07-01');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 5, '2016-07-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 5, '2016-07-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (7, 8, '2016-07-01');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (7, 8, '2016-07-01');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 8, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 7, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 6, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (6, 9, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (7, 8, '2016-07-01');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 8, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 7, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 6, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (6, 9, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (7, 8, '2016-07-01');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 5, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 4, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-07-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-07-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 5, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 4, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-07-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-07-01');
```
