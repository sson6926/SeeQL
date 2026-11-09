---
title: "Mức lương cao nhất theo phòng ban"
slug: "muc-luong-cao-nhat-theo-phong-ban"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| salary | int |
| departmentId | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`departmentId` là khóa ngoại tham chiếu đến `id` của bảng `Department`.  
Mỗi dòng chứa thông tin về ID, tên nhân viên, mức lương và ID phòng ban tương ứng.

Bảng: `Department`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính của bảng này.  
Mỗi dòng chứa ID và tên phòng ban.

Viết câu lệnh SQL để tìm những nhân viên có mức lương cao nhất trong từng phòng ban. Nếu có nhiều nhân viên cùng đạt mức lương cao nhất trong phòng ban đó, hiển thị tất cả những nhân viên này.

Trả về bảng kết quả gồm `Department`, `Employee`, `Salary` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | name | salary | departmentId |
| :--- | :--- | :--- | :--- |
| 1 | Joe | 70000 | 1 |
| 2 | Jim | 90000 | 1 |
| 3 | Henry | 80000 | 2 |
| 4 | Sam | 60000 | 2 |
| 5 | Max | 90000 | 1 |

Bảng `Department`:

| id | name |
| :--- | :--- |
| 1 | IT |
| 2 | Sales |

#### Kết quả đầu ra (Output):

| Department | Employee | Salary |
| :--- | :--- | :--- |
| IT | Jim | 90000 |
| IT | Max | 90000 |
| Sales | Henry | 80000 |

#### Giải thích:

Tại phòng ban IT, cả Jim và Max đều đạt mức lương cao nhất là 90000.  
Tại phòng ban Sales, Henry có mức lương cao nhất là 80000.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT d.name AS Department, e.name AS Employee, e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
WHERE (e.departmentId, e.salary) IN (
    SELECT departmentId, MAX(salary)
    FROM Employee
    GROUP BY departmentId
);
```

```sql:solution:mssql
SELECT d.[name] AS [Department], e.[name] AS [Employee], e.[salary] AS [Salary]
FROM [Employee] e
JOIN [Department] d ON e.[departmentId] = d.[id]
JOIN (
    SELECT [departmentId], MAX([salary]) AS [max_salary]
    FROM [Employee]
    GROUP BY [departmentId]
) m ON e.[departmentId] = m.[departmentId] AND e.[salary] = m.[max_salary];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (id INT, name VARCHAR(255), salary INT, departmentId INT);
CREATE TABLE IF NOT EXISTS Department (id INT, name VARCHAR(255));
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [id] INT,
    [name] VARCHAR(255),
    [salary] INT,
    [departmentId] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Department')
CREATE TABLE [Department] (
    [id] INT,
    [name] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Joe', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jim', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Henry', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Sam', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Max', 90000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Joe', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jim', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Henry', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Sam', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Max', 90000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice', 60000, 1);
INSERT INTO Department (id, name) VALUES (1, 'HR');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice', 60000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'HR');
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Bob', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Charlie', 50000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Design');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Bob', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Charlie', 50000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Design');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Dev1', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Dev2', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Dev3', 60000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Tech');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Dev1', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Dev2', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Dev3', 60000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Tech');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Department (id, name) VALUES (1, 'EmptyDept');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Department] ([id], [name]) VALUES (1, 'EmptyDept');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'A', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'B', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'C', 90000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Equal');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'A', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'B', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'C', 90000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Equal');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'P1', 10000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'P2', 20000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'P3', 30000, 3);
INSERT INTO Department (id, name) VALUES (1, 'D1');
INSERT INTO Department (id, name) VALUES (2, 'D2');
INSERT INTO Department (id, name) VALUES (3, 'D3');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'P1', 10000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'P2', 20000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'P3', 30000, 3);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'D1');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'D2');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'D3');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'X', 50000, 99);
INSERT INTO Department (id, name) VALUES (1, 'ValidDept');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'X', 50000, 99);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'ValidDept');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'M1', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'M2', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'N1', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'N2', 90000, 2);
INSERT INTO Department (id, name) VALUES (1, 'D1');
INSERT INTO Department (id, name) VALUES (2, 'D2');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'M1', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'M2', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'N1', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'N2', 90000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'D1');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'D2');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 70000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 70000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 50000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 50000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 70000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 70000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'Pluto16', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Chip17', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Dale18', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Daisy19', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Minnie20', 80000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'Pluto16', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Chip17', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Dale18', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Daisy19', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Minnie20', 80000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 80000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 80000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 90000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 90000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 80000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
INSERT INTO Department (id, name) VALUES (4, 'Marketing');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 90000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 90000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 80000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
INSERT INTO [Department] ([id], [name]) VALUES (4, 'Marketing');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'Pluto16', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Chip17', 90000, 3);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'Pluto16', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Chip17', 90000, 3);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 80000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 70000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 60000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 60000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 80000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'Pluto16', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Chip17', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Dale18', 100000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Daisy19', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Minnie20', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (21, 'Tom21', 90000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
INSERT INTO Department (id, name) VALUES (4, 'Marketing');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 80000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 70000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 60000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 60000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 80000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'Pluto16', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Chip17', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Dale18', 100000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Daisy19', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Minnie20', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (21, 'Tom21', 90000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
INSERT INTO [Department] ([id], [name]) VALUES (4, 'Marketing');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 90000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 70000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 60000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 70000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 70000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'Pluto16', 80000, 4);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
INSERT INTO Department (id, name) VALUES (4, 'Marketing');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 90000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 70000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 60000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 70000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 70000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'Pluto16', 80000, 4);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
INSERT INTO [Department] ([id], [name]) VALUES (4, 'Marketing');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'Pluto16', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Chip17', 50000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'Pluto16', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Chip17', 50000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 60000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 60000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 100000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 100000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 50000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 50000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Tom1', 80000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Jerry2', 90000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Mickey3', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Donald4', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Goofy5', 90000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Pluto6', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Chip7', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Dale8', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Minnie10', 90000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Tom11', 50000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Jerry12', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Mickey13', 50000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Donald14', 50000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Goofy15', 60000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'Pluto16', 80000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Chip17', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Dale18', 100000, 4);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Daisy19', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Minnie20', 80000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'HR');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
INSERT INTO Department (id, name) VALUES (4, 'Marketing');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Tom1', 80000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Jerry2', 90000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Mickey3', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Donald4', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Goofy5', 90000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Pluto6', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Chip7', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Dale8', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Daisy9', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Minnie10', 90000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Tom11', 50000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Jerry12', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Mickey13', 50000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Donald14', 50000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Goofy15', 60000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'Pluto16', 80000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Chip17', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Dale18', 100000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Daisy19', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Minnie20', 80000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'HR');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
INSERT INTO [Department] ([id], [name]) VALUES (4, 'Marketing');
```
