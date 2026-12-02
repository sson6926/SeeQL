---
title: "Tìm sinh viên đạt điểm xuất sắc"
slug: "tim-sinh-vien-dat-diem-xuat-sac"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "HAVING"]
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

`course_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã môn học `course_id`, tên môn học `name`, số tín chỉ `credits` và chuyên ngành yêu cầu môn học đó `major`.

Bảng: `enrollments`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| course_id | int |
| semester | varchar |
| grade | varchar |

`(student_id, course_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về điểm số `grade` mà sinh viên `student_id` đạt được trong môn học `course_id` tại học kỳ `semester`.

Viết một giải pháp SQL để tìm mã sinh viên `student_id` của những sinh viên đã học **tất cả các môn học thuộc chuyên ngành của họ** và đạt **điểm 'A' ở tất cả các môn đó**.

Trả về bảng kết quả gồm cột `student_id`, sắp xếp theo `student_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `students`:

| student_id | name | major |
| :--- | :--- | :--- |
| 1 | Alice | Computer Science |
| 2 | Bob | Computer Science |
| 3 | Charlie | Mathematics |
| 4 | David | Mathematics |

Bảng `courses`:

| course_id | name | credits | major |
| :--- | :--- | :--- | :--- |
| 101 | Algorithms | 3 | Computer Science |
| 102 | Data Structures | 3 | Computer Science |
| 103 | Calculus | 4 | Mathematics |
| 104 | Linear Algebra | 4 | Mathematics |

Bảng `enrollments`:

| student_id | course_id | semester | grade |
| :--- | :--- | :--- | :--- |
| 1 | 101 | Fall 2023 | A |
| 1 | 102 | Spring 2023 | A |
| 2 | 101 | Fall 2023 | A |
| 2 | 102 | Spring 2023 | B |
| 3 | 103 | Fall 2023 | A |
| 3 | 104 | Spring 2023 | A |
| 4 | 103 | Fall 2023 | B |
| 4 | 104 | Spring 2023 | B |

#### Kết quả đầu ra (Output):

| student_id |
| :--- |
| 1 |
| 3 |

#### Giải thích:

- Alice (student_id 1): Chuyên ngành Computer Science (có 2 môn 101, 102), đều đạt điểm A -> Thỏa mãn.
- Bob (student_id 2): Đạt A môn 101 nhưng đạt B môn 102 -> Không thỏa mãn.
- Charlie (student_id 3): Chuyên ngành Mathematics (có 2 môn 103, 104), đều đạt điểm A -> Thỏa mãn.
- David (student_id 4): Cả 2 môn đều đạt B -> Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT s.student_id
FROM students s
JOIN courses c ON s.major = c.major
LEFT JOIN enrollments e ON s.student_id = e.student_id AND c.course_id = e.course_id
GROUP BY s.student_id
HAVING SUM(CASE WHEN e.grade = 'A' THEN 1 ELSE 0 END) = COUNT(c.course_id)
ORDER BY s.student_id ASC;
```

```sql:solution:mssql
SELECT s.[student_id]
FROM [students] s
JOIN [courses] c ON s.[major] = c.[major]
LEFT JOIN [enrollments] e ON s.[student_id] = e.[student_id] AND c.[course_id] = e.[course_id]
GROUP BY s.[student_id]
HAVING SUM(CASE WHEN e.[grade] = 'A' THEN 1 ELSE 0 END) = COUNT(c.[course_id])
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
    major VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS enrollments (
    student_id INT,
    course_id INT,
    semester VARCHAR(255),
    grade VARCHAR(10)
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
    [major] VARCHAR(255)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'enrollments')
CREATE TABLE [enrollments] (
    [student_id] INT,
    [course_id] INT,
    [semester] VARCHAR(255),
    [grade] VARCHAR(10)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'Alice', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'Bob', 'CS');
INSERT INTO students (student_id, name, major) VALUES (3, 'Charlie', 'Math');
INSERT INTO students (student_id, name, major) VALUES (4, 'David', 'Math');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (102, 'DS', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (103, 'Calc', 4, 'Math');
INSERT INTO courses (course_id, name, credits, major) VALUES (104, 'LinAlg', 4, 'Math');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 102, 'S23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 101, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 102, 'S23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (3, 103, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (3, 104, 'S23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (4, 103, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (4, 104, 'S23', 'B');
```

```testcase:001-sample:sample:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'Alice', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'Bob', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (3, 'Charlie', 'Math');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (4, 'David', 'Math');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (102, 'DS', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (103, 'Calc', 4, 'Math');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (104, 'LinAlg', 4, 'Math');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 102, 'S23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 101, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 102, 'S23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (3, 103, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (3, 104, 'S23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (4, 103, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (4, 104, 'S23', 'B');
```

```testcase:002-sample:sample:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'Solo', 'Physics');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'Quantum', 4, 'Physics');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'A');
```

```testcase:002-sample:sample:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'Solo', 'Physics');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'Quantum', 4, 'Physics');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'A');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'NoCoursesMajor', 'Art');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'NoCoursesMajor', 'Art');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'John', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'John', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'John', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (102, 'DS', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'A');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'John', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (102, 'DS', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'A');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'John', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'B');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'John', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'B');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'John', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'C');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'John', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'C');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'John', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (102, 'DS', 3, 'Math');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 102, 'F23', 'C');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'John', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (102, 'DS', 3, 'Math');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 102, 'F23', 'C');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'John', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'Jane', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 101, 'F23', 'A');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'John', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'Jane', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'Algo', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 101, 'F23', 'A');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'Std1', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'Std2', 'CS');
INSERT INTO students (student_id, name, major) VALUES (3, 'Std3', 'CS');
INSERT INTO students (student_id, name, major) VALUES (4, 'Std4', 'CS');
INSERT INTO students (student_id, name, major) VALUES (5, 'Std5', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (101, 'C1', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (102, 'C2', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (103, 'C3', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 101, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 102, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 103, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 101, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 102, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 103, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (3, 101, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (3, 102, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (3, 103, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (4, 101, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (4, 102, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (4, 103, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (5, 101, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (5, 102, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (5, 103, 'F23', 'B');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'Std1', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'Std2', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (3, 'Std3', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (4, 'Std4', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (5, 'Std5', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (101, 'C1', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (102, 'C2', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (103, 'C3', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 101, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 102, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 103, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 101, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 102, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 103, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (3, 101, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (3, 102, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (3, 103, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (4, 101, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (4, 102, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (4, 103, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (5, 101, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (5, 102, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (5, 103, 'F23', 'B');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'M1');
INSERT INTO students (student_id, name, major) VALUES (2, 'B', 'M2');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'C10', 3, 'M1');
INSERT INTO courses (course_id, name, credits, major) VALUES (20, 'C20', 3, 'M2');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 20, 'F23', 'B');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'M1');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'B', 'M2');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'C10', 3, 'M1');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (20, 'C20', 3, 'M2');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 20, 'F23', 'B');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (1, 'C1', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (2, 'C2', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (3, 'C3', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 1, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 2, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 3, 'F23', 'A');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (1, 'C1', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (2, 'C2', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (3, 'C3', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 1, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 2, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 3, 'F23', 'A');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (1, 'C1', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (2, 'C2', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (3, 'C3', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 1, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 2, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 3, 'F23', 'B');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (1, 'C1', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (2, 'C2', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (3, 'C3', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 1, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 2, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 3, 'F23', 'B');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (1, 'C1', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 1, 'F23', 'A+');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (1, 'C1', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 1, 'F23', 'A+');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'User1', 'M1');
INSERT INTO students (student_id, name, major) VALUES (2, 'User2', 'M2');
INSERT INTO students (student_id, name, major) VALUES (3, 'User3', 'M3');
INSERT INTO students (student_id, name, major) VALUES (4, 'User4', 'M4');
INSERT INTO students (student_id, name, major) VALUES (5, 'User5', 'M5');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'Course1', 3, 'M1');
INSERT INTO courses (course_id, name, credits, major) VALUES (20, 'Course2', 3, 'M2');
INSERT INTO courses (course_id, name, credits, major) VALUES (30, 'Course3', 3, 'M3');
INSERT INTO courses (course_id, name, credits, major) VALUES (40, 'Course4', 3, 'M4');
INSERT INTO courses (course_id, name, credits, major) VALUES (50, 'Course5', 3, 'M5');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 20, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (3, 30, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (4, 40, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (5, 50, 'F23', 'A');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'User1', 'M1');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'User2', 'M2');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (3, 'User3', 'M3');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (4, 'User4', 'M4');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (5, 'User5', 'M5');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'Course1', 3, 'M1');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (20, 'Course2', 3, 'M2');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (30, 'Course3', 3, 'M3');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (40, 'Course4', 3, 'M4');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (50, 'Course5', 3, 'M5');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 20, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (3, 30, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (4, 40, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (5, 50, 'F23', 'A');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'B', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'C10', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'A');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'B', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'C10', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'A');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'C10', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'F');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'C10', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'F');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'C10', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (20, 'C20', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 20, 'S24', 'A');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'C10', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (20, 'C20', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 20, 'S24', 'A');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (10, 'X', 'Bio');
INSERT INTO students (student_id, name, major) VALUES (20, 'Y', 'Bio');
INSERT INTO courses (course_id, name, credits, major) VALUES (1, 'Cell', 3, 'Bio');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (10, 1, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (20, 1, 'F23', 'A');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (10, 'X', 'Bio');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (20, 'Y', 'Bio');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (1, 'Cell', 3, 'Bio');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (10, 1, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (20, 1, 'F23', 'A');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (1, 'C1', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (2, 'C2', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (3, 'C3', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (4, 'C4', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 1, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 2, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 3, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 4, 'F23', 'A');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (1, 'C1', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (2, 'C2', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (3, 'C3', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (4, 'C4', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 1, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 2, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 3, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 4, 'F23', 'A');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (1, 'C1', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (2, 'C2', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (3, 'C3', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (4, 'C4', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 1, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 2, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 3, 'F23', 'A');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 4, 'F23', 'C');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (1, 'C1', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (2, 'C2', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (3, 'C3', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (4, 'C4', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 1, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 2, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 3, 'F23', 'A');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 4, 'F23', 'C');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (1, 'A', 'CS');
INSERT INTO students (student_id, name, major) VALUES (2, 'B', 'Math');
INSERT INTO courses (course_id, name, credits, major) VALUES (10, 'C10', 3, 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (20, 'C20', 3, 'Math');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (1, 10, 'F23', 'B');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (2, 20, 'F23', 'A');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (1, 'A', 'CS');
INSERT INTO [students] ([student_id], [name], [major]) VALUES (2, 'B', 'Math');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (10, 'C10', 3, 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (20, 'C20', 3, 'Math');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (1, 10, 'F23', 'B');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (2, 20, 'F23', 'A');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (100, 'Winner', 'Eng');
INSERT INTO courses (course_id, name, credits, major) VALUES (50, 'Eng101', 3, 'Eng');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (100, 50, 'F23', 'A');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (100, 'Winner', 'Eng');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (50, 'Eng101', 3, 'Eng');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (100, 50, 'F23', 'A');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO students (student_id, name, major) VALUES (999, 'Last', 'CS');
INSERT INTO courses (course_id, name, credits, major) VALUES (99, 'Final', 3, 'CS');
INSERT INTO enrollments (student_id, course_id, semester, grade) VALUES (999, 99, 'F23', 'A');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [students] ([student_id], [name], [major]) VALUES (999, 'Last', 'CS');
INSERT INTO [courses] ([course_id], [name], [credits], [major]) VALUES (99, 'Final', 3, 'CS');
INSERT INTO [enrollments] ([student_id], [course_id], [semester], [grade]) VALUES (999, 99, 'F23', 'A');
```
