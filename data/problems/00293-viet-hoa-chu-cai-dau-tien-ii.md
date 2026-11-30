---
title: "Viết hoa chữ cái đầu tiên II"
slug: "viet-hoa-chu-cai-dau-tien-ii"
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

Một **từ** được định nghĩa là một chuỗi ký tự liên tiếp không chứa dấu cách.  
Viết một giải pháp SQL để chuyển đổi văn bản trong cột `content_text` theo các quy tắc nâng cao sau đối với từng từ:
1. **Viết hoa thông thường**: Chuyển chữ cái đầu tiên của mỗi từ thành chữ hoa, và chuyển tất cả các chữ cái còn lại trong từ thành chữ thường.
2. **Từ nối bằng dấu gạch nối (`-`)**: Nếu một từ được liên kết bởi dấu gạch nối (ví dụ: `web-based` hoặc `FRONT-end`), hãy viết hoa chữ cái đầu tiên của **từng phần** được ngăn cách bởi dấu gạch nối, và viết thường tất cả các chữ cái còn lại của phần đó (ví dụ: `Web-Based`, `Front-End`).
3. Giữ nguyên tất cả các khoảng trắng và cấu trúc dấu gạch nối ban đầu.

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
| 4 | web-based FRONT-end development |

#### Kết quả đầu ra (Output):

| content_id | original_text | converted_text |
| :--- | :--- | :--- |
| 1 | hello world of SQL | Hello World Of Sql |
| 2 | the QUICK-brown fox | The Quick-Brown Fox |
| 3 | modern-day DATA science | Modern-Day Data Science |
| 4 | web-based FRONT-end development | Web-Based Front-End Development |

#### Giải thích:
- Dòng 1: "hello world of SQL" $\rightarrow$ "Hello World Of Sql".
- Dòng 2: "the" $\rightarrow$ "The"; từ nối "QUICK-brown" có 2 phần "QUICK" và "brown", chuyển thành "Quick-Brown"; "fox" $\rightarrow$ "Fox".
- Dòng 3: "modern-day" $\rightarrow$ "Modern-Day"; "DATA" $\rightarrow$ "Data"; "science" $\rightarrow$ "Science".
- Dòng 4: "web-based" $\rightarrow$ "Web-Based"; "FRONT-end" $\rightarrow$ "Front-End"; "development" $\rightarrow$ "Development".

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
            IF(
                word LIKE '%-%',
                CONCAT(
                    UPPER(SUBSTRING(word, 1, 1)),
                    LOWER(SUBSTRING(word, 2, LOCATE('-', word) - 2)),
                    '-',
                    UPPER(SUBSTRING(SUBSTRING_INDEX(word, '-', -1), 1, 1)),
                    LOWER(SUBSTRING(SUBSTRING_INDEX(word, '-', -1), 2))
                ),
                CONCAT(
                    UPPER(SUBSTRING(word, 1, 1)),
                    LOWER(SUBSTRING(word, 2))
                )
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
            CASE
                WHEN word LIKE '%-%'
                THEN UPPER(SUBSTRING(word, 1, 1))
                     + LOWER(SUBSTRING(word, 2, CHARINDEX('-', word) - 2))
                     + '-'
                     + UPPER(SUBSTRING(word, CHARINDEX('-', word) + 1, 1))
                     + LOWER(SUBSTRING(word, CHARINDEX('-', word) + 2, LEN(word)))
                ELSE UPPER(SUBSTRING(word, 1, 1)) + LOWER(SUBSTRING(word, 2, LEN(word)))
            END,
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
INSERT INTO user_content (content_id, content_text) VALUES (4, 'web-based FRONT-end development');
```

```testcase:001-sample:sample:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'hello world of SQL');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'the QUICK-brown fox');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'modern-day DATA science');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'web-based FRONT-end development');
```

```testcase:002-sample:sample:mysql
INSERT INTO user_content (content_id, content_text) VALUES (10, 'full-stack SOFTWARE engineer');
```

```testcase:002-sample:sample:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'full-stack SOFTWARE engineer');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'python');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'python');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'top-rated');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'top-rated');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'PART-TIME');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'PART-TIME');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'state-of-the-art');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'state-of-the-art');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'real-time AI-powered system');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'real-time AI-powered system');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'First-Class High-End Experience');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'First-Class High-End Experience');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (999999, 'high-level system design');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (999999, 'high-level system design');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (3, 'low-code platform');
INSERT INTO user_content (content_id, content_text) VALUES (1, 'no-code tools');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'open-source software');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'low-code platform');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'no-code tools');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'open-source software');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'x-ray vision');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'x-ray vision');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'a well-known author');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'a well-known author');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'machine learning');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'machine learning');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'item-1 sample content text');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'item-2 sample content text');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'item-3 sample content text');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'item-4 sample content text');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'item-5 sample content text');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'item-1 sample content text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'item-2 sample content text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'item-3 sample content text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'item-4 sample content text');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'item-5 sample content text');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'CUTTING-EDGE HIGH-TECH SOLUTIONS');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'CUTTING-EDGE HIGH-TECH SOLUTIONS');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'alpha beta-gamma delta epsilon-zeta');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'alpha beta-gamma delta epsilon-zeta');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'row 1 is front-end ready');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'row 2 is front-end ready');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'row 3 is front-end ready');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'row 4 is front-end ready');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'row 5 is front-end ready');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'row 6 is front-end ready');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'row 1 is front-end ready');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'row 2 is front-end ready');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'row 3 is front-end ready');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'row 4 is front-end ready');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'row 5 is front-end ready');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'row 6 is front-end ready');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'go to a co-op shop');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'go to a co-op shop');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'client-server architecture is well-suited for web-scale applications');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'client-server architecture is well-suited for web-scale applications');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'test-1 case-1 data');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'test-2 case-2 data');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'test-3 case-3 data');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'test-4 case-4 data');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'test-5 case-5 data');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'test-6 case-6 data');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'test-7 case-7 data');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'test-8 case-8 data');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'test-1 case-1 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'test-2 case-2 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'test-3 case-3 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'test-4 case-4 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'test-5 case-5 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'test-6 case-6 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'test-7 case-7 data');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'test-8 case-8 data');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'in-depth study');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'in-depth study');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'in-depth study');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'in-depth study');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'message 1 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'message 2 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'message 3 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'message 4 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'message 5 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'message 6 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'message 7 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'message 8 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (9, 'message 9 has cloud-native feature');
INSERT INTO user_content (content_id, content_text) VALUES (10, 'message 10 has cloud-native feature');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'message 1 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'message 2 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'message 3 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'message 4 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'message 5 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'message 6 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'message 7 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'message 8 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (9, 'message 9 has cloud-native feature');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'message 10 has cloud-native feature');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'entry 1 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'entry 2 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'entry 3 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'entry 4 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'entry 5 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'entry 6 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'entry 7 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'entry 8 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (9, 'entry 9 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (10, 'entry 10 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (11, 'entry 11 is user-friendly');
INSERT INTO user_content (content_id, content_text) VALUES (12, 'entry 12 is user-friendly');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'entry 1 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'entry 2 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'entry 3 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'entry 4 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'entry 5 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'entry 6 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'entry 7 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'entry 8 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (9, 'entry 9 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'entry 10 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (11, 'entry 11 is user-friendly');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (12, 'entry 12 is user-friendly');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO user_content (content_id, content_text) VALUES (1, 'module 1 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (2, 'module 2 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (3, 'module 3 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (4, 'module 4 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (5, 'module 5 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (6, 'module 6 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (7, 'module 7 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (8, 'module 8 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (9, 'module 9 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (10, 'module 10 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (11, 'module 11 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (12, 'module 12 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (13, 'module 13 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (14, 'module 14 uses event-driven design pattern');
INSERT INTO user_content (content_id, content_text) VALUES (15, 'module 15 uses event-driven design pattern');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (1, 'module 1 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (2, 'module 2 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (3, 'module 3 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (4, 'module 4 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (5, 'module 5 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (6, 'module 6 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (7, 'module 7 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (8, 'module 8 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (9, 'module 9 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (10, 'module 10 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (11, 'module 11 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (12, 'module 12 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (13, 'module 13 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (14, 'module 14 uses event-driven design pattern');
INSERT INTO [user_content] ([content_id], [content_text]) VALUES (15, 'module 15 uses event-driven design pattern');
```
