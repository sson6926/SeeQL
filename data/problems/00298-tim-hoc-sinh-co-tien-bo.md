---
title: "Tìm học sinh có tiến bộ"
slug: "tim-hoc-sinh-co-tien-bo"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Scores`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| subject | varchar |
| score | int |
| exam_date | varchar |

`(student_id, subject, exam_date)` là khóa chính (bộ ba cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về điểm thi của một học sinh `student_id` trong một môn học `subject` vào ngày thi `exam_date` (định dạng `YYYY-MM-DD`). Điểm số `score` nằm trong khoảng từ `0` đến `100`.

Viết một giải pháp SQL để tìm các học sinh **có sự tiến bộ** trong từng môn học.  
Một học sinh được coi là có tiến bộ trong một môn học nếu thỏa mãn cả hai điều kiện sau:
1. Học sinh đó đã tham gia thi môn học đó **ít nhất 2 lần** vào các ngày khác nhau.
2. Điểm số trong lần thi **gần đây nhất** (`latest_score`) cao hơn điểm số trong lần thi **đầu tiên** (`first_score`) của môn học đó.

Trả về bảng kết quả gồm các cột `student_id`, `subject`, `first_score`, và `latest_score` sắp xếp theo `student_id` **tăng dần**, sau đó theo `subject` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Scores`:

| student_id | subject | score | exam_date |
| :--- | :--- | :--- | :--- |
| 101 | Math | 70 | 2023-01-15 |
| 101 | Math | 85 | 2023-02-15 |
| 101 | Physics | 65 | 2023-01-15 |
| 101 | Physics | 60 | 2023-02-15 |
| 102 | Math | 80 | 2023-01-15 |
| 103 | Math | 90 | 2023-01-15 |
| 104 | Physics | 75 | 2023-01-15 |
| 104 | Physics | 85 | 2023-02-15 |

#### Kết quả đầu ra (Output):

| student_id | subject | first_score | latest_score |
| :--- | :--- | :--- | :--- |
| 101 | Math | 70 | 85 |
| 104 | Physics | 75 | 85 |

#### Giải thích:
- Học sinh 101 môn Math: Thi lần đầu ngày 2023-01-15 đạt 70 điểm; lần gần nhất ngày 2023-02-15 đạt 85 điểm. Vì 85 > 70 nên học sinh 101 có tiến bộ trong môn Math.
- Học sinh 101 môn Physics: Lần đầu đạt 65 điểm, lần gần nhất đạt 60 điểm. Điểm giảm (60 < 65) nên không được chọn.
- Học sinh 102 môn Math: Chỉ thi 1 lần (2023-01-15), không thỏa mãn điều kiện thi ít nhất 2 lần.
- Học sinh 103 môn Math: Chỉ thi 1 lần.
- Học sinh 104 môn Physics: Lần đầu đạt 75 điểm, lần gần nhất đạt 85 điểm (85 > 75). Thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedScores AS (
    SELECT
        student_id,
        subject,
        score,
        exam_date,
        RANK() OVER (PARTITION BY student_id, subject ORDER BY exam_date ASC) AS rn_asc,
        RANK() OVER (PARTITION BY student_id, subject ORDER BY exam_date DESC) AS rn_desc
    FROM Scores
),
FirstLastScores AS (
    SELECT
        student_id,
        subject,
        MIN(CASE WHEN rn_asc = 1 THEN score END) AS first_score,
        MAX(CASE WHEN rn_desc = 1 THEN score END) AS latest_score
    FROM RankedScores
    GROUP BY student_id, subject
    HAVING COUNT(*) > 1
)
SELECT
    student_id,
    subject,
    first_score,
    latest_score
FROM FirstLastScores
WHERE latest_score > first_score
ORDER BY student_id ASC, subject ASC;
```

```sql:solution:mssql
WITH RankedScores AS (
    SELECT
        [student_id],
        [subject],
        [score],
        [exam_date],
        RANK() OVER (PARTITION BY [student_id], [subject] ORDER BY [exam_date] ASC) AS rn_asc,
        RANK() OVER (PARTITION BY [student_id], [subject] ORDER BY [exam_date] DESC) AS rn_desc
    FROM [Scores]
),
FirstLastScores AS (
    SELECT
        student_id,
        subject,
        MIN(CASE WHEN rn_asc = 1 THEN score END) AS first_score,
        MAX(CASE WHEN rn_desc = 1 THEN score END) AS latest_score
    FROM RankedScores
    GROUP BY student_id, subject
    HAVING COUNT(*) > 1
)
SELECT
    student_id,
    subject,
    first_score,
    latest_score
FROM FirstLastScores
WHERE latest_score > first_score
ORDER BY student_id ASC, subject ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Scores (
    student_id INT,
    subject VARCHAR(50),
    score INT,
    exam_date VARCHAR(10)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Scores')
CREATE TABLE [Scores] (
    [student_id] INT,
    [subject] VARCHAR(50),
    [score] INT,
    [exam_date] VARCHAR(10)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (101, 'Math', 70, '2023-01-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (101, 'Math', 85, '2023-02-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (101, 'Physics', 65, '2023-01-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (101, 'Physics', 60, '2023-02-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (102, 'Math', 80, '2023-01-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (103, 'Math', 90, '2023-01-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (104, 'Physics', 75, '2023-01-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (104, 'Physics', 85, '2023-02-15');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (101, 'Math', 70, '2023-01-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (101, 'Math', 85, '2023-02-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (101, 'Physics', 65, '2023-01-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (101, 'Physics', 60, '2023-02-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (102, 'Math', 80, '2023-01-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (103, 'Math', 90, '2023-01-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (104, 'Physics', 75, '2023-01-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (104, 'Physics', 85, '2023-02-15');
```

```testcase:002-sample:sample:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Bio', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Bio', 90, '2023-05-01');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Bio', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Bio', 90, '2023-05-01');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Chemistry', 95, '2023-01-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Chemistry', 95, '2023-01-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'History', 80, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'History', 80, '2023-03-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'History', 80, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'History', 80, '2023-03-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 70, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 90, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 65, '2023-03-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 70, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 90, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 65, '2023-03-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 70, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 50, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 80, '2023-03-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 70, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 50, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 80, '2023-03-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 0, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 100, '2023-12-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 0, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 100, '2023-12-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (999999, 'Music', 60, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (999999, 'Music', 90, '2023-06-01');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (999999, 'Music', 60, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (999999, 'Music', 90, '2023-06-01');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (20, 'Zoology', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (20, 'Zoology', 70, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (10, 'Astronomy', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (10, 'Astronomy', 70, '2023-02-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (20, 'Zoology', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (20, 'Zoology', 70, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (10, 'Astronomy', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (10, 'Astronomy', 70, '2023-02-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'English', 60, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'English', 80, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'German', 70, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'German', 85, '2023-02-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'English', 60, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'English', 80, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'German', 70, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'German', 85, '2023-02-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Latin', 85, '2023-05-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Latin', 75, '2023-01-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Latin', 85, '2023-05-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Latin', 75, '2023-01-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Civics', 49, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Civics', 50, '2023-02-01');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Civics', 49, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Civics', 50, '2023-02-01');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 40, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 50, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 60, '2023-03-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 70, '2023-04-01');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 40, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 50, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 60, '2023-03-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 70, '2023-04-01');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Math', 60, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Math', 60, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Math', 50, '2023-02-01');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Math', 60, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Math', 60, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Math', 50, '2023-02-01');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'S', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'S', 40, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'S', 60, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'S', 70, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'S', 70, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'S', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'S', 90, '2023-02-01');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'S', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'S', 40, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'S', 60, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'S', 70, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'S', 70, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'S', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'S', 90, '2023-02-01');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Computer Science', 60, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Computer Science', 90, '2023-02-01');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Computer Science', 60, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Computer Science', 90, '2023-02-01');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 55, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 60, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 65, '2023-03-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 70, '2023-04-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Art', 75, '2023-05-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 55, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 60, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 65, '2023-03-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 70, '2023-04-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Art', 75, '2023-05-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Sci', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Sci', 50, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Sci', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Sci', 60, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Sci', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Sci', 70, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Sci', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Sci', 80, '2023-02-01');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Sci', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Sci', 50, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Sci', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Sci', 60, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Sci', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Sci', 70, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Sci', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Sci', 80, '2023-02-01');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Law', 60, '2022-12-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Law', 80, '2023-01-15');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Law', 60, '2022-12-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Law', 80, '2023-01-15');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'SubA', 40, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'SubA', 60, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'SubB', 70, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'SubB', 50, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'SubC', 30, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'SubC', 80, '2023-02-01');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'SubA', 40, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'SubA', 60, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'SubB', 70, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'SubB', 50, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'SubC', 30, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'SubC', 80, '2023-02-01');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Perfect', 100, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Perfect', 100, '2023-02-01');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Perfect', 100, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Perfect', 100, '2023-02-01');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Sub1', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Sub1', 40, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Sub2', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Sub2', 60, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Sub3', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Sub3', 40, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Sub4', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Sub4', 60, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Sub5', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Sub5', 40, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (6, 'Sub6', 50, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (6, 'Sub6', 60, '2023-02-01');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Sub1', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Sub1', 40, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Sub2', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Sub2', 60, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Sub3', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Sub3', 40, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Sub4', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Sub4', 60, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Sub5', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Sub5', 40, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (6, 'Sub6', 50, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (6, 'Sub6', 60, '2023-02-01');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Subject1', 52, '2023-02-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Subject2', 54, '2023-03-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Subject0', 56, '2023-04-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Subject1', 58, '2023-05-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Subject2', 60, '2023-06-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Subject0', 62, '2023-07-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Subject1', 64, '2023-08-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Subject2', 66, '2023-09-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Subject0', 68, '2023-10-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Subject1', 70, '2023-11-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Subject2', 72, '2023-12-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Subject0', 74, '2023-01-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Subject1', 76, '2023-02-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (5, 'Subject2', 78, '2023-03-15');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Subject0', 80, '2023-04-15');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Subject1', 52, '2023-02-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Subject2', 54, '2023-03-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Subject0', 56, '2023-04-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Subject1', 58, '2023-05-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Subject2', 60, '2023-06-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Subject0', 62, '2023-07-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Subject1', 64, '2023-08-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Subject2', 66, '2023-09-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Subject0', 68, '2023-10-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Subject1', 70, '2023-11-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Subject2', 72, '2023-12-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Subject0', 74, '2023-01-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Subject1', 76, '2023-02-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (5, 'Subject2', 78, '2023-03-15');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Subject0', 80, '2023-04-15');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Course1', 43, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Course0', 46, '2023-03-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Course1', 49, '2023-04-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Course0', 52, '2023-05-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Course1', 55, '2023-06-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Course0', 58, '2023-07-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Course1', 61, '2023-08-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Course0', 64, '2023-09-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Course1', 67, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Course0', 70, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Course1', 73, '2023-03-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Course0', 76, '2023-04-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Course1', 79, '2023-05-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Course0', 82, '2023-06-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Course1', 85, '2023-07-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Course0', 88, '2023-08-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (2, 'Course1', 91, '2023-09-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (3, 'Course0', 94, '2023-01-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (4, 'Course1', 97, '2023-02-01');
INSERT INTO Scores (student_id, subject, score, exam_date) VALUES (1, 'Course0', 40, '2023-03-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Course1', 43, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Course0', 46, '2023-03-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Course1', 49, '2023-04-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Course0', 52, '2023-05-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Course1', 55, '2023-06-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Course0', 58, '2023-07-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Course1', 61, '2023-08-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Course0', 64, '2023-09-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Course1', 67, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Course0', 70, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Course1', 73, '2023-03-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Course0', 76, '2023-04-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Course1', 79, '2023-05-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Course0', 82, '2023-06-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Course1', 85, '2023-07-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Course0', 88, '2023-08-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (2, 'Course1', 91, '2023-09-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (3, 'Course0', 94, '2023-01-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (4, 'Course1', 97, '2023-02-01');
INSERT INTO [Scores] ([student_id], [subject], [score], [exam_date]) VALUES (1, 'Course0', 40, '2023-03-01');
```
