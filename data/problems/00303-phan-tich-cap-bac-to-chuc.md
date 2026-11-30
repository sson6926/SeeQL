---
title: "Phân tích cấp bậc tổ chức"
slug: "phan-tich-cap-bac-to-chuc"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE CTE", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| employee_name | varchar |
| manager_id | int |
| salary | int |
| department | varchar |

`employee_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một nhân viên bao gồm mã số, tên nhân viên, mã số của người quản lý trực tiếp (`manager_id`), mức lương và phòng ban.  
`manager_id` mang giá trị `NULL` đối với người quản lý cấp cao nhất (CEO / Giám đốc điều hành).

Viết một giải pháp SQL để phân tích cơ cấu phân cấp trong tổ chức và tính toán các thông tin sau cho mỗi nhân viên:
1. **Cấp bậc phân cấp (`level`)**: CEO có cấp bậc là `1`. Nhân viên báo cáo trực tiếp cho CEO có cấp bậc là `2`, nhân viên cấp dưới tiếp theo có cấp bậc là `3`, v.v.
2. **Quy mô đội ngũ (`team_size`)**: Đối với mỗi nhân viên, đếm tổng số nhân viên cấp dưới thuộc quyền quản lý của họ (bao gồm cả nhân viên báo cáo trực tiếp và gián tiếp). Nếu nhân viên không quản lý ai, `team_size` là `0`.
3. **Ngân sách lương (`budget`)**: Tổng ngân sách lương mà nhân viên đó quản lý (bằng tổng lương của tất cả các cấp dưới trực tiếp và gián tiếp cộng với mức lương của chính nhân viên đó). Nếu nhân viên không quản lý ai, ngân sách đúng bằng lương của họ.

Trả về bảng kết quả gồm các cột `employee_id`, `employee_name`, `level`, `team_size`, `budget` được sắp xếp theo:
1. `level` tăng dần,
2. `budget` giảm dần,
3. `employee_name` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | employee_name | manager_id | salary | department |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Alice | NULL | 12000 | Executive |
| 2 | Bob | 1 | 10000 | Sales |
| 3 | Charlie | 1 | 10000 | Engineering |
| 4 | David | 2 | 7500 | Sales |
| 5 | Eva | 2 | 7500 | Sales |
| 6 | Frank | 3 | 9000 | Engineering |
| 7 | Grace | 3 | 8500 | Engineering |
| 8 | Hank | 4 | 6000 | Sales |
| 9 | Ivy | 6 | 7000 | Engineering |
| 10 | Judy | 6 | 7000 | Engineering |

#### Kết quả đầu ra (Output):

| employee_id | employee_name | level | team_size | budget |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Alice | 1 | 9 | 84500 |
| 3 | Charlie | 2 | 4 | 41500 |
| 2 | Bob | 2 | 3 | 31000 |
| 6 | Frank | 3 | 2 | 23000 |
| 4 | David | 3 | 1 | 13500 |
| 7 | Grace | 3 | 0 | 8500 |
| 5 | Eva | 3 | 0 | 7500 |
| 9 | Ivy | 4 | 0 | 7000 |
| 10 | Judy | 4 | 0 | 7000 |
| 8 | Hank | 4 | 0 | 6000 |

#### Giải thích:

- Alice là CEO (`manager_id` là NULL), có `level = 1`. Dưới quyền Alice có 9 nhân viên (Bob, Charlie, David, Eva, Frank, Grace, Hank, Ivy, Judy). Tổng ngân sách bao gồm lương của bản thân (12000) và 9 nhân viên khác = 84500.
- Ở cấp 2 gồm Bob và Charlie. Charlie quản lý 4 người (Frank, Grace, Ivy, Judy) với ngân sách = 10000 + 9000 + 8500 + 7000 + 7000 = 41500. Bob quản lý 3 người (David, Eva, Hank) với ngân sách = 10000 + 7500 + 7500 + 6000 = 31000. Charlie có ngân sách cao hơn nên xếp trước Bob.
- Các nhân viên ở cấp 3 và cấp 4 được tính toán tương tự và sắp xếp theo quy tắc đã định.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE
    level_cte AS (
        SELECT employee_id, manager_id, 1 AS level, salary FROM Employees WHERE manager_id IS NULL
        UNION ALL
        SELECT e.employee_id, e.manager_id, l.level + 1, e.salary
        FROM Employees e
        JOIN level_cte l ON e.manager_id = l.employee_id
    ),
    subordinates_cte AS (
        SELECT manager_id AS root_id, employee_id, salary
        FROM Employees
        WHERE manager_id IS NOT NULL
        UNION ALL
        SELECT s.root_id, e.employee_id, e.salary
        FROM subordinates_cte s
        JOIN Employees e ON e.manager_id = s.employee_id
    ),
    sub_agg AS (
        SELECT
            root_id AS employee_id,
            COUNT(employee_id) AS team_size,
            SUM(salary) AS total_sub_salary
        FROM subordinates_cte
        GROUP BY root_id
    )
SELECT
    l.employee_id,
    e.employee_name,
    l.level,
    COALESCE(s.team_size, 0) AS team_size,
    l.salary + COALESCE(s.total_sub_salary, 0) AS budget
FROM level_cte l
JOIN Employees e ON l.employee_id = e.employee_id
LEFT JOIN sub_agg s ON l.employee_id = s.employee_id
ORDER BY l.level ASC, budget DESC, e.employee_name ASC;
```

```sql:solution:mssql
WITH
    level_cte AS (
        SELECT [employee_id], [manager_id], 1 AS [level], [salary] FROM [Employees] WHERE [manager_id] IS NULL
        UNION ALL
        SELECT e.[employee_id], e.[manager_id], l.[level] + 1, e.[salary]
        FROM [Employees] e
        JOIN level_cte l ON e.[manager_id] = l.[employee_id]
    ),
    subordinates_cte AS (
        SELECT [manager_id] AS [root_id], [employee_id], [salary]
        FROM [Employees]
        WHERE [manager_id] IS NOT NULL
        UNION ALL
        SELECT s.[root_id], e.[employee_id], e.[salary]
        FROM subordinates_cte s
        JOIN [Employees] e ON e.[manager_id] = s.[employee_id]
    ),
    sub_agg AS (
        SELECT
            [root_id] AS [employee_id],
            COUNT([employee_id]) AS [team_size],
            SUM([salary]) AS [total_sub_salary]
        FROM subordinates_cte
        GROUP BY [root_id]
    )
SELECT
    l.[employee_id],
    e.[employee_name],
    l.[level],
    COALESCE(s.[team_size], 0) AS [team_size],
    l.[salary] + COALESCE(s.[total_sub_salary], 0) AS [budget]
FROM level_cte l
JOIN [Employees] e ON l.[employee_id] = e.[employee_id]
LEFT JOIN sub_agg s ON l.[employee_id] = s.[employee_id]
ORDER BY l.[level] ASC, [budget] DESC, e.[employee_name] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    employee_name VARCHAR(100),
    manager_id INT,
    salary INT,
    department VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [employee_name] VARCHAR(100),
    [manager_id] INT,
    [salary] INT,
    [department] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Alice', NULL, 12000, 'Executive');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Bob', 1, 10000, 'Sales');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Charlie', 1, 10000, 'Engineering');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'David', 2, 7500, 'Sales');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Eva', 2, 7500, 'Sales');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (6, 'Frank', 3, 9000, 'Engineering');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (7, 'Grace', 3, 8500, 'Engineering');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (8, 'Hank', 4, 6000, 'Sales');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (9, 'Ivy', 6, 7000, 'Engineering');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (10, 'Judy', 6, 7000, 'Engineering');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Alice', NULL, 12000, 'Executive');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Bob', 1, 10000, 'Sales');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Charlie', 1, 10000, 'Engineering');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'David', 2, 7500, 'Sales');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Eva', 2, 7500, 'Sales');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (6, 'Frank', 3, 9000, 'Engineering');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (7, 'Grace', 3, 8500, 'Engineering');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (8, 'Hank', 4, 6000, 'Sales');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (9, 'Ivy', 6, 7000, 'Engineering');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (10, 'Judy', 6, 7000, 'Engineering');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Boss', NULL, 20000, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Emp1', 1, 5000, 'Ops');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Emp2', 1, 6000, 'Ops');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Boss', NULL, 20000, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Emp1', 1, 5000, 'Ops');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Emp2', 1, 6000, 'Ops');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Solo CEO', NULL, 50000, 'Board');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Solo CEO', NULL, 50000, 'Board');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'L1', NULL, 1000, 'A');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'L2', 1, 1000, 'A');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'L3', 2, 1000, 'A');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'L4', 3, 1000, 'A');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'L5', 4, 1000, 'A');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'L1', NULL, 1000, 'A');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'L2', 1, 1000, 'A');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'L3', 2, 1000, 'A');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'L4', 3, 1000, 'A');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'L5', 4, 1000, 'A');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Leader', NULL, 15000, 'All');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'M1', 1, 3000, 'D1');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'M2', 1, 3000, 'D2');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'M3', 1, 3000, 'D3');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'M4', 1, 3000, 'D4');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Leader', NULL, 15000, 'All');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'M1', 1, 3000, 'D1');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'M2', 1, 3000, 'D2');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'M3', 1, 3000, 'D3');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'M4', 1, 3000, 'D4');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Root', NULL, 10000, 'Exec');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Zack', 1, 5000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Adam', 1, 5000, 'Tech');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Root', NULL, 10000, 'Exec');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Zack', 1, 5000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Adam', 1, 5000, 'Tech');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Chief', NULL, 100000, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'VP Sales', 1, 40000, 'Sales');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'VP Eng', 1, 40000, 'Eng');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'Sales 1', 2, 20000, 'Sales');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Eng 1', 3, 50000, 'Eng');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Chief', NULL, 100000, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'VP Sales', 1, 40000, 'Sales');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'VP Eng', 1, 40000, 'Eng');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'Sales 1', 2, 20000, 'Sales');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Eng 1', 3, 50000, 'Eng');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'CEO', NULL, 10000, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Direct Leaf', 1, 2000, 'HR');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Branch Root', 1, 4000, 'Ops');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'Branch Mid', 3, 3000, 'Ops');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Branch Leaf', 4, 1500, 'Ops');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'CEO', NULL, 10000, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Direct Leaf', 1, 2000, 'HR');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Branch Root', 1, 4000, 'Ops');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'Branch Mid', 3, 3000, 'Ops');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Branch Leaf', 4, 1500, 'Ops');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Founder', NULL, 0, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Staff', 1, 5000, 'Dev');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Founder', NULL, 0, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Staff', 1, 5000, 'Dev');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Top', NULL, 10000, 'Exec');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Mgr A', 1, 5000, 'D1');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Mgr B', 1, 5000, 'D2');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'Dev A1', 2, 2000, 'D1');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Dev A2', 2, 2000, 'D1');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (6, 'Dev B1', 3, 6000, 'D2');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Top', NULL, 10000, 'Exec');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Mgr A', 1, 5000, 'D1');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Mgr B', 1, 5000, 'D2');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'Dev A1', 2, 2000, 'D1');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Dev A2', 2, 2000, 'D1');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (6, 'Dev B1', 3, 6000, 'D2');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (10, 'John', NULL, 12000, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (20, 'John', 10, 8000, 'Branch');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (30, 'John', 20, 4000, 'Sub');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (10, 'John', NULL, 12000, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (20, 'John', 10, 8000, 'Branch');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (30, 'John', 20, 4000, 'Sub');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'R', NULL, 100, 'X');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'L', 1, 100, 'X');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'R2', 1, 100, 'X');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'LL', 2, 100, 'X');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'LR', 2, 100, 'X');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (6, 'RL', 3, 100, 'X');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (7, 'RR', 3, 100, 'X');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'R', NULL, 100, 'X');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'L', 1, 100, 'X');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'R2', 1, 100, 'X');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'LL', 2, 100, 'X');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'LR', 2, 100, 'X');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (6, 'RL', 3, 100, 'X');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (7, 'RR', 3, 100, 'X');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Chief', NULL, 15000, 'Management');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Fin Head', 1, 8000, 'Finance');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Mkt Head', 1, 8000, 'Marketing');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'Fin Staff', 2, 4000, 'Finance');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Mkt Staff', 3, 4000, 'Marketing');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Chief', NULL, 15000, 'Management');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Fin Head', 1, 8000, 'Finance');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Mkt Head', 1, 8000, 'Marketing');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'Fin Staff', 2, 4000, 'Finance');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Mkt Staff', 3, 4000, 'Marketing');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1001, 'Exec', NULL, 1000000, 'Board');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1002, 'Senior', 1001, 500000, 'Board');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1001, 'Exec', NULL, 1000000, 'Board');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1002, 'Senior', 1001, 500000, 'Board');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'N1', NULL, 10, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'N2', 1, 20, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'N3', 2, 30, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'N4', 3, 40, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'N5', 4, 50, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (6, 'N6', 5, 60, 'D');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'N1', NULL, 10, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'N2', 1, 20, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'N3', 2, 30, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'N4', 3, 40, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'N5', 4, 50, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (6, 'N6', 5, 60, 'D');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'A', NULL, 5000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'B', 1, 20000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'C', 1, 10000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'D', 2, 50000, 'D');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'A', NULL, 5000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'B', 1, 20000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'C', 1, 10000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'D', 2, 50000, 'D');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Boss', NULL, 10000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Lead', 1, 8000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Sub1', 2, 2000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'Sub2', 2, 2000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Sub3', 2, 2000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (6, 'Sub4', 2, 2000, 'D');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Boss', NULL, 10000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Lead', 1, 8000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Sub1', 2, 2000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'Sub2', 2, 2000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Sub3', 2, 2000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (6, 'Sub4', 2, 2000, 'D');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'CEO', NULL, 20000, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'VP1', 1, 10000, 'Branch1');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'VP2', 1, 10000, 'Branch2');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'Dir1', 2, 5000, 'Branch1');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'Dir2', 3, 5000, 'Branch2');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'CEO', NULL, 20000, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'VP1', 1, 10000, 'Branch1');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'VP2', 1, 10000, 'Branch2');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'Dir1', 2, 5000, 'Branch1');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'Dir2', 3, 5000, 'Branch2');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Alpha', NULL, 10000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Beta', 1, 5000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'Gamma', 2, 5000, 'D');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Alpha', NULL, 10000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Beta', 1, 5000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'Gamma', 2, 5000, 'D');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'Dr. Alice Smith', NULL, 15000, 'Research');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'Prof. Bob Jones', 1, 10000, 'Research');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'Dr. Alice Smith', NULL, 15000, 'Research');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'Prof. Bob Jones', 1, 10000, 'Research');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'P1', NULL, 1000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'P2', 1, 2000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'P3', 1, 3000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'P4', 2, 4000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'P5', 4, 5000, 'D');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'P1', NULL, 1000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'P2', 1, 2000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'P3', 1, 3000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'P4', 2, 4000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'P5', 4, 5000, 'D');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'M', NULL, 5000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'E1', 1, 1000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'E2', 1, 1000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'E3', 1, 1000, 'D');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'M', NULL, 5000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'E1', 1, 1000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'E2', 1, 1000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'E3', 1, 1000, 'D');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'X', NULL, 1000, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'C', 1, 500, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'B', 1, 500, 'D');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'A', 1, 500, 'D');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'X', NULL, 1000, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'C', 1, 500, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'B', 1, 500, 'D');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'A', 1, 500, 'D');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (1, 'CEO', NULL, 25000, 'HQ');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (2, 'CTO', 1, 18000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (3, 'CFO', 1, 18000, 'Finance');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (4, 'DevLead', 2, 12000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (5, 'QALead', 2, 10000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (6, 'AccLead', 3, 11000, 'Finance');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (7, 'Dev1', 4, 7000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (8, 'Dev2', 4, 7000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (9, 'QA1', 5, 6000, 'Tech');
INSERT INTO Employees (employee_id, employee_name, manager_id, salary, department) VALUES (10, 'Intern', 7, 3000, 'Tech');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (1, 'CEO', NULL, 25000, 'HQ');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (2, 'CTO', 1, 18000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (3, 'CFO', 1, 18000, 'Finance');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (4, 'DevLead', 2, 12000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (5, 'QALead', 2, 10000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (6, 'AccLead', 3, 11000, 'Finance');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (7, 'Dev1', 4, 7000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (8, 'Dev2', 4, 7000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (9, 'QA1', 5, 6000, 'Tech');
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary], [department]) VALUES (10, 'Intern', 7, 3000, 'Tech');
```
