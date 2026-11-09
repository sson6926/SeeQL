---
title: "Tìm sinh viên đạt điểm xuất sắc II"
slug: "tim-sinh-vien-dat-diem-xuat-sac-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "HAVING", "CTE"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `students`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| name | varchar |
| major | varchar |

`student_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã sinh viên `student_id`, tên sinh viên `name` và chuyên ngành học `major`.

Bảng: `courses`

| Column Name | Type |
| :--- | :--- |
| course_id | int |
| name | varchar |
| credits | int |
| major | varchar |
| mandatory | enum |

`course_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Cột `mandatory` là kiểu ENUM gồm hai giá trị: `'yes'` (môn học bắt buộc) và `'no'` (môn học tự chọn).  
Mỗi dòng chứa thông tin môn học, số tín chỉ, chuyên ngành và việc môn học có bắt buộc hay không.

Bảng: `enrollments`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| course_id | int |
| semester | varchar |
| grade | varchar |
| GPA | decimal |

`(student_id, course_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin đăng ký học của sinh viên, bao gồm điểm chữ `grade` và điểm số `GPA`.

Một sinh viên được coi là **đạt điểm xuất sắc (top-scoring student)** nếu thỏa mãn **tất cả** các tiêu chí sau:
1. Có điểm trung bình tích lũy (`AVG(GPA)`) trên tất cả các môn đã học **tối thiểu là 2.5**.
2. Đã học và đạt **điểm 'A' ở tất cả các môn bắt buộc** (`mandatory = 'yes'`) thuộc chuyên ngành của họ.
3. Đã học **ít nhất hai môn tự chọn** (`mandatory = 'no'`) thuộc chuyên ngành của họ và đạt **điểm 'A' hoặc 'B'** ở tất cả các môn tự chọn thuộc chuyên ngành mà họ đã học (nghĩa là không bị điểm nào dưới B trong các môn tự chọn của ngành).

Viết một giải pháp SQL để tìm mã sinh viên `student_id` của các sinh viên xuất sắc thỏa mãn các tiêu chí trên.

Trả về bảng kết quả gồm cột `student_id`, sắp xếp theo `student_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `students`:

| student_id | name | major |
| :--- | :--- | :--- |
| 1 | Alice | Computer Science |
| 2 | Bob | Computer Science |

Bảng `courses`:

| course_id | name | credits | major | mandatory |
| :--- | :--- | :--- | :--- | :--- |
| 101 | Algorithms | 3 | Computer Science | yes |
| 102 | Data Structures | 3 | Computer Science | yes |
| 105 | Machine Learning | 3 | Computer Science | no |
| 107 | Operating Systems | 3 | Computer Science | no |

Bảng `enrollments`:

| student_id | course_id | semester | grade | GPA |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 101 | Fall 2023 | A | 4.0 |
| 1 | 102 | Spring 2023 | A | 4.0 |
| 1 | 105 | Spring 2023 | A | 4.0 |
| 1 | 107 | Fall 2023 | B | 3.5 |
| 2 | 101 | Fall 2023 | A | 4.0 |
| 2 | 102 | Spring 2023 | B | 3.0 |

#### Kết quả đầu ra (Output):

| student_id |
| :--- |
| 1 |

#### Giải thích:

- Alice (student_id 1):
  - Điểm GPA trung bình: (4.0 + 4.0 + 4.0 + 3.5) / 4 = 3.875 >= 2.5 (Thỏa mãn tiêu chí 1).
  - Môn bắt buộc của ngành CS là 101 và 102: Đều đạt điểm 'A' (Thỏa mãn tiêu chí 2).
  - Môn tự chọn của ngành CS: Đã học 2 môn (105 đạt 'A', 107 đạt 'B') >= 2 môn và đều đạt A hoặc B (Thỏa mãn tiêu chí 3).
  - Do đó Alice thỏa mãn toàn bộ tiêu chí.
- Bob (student_id 2):
  - Môn bắt buộc 102 chỉ đạt điểm B (không đạt điểm A) -> Không thỏa mãn tiêu chí 2.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT student_id
    FROM enrollments
    GROUP BY student_id
    HAVING AVG(GPA) >= 2.5
)
SELECT s.student_id
FROM T
JOIN students s ON T.student_id = s.student_id
JOIN courses c ON s.major = c.major
LEFT JOIN enrollments e ON s.student_id = e.student_id AND c.course_id = e.course_id
GROUP BY s.student_id
HAVING
    SUM(CASE WHEN c.mandatory = 'yes' AND e.grade = 'A' THEN 1 ELSE 0 END) = SUM(CASE WHEN c.mandatory = 'yes' THEN 1 ELSE 0 END)
    AND SUM(CASE WHEN c.mandatory = 'no' AND e.grade IS NOT NULL THEN 1 ELSE 0 END) = SUM(CASE WHEN c.mandatory = 'no' AND e.grade IN ('A', 'B') THEN 1 ELSE 0 END)
    AND SUM(CASE WHEN c.mandatory = 'no' AND e.grade IS NOT NULL THEN 1 ELSE 0 END) >= 2
ORDER BY s.student_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT [student_id]
    FROM [enrollments]
    GROUP BY [student_id]
    HAVING AVG([GPA]) >= 2.5
)
SELECT s.[student_id]
FROM T
JOIN [students] s ON T.[student_id] = s.[student_id]
JOIN [courses] c ON s.[major] = c.[major]
LEFT JOIN [enrollments] e ON s.[student_id] = e.[student_id] AND c.[course_id] = e.[course_id]
GROUP BY s.[student_id]
HAVING
    SUM(CASE WHEN c.[mandatory] = 'yes' AND e.[grade] = 'A' THEN 1 ELSE 0 END) = SUM(CASE WHEN c.[mandatory] = 'yes' THEN 1 ELSE 0 END)
    AND SUM(CASE WHEN c.[mandatory] = 'no' AND e.[grade] IS NOT NULL THEN 1 ELSE 0 END) = SUM(CASE WHEN c.[mandatory] = 'no' AND e.[grade] IN ('A', 'B') THEN 1 ELSE 0 END)
    AND SUM(CASE WHEN c.[mandatory] = 'no' AND e.[grade] IS NOT NULL THEN 1 ELSE 0 END) >= 2
ORDER BY s.[student_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS students (
    student_id INT,
    name VARCHAR(255),
    major VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS courses (
    course_id INT,
    name VARCHAR(255),
    credits INT,
    major VARCHAR(255),
    mandatory ENUM('yes', 'no')
);

CREATE TABLE IF NOT EXISTS enrollments (
    student_id INT,
    course_id INT,
    semester VARCHAR(255),
    grade VARCHAR(10),
    GPA DECIMAL(3, 2)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'students')
CREATE TABLE [students] (
    [student_id] INT,
    [name] VARCHAR(255),
    [major] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'courses')
CREATE TABLE [courses] (
    [course_id] INT,
    [name] VARCHAR(255),
    [credits] INT,
    [major] VARCHAR(255),
    [mandatory] VARCHAR(10)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'enrollments')
CREATE TABLE [enrollments] (
    [student_id] INT,
    [course_id] INT,
    [semester] VARCHAR(255),
    [grade] VARCHAR(10),
    [GPA] DECIMAL(3, 2)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'Alice', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'Bob', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'Algo', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'DS', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (105, 'ML', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (107, 'OS', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'S23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 105, 'S23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 107, 'F23', 'B', 3.5);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 102, 'S23', 'B', 3.0);
```

```testcase:001-sample:sample:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'Alice', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'Bob', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'Algo', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'DS', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (105, 'ML', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (107, 'OS', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'S23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 105, 'S23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 107, 'F23', 'B', 3.5);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 102, 'S23', 'B', 3.0);
```

```testcase:002-sample:sample:mysql
INSERT INTO students (student_id, name, major) VALUES (3, 'Charlie', 'Math');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'M1', 3, 'Math', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'M2', 3, 'Math', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'M3', 3, 'Math', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (3, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (3, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (3, 3, 'F23', 'B', 3.0);
```

```testcase:002-sample:sample:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (3, 'Charlie', 'Math');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'M1', 3, 'Math', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'M2', 3, 'Math', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'M3', 3, 'Math', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (3, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (3, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (3, 3, 'F23', 'B', 3.0);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'LowGPA', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'B', 1.5);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'B', 1.5);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 999, 'F23', 'F', 0.0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'LowGPA', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'B', 1.5);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'B', 1.5);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 999, 'F23', 'F', 0.0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'NoElective', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'NoElective', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'OneElective', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'OneElective', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'BadElective', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'C', 2.0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'BadElective', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'C', 2.0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'MissingMandatory', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (104, 'C4', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 104, 'F23', 'A', 4.0);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'MissingMandatory', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (104, 'C4', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 104, 'F23', 'A', 4.0);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'MandatoryB', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'A', 4.0);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'MandatoryB', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'A', 4.0);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'Perfect', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'A', 4.0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'Perfect', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'A', 4.0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'GPAExact25', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 2.5);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'B', 2.5);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'B', 2.5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'GPAExact25', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 2.5);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'B', 2.5);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'B', 2.5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'GPA249', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 2.49);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'B', 2.49);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'B', 2.49);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'GPA249', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 2.49);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'B', 2.49);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'B', 2.49);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'ThreeElectives', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (104, 'C4', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 104, 'F23', 'B', 3.0);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'ThreeElectives', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (104, 'C4', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 104, 'F23', 'B', 3.0);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'ThreeElectivesOneC', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (104, 'C4', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 104, 'F23', 'C', 2.0);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'ThreeElectivesOneC', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (104, 'C4', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 104, 'F23', 'C', 2.0);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'Std1', 'M1');
INSERT INTO students (student_id, name, major) VALUES (2, 'Std2', 'M1');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'M1', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'M1', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'M1', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 2, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 3, 'F23', 'B', 3.0);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'Std1', 'M1');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'Std2', 'M1');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'M1', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'M1', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'M1', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 2, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 3, 'F23', 'B', 3.0);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'OutsideCourse', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (201, 'Math1', 3, 'Math', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 103, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 201, 'F23', 'D', 1.0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'OutsideCourse', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (101, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (102, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (103, 'C3', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (201, 'Math1', 3, 'Math', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 101, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 102, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 103, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 201, 'F23', 'D', 1.0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'LowAvgAll', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'A', 4.0);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'LowAvgAll', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'A', 4.0);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (10, 'S10', 'CS');
INSERT INTO students (student_id, name, major) VALUES (20, 'S20', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (10, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (10, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (10, 3, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (20, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (20, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (20, 3, 'F23', 'A', 4.0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (10, 'S10', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (20, 'S20', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (10, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (10, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (10, 3, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (20, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (20, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (20, 3, 'F23', 'A', 4.0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'Bio');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'Bio', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'Bio', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'Bio', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (4, 'C4', 3, 'Bio', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 4, 'F23', 'B', 3.0);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'Bio');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'Bio', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'Bio', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'Bio', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (4, 'C4', 3, 'Bio', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 4, 'F23', 'B', 3.0);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'Bio');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'Bio', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'Bio', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'Bio', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (4, 'C4', 3, 'Bio', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 4, 'F23', 'B', 3.0);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'Bio');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'Bio', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'Bio', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'Bio', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (4, 'C4', 3, 'Bio', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 4, 'F23', 'B', 3.0);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'A', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'A', 3.0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'A', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'A', 3.0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 2.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'A', 2.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'A', 2.0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 2.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'A', 2.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'A', 2.0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'B', 'CS');
INSERT INTO students (student_id, name, major) VALUES (3, 'C', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (1, 3, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 1, 'F23', 'B', 3.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (2, 3, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (3, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (3, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (3, 3, 'F23', 'C', 2.0);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'B', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (3, 'C', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'C1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'C2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'C3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (1, 3, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 1, 'F23', 'B', 3.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (2, 3, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (3, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (3, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (3, 3, 'F23', 'C', 2.0);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (55, 'FiftyFive', 'EE');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'EE1', 3, 'EE', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'EE2', 3, 'EE', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'EE3', 3, 'EE', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (55, 1, 'F23', 'A', 3.8);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (55, 2, 'F23', 'B', 3.2);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (55, 3, 'F23', 'A', 4.0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (55, 'FiftyFive', 'EE');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'EE1', 3, 'EE', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'EE2', 3, 'EE', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'EE3', 3, 'EE', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (55, 1, 'F23', 'A', 3.8);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (55, 2, 'F23', 'B', 3.2);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (55, 3, 'F23', 'A', 4.0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (999, 'TopWinner', 'CS');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (1, 'CS1', 3, 'CS', 'yes');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (2, 'CS2', 3, 'CS', 'no');
INSERT INTO courses (course_id, name, credits, major, mandatory) VALUES (3, 'CS3', 3, 'CS', 'no');
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (999, 1, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (999, 2, 'F23', 'A', 4.0);
INSERT INTO enrollments (student_id, course_id, semester, grade, GPA) VALUES (999, 3, 'F23', 'A', 4.0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (999, 'TopWinner', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (1, 'CS1', 3, 'CS', 'yes');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (2, 'CS2', 3, 'CS', 'no');
INSERT INTO [courses] ([course_id], [name], [credits], [major], [mandatory]) VALUES (3, 'CS3', 3, 'CS', 'no');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (999, 1, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (999, 2, 'F23', 'A', 4.0);
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade], [GPA]) VALUES (999, 3, 'F23', 'A', 4.0);
```
