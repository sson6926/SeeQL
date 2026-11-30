---
title: "Nhân viên dự án III"
slug: "nhan-vien-du-an-iii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "SUBQUERY"]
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

Viết giải pháp SQL để báo cáo những nhân viên có số năm kinh nghiệm **nhiều nhất** trong từng dự án. Trong trường hợp có nhiều nhân viên cùng có số năm kinh nghiệm cao nhất bằng nhau trong một dự án, hãy báo cáo tất cả những nhân viên đó.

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
| 3 | John | 3 |
| 4 | Doe | 2 |

#### Kết quả đầu ra (Output):

| project_id | employee_id |
| :--- | :--- |
| 1 | 1 |
| 1 | 3 |
| 2 | 1 |

#### Giải thích:

- Trong dự án 1: Cả Khaled (id 1) và John (id 3) đều có số năm kinh nghiệm là 3 năm, cao nhất dự án, nên cả hai đều được báo cáo.
- Trong dự án 2: Khaled (id 1) có 3 năm kinh nghiệm, nhiều hơn Doe (id 4) có 2 năm kinh nghiệm, do đó nhân viên 1 được báo cáo.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedEmployees AS (
    SELECT p.project_id, p.employee_id,
           RANK() OVER (PARTITION BY p.project_id ORDER BY e.experience_years DESC) AS rk
    FROM Project p
    JOIN Employee e ON p.employee_id = e.employee_id
)
SELECT project_id, employee_id
FROM RankedEmployees
WHERE rk = 1;
```

```sql:solution:mssql
WITH RankedEmployees AS (
    SELECT p.[project_id], p.[employee_id],
           RANK() OVER (PARTITION BY p.[project_id] ORDER BY e.[experience_years] DESC) AS rk
    FROM [Project] p
    JOIN [Employee] e ON p.[employee_id] = e.[employee_id]
)
SELECT [project_id], [employee_id]
FROM RankedEmployees
WHERE rk = 1;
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
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'John', 3);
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
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'John', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Doe', 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 20);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'A', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (20, 'B', 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 20);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'A', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (20, 'B', 2);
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
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'A', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'B', 4);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'A', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'B', 4);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Ann', 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Ann', 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Ann', 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Ann', 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 8);
INSERT INTO Project (project_id, employee_id) VALUES (4, 7);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 8);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Ann', 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 8);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Ann', 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 4);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 4);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Ann', 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (2, 10);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Ann', 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 10);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 5);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 2);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 5);
INSERT INTO Project (project_id, employee_id) VALUES (4, 9);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 5);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 2);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (employee_id, name, experience_years) VALUES (1, 'Bob', 1);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (2, 'Dan', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (3, 'Eve', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (4, 'Guy', 9);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (5, 'Ian', 10);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (6, 'Jan', 6);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (7, 'Ken', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (8, 'Leo', 3);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (9, 'Mia', 7);
INSERT INTO Employee (employee_id, name, experience_years) VALUES (10, 'Ann', 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (1, 'Bob', 1);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (2, 'Dan', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (3, 'Eve', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (4, 'Guy', 9);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (5, 'Ian', 10);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (6, 'Jan', 6);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (7, 'Ken', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (8, 'Leo', 3);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (9, 'Mia', 7);
INSERT INTO [Employee] ([employee_id], [name], [experience_years]) VALUES (10, 'Ann', 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
```
