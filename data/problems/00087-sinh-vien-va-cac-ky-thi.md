---
title: "Sinh viên và các kỳ thi"
slug: "sinh-vien-va-cac-ky-thi"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Students`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin mã số và tên của từng sinh viên trong trường học.

Bảng: `Subjects`

| Column Name | Type |
| :--- | :--- |
| subject_name | varchar |

`subject_name` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa tên của các môn học được giảng dạy tại trường.

Bảng: `Examinations`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| subject_name | varchar |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng cho biết sinh viên có mã `student_id` đã tham gia kỳ thi môn `subject_name`.

Viết giải pháp SQL để thống kê số lần tham dự kỳ thi (`attended_exams`) của từng sinh viên đối với mỗi môn học.  
Nếu một sinh viên chưa từng tham dự kỳ thi của một môn học nào đó, số lần tham dự kỳ thi môn đó được tính là 0.

Trả về bảng kết quả được sắp xếp theo `student_id` và `subject_name` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Students`:

| student_id | student_name |
| :--- | :--- |
| 1 | Alice |
| 2 | Bob |
| 13 | John |
| 6 | Alex |

Bảng `Subjects`:

| subject_name |
| :--- |
| Math |
| Physics |
| Programming |

Bảng `Examinations`:

| student_id | subject_name |
| :--- | :--- |
| 1 | Math |
| 1 | Physics |
| 1 | Programming |
| 2 | Programming |
| 1 | Physics |
| 1 | Math |
| 13 | Math |
| 13 | Programming |
| 13 | Physics |
| 2 | Math |
| 1 | Math |

#### Kết quả đầu ra (Output):

| student_id | student_name | subject_name | attended_exams |
| :--- | :--- | :--- | :--- |
| 1 | Alice | Math | 3 |
| 1 | Alice | Physics | 2 |
| 1 | Alice | Programming | 1 |
| 2 | Bob | Math | 1 |
| 2 | Bob | Physics | 0 |
| 2 | Bob | Programming | 1 |
| 6 | Alex | Math | 0 |
| 6 | Alex | Physics | 0 |
| 6 | Alex | Programming | 0 |
| 13 | John | Math | 1 |
| 13 | John | Physics | 1 |
| 13 | John | Programming | 1 |

#### Giải thích:

- Sinh viên Alice tham dự kỳ thi Math 3 lần, Physics 2 lần, Programming 1 lần.
- Sinh viên Bob không tham dự kỳ thi Physics nên `attended_exams = 0`.
- Sinh viên Alex không tham dự kỳ thi môn nào nên tất cả các môn đều có `attended_exams = 0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s.student_id,
    s.student_name,
    sub.subject_name,
    COUNT(e.student_id) AS attended_exams
FROM Students s
CROSS JOIN Subjects sub
LEFT JOIN Examinations e
    ON s.student_id = e.student_id
    AND sub.subject_name = e.subject_name
GROUP BY s.student_id, s.student_name, sub.subject_name
ORDER BY s.student_id ASC, sub.subject_name ASC;
```

```sql:solution:mssql
SELECT
    s.[student_id],
    s.[student_name],
    sub.[subject_name],
    COUNT(e.[student_id]) AS attended_exams
FROM [Students] s
CROSS JOIN [Subjects] sub
LEFT JOIN [Examinations] e
    ON s.[student_id] = e.[student_id]
    AND sub.[subject_name] = e.[subject_name]
GROUP BY s.[student_id], s.[student_name], sub.[subject_name]
ORDER BY s.[student_id] ASC, sub.[subject_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Students (
    student_id INT,
    student_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Subjects (
    subject_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Examinations (
    student_id INT,
    subject_name VARCHAR(20)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Students')
CREATE TABLE [Students] (
    [student_id] INT,
    [student_name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Subjects')
CREATE TABLE [Subjects] (
    [subject_name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Examinations')
CREATE TABLE [Examinations] (
    [student_id] INT,
    [subject_name] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Students (student_id, student_name) VALUES ('13', 'John');

INSERT INTO Students (student_id, student_name) VALUES ('6', 'Alex');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Physics');

INSERT INTO Subjects (subject_name) VALUES ('Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (13, 'John');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (6, 'Alex');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');
```

```testcase:002-sample:sample:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Students (student_id, student_name) VALUES ('13', 'John');

INSERT INTO Students (student_id, student_name) VALUES ('13', 'John');

INSERT INTO Students (student_id, student_name) VALUES ('6', 'Alex');

INSERT INTO Students (student_id, student_name) VALUES ('6', 'Alex');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Physics');

INSERT INTO Subjects (subject_name) VALUES ('Physics');

INSERT INTO Subjects (subject_name) VALUES ('Programming');

INSERT INTO Subjects (subject_name) VALUES ('Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Programming');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (13, 'John');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (13, 'John');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (6, 'Alex');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (6, 'Alex');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Programming');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Programming');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');
```

```testcase:003-sample:sample:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Subjects (subject_name) VALUES ('Math');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Physics');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'History');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'History');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'A');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'B');

INSERT INTO Students (student_id, student_name) VALUES ('3', 'C');

INSERT INTO Subjects (subject_name) VALUES ('Art');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Art');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Music');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'A');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'B');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (3, 'C');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Art');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Art');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Music');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('7', 'Student_7');

INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Students (student_id, student_name) VALUES ('4', 'Student_4');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('7', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Music');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (7, 'Student_7');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (4, 'Student_4');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (7, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Music');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('6', 'Student_6');

INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Students (student_id, student_name) VALUES ('3', 'Student_3');

INSERT INTO Students (student_id, student_name) VALUES ('10', 'Student_10');

INSERT INTO Subjects (subject_name) VALUES ('English');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('3', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('6', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('6', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('3', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('3', 'Chemistry');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (6, 'Student_6');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (3, 'Student_3');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (10, 'Student_10');

INSERT INTO [Subjects] ([subject_name]) VALUES ('English');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (3, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (6, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (6, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (3, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (3, 'Chemistry');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('2', 'Student_2');

INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Subjects (subject_name) VALUES ('English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'English');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Student_2');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Subjects] ([subject_name]) VALUES ('English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'English');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Student_1');

INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Students (student_id, student_name) VALUES ('11', 'Student_11');

INSERT INTO Students (student_id, student_name) VALUES ('5', 'Student_5');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('11', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('11', 'Music');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Student_1');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (11, 'Student_11');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (5, 'Student_5');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (11, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (11, 'Music');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('7', 'Student_7');

INSERT INTO Students (student_id, student_name) VALUES ('8', 'Student_8');

INSERT INTO Students (student_id, student_name) VALUES ('14', 'Student_14');

INSERT INTO Students (student_id, student_name) VALUES ('10', 'Student_10');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('14', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('7', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('7', 'Biology');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (7, 'Student_7');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (8, 'Student_8');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (14, 'Student_14');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (10, 'Student_10');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (14, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (7, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (7, 'Biology');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('7', 'Student_7');

INSERT INTO Students (student_id, student_name) VALUES ('12', 'Student_12');

INSERT INTO Students (student_id, student_name) VALUES ('10', 'Student_10');

INSERT INTO Students (student_id, student_name) VALUES ('8', 'Student_8');

INSERT INTO Students (student_id, student_name) VALUES ('9', 'Student_9');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'History');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (7, 'Student_7');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (12, 'Student_12');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (10, 'Student_10');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (8, 'Student_8');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (9, 'Student_9');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'History');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('10', 'Student_10');

INSERT INTO Students (student_id, student_name) VALUES ('13', 'Student_13');

INSERT INTO Students (student_id, student_name) VALUES ('9', 'Student_9');

INSERT INTO Subjects (subject_name) VALUES ('Physics');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('13', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Physics');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (10, 'Student_10');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (13, 'Student_13');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (9, 'Student_9');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (13, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Physics');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Student_1');

INSERT INTO Students (student_id, student_name) VALUES ('15', 'Student_15');

INSERT INTO Students (student_id, student_name) VALUES ('10', 'Student_10');

INSERT INTO Students (student_id, student_name) VALUES ('6', 'Student_6');

INSERT INTO Subjects (subject_name) VALUES ('English');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('15', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('6', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('15', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('15', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('6', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'Math');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Student_1');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (15, 'Student_15');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (10, 'Student_10');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (6, 'Student_6');

INSERT INTO [Subjects] ([subject_name]) VALUES ('English');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (15, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (6, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (15, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (15, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (6, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'Math');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Students (student_id, student_name) VALUES ('4', 'Student_4');

INSERT INTO Students (student_id, student_name) VALUES ('8', 'Student_8');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Physics');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (4, 'Student_4');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (8, 'Student_8');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Physics');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('17', 'Student_17');

INSERT INTO Students (student_id, student_name) VALUES ('1', 'Student_1');

INSERT INTO Students (student_id, student_name) VALUES ('16', 'Student_16');

INSERT INTO Subjects (subject_name) VALUES ('English');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('17', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('17', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'English');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (17, 'Student_17');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Student_1');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (16, 'Student_16');

INSERT INTO [Subjects] ([subject_name]) VALUES ('English');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (17, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (17, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'English');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('5', 'Student_5');

INSERT INTO Students (student_id, student_name) VALUES ('6', 'Student_6');

INSERT INTO Students (student_id, student_name) VALUES ('7', 'Student_7');

INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Physics');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('7', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Physics');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Physics');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (5, 'Student_5');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (6, 'Student_6');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (7, 'Student_7');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Physics');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (7, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Physics');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Physics');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('9', 'Student_9');

INSERT INTO Students (student_id, student_name) VALUES ('16', 'Student_16');

INSERT INTO Students (student_id, student_name) VALUES ('2', 'Student_2');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Subjects (subject_name) VALUES ('English');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('16', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('2', 'Music');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (9, 'Student_9');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (16, 'Student_16');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (2, 'Student_2');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Subjects] ([subject_name]) VALUES ('English');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (16, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (2, 'Music');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('17', 'Student_17');

INSERT INTO Students (student_id, student_name) VALUES ('19', 'Student_19');

INSERT INTO Students (student_id, student_name) VALUES ('7', 'Student_7');

INSERT INTO Students (student_id, student_name) VALUES ('12', 'Student_12');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('12', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('19', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('19', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('17', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('17', 'Math');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (17, 'Student_17');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (19, 'Student_19');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (7, 'Student_7');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (12, 'Student_12');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (12, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (19, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (19, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (17, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (17, 'Math');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('1', 'Student_1');

INSERT INTO Students (student_id, student_name) VALUES ('4', 'Student_4');

INSERT INTO Students (student_id, student_name) VALUES ('19', 'Student_19');

INSERT INTO Students (student_id, student_name) VALUES ('10', 'Student_10');

INSERT INTO Subjects (subject_name) VALUES ('English');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('1', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('19', 'English');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('10', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('19', 'English');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (1, 'Student_1');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (4, 'Student_4');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (19, 'Student_19');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (10, 'Student_10');

INSERT INTO [Subjects] ([subject_name]) VALUES ('English');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (1, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (19, 'English');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (10, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (19, 'English');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('17', 'Student_17');

INSERT INTO Students (student_id, student_name) VALUES ('8', 'Student_8');

INSERT INTO Students (student_id, student_name) VALUES ('9', 'Student_9');

INSERT INTO Subjects (subject_name) VALUES ('Math');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Subjects (subject_name) VALUES ('Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('17', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Math');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Biology');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('9', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('8', 'Chemistry');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (17, 'Student_17');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (8, 'Student_8');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (9, 'Student_9');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Math');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (17, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Math');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Biology');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (9, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (8, 'Chemistry');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Students (student_id, student_name) VALUES ('5', 'Student_5');

INSERT INTO Students (student_id, student_name) VALUES ('18', 'Student_18');

INSERT INTO Students (student_id, student_name) VALUES ('4', 'Student_4');

INSERT INTO Subjects (subject_name) VALUES ('Chemistry');

INSERT INTO Subjects (subject_name) VALUES ('Music');

INSERT INTO Subjects (subject_name) VALUES ('History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('5', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('5', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('4', 'History');

INSERT INTO Examinations (student_id, subject_name) VALUES ('5', 'Chemistry');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Music');

INSERT INTO Examinations (student_id, subject_name) VALUES ('18', 'Chemistry');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Students] ([student_id], [student_name]) VALUES (5, 'Student_5');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (18, 'Student_18');

INSERT INTO [Students] ([student_id], [student_name]) VALUES (4, 'Student_4');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Chemistry');

INSERT INTO [Subjects] ([subject_name]) VALUES ('Music');

INSERT INTO [Subjects] ([subject_name]) VALUES ('History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (5, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (5, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (4, 'History');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (5, 'Chemistry');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Music');

INSERT INTO [Examinations] ([student_id], [subject_name]) VALUES (18, 'Chemistry');
```
