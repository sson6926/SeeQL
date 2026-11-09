---
title: "Tìm các hashtag thịnh hành II"
slug: "tim-cac-hashtag-thinh-hanh-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "GROUP BY", "RECURSIVE CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Tweets`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| tweet_id | int |
| tweet_date | date |
| tweet | varchar |

`tweet_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã người dùng `user_id`, mã bài viết `tweet_id`, ngày đăng `tweet_date` và nội dung bài viết `tweet`.  
Khác với phiên bản trước, trong bài này **mỗi bài viết có thể chứa nhiều hashtag**.

Hãy viết một giải pháp SQL để tìm **top 3 hashtag thịnh hành nhất** trong **tháng 2 năm 2024** (`2024-02`).

Trả về bảng kết quả gồm `hashtag` và số lần xuất hiện `hashtag_count`, sắp xếp theo `hashtag_count` **giảm dần**, sau đó theo `hashtag` **giảm dần** theo thứ tự từ điển, lấy tối đa 3 dòng đầu tiên.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tweets`:

| user_id | tweet_id | tweet | tweet_date |
| :--- | :--- | :--- | :--- |
| 135 | 13 | Enjoying a great start to the day. #HappyDay #MorningVibes | 2024-02-01 |
| 136 | 14 | Another #HappyDay with good vibes! #FeelGood | 2024-02-03 |
| 137 | 15 | Productivity peaks! #WorkLife #ProductiveDay | 2024-02-04 |
| 138 | 16 | Exploring new tech frontiers. #TechLife #Innovation | 2024-02-04 |
| 139 | 17 | Gratitude for today's moments. #HappyDay #Thankful | 2024-02-05 |
| 140 | 18 | Innovation drives us. #TechLife #FutureTech | 2024-02-07 |
| 141 | 19 | Connecting with nature's serenity. #Nature #Peaceful | 2024-02-09 |

#### Kết quả đầu ra (Output):

| hashtag | hashtag_count |
| :--- | :--- |
| #HappyDay | 3 |
| #TechLife | 2 |
| #WorkLife | 1 |

#### Giải thích:

- `#HappyDay`: Xuất hiện trong các tweet 13, 14, 17 -> 3 lần.
- `#TechLife`: Xuất hiện trong các tweet 16, 18 -> 2 lần.
- Các hashtag khác (#WorkLife, #MorningVibes, #FeelGood, v.v.) xuất hiện 1 lần. Theo thứ tự từ điển giảm dần, `#WorkLife` được xếp thứ 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE numbers AS (
    SELECT 1 AS n UNION ALL SELECT n + 1 FROM numbers WHERE n < 10
),
hashtags AS (
    SELECT REGEXP_SUBSTR(t.tweet, '#[A-Za-z0-9_]+', 1, n.n) AS hashtag
    FROM Tweets t
    CROSS JOIN numbers n
    WHERE t.tweet_date BETWEEN '2024-02-01' AND '2024-02-29'
      AND REGEXP_SUBSTR(t.tweet, '#[A-Za-z0-9_]+', 1, n.n) IS NOT NULL
)
SELECT hashtag, COUNT(1) AS hashtag_count
FROM hashtags
GROUP BY hashtag
ORDER BY hashtag_count DESC, hashtag DESC
LIMIT 3;
```

```sql:solution:mssql
SELECT TOP 3
    TRIM('.,!?:;' FROM s.[value]) AS hashtag,
    COUNT(1) AS hashtag_count
FROM [Tweets] t
CROSS APPLY STRING_SPLIT(t.[tweet], ' ') s
WHERE t.[tweet_date] >= '2024-02-01' AND t.[tweet_date] <= '2024-02-29'
  AND s.[value] LIKE '#%'
GROUP BY TRIM('.,!?:;' FROM s.[value])
ORDER BY hashtag_count DESC, hashtag DESC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tweets (
    user_id INT,
    tweet_id INT,
    tweet_date DATE,
    tweet VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tweets')
CREATE TABLE [Tweets] (
    [user_id] INT,
    [tweet_id] INT,
    [tweet_date] DATE,
    [tweet] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (135, 13, 'Enjoying a great start to the day. #HappyDay #MorningVibes', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (136, 14, 'Another #HappyDay with good vibes! #FeelGood', '2024-02-03');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (137, 15, 'Productivity peaks! #WorkLife #ProductiveDay', '2024-02-04');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (138, 16, 'Exploring new tech frontiers. #TechLife #Innovation', '2024-02-04');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (139, 17, 'Gratitude for today's moments. #HappyDay #Thankful', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (140, 18, 'Innovation drives us. #TechLife #FutureTech', '2024-02-07');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (141, 19, 'Connecting with nature's serenity. #Nature #Peaceful', '2024-02-09');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (135, 13, 'Enjoying a great start to the day. #HappyDay #MorningVibes', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (136, 14, 'Another #HappyDay with good vibes! #FeelGood', '2024-02-03');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (137, 15, 'Productivity peaks! #WorkLife #ProductiveDay', '2024-02-04');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (138, 16, 'Exploring new tech frontiers. #TechLife #Innovation', '2024-02-04');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (139, 17, 'Gratitude for today's moments. #HappyDay #Thankful', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (140, 18, 'Innovation drives us. #TechLife #FutureTech', '2024-02-07');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (141, 19, 'Connecting with nature's serenity. #Nature #Peaceful', '2024-02-09');
```

```testcase:002-sample:sample:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#AI #ML #DL is great', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#AI #Robotics future', '2024-02-11');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#AI #ML #DL is great', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#AI #Robotics future', '2024-02-11');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#OutOfRange #JanTag', '2024-01-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#OutOfRange #MarTag', '2024-03-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#OutOfRange #JanTag', '2024-01-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#OutOfRange #MarTag', '2024-03-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Single tag tweet #SoloTag', '2024-02-14');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Single tag tweet #SoloTag', '2024-02-14');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#TagA #TagB #TagC #TagD', '2024-02-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#TagA #TagB #TagC #TagD', '2024-02-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#A #B', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#B #C', '2024-02-02');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#C #D', '2024-02-03');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#A #B', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#B #C', '2024-02-02');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#C #D', '2024-02-03');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#Alpha #Beta', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#Beta #Gamma', '2024-02-06');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#Beta #Delta', '2024-02-07');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#Alpha #Beta', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#Beta #Gamma', '2024-02-06');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#Beta #Delta', '2024-02-07');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 10, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 11, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 12, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 13, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 14, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 15, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 16, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 17, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (8, 18, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (9, 19, 'Post with #Middle and #Common', '2024-02-15');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 10, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 11, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 12, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 13, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 14, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 15, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 16, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 17, 'Post with #Middle and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (8, 18, 'Post with #Top and #Common', '2024-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (9, 19, 'Post with #Middle and #Common', '2024-02-15');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#First #Second #Third', '2024-02-29');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#First #Second #Third', '2024-02-29');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Boundary check #Feb1Start', '2024-02-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Boundary check #Feb1Start', '2024-02-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'No tags here at all', '2024-02-10');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'No tags here at all', '2024-02-10');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#Same1 #Same2', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#Same3 #Same4', '2024-02-10');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#Same1 #Same2', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#Same3 #Same4', '2024-02-10');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Punctuation test: #PuncTag! #CleanTag?', '2024-02-12');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Punctuation test: #PuncTag! #CleanTag?', '2024-02-12');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 100, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 101, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 102, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 103, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 104, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 105, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 106, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 107, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (8, 108, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (9, 109, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 110, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (11, 111, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 100, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 101, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 102, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 103, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 104, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 105, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 106, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 107, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (8, 108, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (9, 109, 'Multiple tags #T0 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 110, 'Multiple tags #T1 #CommonTag #General', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (11, 111, 'Multiple tags #T2 #CommonTag #General', '2024-02-18');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 201, '#One #Two #Three #Four #Five #Six #Seven', '2024-02-20');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 201, '#One #Two #Three #Four #Five #Six #Seven', '2024-02-20');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 301, '#A #A #B', '2024-02-21');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 301, '#A #A #B', '2024-02-21');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 401, '#Tag2023', '2023-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 402, '#Tag2024', '2024-02-15');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 401, '#Tag2023', '2023-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 402, '#Tag2024', '2024-02-15');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 500, '#A #B', '2024-02-22');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 501, '#B #C', '2024-02-22');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 502, '#C #D', '2024-02-22');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 503, '#D #E', '2024-02-22');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 504, '#E #F', '2024-02-22');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 500, '#A #B', '2024-02-22');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 501, '#B #C', '2024-02-22');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 502, '#C #D', '2024-02-22');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 503, '#D #E', '2024-02-22');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 504, '#E #F', '2024-02-22');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 601, '#Zebra #Apple #Mango', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 602, '#Zebra #Berry', '2024-02-06');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 601, '#Zebra #Apple #Mango', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 602, '#Zebra #Berry', '2024-02-06');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 701, 'Only one hashtag #Unique', '2024-02-28');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 701, 'Only one hashtag #Unique', '2024-02-28');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 801, '#TagA #TagB', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 802, '#TagC #TagD', '2024-02-02');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 801, '#TagA #TagB', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 802, '#TagC #TagD', '2024-02-02');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 900, 'News update #Finance #Global', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 901, 'News update #Finance #Local', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 902, 'News update #Finance #Global', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 903, 'News update #Finance #Local', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 904, 'News update #Tech #Global', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 905, 'News update #Tech #Local', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 906, 'News update #Tech #Global', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 907, 'News update #Tech #Local', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (8, 908, 'News update #Sports #Global', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (9, 909, 'News update #Sports #Local', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 910, 'News update #Sports #Global', '2024-02-16');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (11, 911, 'News update #Sports #Local', '2024-02-16');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 900, 'News update #Finance #Global', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 901, 'News update #Finance #Local', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 902, 'News update #Finance #Global', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 903, 'News update #Finance #Local', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 904, 'News update #Tech #Global', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 905, 'News update #Tech #Local', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 906, 'News update #Tech #Global', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 907, 'News update #Tech #Local', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (8, 908, 'News update #Sports #Global', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (9, 909, 'News update #Sports #Local', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 910, 'News update #Sports #Global', '2024-02-16');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (11, 911, 'News update #Sports #Local', '2024-02-16');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 950, '#StartTag middle word #EndTag', '2024-02-17');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 950, '#StartTag middle word #EndTag', '2024-02-17');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 999, '#SingleFebruary #SecondFebruary', '2024-02-25');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 999, '#SingleFebruary #SecondFebruary', '2024-02-25');
```
