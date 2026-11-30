---
title: "Top ba mức lương cao nhất theo phòng ban"
slug: "top-ba-muc-luong-cao-nhat-theo-phong-ban"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "SUBQUERY"]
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
Mỗi dòng chứa ID, tên nhân viên, mức lương và ID phòng ban tương ứng.

Bảng: `Department`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính của bảng này.  
Mỗi dòng chứa ID và tên phòng ban.

Ban lãnh đạo công ty muốn tìm những nhân viên có thu nhập cao nhất trong từng phòng ban. Một nhân viên có thu nhập cao trong phòng ban nếu mức lương của họ nằm trong **top 3 mức lương khác biệt (distinct)** của phòng ban đó.

Viết câu lệnh SQL để tìm những nhân viên có mức lương thuộc top 3 mức lương cao nhất trong từng phòng ban.

Trả về bảng kết quả gồm `Department`, `Employee`, `Salary` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | name | salary | departmentId |
| :--- | :--- | :--- | :--- |
| 1 | Joe | 85000 | 1 |
| 2 | Henry | 80000 | 2 |
| 3 | Sam | 60000 | 2 |
| 4 | Max | 90000 | 1 |
| 5 | Janet | 69000 | 1 |
| 6 | Randy | 85000 | 1 |
| 7 | Will | 70000 | 1 |

Bảng `Department`:

| id | name |
| :--- | :--- |
| 1 | IT |
| 2 | Sales |

#### Kết quả đầu ra (Output):

| Department | Employee | Salary |
| :--- | :--- | :--- |
| IT | Max | 90000 |
| IT | Joe | 85000 |
| IT | Randy | 85000 |
| IT | Will | 70000 |
| Sales | Henry | 80000 |
| Sales | Sam | 60000 |

#### Giải thích:

Tại phòng ban IT:
- Mức lương cao nhất là 90000 (Max).
- Mức lương cao thứ hai là 85000 (Joe và Randy cùng đạt).
- Mức lương cao thứ ba là 70000 (Will).
- Mức lương 69000 của Janet nằm ở vị trí thứ tư nên không được chọn.

Tại phòng ban Sales:
- Chỉ có hai nhân viên là Henry (80000) và Sam (60000), cả hai đều nằm trong top 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedEmployees AS (
    SELECT
        d.name AS Department,
        e.name AS Employee,
        e.salary AS Salary,
        DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC) AS rk
    FROM Employee e
    JOIN Department d ON e.departmentId = d.id
)
SELECT Department, Employee, Salary
FROM RankedEmployees
WHERE rk <= 3;
```

```sql:solution:mssql
WITH RankedEmployees AS (
    SELECT
        d.[name] AS [Department],
        e.[name] AS [Employee],
        e.[salary] AS [Salary],
        DENSE_RANK() OVER (PARTITION BY e.[departmentId] ORDER BY e.[salary] DESC) AS [rk]
    FROM [Employee] e
    JOIN [Department] d ON e.[departmentId] = d.[id]
)
SELECT [Department], [Employee], [Salary]
FROM RankedEmployees
WHERE [rk] <= 3;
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
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Joe', 85000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Henry', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Sam', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'Max', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Janet', 69000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Randy', 85000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Will', 70000, 1);
INSERT INTO Department (id, name) VALUES (1, 'IT');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Joe', 85000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Henry', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Sam', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'Max', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Janet', 69000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Randy', 85000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Will', 70000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'IT');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Solo', 50000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Single');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Solo', 50000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Single');
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'A', 1000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'B', 2000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'C', 3000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Three');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'A', 1000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'B', 2000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'C', 3000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Three');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'A', 5000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'B', 4000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'C', 3000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'D', 2000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'E', 1000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Five');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'A', 5000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'B', 4000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'C', 3000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'D', 2000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'E', 1000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Five');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'A', 5000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'B', 5000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'C', 4000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'D', 4000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'E', 3000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'F', 2000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Ties');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'A', 5000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'B', 5000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'C', 4000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'D', 4000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'E', 3000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'F', 2000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Ties');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Department (id, name) VALUES (1, 'Empty');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Empty');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'P1', 10000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'P2', 20000, 1);
INSERT INTO Department (id, name) VALUES (1, 'TwoOnly');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'P1', 10000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'P2', 20000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'TwoOnly');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'X', 100, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Y', 100, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Z', 100, 1);
INSERT INTO Department (id, name) VALUES (1, 'AllTied');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'X', 100, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Y', 100, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Z', 100, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'AllTied');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'A', 10, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'B', 20, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'C', 30, 3);
INSERT INTO Department (id, name) VALUES (1, 'D1');
INSERT INTO Department (id, name) VALUES (2, 'D2');
INSERT INTO Department (id, name) VALUES (3, 'D3');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'A', 10, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'B', 20, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'C', 30, 3);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'D1');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'D2');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'D3');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 110000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 110000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (21, 'Ian21', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (22, 'Jack22', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (23, 'Kevin23', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (24, 'Leo24', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (25, 'Alice25', 80000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (21, 'Ian21', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (22, 'Jack22', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (23, 'Kevin23', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (24, 'Leo24', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (25, 'Alice25', 80000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 70000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 70000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (21, 'Ian21', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (22, 'Jack22', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (23, 'Kevin23', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (24, 'Leo24', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (25, 'Alice25', 50000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (21, 'Ian21', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (22, 'Jack22', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (23, 'Kevin23', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (24, 'Leo24', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (25, 'Alice25', 50000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 80000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 80000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 70000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 70000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (21, 'Ian21', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (22, 'Jack22', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (23, 'Kevin23', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (24, 'Leo24', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (25, 'Alice25', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (26, 'Bob26', 50000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (21, 'Ian21', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (22, 'Jack22', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (23, 'Kevin23', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (24, 'Leo24', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (25, 'Alice25', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (26, 'Bob26', 50000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 100000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 110000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 50000, 2);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 100000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 110000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 50000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 100000, 2);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 100000, 2);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 70000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 70000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 110000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (21, 'Ian21', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (22, 'Jack22', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (23, 'Kevin23', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (24, 'Leo24', 60000, 3);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 110000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (21, 'Ian21', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (22, 'Jack22', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (23, 'Kevin23', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (24, 'Leo24', 60000, 3);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 70000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 50000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 60000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 110000, 3);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 90000, 3);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
INSERT INTO Department (id, name) VALUES (3, 'Finance');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 110000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 90000, 3);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
INSERT INTO [Department] ([id], [name]) VALUES (3, 'Finance');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 100000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 80000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (15, 'Charlie15', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (16, 'David16', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (17, 'Eva17', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (18, 'Frank18', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (19, 'Grace19', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (20, 'Hannah20', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (21, 'Ian21', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (22, 'Jack22', 110000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (23, 'Kevin23', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (24, 'Leo24', 40000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (25, 'Alice25', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (26, 'Bob26', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (27, 'Charlie27', 80000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 100000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 80000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (15, 'Charlie15', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (16, 'David16', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (17, 'Eva17', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (18, 'Frank18', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (19, 'Grace19', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (20, 'Hannah20', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (21, 'Ian21', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (22, 'Jack22', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (23, 'Kevin23', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (24, 'Leo24', 40000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (25, 'Alice25', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (26, 'Bob26', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (27, 'Charlie27', 80000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 40000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 70000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 50000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 90000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 60000, 2);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 70000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
INSERT INTO Department (id, name) VALUES (2, 'Sales');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 40000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 70000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 70000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
INSERT INTO [Department] ([id], [name]) VALUES (2, 'Sales');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, departmentId) VALUES (1, 'Alice1', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (2, 'Bob2', 90000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (3, 'Charlie3', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (4, 'David4', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (5, 'Eva5', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (7, 'Grace7', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (9, 'Ian9', 70000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (10, 'Jack10', 110000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (11, 'Kevin11', 80000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (12, 'Leo12', 100000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (13, 'Alice13', 50000, 1);
INSERT INTO Employee (id, name, salary, departmentId) VALUES (14, 'Bob14', 100000, 1);
INSERT INTO Department (id, name) VALUES (1, 'Engineering');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (1, 'Alice1', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (2, 'Bob2', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (3, 'Charlie3', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (4, 'David4', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (5, 'Eva5', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (6, 'Frank6', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (7, 'Grace7', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (8, 'Hannah8', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (9, 'Ian9', 70000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (10, 'Jack10', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (11, 'Kevin11', 80000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (12, 'Leo12', 100000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (13, 'Alice13', 50000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [departmentId]) VALUES (14, 'Bob14', 100000, 1);
INSERT INTO [Department] ([id], [name]) VALUES (1, 'Engineering');
```
