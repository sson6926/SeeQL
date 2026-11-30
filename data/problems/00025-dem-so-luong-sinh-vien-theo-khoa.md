---
title: "Đếm số lượng sinh viên theo khoa"
slug: "dem-so-luong-sinh-vien-theo-khoa"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Student`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |
| gender | varchar |
| dept_id | int |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`dept_id` là khóa ngoại tham chiếu đến cột `dept_id` của bảng `Department`.  
Mỗi dòng trong bảng này chứa mã sinh viên, họ tên sinh viên, giới tính và mã khoa mà sinh viên đó theo học.

Bảng: `Department`

| Column Name | Type |
| :--- | :--- |
| dept_id | int |
| dept_name | varchar |

`dept_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa mã khoa và tên của khoa đó.

Viết truy vấn SQL để báo cáo tên khoa (`dept_name`) và số lượng sinh viên (`student_number`) theo học ở từng khoa trong bảng `Department` (kể cả những khoa không có sinh viên nào, hiển thị `0`).

Sắp xếp kết quả theo `student_number` **giảm dần**. Nếu có các khoa có cùng số lượng sinh viên, sắp xếp theo `dept_name` theo thứ tự bảng chữ cái **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Student`:

| student_id | student_name | gender | dept_id |
| :--- | :--- | :--- | :--- |
| 1 | Jack | M | 1 |
| 2 | Jane | F | 1 |
| 3 | Mark | M | 2 |

Bảng `Department`:

| dept_id | dept_name |
| :--- | :--- |
| 1 | Engineering |
| 2 | Science |
| 3 | Law |

#### Kết quả đầu ra (Output):

| dept_name | student_number |
| :--- | :--- |
| Engineering | 2 |
| Science | 1 |
| Law | 0 |

#### Giải thích:

- Khoa Engineering có 2 sinh viên (Jack và Jane).
- Khoa Science có 1 sinh viên (Mark).
- Khoa Law không có sinh viên nào, trả về 0.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT d.dept_name, COUNT(s.student_id) AS student_number
FROM Department d
LEFT JOIN Student s ON d.dept_id = s.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY student_number DESC, d.dept_name ASC;
```

```sql:solution:mssql
SELECT d.[dept_name], COUNT(s.[student_id]) AS [student_number]
FROM [Department] d
LEFT JOIN [Student] s ON d.[dept_id] = s.[dept_id]
GROUP BY d.[dept_id], d.[dept_name]
ORDER BY [student_number] DESC, d.[dept_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Student (
    student_id INT,
    student_name VARCHAR(45),
    gender VARCHAR(6),
    dept_id INT
);

CREATE TABLE IF NOT EXISTS Department (
    dept_id INT,
    dept_name VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Student')
CREATE TABLE [Student] (
    [student_id] INT,
    [student_name] VARCHAR(45),
    [gender] VARCHAR(6),
    [dept_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Department')
CREATE TABLE [Department] (
    [dept_id] INT,
    [dept_name] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Jack', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Jane', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Mark', 'M', 2);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Engineering');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Science');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Law');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Jack', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Jane', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Mark', 'M', 2);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Law');
```

```testcase:002-sample:sample:mysql
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Arts');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Music');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Arts');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Music');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (13, 'Student_13', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (14, 'Student_14', 'M', 6);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (13, 'Student_13', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (14, 'Student_14', 'M', 6);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
INSERT INTO Department (dept_id, dept_name) VALUES (7, 'Philosophy');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (7, 'Philosophy');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (12, 'Student_12', 'M', 7);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (13, 'Student_13', 'F', 7);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
INSERT INTO Department (dept_id, dept_name) VALUES (7, 'Philosophy');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (12, 'Student_12', 'M', 7);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (13, 'Student_13', 'F', 7);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (7, 'Philosophy');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (13, 'Student_13', 'F', 7);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (14, 'Student_14', 'M', 7);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (15, 'Student_15', 'F', 7);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (16, 'Student_16', 'M', 7);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
INSERT INTO Department (dept_id, dept_name) VALUES (7, 'Philosophy');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (13, 'Student_13', 'F', 7);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (14, 'Student_14', 'M', 7);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (15, 'Student_15', 'F', 7);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (16, 'Student_16', 'M', 7);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (7, 'Philosophy');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 3);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (13, 'Student_13', 'F', 6);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (14, 'Student_14', 'M', 7);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
INSERT INTO Department (dept_id, dept_name) VALUES (4, 'Economics');
INSERT INTO Department (dept_id, dept_name) VALUES (5, 'History');
INSERT INTO Department (dept_id, dept_name) VALUES (6, 'Mathematics');
INSERT INTO Department (dept_id, dept_name) VALUES (7, 'Philosophy');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (8, 'Student_8', 'M', 3);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (9, 'Student_9', 'F', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (10, 'Student_10', 'M', 4);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (11, 'Student_11', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (12, 'Student_12', 'M', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (13, 'Student_13', 'F', 6);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (14, 'Student_14', 'M', 7);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (4, 'Economics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (5, 'History');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (6, 'Mathematics');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (7, 'Philosophy');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO Student (student_id, student_name, gender, dept_id) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (1, 'Student_1', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (2, 'Student_2', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (3, 'Student_3', 'F', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (4, 'Student_4', 'M', 1);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (5, 'Student_5', 'F', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (6, 'Student_6', 'M', 2);
INSERT INTO [Student] ([student_id], [student_name], [gender], [dept_id]) VALUES (7, 'Student_7', 'F', 2);
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Department (dept_id, dept_name) VALUES (1, 'Biology');
INSERT INTO Department (dept_id, dept_name) VALUES (2, 'Chemistry');
INSERT INTO Department (dept_id, dept_name) VALUES (3, 'Computer Science');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (1, 'Biology');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (2, 'Chemistry');
INSERT INTO [Department] ([dept_id], [dept_name]) VALUES (3, 'Computer Science');
```
