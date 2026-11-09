---
title: "Tìm các hashtag thịnh hành"
slug: "tim-cac-hashtag-thinh-hanh"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "GROUP BY"]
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
Đề bài đảm bảo rằng mỗi bài viết chỉ chứa **duy nhất một hashtag**.

Viết một giải pháp SQL để tìm **top 3 hashtag thịnh hành nhất** trong **tháng 2 năm 2024** (`2024-02`).

Trả về bảng kết quả gồm `hashtag` và số lần xuất hiện `hashtag_count`, sắp xếp theo `hashtag_count` **giảm dần**, sau đó theo `hashtag` **giảm dần** theo thứ tự từ điển, lấy tối đa 3 dòng đầu tiên.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tweets`:

| user_id | tweet_id | tweet | tweet_date |
| :--- | :--- | :--- | :--- |
| 135 | 13 | Enjoying a great start to the day! #HappyDay | 2024-02-01 |
| 136 | 14 | Another #HappyDay with good vibes! | 2024-02-03 |
| 137 | 15 | Productivity peaks! #WorkLife | 2024-02-04 |
| 138 | 16 | Exploring new tech frontiers. #TechLife | 2024-02-04 |
| 139 | 17 | Gratitude for today's moments. #HappyDay | 2024-02-05 |
| 140 | 18 | Innovation drives us. #TechLife | 2024-02-07 |
| 141 | 19 | Connecting with nature's serenity. #Nature | 2024-02-09 |

#### Kết quả đầu ra (Output):

| hashtag | hashtag_count |
| :--- | :--- |
| #HappyDay | 3 |
| #TechLife | 2 |
| #WorkLife | 1 |

#### Giải thích:

- `#HappyDay`: Xuất hiện trong các tweet 13, 14 và 17 -> Tổng cộng 3 lần.
- `#TechLife`: Xuất hiện trong các tweet 16 và 18 -> Tổng cộng 2 lần.
- `#WorkLife`: Xuất hiện trong tweet 15 -> Tổng cộng 1 lần.
- `#Nature`: Xuất hiện trong tweet 19 -> 1 lần. Do cùng tần suất 1 với `#WorkLife`, thứ tự từ điển giảm dần chọn `#WorkLife` (W > N) vào top 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CONCAT('#', SUBSTRING_INDEX(SUBSTRING_INDEX(tweet, '#', -1), ' ', 1)) AS hashtag,
    COUNT(1) AS hashtag_count
FROM Tweets
WHERE tweet_date >= '2024-02-01' AND tweet_date <= '2024-02-29'
GROUP BY 1
ORDER BY 2 DESC, 1 DESC
LIMIT 3;
```

```sql:solution:mssql
SELECT TOP 3
    SUBSTRING(tweet, CHARINDEX('#', tweet), CHARINDEX(' ', tweet + ' ', CHARINDEX('#', tweet)) - CHARINDEX('#', tweet)) AS hashtag,
    COUNT(1) AS hashtag_count
FROM [Tweets]
WHERE [tweet_date] >= '2024-02-01' AND [tweet_date] <= '2024-02-29'
GROUP BY SUBSTRING(tweet, CHARINDEX('#', tweet), CHARINDEX(' ', tweet + ' ', CHARINDEX('#', tweet)) - CHARINDEX('#', tweet))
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
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (135, 13, 'Enjoying a great start to the day! #HappyDay', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (136, 14, 'Another #HappyDay with good vibes!', '2024-02-03');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (137, 15, 'Productivity peaks! #WorkLife', '2024-02-04');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (138, 16, 'Exploring new tech frontiers. #TechLife', '2024-02-04');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (139, 17, 'Gratitude for today's moments. #HappyDay', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (140, 18, 'Innovation drives us. #TechLife', '2024-02-07');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (141, 19, 'Connecting with nature's serenity. #Nature', '2024-02-09');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (135, 13, 'Enjoying a great start to the day! #HappyDay', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (136, 14, 'Another #HappyDay with good vibes!', '2024-02-03');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (137, 15, 'Productivity peaks! #WorkLife', '2024-02-04');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (138, 16, 'Exploring new tech frontiers. #TechLife', '2024-02-04');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (139, 17, 'Gratitude for today's moments. #HappyDay', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (140, 18, 'Innovation drives us. #TechLife', '2024-02-07');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (141, 19, 'Connecting with nature's serenity. #Nature', '2024-02-09');
```

```testcase:002-sample:sample:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#AI is transforming the world', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, 'Love reading about #AI', '2024-02-11');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#Cloud computing power', '2024-02-12');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 4, '#BigData everywhere', '2024-02-13');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 5, 'Future of #AI and tech', '2024-02-14');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#AI is transforming the world', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, 'Love reading about #AI', '2024-02-11');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#Cloud computing power', '2024-02-12');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 4, '#BigData everywhere', '2024-02-13');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 5, 'Future of #AI and tech', '2024-02-14');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 1, 'Only January tweet #JanTag', '2024-01-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 2, 'Only March tweet #MarTag', '2024-03-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 1, 'Only January tweet #JanTag', '2024-01-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 2, 'Only March tweet #MarTag', '2024-03-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#SoloPost in feb', '2024-02-15');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#SoloPost in feb', '2024-02-15');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#TagA in feb', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#TagB in feb', '2024-02-02');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#TagA in feb', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#TagB in feb', '2024-02-02');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#TagA', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#TagB', '2024-02-02');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#TagC', '2024-02-03');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#TagA', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#TagB', '2024-02-02');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#TagC', '2024-02-03');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#A first', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#B second', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#C third', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 4, '#D fourth', '2024-02-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#A first', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#B second', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#C third', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 4, '#D fourth', '2024-02-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Hello #B', '2024-02-02');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, 'Hello #C', '2024-02-03');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, 'Hello #D', '2024-02-04');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 4, 'Hello #E', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 5, 'Hello #A', '2024-02-06');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 6, 'Hello #B', '2024-02-07');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 7, 'Hello #C', '2024-02-08');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (8, 8, 'Hello #D', '2024-02-09');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (9, 9, 'Hello #E', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 10, 'Hello #A', '2024-02-11');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (11, 11, 'Hello #B', '2024-02-12');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (12, 12, 'Hello #C', '2024-02-13');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (13, 13, 'Hello #D', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (14, 14, 'Hello #E', '2024-02-15');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Hello #B', '2024-02-02');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, 'Hello #C', '2024-02-03');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, 'Hello #D', '2024-02-04');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 4, 'Hello #E', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 5, 'Hello #A', '2024-02-06');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 6, 'Hello #B', '2024-02-07');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 7, 'Hello #C', '2024-02-08');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (8, 8, 'Hello #D', '2024-02-09');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (9, 9, 'Hello #E', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 10, 'Hello #A', '2024-02-11');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (11, 11, 'Hello #B', '2024-02-12');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (12, 12, 'Hello #C', '2024-02-13');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (13, 13, 'Hello #D', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (14, 14, 'Hello #E', '2024-02-15');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Hashtag at the end #EndOfLine', '2024-02-28');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Hashtag at the end #EndOfLine', '2024-02-28');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#StartOfLine is here', '2024-02-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#StartOfLine is here', '2024-02-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'In the middle #MiddleOfLine is here', '2024-02-29');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'In the middle #MiddleOfLine is here', '2024-02-29');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Old #HappyDay', '2023-02-15');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, 'New #HappyDay', '2024-02-15');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Old #HappyDay', '2023-02-15');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, 'New #HappyDay', '2024-02-15');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (100, 200, 'Test #TrendingNow', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (101, 201, 'Test #TrendingNow', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (102, 202, 'Test #TrendingNow', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (103, 203, 'Test #TrendingNow', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (104, 204, 'Test #TrendingNow', '2024-02-10');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (100, 200, 'Test #TrendingNow', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (101, 201, 'Test #TrendingNow', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (102, 202, 'Test #TrendingNow', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (103, 203, 'Test #TrendingNow', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (104, 204, 'Test #TrendingNow', '2024-02-10');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#Alpha test', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#Beta test', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#Gamma test', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 4, '#Delta test', '2024-02-05');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#Alpha test', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#Beta test', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#Gamma test', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 4, '#Delta test', '2024-02-05');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 1000, 'Message #Python', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1001, 'Message #SQL', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 1002, 'Message #Python', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 1003, 'Message #SQL', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 1004, 'Message #Python', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 1005, 'Message #SQL', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 1006, 'Message #Python', '2024-02-14');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 1007, 'Message #SQL', '2024-02-14');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 1000, 'Message #Python', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1001, 'Message #SQL', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 1002, 'Message #Python', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 1003, 'Message #SQL', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 1004, 'Message #Python', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 1005, 'Message #SQL', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 1006, 'Message #Python', '2024-02-14');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 1007, 'Message #SQL', '2024-02-14');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Boundary start #FebStart', '2024-02-01');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, 'Boundary end #FebEnd', '2024-02-29');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Boundary start #FebStart', '2024-02-01');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, 'Boundary end #FebEnd', '2024-02-29');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'Boundary before #JanEnd', '2024-01-31');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, 'Boundary after #MarStart', '2024-03-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'Boundary before #JanEnd', '2024-01-31');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, 'Boundary after #MarStart', '2024-03-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#SameCountA', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#SameCountB', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#SameCountC', '2024-02-10');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 4, '#SameCountD', '2024-02-10');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#SameCountA', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#SameCountB', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#SameCountC', '2024-02-10');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 4, '#SameCountD', '2024-02-10');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 500, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 501, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 502, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 503, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 504, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 505, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 506, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 507, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (8, 508, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (9, 509, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 510, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (11, 511, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (12, 512, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (13, 513, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (14, 514, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (15, 515, 'Testing hashtag frequency #Third', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (16, 516, 'Testing hashtag frequency #Third', '2024-02-20');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (17, 517, 'Testing hashtag frequency #Third', '2024-02-20');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 500, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 501, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 502, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 503, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 504, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 505, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 506, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 507, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (8, 508, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (9, 509, 'Testing hashtag frequency #Winner', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 510, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (11, 511, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (12, 512, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (13, 513, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (14, 514, 'Testing hashtag frequency #RunnerUp', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (15, 515, 'Testing hashtag frequency #Third', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (16, 516, 'Testing hashtag frequency #Third', '2024-02-20');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (17, 517, 'Testing hashtag frequency #Third', '2024-02-20');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, 'No match year #Tag', '2025-02-10');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, 'No match year #Tag', '2025-02-10');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#Tag1', '2024-02-05');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#Tag1', '2024-02-06');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 3, '#Tag2', '2024-02-07');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#Tag1', '2024-02-05');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#Tag1', '2024-02-06');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 3, '#Tag2', '2024-02-07');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 1, '#Tech_News today', '2024-02-02');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 2, '#Tech_News again', '2024-02-03');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 1, '#Tech_News today', '2024-02-02');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 2, '#Tech_News again', '2024-02-03');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (0, 700, 'Post #Alpha', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 701, 'Post #Alpha', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (2, 702, 'Post #Alpha', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (3, 703, 'Post #Beta', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (4, 704, 'Post #Beta', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (5, 705, 'Post #Beta', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (6, 706, 'Post #Beta', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (7, 707, 'Post #Gamma', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (8, 708, 'Post #Gamma', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (9, 709, 'Post #Gamma', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (10, 710, 'Post #Delta', '2024-02-18');
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (11, 711, 'Post #Delta', '2024-02-18');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (0, 700, 'Post #Alpha', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 701, 'Post #Alpha', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (2, 702, 'Post #Alpha', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (3, 703, 'Post #Beta', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (4, 704, 'Post #Beta', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (5, 705, 'Post #Beta', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (6, 706, 'Post #Beta', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (7, 707, 'Post #Gamma', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (8, 708, 'Post #Gamma', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (9, 709, 'Post #Gamma', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (10, 710, 'Post #Delta', '2024-02-18');
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (11, 711, 'Post #Delta', '2024-02-18');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tweets (user_id, tweet_id, tweet, tweet_date) VALUES (1, 999, '#SingleFebruaryPost', '2024-02-14');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tweets] ([user_id], [tweet_id], [tweet], [tweet_date]) VALUES (1, 999, '#SingleFebruaryPost', '2024-02-14');
```
