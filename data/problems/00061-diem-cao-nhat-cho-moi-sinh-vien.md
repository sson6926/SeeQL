---
title: "Điểm cao nhất cho mỗi sinh viên"
slug: "diem-cao-nhat-cho-moi-sinh-vien"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Enrollments`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| course_id | int |
| grade | int |

`(student_id, course_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Cột `grade` không bao giờ chứa giá trị `NULL`. Mỗi dòng ghi nhận điểm số của một sinh viên trong một khóa học cụ thể.

Viết truy vấn SQL để tìm điểm số cao nhất cùng với khóa học tương ứng của từng sinh viên. Trong trường hợp một sinh viên có nhiều khóa học đạt cùng mức điểm cao nhất, hãy chọn khóa học có `course_id` nhỏ nhất.

Trả về bảng kết quả được sắp xếp theo `student_id` theo **thứ tự tăng dần**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Enrollments`:

| student_id | course_id | grade |
| :--- | :--- | :--- |
| 2 | 2 | 95 |
| 2 | 3 | 95 |
| 1 | 1 | 90 |
| 1 | 2 | 99 |
| 3 | 1 | 80 |
| 3 | 2 | 75 |
| 3 | 3 | 82 |

#### Kết quả đầu ra (Output):

| student_id | course_id | grade |
| :--- | :--- | :--- |
| 1 | 2 | 99 |
| 2 | 2 | 95 |
| 3 | 3 | 82 |

#### Giải thích:

- Sinh viên 1 học 2 môn: môn 1 đạt 90 điểm, môn 2 đạt 99 điểm. Điểm cao nhất là môn 2 với 99 điểm.
- Sinh viên 2 học 2 môn: môn 2 và môn 3 đều đạt điểm cao nhất là 95 điểm. Do có sự bằng nhau về điểm số, ta chọn môn học có `course_id` nhỏ hơn, tức là khóa học 2.
- Sinh viên 3 học 3 môn và điểm cao nhất là 82 ở môn 3.
- Kết quả được sắp xếp tăng dần theo `student_id`: 1, 2, 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedEnrollments AS (
    SELECT
        student_id,
        course_id,
        grade,
        ROW_NUMBER() OVER (
            PARTITION BY student_id
            ORDER BY grade DESC, course_id ASC
        ) AS rn
    FROM Enrollments
)
SELECT student_id, course_id, grade
FROM RankedEnrollments
WHERE rn = 1
ORDER BY student_id ASC;
```

```sql:solution:mssql
WITH RankedEnrollments AS (
    SELECT
        [student_id],
        [course_id],
        [grade],
        ROW_NUMBER() OVER (
            PARTITION BY [student_id]
            ORDER BY [grade] DESC, [course_id] ASC
        ) AS rn
    FROM [Enrollments]
)
SELECT [student_id], [course_id], [grade]
FROM RankedEnrollments
WHERE rn = 1
ORDER BY [student_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Enrollments (
    student_id INT,
    course_id INT,
    grade INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Enrollments')
CREATE TABLE [Enrollments] (
    [student_id] INT,
    [course_id] INT,
    [grade] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Enrollments (student_id, course_id, grade) values ('2', '2', '95');
insert into Enrollments (student_id, course_id, grade) values ('2', '3', '95');
insert into Enrollments (student_id, course_id, grade) values ('1', '1', '90');
insert into Enrollments (student_id, course_id, grade) values ('1', '2', '99');
insert into Enrollments (student_id, course_id, grade) values ('3', '1', '80');
insert into Enrollments (student_id, course_id, grade) values ('3', '2', '75');
insert into Enrollments (student_id, course_id, grade) values ('3', '3', '82');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 2, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 3, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 1, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 2, 99);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 1, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 2, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 3, 82);
```

```testcase:002-sample:sample:mysql
insert into Enrollments (student_id, course_id, grade) values ('2', '2', '95');
insert into Enrollments (student_id, course_id, grade) values ('2', '2', '95');
insert into Enrollments (student_id, course_id, grade) values ('2', '3', '95');
insert into Enrollments (student_id, course_id, grade) values ('2', '3', '95');
insert into Enrollments (student_id, course_id, grade) values ('1', '1', '90');
insert into Enrollments (student_id, course_id, grade) values ('1', '1', '90');
insert into Enrollments (student_id, course_id, grade) values ('1', '2', '99');
insert into Enrollments (student_id, course_id, grade) values ('1', '2', '99');
insert into Enrollments (student_id, course_id, grade) values ('3', '1', '80');
insert into Enrollments (student_id, course_id, grade) values ('3', '1', '80');
insert into Enrollments (student_id, course_id, grade) values ('3', '2', '75');
insert into Enrollments (student_id, course_id, grade) values ('3', '2', '75');
insert into Enrollments (student_id, course_id, grade) values ('3', '3', '82');
insert into Enrollments (student_id, course_id, grade) values ('3', '3', '82');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 2, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 2, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 3, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 3, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 1, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 1, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 2, 99);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 2, 99);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 1, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 1, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 2, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 2, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 3, 82);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 3, 82);
```

```testcase:003-hidden:hidden:mysql
insert into Enrollments (student_id, course_id, grade) values ('2', '2', '95');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 2, 95);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 101, 85);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 101, 85);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 116, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 119, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 118, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 102, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 106, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 115, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 117, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 113, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 106, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 102, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 101, 75);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 116, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 119, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 118, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 102, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 106, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 115, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 117, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 113, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 106, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 102, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 101, 75);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 114, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 116, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 115, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 112, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 116, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 112, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 105, 70);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 114, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 116, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 115, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 112, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 116, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 112, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 105, 70);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 102, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 114, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 111, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 103, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 116, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 107, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 106, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 117, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 116, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 118, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 101, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 111, 85);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 102, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 114, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 111, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 103, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 116, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 107, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 106, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 117, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 116, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 118, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 101, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 111, 85);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 110, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 101, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 107, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 113, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 114, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 107, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 113, 70);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 110, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 101, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 107, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 113, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 114, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 107, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 113, 70);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 101, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 108, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 110, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 103, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 114, 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 101, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 108, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 110, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 103, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 114, 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 106, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 113, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 104, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 112, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 107, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 119, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 111, 75);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 106, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 113, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 104, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 112, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 107, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 119, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 111, 75);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 106, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 110, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 113, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 102, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 117, 100);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 106, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 110, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 113, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 102, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 117, 100);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 107, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 119, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 114, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 116, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 106, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 108, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 117, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 112, 95);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 107, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 119, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 114, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 116, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 106, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 108, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 117, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 112, 95);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 112, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 109, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 117, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 102, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 106, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 101, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 116, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 106, 90);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 112, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 109, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 117, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 102, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 106, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 101, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 116, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 106, 90);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 108, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 119, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 111, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 112, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 106, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 104, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 117, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 117, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 109, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 112, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 102, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 112, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 118, 85);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 108, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 119, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 111, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 112, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 106, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 104, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 117, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 117, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 109, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 112, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 102, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 112, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 118, 85);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 104, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 111, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 108, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 106, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 101, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 115, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 111, 80);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 104, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 111, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 108, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 106, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 101, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 115, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 111, 80);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 104, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 118, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 111, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 101, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 109, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 105, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 101, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 108, 95);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 104, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 118, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 111, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 101, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 109, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 105, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 101, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 108, 95);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 110, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 112, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 102, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 105, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 115, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 108, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 110, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 112, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 101, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 109, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 106, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 109, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 101, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 116, 95);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 110, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 112, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 102, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 105, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 115, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 108, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 110, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 112, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 101, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 109, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 106, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 109, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 101, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 116, 95);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 110, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 113, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 112, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 115, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 108, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 117, 80);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 110, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 113, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 112, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 115, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 108, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 117, 80);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 108, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 118, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 117, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 110, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 113, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 118, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 111, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 106, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 103, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 118, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 104, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 111, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 119, 70);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 108, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 118, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 117, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 110, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 113, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 118, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 111, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 106, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 103, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 118, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 104, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 111, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 119, 70);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 103, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 105, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 114, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 104, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 108, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 103, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 101, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 115, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 118, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 104, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 117, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 108, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 111, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 104, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 114, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 112, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 105, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 111, 80);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 103, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 105, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 114, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 104, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 108, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 103, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 101, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 115, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 118, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 104, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 117, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 108, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 111, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 104, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 114, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 112, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 105, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 111, 80);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 104, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 116, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 118, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 114, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 115, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 107, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 104, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 108, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 107, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 105, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 107, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 113, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 104, 95);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 104, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 116, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 118, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 114, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 115, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 107, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 104, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 108, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 107, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 105, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 107, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 113, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 104, 95);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 119, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 101, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 116, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 115, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 103, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 115, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 104, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 106, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 115, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 111, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 103, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 119, 85);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 102, 80);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 119, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 101, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 116, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 115, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 103, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 115, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 104, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 106, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 115, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 111, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 103, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 119, 85);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 102, 80);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 118, 90);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 113, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 111, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 105, 80);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 107, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 119, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 108, 100);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 107, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (4, 111, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 106, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 102, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (5, 109, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (6, 108, 85);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 118, 90);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 113, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 111, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 105, 80);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 107, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 119, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 108, 100);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 107, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (4, 111, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 106, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 102, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (5, 109, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (6, 108, 85);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 113, 95);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (1, 102, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (2, 118, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 108, 70);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 119, 75);
INSERT INTO Enrollments (student_id, course_id, grade) VALUES (3, 104, 95);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 113, 95);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (1, 102, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (2, 118, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 108, 70);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 119, 75);
INSERT INTO [Enrollments] ([student_id], [course_id], [grade]) VALUES (3, 104, 95);
```