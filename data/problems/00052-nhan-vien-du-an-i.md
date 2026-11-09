---
title: "Nhân viên dự án I"
slug: "nhan-vien-du-an-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Project`

| Column Name | Type |
| :--- | :--- |
| project_id | int |
| employee_id | int |

`(project_id, employee_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
`employee_id` là khóa ngoại tham chiếu đến bảng `Employee`.  
Mỗi dòng trong bảng này ghi nhận rằng nhân viên có mã `employee_id` đang tham gia vào dự án có mã `project_id`.

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |
| experience_years | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã nhân viên, tên nhân viên (`name`) và số năm kinh nghiệm làm việc (`experience_years`).

Viết giải pháp SQL để báo cáo số năm kinh nghiệm trung bình (`average_years`) của tất cả các nhân viên trong từng dự án, được làm tròn đến **2 chữ số thập phân**.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Project`:

| project_id | employee_id |
| :--- | :--- |
| 1 | 1 |
| 1 | 2 |
| 1 | 3 |
| 2 | 1 |
| 2 | 4 |

Bảng `Employee`:

| employee_id | name | experience_years |
| :--- | :--- | :--- |
| 1 | Khaled | 3 |
| 2 | Ali | 2 |
| 3 | John | 1 |
| 4 | Doe | 2 |

#### Kết quả đầu ra (Output):

| project_id | average_years |
| :--- | :--- |
| 1 | 2.00 |
| 2 | 2.50 |

#### Giải thích:

- Dự án 1 có 3 nhân viên với số năm kinh nghiệm lần lượt là 3, 2, 1. Trung bình: `(3 + 2 + 1) / 3 = 2.00` năm.
- Dự án 2 có 2 nhân viên với số năm kinh nghiệm là 3 và 2. Trung bình: `(3 + 2) / 2 = 2.50` năm.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT p.project_id, ROUND(AVG(e.experience_years), 2) AS average_years
FROM Project p
JOIN Employee e ON p.employee_id = e.employee_id
GROUP BY p.project_id;
```

```sql:solution:mssql
SELECT p.[project_id], ROUND(AVG(CAST(e.[experience_years] AS FLOAT)), 2) AS average_years
FROM [Project] p
JOIN [Employee] e ON p.[employee_id] = e.[employee_id]
GROUP BY p.[project_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Project (
    project_id INT,
    employee_id INT
);

CREATE TABLE IF NOT EXISTS Employee (
    employee_id INT,
    name VARCHAR(10),
    experience_years INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Project')
CREATE TABLE [Project] (
    [project_id] INT,
    [employee_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [employee_id] INT,
    [name] VARCHAR(10),
    [experience_years] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Khaled', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Ali', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'John', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Doe', 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Khaled', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Ali', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'John', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Doe', 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Project (project_id, employee_id) VALUES (10, 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Sam', 5);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (10, 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Sam', 5);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'A', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'B', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'C', 2);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'A', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'B', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'C', 2);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 11);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 13);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 11);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 13);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 12);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 12);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 11);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 12);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 12);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 12);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 12);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Dan', 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 10);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Dan', 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 10);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 10);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 12);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 14);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 12);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 14);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 12);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Dan', 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (2, 10);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 12);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Dan', 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 10);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 13);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 13);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 12);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (5, 8);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 12);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 8);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 0);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (5, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 0);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 15);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 15);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 11);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 11);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 12);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 15);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 12);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 15);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 11);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 11);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 11);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 11);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Guy', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Dan', 10);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Guy', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Dan', 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 13);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 13);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 13);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 11);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 13);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 11);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Leo', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Mia', 14);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Zoe', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Ben', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Roy', 15);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Tim', 0);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Jay', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Eva', 11);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Leo', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Mia', 14);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Zoe', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Ben', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Roy', 15);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Tim', 0);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Jay', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Eva', 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
```
