---
title: "Nhân viên dự án II"
slug: "nhan-vien-du-an-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "SUBQUERY"]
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

Viết giải pháp SQL để tìm tất cả các dự án có **nhiều nhân viên nhất**. Trong trường hợp có nhiều dự án cùng có số lượng nhân viên bằng nhau và đạt mức nhiều nhất, hãy báo cáo tất cả các dự án đó.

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

| project_id |
| :--- |
| 1 |

#### Giải thích:

- Dự án 1 có 3 nhân viên tham gia.
- Dự án 2 có 2 nhân viên tham gia.  
Do đó, dự án 1 là dự án có nhiều nhân viên tham gia nhất.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT project_id
FROM Project
GROUP BY project_id
HAVING COUNT(employee_id) >= ALL (
    SELECT COUNT(employee_id)
    FROM Project
    GROUP BY project_id
);
```

```sql:solution:mssql
SELECT [project_id]
FROM [Project]
GROUP BY [project_id]
HAVING COUNT([employee_id]) >= ALL (
    SELECT COUNT([employee_id])
    FROM [Project]
    GROUP BY [project_id]
);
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
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (10, 1);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (10, 1);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 7);
INSERT INTO Project (project_id, employee_id) VALUES (6, 5);
INSERT INTO Project (project_id, employee_id) VALUES (6, 6);
INSERT INTO Project (project_id, employee_id) VALUES (6, 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (4, 8);
INSERT INTO Project (project_id, employee_id) VALUES (5, 8);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 5);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 10);
INSERT INTO Project (project_id, employee_id) VALUES (6, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 5);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 5);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 5);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 10);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 10);
INSERT INTO Project (project_id, employee_id) VALUES (4, 10);
INSERT INTO Project (project_id, employee_id) VALUES (4, 8);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 5);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 11);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 11);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 5);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 7);
INSERT INTO Project (project_id, employee_id) VALUES (5, 5);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 11);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 10);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 11);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 9);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 12);
INSERT INTO Project (project_id, employee_id) VALUES (4, 9);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 7);
INSERT INTO Project (project_id, employee_id) VALUES (4, 5);
INSERT INTO Project (project_id, employee_id) VALUES (4, 12);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 9);
INSERT INTO Project (project_id, employee_id) VALUES (5, 7);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 12);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 12);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 7);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 4);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 10);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 5);
INSERT INTO Project (project_id, employee_id) VALUES (5, 7);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 1);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 5);
INSERT INTO Project (project_id, employee_id) VALUES (5, 4);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 4);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 10);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 10);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (4, 3);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 8);
INSERT INTO Project (project_id, employee_id) VALUES (5, 10);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 10);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 9);
INSERT INTO Project (project_id, employee_id) VALUES (4, 7);
INSERT INTO Project (project_id, employee_id) VALUES (5, 3);
INSERT INTO Project (project_id, employee_id) VALUES (5, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 1);
INSERT INTO Project (project_id, employee_id) VALUES (5, 2);
INSERT INTO Project (project_id, employee_id) VALUES (5, 9);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 9);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 8);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 9);
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 9);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 9);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (1, 11);
INSERT INTO Project (project_id, employee_id) VALUES (1, 7);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 10);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 3);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 8);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 10);
INSERT INTO Project (project_id, employee_id) VALUES (4, 10);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 11);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 4);
INSERT INTO Project (project_id, employee_id) VALUES (3, 1);
INSERT INTO Project (project_id, employee_id) VALUES (3, 5);
INSERT INTO Project (project_id, employee_id) VALUES (3, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 1);
INSERT INTO Project (project_id, employee_id) VALUES (1, 4);
INSERT INTO Project (project_id, employee_id) VALUES (1, 5);
INSERT INTO Project (project_id, employee_id) VALUES (1, 2);
INSERT INTO Project (project_id, employee_id) VALUES (1, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 1);
INSERT INTO Project (project_id, employee_id) VALUES (2, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 4);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 2);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 4);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id) VALUES (1, 10);
INSERT INTO Project (project_id, employee_id) VALUES (1, 3);
INSERT INTO Project (project_id, employee_id) VALUES (2, 6);
INSERT INTO Project (project_id, employee_id) VALUES (2, 5);
INSERT INTO Project (project_id, employee_id) VALUES (2, 8);
INSERT INTO Project (project_id, employee_id) VALUES (2, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 12);
INSERT INTO Project (project_id, employee_id) VALUES (3, 7);
INSERT INTO Project (project_id, employee_id) VALUES (3, 6);
INSERT INTO Project (project_id, employee_id) VALUES (4, 10);
INSERT INTO Project (project_id, employee_id) VALUES (4, 2);
INSERT INTO Project (project_id, employee_id) VALUES (4, 8);
INSERT INTO Project (project_id, employee_id) VALUES (4, 6);
INSERT INTO Project (project_id, employee_id) VALUES (5, 10);
INSERT INTO Project (project_id, employee_id) VALUES (5, 6);
INSERT INTO Project (project_id, employee_id) VALUES (6, 10);
INSERT INTO Project (project_id, employee_id) VALUES (6, 1);
INSERT INTO Project (project_id, employee_id) VALUES (6, 7);
INSERT INTO Project (project_id, employee_id) VALUES (6, 12);
INSERT INTO Project (project_id, employee_id) VALUES (6, 9);
INSERT INTO Project (project_id, employee_id) VALUES (6, 3);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (1, 3);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 5);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (2, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 12);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (3, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 2);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 8);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (4, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (5, 6);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 10);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 1);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 7);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 12);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 9);
INSERT INTO [Project] ([project_id], [employee_id]) VALUES (6, 3);
```
