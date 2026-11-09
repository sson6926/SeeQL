---
title: "Tìm các sinh viên có điểm số trung bình trong tất cả các kỳ thi"
slug: "tim-cac-sinh-vien-co-diem-so-trung-binh-trong-tat-ca-cac-ky-thi"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Student`

| Column Name | Type |
| :--- | :--- |
| student_id | int |
| student_name | varchar |

`student_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`student_name` là tên của sinh viên.

Bảng: `Exam`

| Column Name | Type |
| :--- | :--- |
| exam_id | int |
| student_id | int |
| score | int |

Tổ hợp `(exam_id, student_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về điểm thi `score` của sinh viên `student_id` trong kỳ thi `exam_id`.

Một "sinh viên điểm số trung bình" (quiet student) được định nghĩa là người đã tham gia **ít nhất một kỳ thi** và **chưa bao giờ** đạt điểm cao nhất hoặc điểm thấp nhất trong bất kỳ kỳ thi nào mà sinh viên đó tham gia.  
Lưu ý: Nếu trong một kỳ thi có nhiều sinh viên cùng đạt điểm cao nhất hoặc cùng đạt điểm thấp nhất thì tất cả những người đó đều bị tính là đạt điểm cao nhất/thấp nhất của kỳ thi đó.

Viết giải pháp SQL để tìm mã sinh viên `student_id` và tên sinh viên `student_name` của các sinh viên thỏa mãn điều kiện trên. Không bao gồm các sinh viên chưa từng tham gia kỳ thi nào.

Trả về bảng kết quả được sắp xếp theo `student_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Student`:

| student_id | student_name |
| :--- | :--- |
| 1 | Daniel |
| 2 | Jade |
| 3 | Stella |
| 4 | Jonathan |
| 5 | Will |

Bảng `Exam`:

| exam_id | student_id | score |
| :--- | :--- | :--- |
| 10 | 1 | 70 |
| 10 | 2 | 80 |
| 10 | 3 | 90 |
| 20 | 1 | 80 |
| 30 | 1 | 70 |
| 30 | 3 | 80 |
| 30 | 4 | 90 |
| 40 | 1 | 60 |
| 40 | 2 | 70 |
| 40 | 4 | 80 |

#### Kết quả đầu ra (Output):

| student_id | student_name |
| :--- | :--- |
| 2 | Jade |

#### Giải thích:

- Daniel (1): Đạt điểm thấp nhất trong kỳ thi 10 và 40 -> Không thỏa mãn.
- Jade (2): Tham gia kỳ thi 10 (80 điểm, cao nhất là 90, thấp nhất là 70) và kỳ thi 40 (70 điểm, cao nhất là 80, thấp nhất là 60). Chưa bao giờ cao nhất hay thấp nhất -> Thỏa mãn!
- Stella (3): Đạt điểm cao nhất trong kỳ thi 10 -> Không thỏa mãn.
- Jonathan (4): Đạt điểm cao nhất trong kỳ thi 30 và 40 -> Không thỏa mãn.
- Will (5): Chưa từng tham gia kỳ thi nào -> Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ranked AS (
    SELECT
        student_id,
        RANK() OVER (PARTITION BY exam_id ORDER BY score ASC) AS rk_min,
        RANK() OVER (PARTITION BY exam_id ORDER BY score DESC) AS rk_max
    FROM Exam
)
SELECT s.student_id, s.student_name
FROM Student s
JOIN (
    SELECT student_id
    FROM Ranked
    GROUP BY student_id
    HAVING SUM(CASE WHEN rk_min = 1 OR rk_max = 1 THEN 1 ELSE 0 END) = 0
) q ON s.student_id = q.student_id
ORDER BY s.student_id ASC;
```

```sql:solution:mssql
WITH Ranked AS (
    SELECT
        [student_id],
        RANK() OVER (PARTITION BY [exam_id] ORDER BY [score] ASC) AS rk_min,
        RANK() OVER (PARTITION BY [exam_id] ORDER BY [score] DESC) AS rk_max
    FROM [Exam]
)
SELECT s.[student_id], s.[student_name]
FROM [Student] s
JOIN (
    SELECT [student_id]
    FROM Ranked
    GROUP BY [student_id]
    HAVING SUM(CASE WHEN rk_min = 1 OR rk_max = 1 THEN 1 ELSE 0 END) = 0
) q ON s.[student_id] = q.[student_id]
ORDER BY s.[student_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Student (
    student_id INT,
    student_name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Exam (
    exam_id INT,
    student_id INT,
    score INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Student')
CREATE TABLE [Student] (
    [student_id] INT,
    [student_name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Exam')
CREATE TABLE [Exam] (
    [exam_id] INT,
    [student_id] INT,
    [score] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Daniel');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Jade');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Stella');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Jonathan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Will');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '1', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '2', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '3', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('20', '1', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '1', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '3', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '4', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '1', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '2', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '4', '80');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Daniel');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Jade');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Stella');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Jonathan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Will');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 1, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 2, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 3, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (20, 1, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 1, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 3, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 4, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 1, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 2, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 4, 80);
```

```testcase:002-sample:sample:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Daniel');

INSERT INTO Student (student_id, student_name) VALUES ('1', 'Daniel');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Jade');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Jade');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Stella');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Stella');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Jonathan');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Jonathan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Will');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Will');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '1', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '1', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '2', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '2', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '3', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('10', '3', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('20', '1', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('20', '1', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '1', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '1', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '3', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '3', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '4', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('30', '4', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '1', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '1', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '2', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '2', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '4', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('40', '4', '80');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Daniel');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Daniel');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Jade');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Jade');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Stella');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Stella');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Jonathan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Jonathan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Will');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Will');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 1, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 1, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 2, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 2, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 3, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (10, 3, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (20, 1, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (20, 1, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 1, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 1, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 3, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 3, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 4, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (30, 4, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 1, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 1, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 2, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 2, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 4, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (40, 4, 80);
```

```testcase:003-sample:sample:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Daniel');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Daniel');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Charlie');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '50');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '75');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '100');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Charlie');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 50);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 75);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '90');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 90);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alice');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Bob');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Charlie');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '80');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alice');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Bob');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Charlie');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 80);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'A');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'B');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'C');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'D');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'E');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '10');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '40');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '100');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'A');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'B');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'C');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'D');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'E');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 10);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 40);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 100);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Idle');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Idle');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Student (student_id, student_name) VALUES ('9', 'Ian');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '9', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '8', '56');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '67');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '8', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '51');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '57');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '63');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '8', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '62');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '7', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '9', '58');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '62');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '9', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '46');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '86');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '6', '59');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '8', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '9', '56');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '5', '71');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (9, 'Ian');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 9, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 8, 56);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 67);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 8, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 51);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 57);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 63);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 8, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 62);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 7, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 9, 58);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 62);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 9, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 46);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 86);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 6, 59);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 8, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 9, 56);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 5, 71);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '49');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '60');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '75');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '81');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '88');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '95');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '5', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '85');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '7', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '5', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '4', '86');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 49);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 60);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 75);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 81);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 88);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 95);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 5, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 85);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 7, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 5, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 4, 86);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '63');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '54');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '96');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 63);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 54);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 96);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '67');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '72');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '58');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '40');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '40');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '50');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '88');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '99');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '42');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '47');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 67);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 72);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 58);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 40);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 40);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 50);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 88);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 99);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 42);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 47);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '69');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '61');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '65');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '43');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '98');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '95');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '56');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '47');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '42');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '59');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '5', '50');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 69);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 61);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 65);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 43);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 98);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 95);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 56);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 47);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 42);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 59);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 5, 50);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '76');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '85');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '77');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '97');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '47');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '97');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 76);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 85);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 77);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 97);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 47);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 97);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '57');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '86');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '98');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '42');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '57');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '98');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '74');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 57);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 86);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 98);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 42);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 57);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 98);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 74);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '72');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '70');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '94');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '77');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '86');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '61');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '46');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '94');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '5', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '41');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '3', '88');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '4', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '1', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '6', '86');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '5', '71');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 72);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 70);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 94);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 77);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 86);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 61);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 46);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 94);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 5, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 41);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 3, 88);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 4, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 1, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 6, 86);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 5, 71);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '72');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '88');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '62');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '51');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '7', '95');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '99');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '72');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '65');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '7', '40');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '69');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '5', '94');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '49');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '4', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '2', '100');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '5', '98');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 72);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 88);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 62);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 51);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 7, 95);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 99);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 72);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 65);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 7, 40);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 69);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 5, 94);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 49);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 4, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 2, 100);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 5, 98);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '86');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '79');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '8', '49');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '61');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '76');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '8', '50');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '95');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '46');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '69');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '62');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '7', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '62');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '7', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '8', '75');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '5', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '85');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '2', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '4', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '7', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '3', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '1', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '6', '57');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '8', '69');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 86);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 79);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 8, 49);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 61);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 76);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 8, 50);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 95);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 46);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 69);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 62);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 7, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 62);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 7, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 8, 75);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 5, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 85);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 2, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 4, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 7, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 3, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 1, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 6, 57);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 8, 69);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '98');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '8', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '57');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '8', '50');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '63');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '46');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '7', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '78');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '76');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '81');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '8', '54');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '1', '97');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '50');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '6', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '3', '71');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '5', '92');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '7', '65');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 98);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 8, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 57);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 8, 50);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 63);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 46);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 7, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 78);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 76);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 81);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 8, 54);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 1, 97);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 50);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 6, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 3, 71);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 5, 92);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 7, 65);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Student (student_id, student_name) VALUES ('9', 'Ian');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '76');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '8', '59');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '51');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '9', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '84');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '59');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '42');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '8', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '9', '42');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '61');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '56');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '43');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (9, 'Ian');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 76);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 8, 59);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 51);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 9, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 84);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 59);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 42);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 8, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 9, 42);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 61);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 56);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 43);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Student (student_id, student_name) VALUES ('9', 'Ian');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '49');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '50');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '98');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '67');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '8', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '7', '65');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '8', '67');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '5', '93');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '2', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '9', '49');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '76');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (9, 'Ian');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 49);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 50);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 98);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 67);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 8, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 7, 65);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 8, 67);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 5, 93);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 2, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 9, 49);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 76);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Student (student_id, student_name) VALUES ('9', 'Ian');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '9', '90');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '8', '61');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '57');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '91');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '97');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '9', '64');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '59');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '8', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '88');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '80');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '4', '45');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '1', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '9', '49');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (9, 'Ian');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 9, 90);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 8, 61);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 57);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 91);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 97);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 9, 64);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 59);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 8, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 88);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 80);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 4, 45);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 1, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 9, 49);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '5', '100');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '4', '77');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '2', '85');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '66');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '67');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '53');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '88');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '56');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '77');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 5, 100);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 4, 77);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 2, 85);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 66);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 67);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 53);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 88);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 56);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 77);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Student (student_id, student_name) VALUES ('1', 'Alex');

INSERT INTO Student (student_id, student_name) VALUES ('2', 'Ben');

INSERT INTO Student (student_id, student_name) VALUES ('3', 'Cara');

INSERT INTO Student (student_id, student_name) VALUES ('4', 'Dan');

INSERT INTO Student (student_id, student_name) VALUES ('5', 'Eve');

INSERT INTO Student (student_id, student_name) VALUES ('6', 'Fay');

INSERT INTO Student (student_id, student_name) VALUES ('7', 'Guy');

INSERT INTO Student (student_id, student_name) VALUES ('8', 'Hal');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '7', '44');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '1', '98');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '8', '74');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '6', '97');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('1', '3', '87');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '3', '72');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '1', '79');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '2', '46');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '7', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '6', '63');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '4', '96');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('2', '5', '83');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '6', '68');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '3', '59');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '7', '82');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('3', '8', '65');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '4', '99');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '6', '55');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '3', '52');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('4', '2', '89');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '2', '42');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '7', '99');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '6', '77');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '4', '92');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '1', '73');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '8', '85');

INSERT INTO Exam (exam_id, student_id, score) VALUES ('5', '5', '44');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Student] ([student_id], [student_name]) VALUES (1, 'Alex');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (2, 'Ben');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (3, 'Cara');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (4, 'Dan');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (5, 'Eve');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (6, 'Fay');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (7, 'Guy');

INSERT INTO [Student] ([student_id], [student_name]) VALUES (8, 'Hal');

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 7, 44);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 1, 98);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 8, 74);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 6, 97);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (1, 3, 87);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 3, 72);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 1, 79);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 2, 46);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 7, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 6, 63);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 4, 96);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (2, 5, 83);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 6, 68);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 3, 59);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 7, 82);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (3, 8, 65);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 4, 99);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 6, 55);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 3, 52);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (4, 2, 89);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 2, 42);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 7, 99);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 6, 77);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 4, 92);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 1, 73);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 8, 85);

INSERT INTO [Exam] ([exam_id], [student_id], [score]) VALUES (5, 5, 44);
```
