---
title: "Tìm người dùng có mức tiêu thụ token cao"
slug: "tim-nguoi-dung-co-muc-tieu-thu-token-cao"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `prompts`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| prompt | varchar |
| tokens | int |

`(user_id, prompt)` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng đại diện cho một câu lệnh yêu cầu `prompt` được gửi bởi người dùng tới hệ thống AI kèm lượng token đã tiêu thụ.

Viết một giải pháp SQL để phân tích mô hình sử dụng token của người dùng:
- Tính tổng số lượng prompt mà mỗi người dùng đã gửi (`prompt_count`).
- Tính số lượng token tiêu thụ trung bình cho mỗi prompt (`avg_tokens`), làm tròn đến `2` chữ số thập phân.
- Chỉ xét những người dùng đã gửi **ít nhất 3 prompt**.
- Chỉ giữ lại những người dùng có **ít nhất một prompt** có số lượng token **lớn hơn** mức tiêu thụ token trung bình của chính họ.

Trả về kết quả gồm `user_id`, `prompt_count`, `avg_tokens` sắp xếp theo `avg_tokens` giảm dần, sau đó theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH user_stats AS (
    SELECT 
        user_id,
        COUNT(*) AS prompt_count,
        ROUND(AVG(tokens), 2) AS avg_tokens,
        AVG(tokens) AS raw_avg,
        MAX(tokens) AS max_tokens
    FROM prompts
    GROUP BY user_id
    HAVING COUNT(*) >= 3
)
SELECT 
    user_id,
    prompt_count,
    avg_tokens
FROM user_stats
WHERE max_tokens > raw_avg
ORDER BY avg_tokens DESC, user_id ASC;
```

```sql:solution:mssql
WITH user_stats AS (
    SELECT 
        user_id,
        COUNT(*) AS prompt_count,
        ROUND(AVG(CAST(tokens AS FLOAT)), 2) AS avg_tokens,
        AVG(CAST(tokens AS FLOAT)) AS raw_avg,
        MAX(tokens) AS max_tokens
    FROM prompts
    GROUP BY user_id
    HAVING COUNT(*) >= 3
)
SELECT 
    user_id,
    prompt_count,
    avg_tokens
FROM user_stats
WHERE max_tokens > raw_avg
ORDER BY avg_tokens DESC, user_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS prompts (
    user_id INT,
    prompt VARCHAR(255),
    tokens INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'prompts')
CREATE TABLE [prompts] (
    [user_id] INT,
    [prompt] VARCHAR(255),
    [tokens] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (1, 'Write a blog outline', 120);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (1, 'Generate SQL query', 80);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (1, 'Summarize an article', 200);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (2, 'Create resume bullet', 60);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (2, 'Improve LinkedIn bio', 70);
```

```testcase:001-sample:sample:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (1, 'Write a blog outline', 120);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (1, 'Generate SQL query', 80);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (1, 'Summarize an article', 200);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (2, 'Create resume bullet', 60);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (2, 'Improve LinkedIn bio', 70);
```

```testcase:002-sample:sample:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (3, 'Explain neural networks', 300);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (3, 'Debug Python code', 150);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (3, 'Translate document', 250);
```

```testcase:002-sample:sample:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (3, 'Explain neural networks', 300);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (3, 'Debug Python code', 150);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (3, 'Translate document', 250);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (40, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (40, 'Prompt 2', 70);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (40, 'Prompt 3', 240);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (40, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (40, 'Prompt 2', 70);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (40, 'Prompt 3', 240);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (50, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (50, 'Prompt 2', 75);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (50, 'Prompt 3', 250);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (50, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (50, 'Prompt 2', 75);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (50, 'Prompt 3', 250);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (60, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (60, 'Prompt 2', 80);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (60, 'Prompt 3', 260);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (60, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (60, 'Prompt 2', 80);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (60, 'Prompt 3', 260);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (70, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (70, 'Prompt 2', 85);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (70, 'Prompt 3', 270);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (70, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (70, 'Prompt 2', 85);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (70, 'Prompt 3', 270);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (80, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (80, 'Prompt 2', 90);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (80, 'Prompt 3', 280);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (80, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (80, 'Prompt 2', 90);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (80, 'Prompt 3', 280);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (90, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (90, 'Prompt 2', 95);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (90, 'Prompt 3', 290);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (90, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (90, 'Prompt 2', 95);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (90, 'Prompt 3', 290);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (100, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (100, 'Prompt 2', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (100, 'Prompt 3', 300);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (100, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (100, 'Prompt 2', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (100, 'Prompt 3', 300);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (110, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (110, 'Prompt 2', 105);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (110, 'Prompt 3', 310);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (110, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (110, 'Prompt 2', 105);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (110, 'Prompt 3', 310);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (120, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (120, 'Prompt 2', 110);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (120, 'Prompt 3', 320);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (120, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (120, 'Prompt 2', 110);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (120, 'Prompt 3', 320);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (130, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (130, 'Prompt 2', 115);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (130, 'Prompt 3', 330);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (130, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (130, 'Prompt 2', 115);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (130, 'Prompt 3', 330);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (140, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (140, 'Prompt 2', 120);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (140, 'Prompt 3', 340);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (140, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (140, 'Prompt 2', 120);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (140, 'Prompt 3', 340);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (150, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (150, 'Prompt 2', 125);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (150, 'Prompt 3', 350);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (150, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (150, 'Prompt 2', 125);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (150, 'Prompt 3', 350);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (160, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (160, 'Prompt 2', 130);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (160, 'Prompt 3', 360);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (160, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (160, 'Prompt 2', 130);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (160, 'Prompt 3', 360);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (170, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (170, 'Prompt 2', 135);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (170, 'Prompt 3', 370);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (170, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (170, 'Prompt 2', 135);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (170, 'Prompt 3', 370);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (180, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (180, 'Prompt 2', 140);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (180, 'Prompt 3', 380);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (180, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (180, 'Prompt 2', 140);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (180, 'Prompt 3', 380);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (190, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (190, 'Prompt 2', 145);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (190, 'Prompt 3', 390);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (190, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (190, 'Prompt 2', 145);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (190, 'Prompt 3', 390);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (200, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (200, 'Prompt 2', 150);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (200, 'Prompt 3', 400);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (200, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (200, 'Prompt 2', 150);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (200, 'Prompt 3', 400);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (210, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (210, 'Prompt 2', 155);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (210, 'Prompt 3', 410);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (210, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (210, 'Prompt 2', 155);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (210, 'Prompt 3', 410);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (220, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (220, 'Prompt 2', 160);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (220, 'Prompt 3', 420);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (220, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (220, 'Prompt 2', 160);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (220, 'Prompt 3', 420);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (230, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (230, 'Prompt 2', 165);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (230, 'Prompt 3', 430);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (230, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (230, 'Prompt 2', 165);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (230, 'Prompt 3', 430);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (240, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (240, 'Prompt 2', 170);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (240, 'Prompt 3', 440);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (240, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (240, 'Prompt 2', 170);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (240, 'Prompt 3', 440);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO prompts (user_id, prompt, tokens) VALUES (250, 'Prompt 1', 100);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (250, 'Prompt 2', 175);
INSERT INTO prompts (user_id, prompt, tokens) VALUES (250, 'Prompt 3', 450);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (250, 'Prompt 1', 100);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (250, 'Prompt 2', 175);
INSERT INTO [prompts] ([user_id], [prompt], [tokens]) VALUES (250, 'Prompt 3', 450);
```
