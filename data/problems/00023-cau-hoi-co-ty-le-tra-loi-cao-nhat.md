---
title: "Câu hỏi có tỷ lệ trả lời cao nhất"
slug: "cau-hoi-co-ty-le-tra-loi-cao-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `SurveyLog`

| Column Name | Type |
| :--- | :--- |
| id | int |
| action | varchar |
| question_id | int |
| answer_id | int |
| q_num | int |
| timestamp | int |

Bảng này có thể chứa các dòng trùng lặp.  
`action` là một chuỗi nhận một trong các giá trị: `"show"`, `"answer"`, hoặc `"skip"`.  
Mỗi dòng chỉ ra người dùng có mã `id` đã thực hiện hành động `action` đối với câu hỏi `question_id` tại thời điểm `timestamp`.  
Nếu `action` là `"answer"`, `answer_id` sẽ chứa mã định danh của câu trả lời đó; ngược lại, `answer_id` sẽ là `null`.  
`q_num` là số thứ tự của câu hỏi trong phiên khảo sát đó.

**Tỷ lệ trả lời** (`answer rate`) của một câu hỏi được tính bằng số lần câu hỏi đó được trả lời (`answer`) chia cho số lần câu hỏi đó được hiển thị (`show`).

Viết truy vấn SQL để tìm câu hỏi có **tỷ lệ trả lời cao nhất**. Đặt tên cột kết quả là `survey_log`.  
Nếu có nhiều câu hỏi có cùng tỷ lệ trả lời cao nhất, hãy chọn câu hỏi có `question_id` nhỏ nhất.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `SurveyLog`:

| id | action | question_id | answer_id | q_num | timestamp |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 5 | show | 285 | null | 1 | 123 |
| 5 | answer | 285 | 124124 | 1 | 124 |
| 5 | show | 369 | null | 2 | 125 |
| 5 | skip | 369 | null | 2 | 126 |

#### Kết quả đầu ra (Output):

| survey_log |
| :--- |
| 285 |

#### Giải thích:

- Câu hỏi 285 được hiển thị 1 lần và được trả lời 1 lần, tỷ lệ trả lời là 1 / 1 = 1.0.
- Câu hỏi 369 được hiển thị 1 lần và bị bỏ qua (skip) 1 lần, tỷ lệ trả lời là 0 / 1 = 0.0.
- Câu hỏi 285 có tỷ lệ trả lời cao nhất.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT question_id AS survey_log
FROM SurveyLog
GROUP BY question_id
ORDER BY (SUM(CASE WHEN action = 'answer' THEN 1 ELSE 0 END) * 1.0 / NULLIF(SUM(CASE WHEN action = 'show' THEN 1 ELSE 0 END), 0)) DESC, question_id ASC
LIMIT 1;
```

```sql:solution:mssql
SELECT TOP 1 [question_id] AS [survey_log]
FROM [SurveyLog]
GROUP BY [question_id]
ORDER BY (SUM(CASE WHEN [action] = 'answer' THEN 1.0 ELSE 0.0 END) / NULLIF(SUM(CASE WHEN [action] = 'show' THEN 1.0 ELSE 0.0 END), 0)) DESC, [question_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS SurveyLog (
    id INT,
    action VARCHAR(255),
    question_id INT,
    answer_id INT,
    q_num INT,
    timestamp INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'SurveyLog')
CREATE TABLE [SurveyLog] (
    [id] INT,
    [action] VARCHAR(255),
    [question_id] INT,
    [answer_id] INT,
    [q_num] INT,
    [timestamp] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 285, NULL, 1, 123);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'answer', 285, 124124, 1, 124);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 369, NULL, 2, 125);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'skip', 369, NULL, 2, 126);
```

```testcase:001-sample:sample:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 285, NULL, 1, 123);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'answer', 285, 124124, 1, 124);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 369, NULL, 2, 125);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'skip', 369, NULL, 2, 126);
```

```testcase:002-sample:sample:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (1, 'show', 10, NULL, 1, 1);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (1, 'answer', 10, 101, 1, 2);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (2, 'show', 20, NULL, 1, 3);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (2, 'answer', 20, 102, 1, 4);
```

```testcase:002-sample:sample:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (1, 'show', 10, NULL, 1, 1);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (1, 'answer', 10, 101, 1, 2);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (2, 'show', 20, NULL, 1, 3);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (2, 'answer', 20, 102, 1, 4);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 101, 9000, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 101, 9001, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 101, 9002, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 101, 9003, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'skip', 101, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 102, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 102, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 102, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 102, 9000, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 103, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 103, 9000, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'skip', 103, NULL, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 104, NULL, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 104, 9000, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 105, NULL, 1, 119);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 105, NULL, 1, 120);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 105, NULL, 1, 121);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'show', 105, NULL, 1, 122);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 105, 9000, 1, 123);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 105, 9001, 1, 124);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'answer', 105, 9002, 1, 125);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (3, 'skip', 105, NULL, 1, 126);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 101, 9000, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 101, 9001, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 101, 9002, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 101, 9003, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'skip', 101, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 102, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 102, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 102, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 102, 9000, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 103, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 103, 9000, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'skip', 103, NULL, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 104, NULL, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 104, 9000, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 105, NULL, 1, 119);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 105, NULL, 1, 120);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 105, NULL, 1, 121);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'show', 105, NULL, 1, 122);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 105, 9000, 1, 123);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 105, 9001, 1, 124);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'answer', 105, 9002, 1, 125);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (3, 'skip', 105, NULL, 1, 126);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'answer', 101, 9000, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'show', 102, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'skip', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'show', 103, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'answer', 103, 9000, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'show', 104, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'skip', 104, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'show', 105, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'answer', 105, 9000, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'show', 106, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (4, 'skip', 106, NULL, 1, 111);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'answer', 101, 9000, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'show', 102, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'skip', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'show', 103, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'answer', 103, 9000, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'show', 104, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'skip', 104, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'show', 105, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'answer', 105, 9000, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'show', 106, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (4, 'skip', 106, NULL, 1, 111);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'answer', 101, 9000, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'skip', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 102, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'answer', 102, 9000, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'answer', 102, 9001, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (5, 'answer', 102, 9002, 1, 109);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'answer', 101, 9000, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'skip', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 102, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'answer', 102, 9000, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'answer', 102, 9001, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (5, 'answer', 102, 9002, 1, 109);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'answer', 101, 9000, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'answer', 101, 9001, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'answer', 101, 9002, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'skip', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 103, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 103, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (6, 'answer', 103, 9000, 1, 111);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'answer', 101, 9000, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'answer', 101, 9001, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'answer', 101, 9002, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'skip', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 103, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 103, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (6, 'answer', 103, 9000, 1, 111);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 101, 9000, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 101, 9001, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 101, 9002, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'skip', 101, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 102, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 102, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 102, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 102, 9000, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 103, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 103, 9000, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 103, 9001, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'skip', 103, NULL, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'show', 104, NULL, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (7, 'answer', 104, 9000, 1, 118);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 101, 9000, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 101, 9001, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 101, 9002, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'skip', 101, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 102, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 102, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 102, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 102, 9000, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 103, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 103, 9000, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 103, 9001, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'skip', 103, NULL, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'show', 104, NULL, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (7, 'answer', 104, 9000, 1, 118);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'answer', 101, 9000, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'show', 102, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'skip', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'show', 103, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'answer', 103, 9000, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'show', 104, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'skip', 104, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'show', 105, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (8, 'answer', 105, 9000, 1, 109);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'answer', 101, 9000, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'show', 102, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'skip', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'show', 103, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'answer', 103, 9000, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'show', 104, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'skip', 104, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'show', 105, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (8, 'answer', 105, 9000, 1, 109);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 101, 9000, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 101, 9001, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'skip', 101, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 102, 9000, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 102, 9001, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 102, 9002, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 103, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 103, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 103, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 103, 9000, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 103, 9001, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'skip', 103, NULL, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 104, NULL, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 104, 9000, 1, 119);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 105, NULL, 1, 120);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 105, NULL, 1, 121);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'skip', 105, NULL, 1, 122);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 106, NULL, 1, 123);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 106, NULL, 1, 124);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'show', 106, NULL, 1, 125);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 106, 9000, 1, 126);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 106, 9001, 1, 127);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (9, 'answer', 106, 9002, 1, 128);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 101, 9000, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 101, 9001, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'skip', 101, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 102, 9000, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 102, 9001, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 102, 9002, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 103, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 103, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 103, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 103, 9000, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 103, 9001, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'skip', 103, NULL, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 104, NULL, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 104, 9000, 1, 119);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 105, NULL, 1, 120);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 105, NULL, 1, 121);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'skip', 105, NULL, 1, 122);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 106, NULL, 1, 123);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 106, NULL, 1, 124);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'show', 106, NULL, 1, 125);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 106, 9000, 1, 126);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 106, 9001, 1, 127);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (9, 'answer', 106, 9002, 1, 128);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'answer', 101, 9000, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'answer', 101, 9001, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'answer', 101, 9002, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (10, 'skip', 102, NULL, 1, 107);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'answer', 101, 9000, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'answer', 101, 9001, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'answer', 101, 9002, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (10, 'skip', 102, NULL, 1, 107);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'answer', 101, 9000, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'answer', 101, 9001, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'skip', 101, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 102, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 102, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'answer', 102, 9000, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 103, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'show', 103, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (11, 'skip', 103, NULL, 1, 113);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'answer', 101, 9000, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'answer', 101, 9001, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'skip', 101, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 102, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 102, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'answer', 102, 9000, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 103, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'show', 103, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (11, 'skip', 103, NULL, 1, 113);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'answer', 101, 9000, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'show', 102, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'skip', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'show', 103, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'answer', 103, 9000, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'show', 104, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (12, 'skip', 104, NULL, 1, 107);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'answer', 101, 9000, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'show', 102, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'skip', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'show', 103, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'answer', 103, 9000, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'show', 104, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (12, 'skip', 104, NULL, 1, 107);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'skip', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 102, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'answer', 102, 9000, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'answer', 102, 9001, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'answer', 102, 9002, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 103, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 103, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 103, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'answer', 103, 9000, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'skip', 103, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 104, NULL, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'answer', 104, 9000, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 105, NULL, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'show', 105, NULL, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'answer', 105, 9000, 1, 119);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (13, 'skip', 105, NULL, 1, 120);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'skip', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 102, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'answer', 102, 9000, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'answer', 102, 9001, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'answer', 102, 9002, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 103, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 103, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 103, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'answer', 103, 9000, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'skip', 103, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 104, NULL, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'answer', 104, 9000, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 105, NULL, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'show', 105, NULL, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'answer', 105, 9000, 1, 119);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (13, 'skip', 105, NULL, 1, 120);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 101, 9000, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 101, 9001, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 101, 9002, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'skip', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 103, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 103, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 103, 9000, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 104, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'skip', 104, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 105, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 105, NULL, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 105, NULL, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 105, 9000, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 105, 9001, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'answer', 105, 9002, 1, 119);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'show', 106, NULL, 1, 120);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (14, 'skip', 106, NULL, 1, 121);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 101, 9000, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 101, 9001, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 101, 9002, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'skip', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 103, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 103, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 103, 9000, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 104, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'skip', 104, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 105, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 105, NULL, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 105, NULL, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 105, 9000, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 105, 9001, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'answer', 105, 9002, 1, 119);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'show', 106, NULL, 1, 120);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (14, 'skip', 106, NULL, 1, 121);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'answer', 101, 9000, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'skip', 101, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'show', 102, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (15, 'answer', 102, 9000, 1, 109);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'answer', 101, 9000, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'skip', 101, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'show', 102, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (15, 'answer', 102, 9000, 1, 109);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (16, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (16, 'answer', 101, 9000, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (16, 'show', 102, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (16, 'skip', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (16, 'show', 103, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (16, 'answer', 103, 9000, 1, 105);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (16, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (16, 'answer', 101, 9000, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (16, 'show', 102, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (16, 'skip', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (16, 'show', 103, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (16, 'answer', 103, 9000, 1, 105);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'answer', 101, 9000, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'skip', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 102, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'answer', 102, 9000, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'answer', 102, 9001, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'answer', 102, 9002, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 103, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 103, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'skip', 103, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'show', 104, NULL, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (17, 'answer', 104, 9000, 1, 116);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'answer', 101, 9000, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'skip', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 102, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'answer', 102, 9000, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'answer', 102, 9001, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'answer', 102, 9002, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 103, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 103, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'skip', 103, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'show', 104, NULL, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (17, 'answer', 104, 9000, 1, 116);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 101, 9000, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 101, 9001, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 101, 9002, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'skip', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 103, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 103, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 103, 9000, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 104, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'skip', 104, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 105, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 105, NULL, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'show', 105, NULL, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 105, 9000, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 105, 9001, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (18, 'answer', 105, 9002, 1, 119);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 101, 9000, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 101, 9001, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 101, 9002, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'skip', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 103, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 103, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 103, 9000, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 104, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'skip', 104, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 105, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 105, NULL, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'show', 105, NULL, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 105, 9000, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 105, 9001, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (18, 'answer', 105, 9002, 1, 119);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'skip', 101, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 102, 9000, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 103, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 103, 9000, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 103, 9001, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'skip', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 104, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 104, 9000, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 105, NULL, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 105, NULL, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 105, NULL, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 105, NULL, 1, 119);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 105, 9000, 1, 120);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 105, 9001, 1, 121);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 105, 9002, 1, 122);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 105, 9003, 1, 123);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'skip', 105, NULL, 1, 124);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 106, NULL, 1, 125);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 106, NULL, 1, 126);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'show', 106, NULL, 1, 127);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (19, 'answer', 106, 9000, 1, 128);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'skip', 101, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 102, 9000, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 103, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 103, 9000, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 103, 9001, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'skip', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 104, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 104, 9000, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 105, NULL, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 105, NULL, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 105, NULL, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 105, NULL, 1, 119);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 105, 9000, 1, 120);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 105, 9001, 1, 121);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 105, 9002, 1, 122);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 105, 9003, 1, 123);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'skip', 105, NULL, 1, 124);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 106, NULL, 1, 125);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 106, NULL, 1, 126);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'show', 106, NULL, 1, 127);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (19, 'answer', 106, 9000, 1, 128);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (20, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (20, 'answer', 101, 9000, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (20, 'show', 102, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (20, 'skip', 102, NULL, 1, 103);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (20, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (20, 'answer', 101, 9000, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (20, 'show', 102, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (20, 'skip', 102, NULL, 1, 103);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 101, 9000, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 101, 9001, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'skip', 101, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 102, 9000, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 102, 9001, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 102, 9002, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 103, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 103, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'show', 103, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 103, 9000, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 103, 9001, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 103, 9002, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'answer', 103, 9003, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (21, 'skip', 103, NULL, 1, 119);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 101, 9000, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 101, 9001, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'skip', 101, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 102, 9000, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 102, 9001, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 102, 9002, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 103, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 103, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'show', 103, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 103, 9000, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 103, 9001, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 103, 9002, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'answer', 103, 9003, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (21, 'skip', 103, NULL, 1, 119);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'answer', 101, 9000, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'answer', 101, 9001, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'answer', 101, 9002, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 102, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'skip', 102, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 103, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 103, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 103, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'answer', 103, 9000, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'show', 104, NULL, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (22, 'skip', 104, NULL, 1, 113);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'answer', 101, 9000, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'answer', 101, 9001, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'answer', 101, 9002, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 102, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'skip', 102, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 103, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 103, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 103, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'answer', 103, 9000, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'show', 104, NULL, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (22, 'skip', 104, NULL, 1, 113);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 101, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 101, 9000, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 101, 9001, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 101, 9002, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 101, 9003, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'skip', 101, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 102, NULL, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 102, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 102, NULL, 1, 111);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 102, 9000, 1, 112);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 103, NULL, 1, 113);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 103, NULL, 1, 114);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'skip', 103, NULL, 1, 115);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 104, NULL, 1, 116);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 104, 9000, 1, 117);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 105, NULL, 1, 118);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 105, NULL, 1, 119);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 105, NULL, 1, 120);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'show', 105, NULL, 1, 121);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 105, 9000, 1, 122);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 105, 9001, 1, 123);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'answer', 105, 9002, 1, 124);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (23, 'skip', 105, NULL, 1, 125);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 101, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 101, 9000, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 101, 9001, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 101, 9002, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 101, 9003, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'skip', 101, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 102, NULL, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 102, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 102, NULL, 1, 111);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 102, 9000, 1, 112);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 103, NULL, 1, 113);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 103, NULL, 1, 114);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'skip', 103, NULL, 1, 115);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 104, NULL, 1, 116);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 104, 9000, 1, 117);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 105, NULL, 1, 118);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 105, NULL, 1, 119);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 105, NULL, 1, 120);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'show', 105, NULL, 1, 121);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 105, 9000, 1, 122);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 105, 9001, 1, 123);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'answer', 105, 9002, 1, 124);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (23, 'skip', 105, NULL, 1, 125);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'answer', 101, 9000, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'show', 102, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'skip', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'show', 103, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'answer', 103, 9000, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'show', 104, NULL, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'skip', 104, NULL, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'show', 105, NULL, 1, 108);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'answer', 105, 9000, 1, 109);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'show', 106, NULL, 1, 110);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (24, 'skip', 106, NULL, 1, 111);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'answer', 101, 9000, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'show', 102, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'skip', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'show', 103, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'answer', 103, 9000, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'show', 104, NULL, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'skip', 104, NULL, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'show', 105, NULL, 1, 108);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'answer', 105, 9000, 1, 109);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'show', 106, NULL, 1, 110);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (24, 'skip', 106, NULL, 1, 111);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'show', 101, NULL, 1, 100);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'show', 101, NULL, 1, 101);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'skip', 101, NULL, 1, 102);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'show', 102, NULL, 1, 103);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'show', 102, NULL, 1, 104);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'show', 102, NULL, 1, 105);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'answer', 102, 9000, 1, 106);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'answer', 102, 9001, 1, 107);
INSERT INTO SurveyLog (id, action, question_id, answer_id, q_num, timestamp) VALUES (25, 'answer', 102, 9002, 1, 108);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'show', 101, NULL, 1, 100);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'show', 101, NULL, 1, 101);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'skip', 101, NULL, 1, 102);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'show', 102, NULL, 1, 103);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'show', 102, NULL, 1, 104);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'show', 102, NULL, 1, 105);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'answer', 102, 9000, 1, 106);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'answer', 102, 9001, 1, 107);
INSERT INTO [SurveyLog] ([id], [action], [question_id], [answer_id], [q_num], [timestamp]) VALUES (25, 'answer', 102, 9002, 1, 108);
```
