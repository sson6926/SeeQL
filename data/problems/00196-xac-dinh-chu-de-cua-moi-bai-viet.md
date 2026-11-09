---
title: "Xác định chủ đề của mỗi bài viết"
slug: "xac-dinh-chu-de-cua-moi-bai-viet"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["STRING", "GROUP BY", "LEFT JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Keywords`

| Column Name | Type |
| :--- | :--- |
| topic_id | int |
| word | varchar |

`(topic_id, word)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa mã định danh chủ đề `topic_id` và một từ khóa `word` được dùng để gán nhãn cho chủ đề đó.

Bảng: `Posts`

| Column Name | Type |
| :--- | :--- |
| post_id | int |
| content | varchar |

`post_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã bài viết `post_id` và nội dung `content` của bài viết đó.

Quy tắc xác định chủ đề:
- Một bài viết thuộc về một chủ đề nếu nội dung `content` chứa ít nhất một từ khóa `word` của chủ đề đó như một **từ độc lập nguyên vẹn** (không phân biệt chữ hoa, chữ thường).  
- Một từ được coi là độc lập nếu nó được bao quanh bởi khoảng trắng hoặc nằm ở đầu/cuối của nội dung bài viết.
- Nối tất cả các `topic_id` riêng biệt mà bài viết thuộc về thành một chuỗi ngăn cách nhau bởi dấu phẩy `,`, sắp xếp theo `topic_id` theo **thứ tự tăng dần**.
- Nếu một bài viết không chứa bất kỳ từ khóa nào thuộc bất kỳ chủ đề nào, hãy trả về `'Ambiguous!'`.

Viết một giải pháp SQL để tìm chủ đề của từng bài viết.

Trả về bảng kết quả gồm hai cột `post_id` và `topic` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Keywords`:

| topic_id | word |
| :--- | :--- |
| 1 | handball |
| 1 | football |
| 3 | WAR |
| 2 | VaccinaTION |

Bảng `Posts`:

| post_id | content |
| :--- | :--- |
| 1 | We need to make shopping easier |
| 2 | I want to study Maradona, he's the football GOD! |
| 3 | What is a good presentation topic |
| 4 | Go home shame on you, war and easy money |

#### Kết quả đầu ra (Output):

| post_id | topic |
| :--- | :--- |
| 1 | Ambiguous! |
| 2 | 1 |
| 3 | Ambiguous! |
| 4 | 3 |

#### Giải thích:

- Bài viết 1: Không chứa từ khóa nào trong danh sách -> `'Ambiguous!'`.
- Bài viết 2: Chứa từ 'football' (thuộc chủ đề 1). Chú ý: 'GOD!' không chứa khoảng trắng ở cuối nhưng 'football' là một từ độc lập -> Gán chủ đề `'1'`.
- Bài viết 3: Chứa từ 'topic' nhưng 'topic' không nằm trong bảng Keywords -> `'Ambiguous!'`.
- Bài viết 4: Chứa từ 'war' (không phân biệt chữ hoa thường với 'WAR', thuộc chủ đề 3) -> Gán chủ đề `'3'`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    p.post_id,
    IFNULL(GROUP_CONCAT(DISTINCT k.topic_id ORDER BY k.topic_id ASC SEPARATOR ','), 'Ambiguous!') AS topic
FROM Posts p
LEFT JOIN Keywords k
    ON CONCAT(' ', LOWER(p.content), ' ') LIKE CONCAT('% ', LOWER(k.word), ' %')
GROUP BY p.post_id;
```

```sql:solution:mssql
SELECT
    p.[post_id],
    ISNULL(STRING_AGG(CAST(k.[topic_id] AS VARCHAR(20)), ',') WITHIN GROUP (ORDER BY k.[topic_id] ASC), 'Ambiguous!') AS topic
FROM [Posts] p
LEFT JOIN (
    SELECT DISTINCT p2.[post_id], k2.[topic_id]
    FROM [Posts] p2
    JOIN [Keywords] k2
        ON ' ' + LOWER(p2.[content]) + ' ' LIKE '% ' + LOWER(k2.[word]) + ' %'
) k ON p.[post_id] = k.[post_id]
GROUP BY p.[post_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Keywords (
    topic_id INT,
    word VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Posts (
    post_id INT,
    content VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Keywords')
CREATE TABLE [Keywords] (
    [topic_id] INT,
    [word] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Posts')
CREATE TABLE [Posts] (
    [post_id] INT,
    [content] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'handball');
INSERT INTO Keywords (topic_id, word) VALUES (1, 'football');
INSERT INTO Keywords (topic_id, word) VALUES (3, 'WAR');
INSERT INTO Keywords (topic_id, word) VALUES (2, 'VaccinaTION');
INSERT INTO Posts (post_id, content) VALUES (1, 'We need to make shopping easier');
INSERT INTO Posts (post_id, content) VALUES (2, 'I want to study Maradona, he''s the football GOD!');
INSERT INTO Posts (post_id, content) VALUES (3, 'What is a good presentation topic');
INSERT INTO Posts (post_id, content) VALUES (4, 'Go home shame on you, war and easy money');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'handball');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'football');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (3, 'WAR');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'VaccinaTION');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'We need to make shopping easier');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'I want to study Maradona, he''s the football GOD!');
INSERT INTO [Posts] ([post_id], [content]) VALUES (3, 'What is a good presentation topic');
INSERT INTO [Posts] ([post_id], [content]) VALUES (4, 'Go home shame on you, war and easy money');
```

```testcase:002-sample:sample:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'apple');
INSERT INTO Posts (post_id, content) VALUES (1, 'I like apple pie');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'apple');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'I like apple pie');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'tech');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'tech');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Posts (post_id, content) VALUES (1, 'Hello world');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'Hello world');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'music');
INSERT INTO Keywords (topic_id, word) VALUES (2, 'art');
INSERT INTO Posts (post_id, content) VALUES (1, 'I love music and art');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'music');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'art');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'I love music and art');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'war');
INSERT INTO Posts (post_id, content) VALUES (1, 'warning sign on the road');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'war');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'warning sign on the road');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (2, 'python');
INSERT INTO Posts (post_id, content) VALUES (1, 'python is great');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'python');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'python is great');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (2, 'python');
INSERT INTO Posts (post_id, content) VALUES (1, 'learn python');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'python');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'learn python');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (3, 'sql');
INSERT INTO Posts (post_id, content) VALUES (1, 'sql');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (3, 'sql');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'sql');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'JAVA');
INSERT INTO Posts (post_id, content) VALUES (1, 'java is everywhere');
INSERT INTO Posts (post_id, content) VALUES (2, 'Java is powerful');
INSERT INTO Posts (post_id, content) VALUES (3, 'jAvA developer');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'JAVA');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'java is everywhere');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'Java is powerful');
INSERT INTO [Posts] ([post_id], [content]) VALUES (3, 'jAvA developer');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'cat');
INSERT INTO Keywords (topic_id, word) VALUES (1, 'dog');
INSERT INTO Posts (post_id, content) VALUES (1, 'I have a cat and a dog');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'cat');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'dog');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'I have a cat and a dog');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (3, 'three');
INSERT INTO Keywords (topic_id, word) VALUES (1, 'one');
INSERT INTO Keywords (topic_id, word) VALUES (2, 'two');
INSERT INTO Posts (post_id, content) VALUES (10, 'three two one');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (3, 'three');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'one');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'two');
INSERT INTO [Posts] ([post_id], [content]) VALUES (10, 'three two one');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'alpha');
INSERT INTO Posts (post_id, content) VALUES (1, 'beta gamma');
INSERT INTO Posts (post_id, content) VALUES (2, 'delta epsilon');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'alpha');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'beta gamma');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'delta epsilon');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (5, 'repeat');
INSERT INTO Posts (post_id, content) VALUES (1, 'repeat repeat repeat');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (5, 'repeat');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'repeat repeat repeat');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (999999, 'rare');
INSERT INTO Posts (post_id, content) VALUES (888888, 'a rare diamond');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (999999, 'rare');
INSERT INTO [Posts] ([post_id], [content]) VALUES (888888, 'a rare diamond');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'space');
INSERT INTO Posts (post_id, content) VALUES (1, 'outer  space  travel');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'space');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'outer  space  travel');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 't1');
INSERT INTO Keywords (topic_id, word) VALUES (2, 't2');
INSERT INTO Keywords (topic_id, word) VALUES (3, 't3');
INSERT INTO Posts (post_id, content) VALUES (1, 'about t1');
INSERT INTO Posts (post_id, content) VALUES (2, 'about t2');
INSERT INTO Posts (post_id, content) VALUES (3, 'about t3');
INSERT INTO Posts (post_id, content) VALUES (4, 'about t1 and t3');
INSERT INTO Posts (post_id, content) VALUES (5, 'about none');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 't1');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 't2');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (3, 't3');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'about t1');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'about t2');
INSERT INTO [Posts] ([post_id], [content]) VALUES (3, 'about t3');
INSERT INTO [Posts] ([post_id], [content]) VALUES (4, 'about t1 and t3');
INSERT INTO [Posts] ([post_id], [content]) VALUES (5, 'about none');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (10, 'level2');
INSERT INTO Posts (post_id, content) VALUES (1, 'reach level2 today');
INSERT INTO Posts (post_id, content) VALUES (2, 'reach level3 today');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (10, 'level2');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'reach level2 today');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'reach level3 today');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'first');
INSERT INTO Keywords (topic_id, word) VALUES (10, 'second');
INSERT INTO Keywords (topic_id, word) VALUES (100, 'third');
INSERT INTO Posts (post_id, content) VALUES (1, 'first second third');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'first');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (10, 'second');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (100, 'third');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'first second third');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'cat');
INSERT INTO Posts (post_id, content) VALUES (1, 'catalog of items');
INSERT INTO Posts (post_id, content) VALUES (2, 'the cat is cute');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'cat');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'catalog of items');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'the cat is cute');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'day');
INSERT INTO Posts (post_id, content) VALUES (1, 'today is good');
INSERT INTO Posts (post_id, content) VALUES (2, 'have a nice day');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'day');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'today is good');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'have a nice day');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'red');
INSERT INTO Keywords (topic_id, word) VALUES (2, 'green');
INSERT INTO Keywords (topic_id, word) VALUES (3, 'blue');
INSERT INTO Keywords (topic_id, word) VALUES (4, 'yellow');
INSERT INTO Posts (post_id, content) VALUES (1, 'red green blue yellow');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'red');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'green');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (3, 'blue');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (4, 'yellow');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'red green blue yellow');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'code');
INSERT INTO Posts (post_id, content) VALUES (1, 'write good code');
INSERT INTO Posts (post_id, content) VALUES (2, 'pure coder life');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'code');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'write good code');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'pure coder life');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (1, 'a');
INSERT INTO Keywords (topic_id, word) VALUES (2, 'b');
INSERT INTO Posts (post_id, content) VALUES (1, 'a big plan');
INSERT INTO Posts (post_id, content) VALUES (2, 'plan b today');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (1, 'a');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (2, 'b');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'a big plan');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'plan b today');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Keywords (topic_id, word) VALUES (10, 'ai');
INSERT INTO Keywords (topic_id, word) VALUES (10, 'machine');
INSERT INTO Keywords (topic_id, word) VALUES (20, 'crypto');
INSERT INTO Keywords (topic_id, word) VALUES (20, 'bitcoin');
INSERT INTO Keywords (topic_id, word) VALUES (30, 'health');
INSERT INTO Posts (post_id, content) VALUES (1, 'future of ai and machine learning');
INSERT INTO Posts (post_id, content) VALUES (2, 'investing in crypto and bitcoin');
INSERT INTO Posts (post_id, content) VALUES (3, 'healthy diet for good health');
INSERT INTO Posts (post_id, content) VALUES (4, 'ai impacts modern health systems');
INSERT INTO Posts (post_id, content) VALUES (5, 'random thoughts on a rainy evening');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (10, 'ai');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (10, 'machine');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (20, 'crypto');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (20, 'bitcoin');
INSERT INTO [Keywords] ([topic_id], [word]) VALUES (30, 'health');
INSERT INTO [Posts] ([post_id], [content]) VALUES (1, 'future of ai and machine learning');
INSERT INTO [Posts] ([post_id], [content]) VALUES (2, 'investing in crypto and bitcoin');
INSERT INTO [Posts] ([post_id], [content]) VALUES (3, 'healthy diet for good health');
INSERT INTO [Posts] ([post_id], [content]) VALUES (4, 'ai impacts modern health systems');
INSERT INTO [Posts] ([post_id], [content]) VALUES (5, 'random thoughts on a rainy evening');
```
