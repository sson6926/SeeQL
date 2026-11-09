---
title: "Tìm ứng viên cho vị trí nhà khoa học dữ liệu II"
slug: "tim-ung-vien-cho-vi-tri-nha-khoa-hoc-du-lieu-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Candidates`

| Column Name | Type |
| :--- | :--- |
| candidate_id | int |
| skill | varchar |
| proficiency | int |

`(candidate_id, skill)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã ứng viên `candidate_id`, tên kỹ năng `skill`, và mức độ thành thạo `proficiency` (từ 1 đến 5).

Bảng: `Projects`

| Column Name | Type |
| :--- | :--- |
| project_id | int |
| skill | varchar |
| importance | int |

`(project_id, skill)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã dự án `project_id`, kỹ năng yêu cầu `skill`, và mức độ quan trọng `importance` (từ 1 đến 5).

Viết một giải pháp SQL để tìm ứng viên phù hợp nhất cho từng dự án dựa trên các tiêu chí sau:
1. **Đáp ứng toàn bộ kỹ năng**: Ứng viên phải sở hữu **tất cả** các kỹ năng mà dự án yêu cầu.
2. **Cách tính điểm (`score`)**: Mỗi ứng viên bắt đầu với điểm cơ bản là `100`:
   - Cộng `10` điểm cho mỗi kỹ năng có mức độ thành thạo cao hơn độ quan trọng yêu cầu (`proficiency > importance`).
   - Trừ `5` điểm cho mỗi kỹ năng có mức độ thành thạo thấp hơn độ quan trọng yêu cầu (`proficiency < importance`).
   - Điểm số không thay đổi nếu mức độ thành thạo bằng đúng mức độ quan trọng (`proficiency = importance`).
3. **Lựa chọn ứng viên**: Chọn ứng viên có điểm số cao nhất cho mỗi dự án. Nếu có nhiều ứng viên có cùng số điểm cao nhất, chọn ứng viên có `candidate_id` **nhỏ nhất**.
4. Không đưa vào bảng kết quả các dự án không tìm được ứng viên nào đáp ứng đầy đủ kỹ năng.

Trả về bảng kết quả gồm các cột `project_id`, `candidate_id`, và `score` sắp xếp theo `project_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Candidates`:

| candidate_id | skill | proficiency |
| :--- | :--- | :--- |
| 101 | Python | 5 |
| 101 | Tableau | 3 |
| 101 | PostgreSQL | 4 |
| 101 | TensorFlow | 2 |
| 102 | Python | 4 |
| 102 | Tableau | 5 |
| 102 | PostgreSQL | 4 |
| 102 | R | 4 |
| 103 | Python | 3 |
| 103 | Tableau | 5 |
| 103 | PostgreSQL | 5 |
| 103 | Spark | 4 |

Bảng `Projects`:

| project_id | skill | importance |
| :--- | :--- | :--- |
| 501 | Python | 4 |
| 501 | Tableau | 3 |
| 501 | PostgreSQL | 5 |
| 502 | Python | 3 |
| 502 | Tableau | 4 |
| 502 | R | 2 |

#### Kết quả đầu ra (Output):

| project_id | candidate_id | score |
| :--- | :--- | :--- |
| 501 | 101 | 105 |
| 502 | 102 | 130 |

#### Giải thích:
- Dự án 501 yêu cầu Python (độ quan trọng 4), Tableau (3), và PostgreSQL (5):
  - Ứng viên 101 có đủ cả 3 kỹ năng: Python (5 > 4: +10), Tableau (3 = 3: 0), PostgreSQL (4 < 5: -5). Tổng điểm = `100 + 10 - 5 = 105`.
  - Ứng viên 102 có đủ cả 3 kỹ năng: Python (4 = 4: 0), Tableau (5 > 3: +10), PostgreSQL (4 < 5: -5). Tổng điểm = `100 + 10 - 5 = 105`.
  - Cả hai cùng đạt 105 điểm, do đó ứng viên 101 được chọn vì có `candidate_id` nhỏ hơn (101 < 102).
- Dự án 502 yêu cầu Python (3), Tableau (4), và R (2):
  - Ứng viên 102 là người duy nhất đáp ứng đủ cả 3 kỹ năng: Python (4 > 3: +10), Tableau (5 > 4: +10), R (4 > 2: +10). Tổng điểm = `100 + 30 = 130`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ProjectSkills AS (
    SELECT project_id, COUNT(skill) AS required_count
    FROM Projects
    GROUP BY project_id
),
CandidateMatch AS (
    SELECT
        p.project_id,
        c.candidate_id,
        COUNT(p.skill) AS matched_count,
        SUM(
            CASE
                WHEN c.proficiency > p.importance THEN 10
                WHEN c.proficiency < p.importance THEN -5
                ELSE 0
            END
        ) AS score_diff
    FROM Projects p
    JOIN Candidates c ON p.skill = c.skill
    GROUP BY p.project_id, c.candidate_id
),
QualifiedCandidates AS (
    SELECT
        cm.project_id,
        cm.candidate_id,
        (100 + cm.score_diff) AS score
    FROM CandidateMatch cm
    JOIN ProjectSkills ps ON cm.project_id = ps.project_id
    WHERE cm.matched_count = ps.required_count
),
RankedCandidates AS (
    SELECT
        project_id,
        candidate_id,
        score,
        ROW_NUMBER() OVER (
            PARTITION BY project_id
            ORDER BY score DESC, candidate_id ASC
        ) AS rk
    FROM QualifiedCandidates
)
SELECT
    project_id,
    candidate_id,
    score
FROM RankedCandidates
WHERE rk = 1
ORDER BY project_id ASC;
```

```sql:solution:mssql
WITH ProjectSkills AS (
    SELECT [project_id], COUNT([skill]) AS required_count
    FROM [Projects]
    GROUP BY [project_id]
),
CandidateMatch AS (
    SELECT
        p.[project_id],
        c.[candidate_id],
        COUNT(p.[skill]) AS matched_count,
        SUM(
            CASE
                WHEN c.[proficiency] > p.[importance] THEN 10
                WHEN c.[proficiency] < p.[importance] THEN -5
                ELSE 0
            END
        ) AS score_diff
    FROM [Projects] p
    JOIN [Candidates] c ON p.[skill] = c.[skill]
    GROUP BY p.[project_id], c.[candidate_id]
),
QualifiedCandidates AS (
    SELECT
        cm.[project_id],
        cm.[candidate_id],
        (100 + cm.score_diff) AS score
    FROM CandidateMatch cm
    JOIN ProjectSkills ps ON cm.[project_id] = ps.[project_id]
    WHERE cm.matched_count = ps.required_count
),
RankedCandidates AS (
    SELECT
        [project_id],
        [candidate_id],
        score,
        ROW_NUMBER() OVER (
            PARTITION BY [project_id]
            ORDER BY score DESC, [candidate_id] ASC
        ) AS rk
    FROM QualifiedCandidates
)
SELECT
    [project_id],
    [candidate_id],
    score
FROM RankedCandidates
WHERE rk = 1
ORDER BY [project_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Candidates (
    candidate_id INT,
    skill VARCHAR(50),
    proficiency INT
);

CREATE TABLE IF NOT EXISTS Projects (
    project_id INT,
    skill VARCHAR(50),
    importance INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Candidates')
CREATE TABLE [Candidates] (
    [candidate_id] INT,
    [skill] VARCHAR(50),
    [proficiency] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Projects')
CREATE TABLE [Projects] (
    [project_id] INT,
    [skill] VARCHAR(50),
    [importance] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (101, 'Python', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (101, 'Tableau', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (101, 'PostgreSQL', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (101, 'TensorFlow', 2);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (102, 'Python', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (102, 'Tableau', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (102, 'PostgreSQL', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (102, 'R', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (103, 'Python', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (103, 'Tableau', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (103, 'PostgreSQL', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (103, 'Spark', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (501, 'Python', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (501, 'Tableau', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (501, 'PostgreSQL', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (502, 'Python', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (502, 'Tableau', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (502, 'R', 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (101, 'Python', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (101, 'Tableau', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (101, 'PostgreSQL', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (101, 'TensorFlow', 2);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (102, 'Python', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (102, 'Tableau', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (102, 'PostgreSQL', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (102, 'R', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (103, 'Python', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (103, 'Tableau', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (103, 'PostgreSQL', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (103, 'Spark', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (501, 'Python', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (501, 'Tableau', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (501, 'PostgreSQL', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (502, 'Python', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (502, 'Tableau', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (502, 'R', 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'SQL', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'SQL', 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'SQL', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'SQL', 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Java', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'Python', 3);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Java', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'Python', 3);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'Python', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'SQL', 4);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'Python', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'SQL', 4);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 1);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'Python', 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 1);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'Python', 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'SQL', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'SQL', 2);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'SQL', 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'SQL', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'SQL', 2);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'SQL', 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (20, 'Python', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (10, 'Python', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'Python', 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (20, 'Python', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (10, 'Python', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'Python', 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'C++', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'Go', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'C++', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (20, 'Go', 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'C++', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'Go', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'C++', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (20, 'Go', 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'SQL', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Docker', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (100, 'Python', 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'SQL', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Docker', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (100, 'Python', 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'SQL', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (50, 'Python', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (50, 'SQL', 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'SQL', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (50, 'Python', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (50, 'SQL', 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 1);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'R', 1);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'Python', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'Python', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'R', 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 1);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'R', 1);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'Python', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'Python', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'R', 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'A', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'B', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'A', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (2, 'B', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (3, 'C', 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'A', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'B', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'A', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (2, 'B', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (3, 'C', 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'S1', 1);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'S2', 1);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'S3', 1);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'S1', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'S2', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'S3', 5);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'S1', 1);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'S2', 1);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'S3', 1);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'S1', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'S2', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'S3', 5);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'S1', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'S2', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'S3', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'S1', 1);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'S2', 1);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'S3', 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'S1', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'S2', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'S3', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'S1', 1);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'S2', 1);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'S3', 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (303, 'Skill', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (101, 'Skill', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (202, 'Skill', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'Skill', 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (303, 'Skill', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (101, 'Skill', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (202, 'Skill', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'Skill', 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (999999, 'BigData', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (888888, 'BigData', 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (999999, 'BigData', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (888888, 'BigData', 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Java', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'Python', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'Java', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'Python', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (20, 'Java', 4);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Java', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'Python', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'Java', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'Python', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (20, 'Java', 4);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Data', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (99, 'Data', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (11, 'Data', 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Data', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (99, 'Data', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (11, 'Data', 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'A', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'B', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'C', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'D', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'E', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'A', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'B', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'C', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'D', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'E', 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'A', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'B', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'C', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'D', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'E', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'A', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'B', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'C', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'D', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'E', 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'A', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'B', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'B', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'C', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (3, 'A', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (3, 'B', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (3, 'C', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'A', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'B', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'C', 4);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'A', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'B', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'B', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'C', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (3, 'A', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (3, 'B', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (3, 'C', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'A', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'B', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'C', 4);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Python', 5);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'SQL', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'Python', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (20, 'SQL', 3);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Python', 5);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'SQL', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'Python', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (20, 'SQL', 3);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (5, 'ML', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (7, 'ML', 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (5, 'ML', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (7, 'ML', 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'DL', 1);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'DL', 2);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (3, 'DL', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (4, 'DL', 4);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (5, 'DL', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (1, 'DL', 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'DL', 1);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'DL', 2);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (3, 'DL', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (4, 'DL', 4);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (5, 'DL', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (1, 'DL', 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (1, 'Skill1', 2);
INSERT INTO Projects (project_id, skill, importance) VALUES (10, 'Skill1', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (2, 'Skill2', 3);
INSERT INTO Projects (project_id, skill, importance) VALUES (20, 'Skill2', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (3, 'Skill3', 4);
INSERT INTO Projects (project_id, skill, importance) VALUES (30, 'Skill3', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (4, 'Skill4', 5);
INSERT INTO Projects (project_id, skill, importance) VALUES (40, 'Skill4', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (5, 'Skill5', 1);
INSERT INTO Projects (project_id, skill, importance) VALUES (50, 'Skill5', 3);
INSERT INTO Candidates (candidate_id, skill, proficiency) VALUES (6, 'Skill6', 2);
INSERT INTO Projects (project_id, skill, importance) VALUES (60, 'Skill6', 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (1, 'Skill1', 2);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (10, 'Skill1', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (2, 'Skill2', 3);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (20, 'Skill2', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (3, 'Skill3', 4);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (30, 'Skill3', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (4, 'Skill4', 5);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (40, 'Skill4', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (5, 'Skill5', 1);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (50, 'Skill5', 3);
INSERT INTO [Candidates] ([candidate_id], [skill], [proficiency]) VALUES (6, 'Skill6', 2);
INSERT INTO [Projects] ([project_id], [skill], [importance]) VALUES (60, 'Skill6', 3);
```
