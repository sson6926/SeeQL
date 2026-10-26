---
title: "Xếp hạng điểm số"
slug: "xep-hang-diem-so"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Window Function"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Scores`

| Column Name | Type |
| :--- | :--- |
| id | int |
| score | decimal |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa điểm số của một trò chơi. Score là một số thực có hai chữ số thập phân.

Viết câu truy vấn SQL để xếp hạng điểm số của người chơi. Việc xếp hạng phải tuân theo các quy tắc sau:

- Điểm số cần được xếp hạng từ cao nhất đến thấp nhất.
- Nếu có hai điểm số bằng nhau (hòa điểm), cả hai phải có cùng thứ hạng.
- Sau một thứ hạng hòa, thứ hạng tiếp theo phải là số nguyên liên tiếp kế tiếp (nói cách khác, không có khoảng cách / lỗ hổng giữa các thứ hạng).

Trả về bảng kết quả được sắp xếp theo `score` giảm dần.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Scores`:

| id | score |
| :--- | :--- |
| 1 | 3.50 |
| 2 | 3.65 |
| 3 | 4.00 |
| 4 | 3.85 |
| 5 | 4.00 |
| 6 | 3.65 |

#### Kết quả đầu ra (Output):

| score | rank |
| :--- | :--- |
| 4.00 | 1 |
| 4.00 | 1 |
| 3.85 | 2 |
| 3.65 | 3 |
| 3.65 | 3 |
| 3.50 | 4 |

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    score,
    DENSE_RANK() OVER (ORDER BY score DESC) AS `rank`
FROM Scores;
```

```sql:solution:mssql
SELECT
    [score],
    DENSE_RANK() OVER (ORDER BY [score] DESC) AS [rank]
FROM [Scores];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Scores (id INT, score DECIMAL(3,2));
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Scores')
CREATE TABLE [Scores] (
    [id] INT,
    [score] DECIMAL(3, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Scores (id, score) VALUES ('1', '3.5');
INSERT INTO Scores (id, score) VALUES ('2', '3.65');
INSERT INTO Scores (id, score) VALUES ('3', '4.0');
INSERT INTO Scores (id, score) VALUES ('4', '3.85');
INSERT INTO Scores (id, score) VALUES ('5', '4.0');
INSERT INTO Scores (id, score) VALUES ('6', '3.65');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.65);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 4.00);
INSERT INTO [Scores] ([id], [score]) VALUES (4, 3.85);
INSERT INTO [Scores] ([id], [score]) VALUES (5, 4.00);
INSERT INTO [Scores] ([id], [score]) VALUES (6, 3.65);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Scores (id, score) VALUES ('1', '3.5');
INSERT INTO Scores (id, score) VALUES ('2', '3.65');
INSERT INTO Scores (id, score) VALUES ('3', '4.0');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Scores] ([id], [score]) VALUES (1, 3.50);
INSERT INTO [Scores] ([id], [score]) VALUES (2, 3.65);
INSERT INTO [Scores] ([id], [score]) VALUES (3, 4.00);
```
