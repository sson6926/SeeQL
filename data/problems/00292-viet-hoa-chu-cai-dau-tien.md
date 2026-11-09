---
title: "Viết hoa chữ cái đầu tiên"
slug: "viet-hoa-chu-cai-dau-tien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE CTE", "STRING MANIPULATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `user_content`

| Column Name | Type |
| :--- | :--- |
| content_id | int |
| content_text | varchar |

`content_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh nội dung `content_id` và đoạn văn bản tương ứng `content_text`.

Viết một giải pháp SQL để chuyển đổi văn bản trong cột `content_text` theo các quy tắc sau:
1. Chuyển chữ cái đầu tiên của **mỗi từ** thành chữ hoa.
2. Chuyển tất cả các chữ cái còn lại trong từ thành chữ thường.
3. Giữ nguyên tất cả các khoảng trắng ban đầu giữa các từ.

*Lưu ý*: Đoạn văn bản trong `content_text` chỉ bao gồm các chữ cái tiếng Anh và dấu cách, không chứa ký tự đặc biệt.

Trả về bảng kết quả gồm các cột `content_id`, `original_text` (văn bản gốc ban đầu), và `converted_text` (văn bản sau khi đã chuẩn hóa) sắp xếp theo `content_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `user_content`:

| content_id | content_text |
| :--- | :--- |
| 1 | hello world of SQL |
| 2 | the QUICK-brown fox |
| 3 | modern-day DATA science |

#### Kết quả đầu ra (Output):

| content_id | original_text | converted_text |
| :--- | :--- | :--- |
| 1 | hello world of SQL | Hello World Of Sql |
| 2 | the QUICK-brown fox | The Quick-brown Fox |
| 3 | modern-day DATA science | Modern-day Data Science |

#### Giải thích:
- Dòng 1: Các từ ("hello", "world", "of", "SQL") được chuyển đổi thành "Hello", "World", "Of", "Sql".
- Dòng 2: "the" $\rightarrow$ "The", "QUICK-brown" $\rightarrow$ "Quick-brown" (chữ cái đầu tiên là 'Q' viết hoa, các ký tự còn lại viết thường), "fox" $\rightarrow$ "Fox".
- Dòng 3: "modern-day" $\rightarrow$ "Modern-day", "DATA" $\rightarrow$ "Data", "science" $\rightarrow$ "Science".

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE Words AS (
    SELECT
        content_id,
        SUBSTRING_INDEX(content_text, ' ', 1) AS word,
        SUBSTRING(content_text, LENGTH(SUBSTRING_INDEX(content_text, ' ', 1)) + 2) AS remaining_text,
        1 AS token_index
    FROM user_content
    UNION ALL
    SELECT
        content_id,
        SUBSTRING_INDEX(remaining_text, ' ', 1) AS word,
        SUBSTRING(remaining_text, LENGTH(SUBSTRING_INDEX(remaining_text, ' ', 1)) + 2) AS remaining_text,
        token_index + 1 AS token_index
    FROM Words
    WHERE remaining_text != ''
),
Converted AS (
    SELECT
        content_id,
        GROUP_CONCAT(
            CONCAT(
                UPPER(LEFT(word, 1)),
                LOWER(SUBSTRING(word, 2))
            )
            ORDER BY token_index
            SEPARATOR ' '
        ) AS converted_text
    FROM Words
    GROUP BY content_id
)
SELECT
    uc.content_id,
    uc.content_text AS original_text,
    c.converted_text
FROM user_content uc
JOIN Converted c ON uc.content_id = c.content_id
ORDER BY uc.content_id ASC;
```

```sql:solution:mssql
WITH Words AS (
    SELECT
        [content_id],
        1 AS token_index,
        CASE WHEN CHARINDEX(' ', [content_text]) > 0
             THEN SUBSTRING([content_text], 1, CHARINDEX(' ', [content_text]) - 1)
             ELSE [content_text] END AS word,
        CASE WHEN CHARINDEX(' ', [content_text]) > 0
             THEN SUBSTRING([content_text], CHARINDEX(' ', [content_text]) + 1, LEN([content_text]))
             ELSE '' END AS remaining_text
    FROM [user_content]
    UNION ALL
    SELECT
        [content_id],
        token_index + 1,
        CASE WHEN CHARINDEX(' ', remaining_text) > 0
             THEN SUBSTRING(remaining_text, 1, CHARINDEX(' ', remaining_text) - 1)
             ELSE remaining_text END,
        CASE WHEN CHARINDEX(' ', remaining_text) > 0
             THEN SUBSTRING(remaining_text, CHARINDEX(' ', remaining_text) + 1, LEN(remaining_text))
             ELSE '' END
    FROM Words
    WHERE LEN(remaining_text) > 0
),
Converted AS (
    SELECT
        [content_id],
        STRING_AGG(
            UPPER(LEFT(word, 1)) + LOWER(SUBSTRING(word, 2, LEN(word))),
            ' '
        ) WITHIN GROUP (ORDER BY token_index ASC) AS converted_text
    FROM Words
    GROUP BY [content_id]
)
SELECT
    uc.[content_id],
    uc.[content_text] AS original_text,
    c.converted_text
FROM [user_content] uc
JOIN Converted c ON uc.[content_id] = c.[content_id]
ORDER BY uc.[content_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS user_content (
    content_id INT,
    content_text VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'user_content')
CREATE TABLE [user_content] (
    [content_id] INT,
    [content_text] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'hello world of SQL');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'the QUICK-brown fox');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'modern-day DATA science');
```

```testcase:001-sample:sample:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'hello world of SQL');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'the QUICK-brown fox');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'modern-day DATA science');
```

```testcase:002-sample:sample:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'DATABASE management SYSTEM');
```

```testcase:002-sample:sample:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'DATABASE management SYSTEM');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'apple');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'apple');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'BANANA');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'BANANA');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'jAVa sCRIpt');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'jAVa sCRIpt');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'first row');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'second row here');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'third row has four words');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'first row');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'second row here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'third row has four words');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'Already Well Capitalized');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'Already Well Capitalized');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'a b c d e');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'a b c d e');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'the quick brown fox jumps over the lazy dog');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'the quick brown fox jumps over the lazy dog');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'HELLO WORLD HOW ARE YOU TODAY');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'HELLO WORLD HOW ARE YOU TODAY');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (999999, 'high identifier row test');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (999999, 'high identifier row test');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (30, 'three');
INSERT INTO user_content (content_id, content_text) VALUES (10, 'one');
INSERT INTO user_content (content_id, content_text) VALUES (20, 'two');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (30, 'three');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'one');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (20, 'two');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'aa bb cc dd');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'aa bb cc dd');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'state-of-the-art technology');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'state-of-the-art technology');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'sample line number 1 text');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'sample line number 2 text');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'sample line number 3 text');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'sample line number 4 text');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'sample line number 5 text');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'sample line number 1 text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'sample line number 2 text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'sample line number 3 text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'sample line number 4 text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'sample line number 5 text');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'mIxEd cAsE sTrInG');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'mIxEd cAsE sTrInG');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'to be or not to be');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'to be or not to be');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'item A description');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'item B description');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'item C description');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'item D description');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'item E description');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'item F description');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'item G description');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'item H description');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'item A description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'item B description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'item C description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'item D description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'item E description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'item F description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'item G description');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'item H description');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'chapter one section two');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'chapter one section two');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'supercalifragilisticexpialidocious');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'supercalifragilisticexpialidocious');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'same text across all rows');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'same text across all rows');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'same text across all rows');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'same text across all rows');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'same text across all rows');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'same text across all rows');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'test string for unit 1');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'test string for unit 2');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'test string for unit 3');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'test string for unit 4');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'test string for unit 5');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'test string for unit 6');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'test string for unit 1');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'test string for unit 2');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'test string for unit 3');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'test string for unit 4');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'test string for unit 5');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'test string for unit 6');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'content entry 1 is here');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'content entry 2 is here');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'content entry 3 is here');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'content entry 4 is here');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'content entry 5 is here');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'content entry 6 is here');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'content entry 7 is here');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'content entry 8 is here');
INSERT INTO user_content (content_id, content_text) VALUES (9, 'content entry 9 is here');
INSERT INTO user_content (content_id, content_text) VALUES (10, 'content entry 10 is here');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'content entry 1 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'content entry 2 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'content entry 3 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'content entry 4 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'content entry 5 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'content entry 6 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'content entry 7 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'content entry 8 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (9, 'content entry 9 is here');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'content entry 10 is here');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'sentence number 1 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'sentence number 2 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'sentence number 3 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'sentence number 4 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'sentence number 5 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'sentence number 6 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'sentence number 7 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'sentence number 8 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (9, 'sentence number 9 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (10, 'sentence number 10 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (11, 'sentence number 11 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (12, 'sentence number 12 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (13, 'sentence number 13 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (14, 'sentence number 14 with several words');
INSERT INTO user_content (content_id, content_text) VALUES (15, 'sentence number 15 with several words');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'sentence number 1 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'sentence number 2 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'sentence number 3 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'sentence number 4 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'sentence number 5 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'sentence number 6 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'sentence number 7 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'sentence number 8 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (9, 'sentence number 9 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'sentence number 10 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (11, 'sentence number 11 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (12, 'sentence number 12 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (13, 'sentence number 13 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (14, 'sentence number 14 with several words');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (15, 'sentence number 15 with several words');
```
