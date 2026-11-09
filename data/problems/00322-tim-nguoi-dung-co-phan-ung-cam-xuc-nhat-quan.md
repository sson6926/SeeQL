---
title: "Tìm người dùng có phản ứng cảm xúc nhất quán"
slug: "tim-nguoi-dung-co-phan-ung-cam-xuc-nhat-quan"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `reactions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| content_id | int |
| reaction | varchar |

`(user_id, content_id)` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về phản ứng cảm xúc (ví dụ: `'like'`, `'wow'`, `'sad'`) của một người dùng đối với một nội dung cụ thể.

Viết một giải pháp SQL để xác định những **người dùng có phản ứng cảm xúc nhất quán (emotionally consistent users)**:
- Người dùng đã bày tỏ cảm xúc trên **ít nhất 5 nội dung khác nhau**.
- Một người dùng được coi là có cảm xúc nhất quán nếu **ít nhất 60%** tổng số phản ứng của họ thuộc về **cùng một loại cảm xúc**.
- Tỷ lệ cảm xúc phổ biến nhất `reaction_ratio` = (số phản ứng của loại cảm xúc chiếm ưu thế nhất / tổng số phản ứng), làm tròn đến `2` chữ số thập phân.

Trả về kết quả gồm `user_id`, `dominant_reaction`, `reaction_ratio` sắp xếp theo `reaction_ratio` giảm dần, sau đó theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH reaction_counts AS (
    SELECT 
        user_id,
        reaction,
        COUNT(*) AS react_cnt
    FROM reactions
    GROUP BY user_id, reaction
),
user_totals AS (
    SELECT 
        user_id,
        SUM(react_cnt) AS total_reactions,
        MAX(react_cnt) AS max_react_cnt
    FROM reaction_counts
    GROUP BY user_id
    HAVING SUM(react_cnt) >= 5
),
dominant AS (
    SELECT 
        rc.user_id,
        rc.reaction AS dominant_reaction,
        ut.total_reactions,
        ut.max_react_cnt
    FROM reaction_counts rc
    JOIN user_totals ut ON rc.user_id = ut.user_id AND rc.react_cnt = ut.max_react_cnt
)
SELECT 
    user_id,
    dominant_reaction,
    ROUND(max_react_cnt / total_reactions, 2) AS reaction_ratio
FROM dominant
WHERE (max_react_cnt / total_reactions) >= 0.60
ORDER BY reaction_ratio DESC, user_id ASC;
```

```sql:solution:mssql
WITH reaction_counts AS (
    SELECT 
        user_id,
        reaction,
        COUNT(*) AS react_cnt
    FROM reactions
    GROUP BY user_id, reaction
),
user_totals AS (
    SELECT 
        user_id,
        SUM(react_cnt) AS total_reactions,
        MAX(react_cnt) AS max_react_cnt
    FROM reaction_counts
    GROUP BY user_id
    HAVING SUM(react_cnt) >= 5
),
dominant AS (
    SELECT 
        rc.user_id,
        rc.reaction AS dominant_reaction,
        ut.total_reactions,
        ut.max_react_cnt
    FROM reaction_counts rc
    JOIN user_totals ut ON rc.user_id = ut.user_id AND rc.react_cnt = ut.max_react_cnt
)
SELECT 
    user_id,
    dominant_reaction,
    ROUND(CAST(max_react_cnt AS FLOAT) / total_reactions, 2) AS reaction_ratio
FROM dominant
WHERE (CAST(max_react_cnt AS FLOAT) / total_reactions) >= 0.60
ORDER BY reaction_ratio DESC, user_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS reactions (
    user_id INT,
    content_id INT,
    reaction VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'reactions')
CREATE TABLE [reactions] (
    [user_id] INT,
    [content_id] INT,
    [reaction] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (1, 101, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (1, 102, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (1, 103, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (1, 104, 'wow');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (1, 105, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (2, 201, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (2, 202, 'wow');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (2, 203, 'sad');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (2, 204, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (2, 205, 'wow');
```

```testcase:001-sample:sample:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (1, 101, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (1, 102, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (1, 103, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (1, 104, 'wow');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (1, 105, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (2, 201, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (2, 202, 'wow');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (2, 203, 'sad');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (2, 204, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (2, 205, 'wow');
```

```testcase:002-sample:sample:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (3, 301, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (3, 302, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (3, 303, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (3, 304, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (3, 305, 'like');
```

```testcase:002-sample:sample:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (3, 301, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (3, 302, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (3, 303, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (3, 304, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (3, 305, 'like');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (40, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (40, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (40, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (40, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (40, 5, 'wow');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (40, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (40, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (40, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (40, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (40, 5, 'wow');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (50, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (50, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (50, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (50, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (50, 5, 'wow');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (50, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (50, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (50, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (50, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (50, 5, 'wow');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (60, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (60, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (60, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (60, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (60, 5, 'wow');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (60, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (60, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (60, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (60, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (60, 5, 'wow');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (70, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (70, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (70, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (70, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (70, 5, 'wow');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (70, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (70, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (70, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (70, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (70, 5, 'wow');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (80, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (80, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (80, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (80, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (80, 5, 'wow');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (80, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (80, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (80, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (80, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (80, 5, 'wow');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (90, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (90, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (90, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (90, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (90, 5, 'wow');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (90, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (90, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (90, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (90, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (90, 5, 'wow');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (100, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (100, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (100, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (100, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (100, 5, 'wow');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (100, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (100, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (100, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (100, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (100, 5, 'wow');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (110, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (110, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (110, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (110, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (110, 5, 'wow');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (110, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (110, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (110, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (110, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (110, 5, 'wow');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (120, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (120, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (120, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (120, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (120, 5, 'wow');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (120, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (120, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (120, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (120, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (120, 5, 'wow');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (130, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (130, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (130, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (130, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (130, 5, 'wow');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (130, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (130, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (130, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (130, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (130, 5, 'wow');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (140, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (140, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (140, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (140, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (140, 5, 'wow');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (140, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (140, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (140, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (140, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (140, 5, 'wow');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (150, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (150, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (150, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (150, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (150, 5, 'wow');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (150, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (150, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (150, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (150, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (150, 5, 'wow');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (160, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (160, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (160, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (160, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (160, 5, 'wow');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (160, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (160, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (160, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (160, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (160, 5, 'wow');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (170, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (170, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (170, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (170, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (170, 5, 'wow');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (170, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (170, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (170, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (170, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (170, 5, 'wow');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (180, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (180, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (180, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (180, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (180, 5, 'wow');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (180, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (180, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (180, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (180, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (180, 5, 'wow');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (190, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (190, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (190, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (190, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (190, 5, 'wow');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (190, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (190, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (190, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (190, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (190, 5, 'wow');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (200, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (200, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (200, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (200, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (200, 5, 'wow');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (200, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (200, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (200, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (200, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (200, 5, 'wow');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (210, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (210, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (210, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (210, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (210, 5, 'wow');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (210, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (210, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (210, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (210, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (210, 5, 'wow');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (220, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (220, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (220, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (220, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (220, 5, 'wow');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (220, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (220, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (220, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (220, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (220, 5, 'wow');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (230, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (230, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (230, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (230, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (230, 5, 'wow');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (230, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (230, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (230, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (230, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (230, 5, 'wow');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (240, 1, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (240, 2, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (240, 3, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (240, 4, 'like');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (240, 5, 'wow');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (240, 1, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (240, 2, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (240, 3, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (240, 4, 'like');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (240, 5, 'wow');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO reactions (user_id, content_id, reaction) VALUES (250, 1, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (250, 2, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (250, 3, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (250, 4, 'heart');
INSERT INTO reactions (user_id, content_id, reaction) VALUES (250, 5, 'wow');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (250, 1, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (250, 2, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (250, 3, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (250, 4, 'heart');
INSERT INTO [reactions] ([user_id], [content_id], [reaction]) VALUES (250, 5, 'wow');
```
