---
title: "Cấp bậc phân cấp dưới quyền giám đốc điều hành"
slug: "cap-bac-phan-cap-duoi-quyen-giam-doc-dieu-hanh"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE CTE", "JOIN"]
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

`employee_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
`manager_id` là mã nhân viên của người quản lý trực tiếp. Giám đốc điều hành (CEO) có giá trị `manager_id` là `NULL`.  
Mỗi dòng chứa thông tin về mã nhân viên `employee_id`, tên nhân viên `employee_name`, mã người quản lý `manager_id` và mức lương `salary`.

Viết một giải pháp SQL để tìm tất cả các cấp dưới của Giám đốc điều hành (CEO) (bao gồm cả cấp dưới **trực tiếp** và **gián tiếp**), cùng với **cấp bậc phân cấp** của họ và **độ chênh lệch mức lương** so với CEO.

Bảng kết quả cần bao gồm các cột sau:
- `subordinate_id`: Mã nhân viên của cấp dưới.
- `subordinate_name`: Tên của cấp dưới.
- `hierarchy_level`: Cấp bậc phân cấp (`1` cho cấp dưới báo cáo trực tiếp cho CEO, `2` cho cấp dưới báo cáo cho cấp 1, `3` cho cấp tiếp theo, v.v.).
- `salary_difference`: Chênh lệch lương giữa cấp dưới và CEO theo công thức: `subordinate_salary - ceo_salary`.

Lưu ý: Không bao gồm chính CEO trong bảng kết quả.

Trả về bảng kết quả sắp xếp theo `hierarchy_level` theo thứ tự **tăng dần**, sau đó theo `subordinate_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | employee_name | manager_id | salary |
| :--- | :--- | :--- | :--- |
| 1 | Alice | null | 150000 |
| 2 | Bob | 1 | 120000 |
| 3 | Charlie | 1 | 110000 |
| 4 | David | 2 | 105000 |
| 5 | Eve | 2 | 100000 |
| 6 | Frank | 3 | 95000 |
| 7 | Grace | 3 | 98000 |
| 8 | Helen | 5 | 90000 |

#### Kết quả đầu ra (Output):

| subordinate_id | subordinate_name | hierarchy_level | salary_difference |
| :--- | :--- | :--- | :--- |
| 2 | Bob | 1 | -30000 |
| 3 | Charlie | 1 | -40000 |
| 4 | David | 2 | -45000 |
| 5 | Eve | 2 | -50000 |
| 6 | Frank | 2 | -55000 |
| 7 | Grace | 2 | -52000 |
| 8 | Helen | 3 | -60000 |

#### Giải thích:

- Alice là CEO vì có `manager_id IS NULL`, mức lương là 150000.
- Bob và Charlie báo cáo trực tiếp cho Alice -> `hierarchy_level = 1`.
  - Bob: 120000 - 150000 = -30000.
  - Charlie: 110000 - 150000 = -40000.
- David, Eve báo cáo cho Bob; Frank, Grace báo cáo cho Charlie -> `hierarchy_level = 2`.
  - David: 105000 - 150000 = -45000.
  - Eve: 100000 - 150000 = -50000.
  - Frank: 95000 - 150000 = -55000.
  - Grace: 98000 - 150000 = -52000.
- Helen báo cáo cho Eve -> `hierarchy_level = 3`, lương 90000 - 150000 = -60000.
- Sắp xếp kết quả theo `hierarchy_level` tăng dần, sau đó theo `subordinate_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE
    T AS (
        SELECT
            employee_id,
            employee_name,
            0 AS hierarchy_level,
            manager_id,
            salary
        FROM Employees
        WHERE manager_id IS NULL
        UNION ALL
        SELECT
            e.employee_id,
            e.employee_name,
            t.hierarchy_level + 1 AS hierarchy_level,
            e.manager_id,
            e.salary
        FROM T t
        JOIN Employees e ON t.employee_id = e.manager_id
    ),
    P AS (
        SELECT salary
        FROM Employees
        WHERE manager_id IS NULL
    )
SELECT
    t.employee_id AS subordinate_id,
    t.employee_name AS subordinate_name,
    t.hierarchy_level,
    t.salary - p.salary AS salary_difference
FROM T t
CROSS JOIN P p
WHERE t.hierarchy_level != 0
ORDER BY t.hierarchy_level ASC, t.employee_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [employee_id],
        [employee_name],
        0 AS hierarchy_level,
        [manager_id],
        [salary]
    FROM [Employees]
    WHERE [manager_id] IS NULL
    UNION ALL
    SELECT
        e.[employee_id],
        e.[employee_name],
        t.hierarchy_level + 1 AS hierarchy_level,
        e.[manager_id],
        e.[salary]
    FROM T t
    JOIN [Employees] e ON t.[employee_id] = e.[manager_id]
),
P AS (
    SELECT [salary]
    FROM [Employees]
    WHERE [manager_id] IS NULL
)
SELECT
    t.[employee_id] AS subordinate_id,
    t.[employee_name] AS subordinate_name,
    t.hierarchy_level,
    t.[salary] - p.[salary] AS salary_difference
FROM T t
CROSS JOIN P p
WHERE t.hierarchy_level != 0
ORDER BY t.hierarchy_level ASC, t.[employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    employee_name VARCHAR(100),
    manager_id INT,
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [employee_name] VARCHAR(100),
    [manager_id] INT,
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'Alice', NULL, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Bob', 1, 120000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'Charlie', 1, 110000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'David', 2, 105000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'Eve', 2, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'Frank', 3, 95000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (7, 'Grace', 3, 98000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (8, 'Helen', 5, 90000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'Alice', NULL, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Bob', 1, 120000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'Charlie', 1, 110000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'David', 2, 105000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'Eve', 2, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'Frank', 3, 95000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (7, 'Grace', 3, 98000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (8, 'Helen', 5, 90000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'DirectSub', 1, 180000);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'DirectSub', 1, 180000);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'AloneCEO', NULL, 100000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'AloneCEO', NULL, 100000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Sub1', 1, 100000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Sub1', 1, 100000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'RichSub', 1, 150000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'RichSub', 1, 150000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'L1', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'L2', 2, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'L3', 3, 70000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'L4', 4, 60000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'L1', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'L2', 2, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'L3', 3, 70000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'L4', 4, 60000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Direct2', 1, 82000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'Direct3', 1, 83000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'Direct4', 1, 84000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'Direct5', 1, 85000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'Direct6', 1, 86000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (7, 'Direct7', 1, 87000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Direct2', 1, 82000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'Direct3', 1, 83000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'Direct4', 1, 84000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'Direct5', 1, 85000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'Direct6', 1, 86000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (7, 'Direct7', 1, 87000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'A', 1, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'B', 1, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'C', 2, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'D', 3, 100000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'A', 1, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'B', 1, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'C', 2, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'D', 3, 100000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'A', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'B', 1, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'C', 1, 70000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'A', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'B', 1, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'C', 1, 70000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (10, 'Sub10', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'Sub5', 1, 95000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Sub2', 1, 92000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (10, 'Sub10', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'Sub5', 1, 95000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Sub2', 1, 92000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'Emp1', NULL, 95000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Emp2', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'Emp3', 2, 85000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'Emp4', 3, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'Emp5', 4, 75000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'Emp6', 5, 70000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (7, 'Emp7', 6, 65000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (8, 'Emp8', 7, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (9, 'Emp9', 8, 55000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (10, 'Emp10', 9, 50000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'Emp1', NULL, 95000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Emp2', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'Emp3', 2, 85000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'Emp4', 3, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'Emp5', 4, 75000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'Emp6', 5, 70000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (7, 'Emp7', 6, 65000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (8, 'Emp8', 7, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (9, 'Emp9', 8, 55000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (10, 'Emp10', 9, 50000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 500000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'VP1', 1, 300000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'VP2', 1, 300000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'Dir1', 2, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'Dir2', 2, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'Dir3', 3, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (7, 'Mgr1', 4, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (8, 'Mgr2', 4, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (9, 'Dev1', 7, 100000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 500000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'VP1', 1, 300000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'VP2', 1, 300000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'Dir1', 2, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'Dir2', 2, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'Dir3', 3, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (7, 'Mgr1', 4, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (8, 'Mgr2', 4, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (9, 'Dev1', 7, 100000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'BigBoss', NULL, 1000000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Minion', 1, 10000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'BigBoss', NULL, 1000000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Minion', 1, 10000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Zoe', 1, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'Adam', 1, 80000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Zoe', 1, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'Adam', 1, 80000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'S1', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'S2', 2, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'S3', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'S4', 4, 80000);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'S1', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'S2', 2, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'S3', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'S4', 4, 80000);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 120000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Worker2', 1, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'Worker3', 1, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'Worker4', 1, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'Worker5', 2, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'Worker6', 2, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (7, 'Worker7', 2, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (8, 'Worker8', 2, 60000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 120000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Worker2', 1, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'Worker3', 1, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'Worker4', 1, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'Worker5', 2, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'Worker6', 2, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (7, 'Worker7', 2, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (8, 'Worker8', 2, 60000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 250000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'D1', 1, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'D2', 1, 200000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'I1', 2, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'I2', 3, 150000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 250000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'D1', 1, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'D2', 1, 200000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'I1', 2, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'I2', 3, 150000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (100, 'Chief', NULL, 300000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (200, 'Deputy', 100, 250000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (300, 'Lead', 200, 200000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (100, 'Chief', NULL, 300000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (200, 'Deputy', 100, 250000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (300, 'Lead', 200, 200000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'A', 1, 90000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'B', 2, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'C', 2, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'D', 3, 70000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'E', 4, 70000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'A', 1, 90000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'B', 2, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'C', 2, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'D', 3, 70000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'E', 4, 70000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 150000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'DirectA', 1, 120000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'DirectB', 1, 110000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'DirectC', 1, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'DirectD', 1, 90000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 150000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'DirectA', 1, 120000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'DirectB', 1, 110000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'DirectC', 1, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'DirectD', 1, 90000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Sub1', 1, 50000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'Sub2', 1, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'SubSub1', 2, 30000);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Sub1', 1, 50000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'Sub2', 1, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'SubSub1', 2, 30000);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'Sub', 1, 120000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'SubSub', 2, 150000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'Sub', 1, 120000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'SubSub', 2, 150000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (2, 'L1_A', 1, 80000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (3, 'L1_B', 1, 85000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (4, 'L2_A', 2, 70000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (5, 'L3_A', 4, 60000);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (6, 'L4_A', 5, 50000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1, 'CEO', NULL, 100000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (2, 'L1_A', 1, 80000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (3, 'L1_B', 1, 85000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (4, 'L2_A', 2, 70000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (5, 'L3_A', 4, 60000);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (6, 'L4_A', 5, 50000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (999, 'FinalCEO', NULL, 999999);
INSERT INTO Employees (employee_id, employee_name, manager_id, salary) VALUES (1000, 'RightHand', 999, 888888);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (999, 'FinalCEO', NULL, 999999);
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id], [salary]) VALUES (1000, 'RightHand', 999, 888888);
```
