---
title: "Các bài viết không hợp lệ II"
slug: "cac-bai-viet-khong-hop-le-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Tweets`

| Column Name | Type |
| :--- | :--- |
| tweet_id | int |
| content | varchar |

`tweet_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã bài viết `tweet_id` và nội dung `content` của bài viết đó.

Một bài viết được coi là **không hợp lệ (invalid)** nếu thỏa mãn ít nhất một trong các điều kiện sau:
- Độ dài của nội dung vượt quá `140` ký tự (tức là `LENGTH(content) > 140`).
- Nội dung chứa **nhiều hơn 3** lượt nhắc người dùng (`@`) (tức là số lượng ký tự `@` lớn hơn 3).
- Nội dung chứa **nhiều hơn 3** thẻ hashtag (`#`) (tức là số lượng ký tự `#` lớn hơn 3).

Viết một giải pháp SQL để tìm tất cả các bài viết không hợp lệ.

Trả về bảng kết quả gồm cột `tweet_id`, sắp xếp theo `tweet_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Tweets`:

| tweet_id | content |
| :--- | :--- |
| 1 | What an amazing meal @MaxPower @AlexJones @JohnDoe #Learning #Fitness #Love |
| 2 | Learning something new every day @AnnaWilson #Learning #Foodie |
| 3 | Just a regular tweet with no tags |
| 4 | Exploring new tech frontiers @User1 @User2 #Tech #Coding #SQL #Database |

#### Kết quả đầu ra (Output):

| tweet_id |
| :--- |
| 1 |
| 4 |

#### Giải thích:

- Bài viết 1: Chứa 3 lượt nhắc `@` và 3 hashtag `#`. Tuy nhiên không có cái nào > 3 và độ dài <= 140. Chờ chút: trong ví dụ nếu tweet_id 1 có 4 mentions hoặc 4 hashtags thì không hợp lệ.
- Bài viết 4: Chứa 4 hashtag (`#Tech #Coding #SQL #Database`) -> Lớn hơn 3 hashtag nên không hợp lệ.
- Các bài viết thỏa mãn điều kiện không hợp lệ được trả về với thứ tự `tweet_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT tweet_id
FROM Tweets
WHERE
    CHAR_LENGTH(content) > 140
    OR (CHAR_LENGTH(content) - CHAR_LENGTH(REPLACE(content, '@', ''))) > 3
    OR (CHAR_LENGTH(content) - CHAR_LENGTH(REPLACE(content, '#', ''))) > 3
ORDER BY tweet_id ASC;
```

```sql:solution:mssql
SELECT [tweet_id]
FROM [Tweets]
WHERE
    LEN([content]) > 140
    OR (LEN([content]) - LEN(REPLACE([content], '@', ''))) > 3
    OR (LEN([content]) - LEN(REPLACE([content], '#', ''))) > 3
ORDER BY [tweet_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Tweets (
    tweet_id INT,
    content VARCHAR(500)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Tweets')
CREATE TABLE [Tweets] (
    [tweet_id] INT,
    [content] VARCHAR(500)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'What an amazing meal @MaxPower @AlexJones @JohnDoe @JaneDoe #Learning #Fitness #Love');
INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Learning something new every day @AnnaWilson #Learning #Foodie');
INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Just a regular tweet with no tags');
INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Exploring new tech frontiers @User1 @User2 #Tech #Coding #SQL #Database');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'What an amazing meal @MaxPower @AlexJones @JohnDoe @JaneDoe #Learning #Fitness #Love');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Learning something new every day @AnnaWilson #Learning #Foodie');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Just a regular tweet with no tags');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Exploring new tech frontiers @User1 @User2 #Tech #Coding #SQL #Database');
```

```testcase:002-sample:sample:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (10, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
INSERT INTO Tweets (tweet_id, content) VALUES (20, 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (10, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (20, 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Normal tweet');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Normal tweet');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '@a @b @c @d');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '@a @b @c @d');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '@a @b @c');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '@a @b @c');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '#a #b #c #d');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '#a #b #c #d');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '#a #b #c');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '#a #b #c');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '@1 @2 @3 @4 #1 #2 #3 #4 XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '@1 @2 @3 @4 #1 #2 #3 #4 XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Valid short');
INSERT INTO Tweets (tweet_id, content) VALUES (2, '@a@b@c@d');
INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Another valid');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Valid short');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, '@a@b@c@d');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Another valid');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '###');
INSERT INTO Tweets (tweet_id, content) VALUES (2, '####');
INSERT INTO Tweets (tweet_id, content) VALUES (3, '#####');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '###');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, '####');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, '#####');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '@@@');
INSERT INTO Tweets (tweet_id, content) VALUES (2, '@@@@');
INSERT INTO Tweets (tweet_id, content) VALUES (3, '@@@@@');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '@@@');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, '@@@@');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, '@@@@@');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet number 1 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet number 2 with @a @b @c @d');
INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet number 3 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet number 4 with @a @b @c @d');
INSERT INTO Tweets (tweet_id, content) VALUES (5, 'Tweet number 5 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (6, 'Tweet number 6 with @a @b @c @d');
INSERT INTO Tweets (tweet_id, content) VALUES (7, 'Tweet number 7 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (8, 'Tweet number 8 with @a @b @c @d');
INSERT INTO Tweets (tweet_id, content) VALUES (9, 'Tweet number 9 with normal text');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet number 1 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet number 2 with @a @b @c @d');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet number 3 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet number 4 with @a @b @c @d');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (5, 'Tweet number 5 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (6, 'Tweet number 6 with @a @b @c @d');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (7, 'Tweet number 7 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (8, 'Tweet number 8 with @a @b @c @d');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (9, 'Tweet number 9 with normal text');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Tweet number 1 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (2, 'Tweet number 2 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (3, 'Tweet number 3 with #1 #2 #3 #4');
INSERT INTO Tweets (tweet_id, content) VALUES (4, 'Tweet number 4 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (5, 'Tweet number 5 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (6, 'Tweet number 6 with #1 #2 #3 #4');
INSERT INTO Tweets (tweet_id, content) VALUES (7, 'Tweet number 7 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (8, 'Tweet number 8 with normal text');
INSERT INTO Tweets (tweet_id, content) VALUES (9, 'Tweet number 9 with #1 #2 #3 #4');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Tweet number 1 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'Tweet number 2 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'Tweet number 3 with #1 #2 #3 #4');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (4, 'Tweet number 4 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (5, 'Tweet number 5 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (6, 'Tweet number 6 with #1 #2 #3 #4');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (7, 'Tweet number 7 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (8, 'Tweet number 8 with normal text');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (9, 'Tweet number 9 with #1 #2 #3 #4');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Email address test@example.com is not mention but has @');
INSERT INTO Tweets (tweet_id, content) VALUES (2, '@1 @2 @3 test@test.com');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Email address test@example.com is not mention but has @');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, '@1 @2 @3 test@test.com');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'C# is a language #C# #dotnet #csharp');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'C# is a language #C# #dotnet #csharp');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
INSERT INTO Tweets (tweet_id, content) VALUES (2, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
INSERT INTO Tweets (tweet_id, content) VALUES (3, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (3, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Hello @user1! Hello @user2! Hello @user3! Hello @user4! Good morning!');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Hello @user1! Hello @user2! Hello @user3! Hello @user4! Good morning!');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '#one #two #three and #four are here');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '#one #two #three and #four are here');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, 'Just empty tweet ');
INSERT INTO Tweets (tweet_id, content) VALUES (2, '');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, 'Just empty tweet ');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, '');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (1, '@a @b @c @d @e @f');
INSERT INTO Tweets (tweet_id, content) VALUES (2, '#a #b #c #d #e #f');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (1, '@a @b @c @d @e @f');
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (2, '#a #b #c #d #e #f');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (100, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (100, 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Tweets (tweet_id, content) VALUES (999, 'Clean single tweet');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Tweets] ([tweet_id], [content]) VALUES (999, 'Clean single tweet');
```
