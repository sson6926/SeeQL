---
title: "Tìm ứng viên cho vị trí nhà khoa học dữ liệu"
slug: "tim-ung-vien-cho-vi-tri-nha-khoa-hoc-du-lieu"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Candidates`

| Column Name | Type |
| :--- | :--- |
| candidate_id | int |
| skill | varchar |

`(candidate_id, skill)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã ứng viên `candidate_id` và kỹ năng `skill` của ứng viên đó.

Viết một giải pháp SQL để tìm các **ứng viên** phù hợp nhất cho vị trí Nhà khoa học dữ liệu (Data Scientist).  
Ứng viên phù hợp bắt buộc phải thành thạo cả 3 kỹ năng: **Python**, **Tableau** và **PostgreSQL**.

Trả về bảng kết quả gồm cột `candidate_id` được sắp xếp theo `candidate_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Candidates`:

| candidate_id | skill |
| :--- | :--- |
| 123 | Python |
| 123 | Tableau |
| 123 | PostgreSQL |
| 234 | R |
| 234 | PowerBI |
| 234 | SQL Server |
| 345 | Python |
| 345 | Tableau |

#### Kết quả đầu ra (Output):

| candidate_id |
| :--- |
| 123 |

#### Giải thích:

- Ứng viên `123` có đủ cả 3 kỹ năng Python, Tableau và PostgreSQL, nên được chọn.
- Ứng viên `234` có R, PowerBI, SQL Server nhưng không có kỹ năng nào trong 3 kỹ năng bắt buộc.
- Ứng viên `345` chỉ có Python và Tableau nhưng thiếu PostgreSQL, nên bị loại.
Kết quả được sắp xếp theo `candidate_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT candidate_id
FROM Candidates
WHERE skill IN ('Python', 'Tableau', 'PostgreSQL')
GROUP BY candidate_id
HAVING COUNT(DISTINCT skill) = 3
ORDER BY candidate_id ASC;
```

```sql:solution:mssql
SELECT [candidate_id]
FROM [Candidates]
WHERE [skill] IN ('Python', 'Tableau', 'PostgreSQL')
GROUP BY [candidate_id]
HAVING COUNT(DISTINCT [skill]) = 3
ORDER BY [candidate_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Candidates (
    candidate_id INT,
    skill VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Candidates')
CREATE TABLE [Candidates] (
    [candidate_id] INT,
    [skill] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (123, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (123, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (123, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (234, 'R');
INSERT INTO Candidates (candidate_id, skill) VALUES (234, 'PowerBI');
INSERT INTO Candidates (candidate_id, skill) VALUES (234, 'SQL Server');
INSERT INTO Candidates (candidate_id, skill) VALUES (345, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (345, 'Tableau');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (123, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (123, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (123, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (234, 'R');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (234, 'PowerBI');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (234, 'SQL Server');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (345, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (345, 'Tableau');
```

```testcase:002-sample:sample:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (1, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (1, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (1, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (2, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (2, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (2, 'PostgreSQL');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (1, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (1, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (1, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (2, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (2, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (2, 'PostgreSQL');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (10, 'Python');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (10, 'Python');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (10, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (10, 'PostgreSQL');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (10, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (10, 'PostgreSQL');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (60, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (60, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (60, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (60, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (61, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (61, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (61, 'C++');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (60, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (60, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (60, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (60, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (61, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (61, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (61, 'C++');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (70, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (70, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (70, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (70, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (71, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (71, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (71, 'C++');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (70, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (70, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (70, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (70, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (71, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (71, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (71, 'C++');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (80, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (80, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (80, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (80, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (81, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (81, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (81, 'C++');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (80, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (80, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (80, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (80, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (81, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (81, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (81, 'C++');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (90, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (90, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (90, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (90, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (91, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (91, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (91, 'C++');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (90, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (90, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (90, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (90, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (91, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (91, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (91, 'C++');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (100, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (100, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (100, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (100, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (101, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (101, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (101, 'C++');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (100, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (100, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (100, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (100, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (101, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (101, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (101, 'C++');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (110, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (110, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (110, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (110, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (111, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (111, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (111, 'C++');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (110, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (110, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (110, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (110, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (111, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (111, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (111, 'C++');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (120, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (120, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (120, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (120, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (121, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (121, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (121, 'C++');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (120, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (120, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (120, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (120, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (121, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (121, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (121, 'C++');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (130, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (130, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (130, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (130, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (131, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (131, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (131, 'C++');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (130, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (130, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (130, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (130, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (131, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (131, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (131, 'C++');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (140, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (140, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (140, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (140, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (141, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (141, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (141, 'C++');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (140, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (140, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (140, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (140, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (141, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (141, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (141, 'C++');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (150, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (150, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (150, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (150, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (151, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (151, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (151, 'C++');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (150, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (150, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (150, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (150, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (151, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (151, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (151, 'C++');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (160, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (160, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (160, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (160, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (161, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (161, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (161, 'C++');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (160, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (160, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (160, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (160, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (161, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (161, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (161, 'C++');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (170, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (170, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (170, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (170, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (171, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (171, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (171, 'C++');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (170, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (170, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (170, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (170, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (171, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (171, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (171, 'C++');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (180, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (180, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (180, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (180, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (181, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (181, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (181, 'C++');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (180, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (180, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (180, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (180, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (181, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (181, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (181, 'C++');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (190, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (190, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (190, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (190, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (191, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (191, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (191, 'C++');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (190, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (190, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (190, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (190, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (191, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (191, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (191, 'C++');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (200, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (200, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (200, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (200, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (201, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (201, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (201, 'C++');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (200, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (200, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (200, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (200, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (201, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (201, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (201, 'C++');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (210, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (210, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (210, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (210, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (211, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (211, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (211, 'C++');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (210, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (210, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (210, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (210, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (211, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (211, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (211, 'C++');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (220, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (220, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (220, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (220, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (221, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (221, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (221, 'C++');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (220, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (220, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (220, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (220, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (221, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (221, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (221, 'C++');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (230, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (230, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (230, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (230, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (231, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (231, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (231, 'C++');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (230, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (230, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (230, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (230, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (231, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (231, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (231, 'C++');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (240, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (240, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (240, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (240, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (241, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (241, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (241, 'C++');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (240, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (240, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (240, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (240, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (241, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (241, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (241, 'C++');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Candidates (candidate_id, skill) VALUES (250, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (250, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (250, 'PostgreSQL');
INSERT INTO Candidates (candidate_id, skill) VALUES (250, 'Java');
INSERT INTO Candidates (candidate_id, skill) VALUES (251, 'Python');
INSERT INTO Candidates (candidate_id, skill) VALUES (251, 'Tableau');
INSERT INTO Candidates (candidate_id, skill) VALUES (251, 'C++');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (250, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (250, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (250, 'PostgreSQL');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (250, 'Java');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (251, 'Python');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (251, 'Tableau');
INSERT INTO [Candidates] ([candidate_id], [skill]) VALUES (251, 'C++');
```
