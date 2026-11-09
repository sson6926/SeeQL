---
title: "Mức lương cao thứ hai II"
slug: "muc-luong-cao-thu-hai-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DENSE RANK"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| emp_id | int |
| salary | int |
| dept | varchar |

`emp_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về nhân viên bao gồm mã định danh `emp_id`, mức lương `salary`, và phòng ban `dept`.

Viết một giải pháp SQL để tìm tất cả các nhân viên có mức lương **cao thứ hai** trong từng phòng ban (`dept`).  
Nếu trong cùng một phòng ban có **nhiều nhân viên cùng nhận mức lương cao thứ hai**, đưa **tất cả** các nhân viên đó vào kết quả.  
Nếu một phòng ban không có mức lương cao thứ hai (ví dụ: chỉ có 1 nhân viên hoặc tất cả nhân viên trong phòng ban nhận cùng một mức lương), không đưa nhân viên nào của phòng ban đó vào kết quả.

Trả về bảng kết quả gồm các cột `emp_id` và `dept` sắp xếp theo `emp_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| emp_id | salary | dept |
| :--- | :--- | :--- |
| 1 | 1000 | IT |
| 2 | 1500 | IT |
| 3 | 1200 | IT |
| 4 | 800 | Sales |
| 5 | 950 | Sales |
| 6 | 950 | Sales |
| 7 | 800 | Sales |

#### Kết quả đầu ra (Output):

| emp_id | dept |
| :--- | :--- |
| 3 | IT |
| 4 | Sales |
| 7 | Sales |

#### Giải thích:
- Phòng IT:
  - Lương cao nhất là 1500 (nhân viên 2).
  - Lương cao thứ hai là 1200 (nhân viên 3).
  - Do đó nhân viên 3 được chọn.
- Phòng Sales:
  - Lương cao nhất là 950 (nhân viên 5 và 6).
  - Lương cao thứ hai là 800 (nhân viên 4 và 7).
  - Cả hai nhân viên 4 và 7 đều nhận mức lương cao thứ hai, do đó cả hai đều được đưa vào kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedSalaries AS (
    SELECT
        emp_id,
        dept,
        DENSE_RANK() OVER (
            PARTITION BY dept
            ORDER BY salary DESC
        ) AS rk
    FROM Employees
)
SELECT
    emp_id,
    dept
FROM RankedSalaries
WHERE rk = 2
ORDER BY emp_id ASC;
```

```sql:solution:mssql
WITH RankedSalaries AS (
    SELECT
        [emp_id],
        [dept],
        DENSE_RANK() OVER (
            PARTITION BY [dept]
            ORDER BY [salary] DESC
        ) AS rk
    FROM [Employees]
)
SELECT
    [emp_id],
    [dept]
FROM RankedSalaries
WHERE rk = 2
ORDER BY [emp_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    emp_id INT,
    salary INT,
    dept VARCHAR(50)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [emp_id] INT,
    [salary] INT,
    [dept] VARCHAR(50)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 1000, 'IT');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 1500, 'IT');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 1200, 'IT');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 800, 'Sales');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 950, 'Sales');
INSERT INTO Employees (emp_id, salary, dept) VALUES (6, 950, 'Sales');
INSERT INTO Employees (emp_id, salary, dept) VALUES (7, 800, 'Sales');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 1000, 'IT');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 1500, 'IT');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 1200, 'IT');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 800, 'Sales');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 950, 'Sales');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (6, 950, 'Sales');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (7, 800, 'Sales');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 500, 'HR');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 400, 'HR');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 500, 'HR');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 400, 'HR');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 1000, 'Finance');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 1000, 'Finance');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 2000, 'Tech');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 2000, 'Tech');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 2000, 'Tech');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 2000, 'Tech');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 2000, 'Tech');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 2000, 'Tech');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 3000, 'Ops');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 2000, 'Ops');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 1000, 'Ops');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 3000, 'Ops');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 2000, 'Ops');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 1000, 'Ops');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 5000, 'Eng');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 5000, 'Eng');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 4000, 'Eng');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 5000, 'Eng');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 5000, 'Eng');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 4000, 'Eng');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 10000, 'Exec');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 8000, 'Exec');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 8000, 'Exec');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 8000, 'Exec');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 10000, 'Exec');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 8000, 'Exec');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 8000, 'Exec');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 8000, 'Exec');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 1000, 'D1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 2000, 'D2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 2000, 'D2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 3000, 'D3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 2500, 'D3');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 1000, 'D1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 2000, 'D2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 2000, 'D2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 3000, 'D3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 2500, 'D3');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (10, 1000000, 'Global');
INSERT INTO Employees (emp_id, salary, dept) VALUES (20, 800000, 'Global');
INSERT INTO Employees (emp_id, salary, dept) VALUES (30, 600000, 'Global');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (10, 1000000, 'Global');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (20, 800000, 'Global');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (30, 600000, 'Global');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (999999, 5000, 'AI');
INSERT INTO Employees (emp_id, salary, dept) VALUES (888888, 6000, 'AI');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (999999, 5000, 'AI');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (888888, 6000, 'AI');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (100, 3000, 'Marketing');
INSERT INTO Employees (emp_id, salary, dept) VALUES (50, 4000, 'Marketing');
INSERT INTO Employees (emp_id, salary, dept) VALUES (10, 3000, 'Marketing');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (100, 3000, 'Marketing');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (50, 4000, 'Marketing');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (10, 3000, 'Marketing');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 400, 'Support');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 300, 'Support');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 200, 'Support');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 100, 'Support');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 400, 'Support');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 300, 'Support');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 200, 'Support');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 100, 'Support');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 500, 'DeptA');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 400, 'DeptA');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 500, 'DeptB');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 400, 'DeptB');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 500, 'DeptA');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 400, 'DeptA');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 500, 'DeptB');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 400, 'DeptB');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 100, 'A');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 200, 'B');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 300, 'C');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 400, 'D');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 100, 'A');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 200, 'B');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 300, 'C');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 400, 'D');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 900, 'Lab');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 900, 'Lab');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 800, 'Lab');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 800, 'Lab');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 700, 'Lab');
INSERT INTO Employees (emp_id, salary, dept) VALUES (6, 700, 'Lab');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 900, 'Lab');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 900, 'Lab');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 800, 'Lab');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 800, 'Lab');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 700, 'Lab');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (6, 700, 'Lab');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 100, 'Misc');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 0, 'Misc');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, -50, 'Misc');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 100, 'Misc');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 0, 'Misc');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, -50, 'Misc');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (11, 1000, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (12, 800, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (13, 600, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (21, 1000, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (22, 800, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (23, 600, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (31, 1000, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (32, 800, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (33, 600, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (41, 1000, 'Dept4');
INSERT INTO Employees (emp_id, salary, dept) VALUES (42, 800, 'Dept4');
INSERT INTO Employees (emp_id, salary, dept) VALUES (43, 600, 'Dept4');
INSERT INTO Employees (emp_id, salary, dept) VALUES (51, 1000, 'Dept5');
INSERT INTO Employees (emp_id, salary, dept) VALUES (52, 800, 'Dept5');
INSERT INTO Employees (emp_id, salary, dept) VALUES (53, 600, 'Dept5');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (11, 1000, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (12, 800, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (13, 600, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (21, 1000, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (22, 800, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (23, 600, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (31, 1000, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (32, 800, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (33, 600, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (41, 1000, 'Dept4');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (42, 800, 'Dept4');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (43, 600, 'Dept4');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (51, 1000, 'Dept5');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (52, 800, 'Dept5');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (53, 600, 'Dept5');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 1500, 'D1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 1400, 'D1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 1300, 'D1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 1200, 'D1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 2500, 'D2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (6, 2400, 'D2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (7, 2300, 'D2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (8, 2200, 'D2');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 1500, 'D1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 1400, 'D1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 1300, 'D1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 1200, 'D1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 2500, 'D2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (6, 2400, 'D2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (7, 2300, 'D2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (8, 2200, 'D2');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 1000, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 1000, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 800, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 800, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 800, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (6, 500, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (7, 500, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (8, 500, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (9, 500, 'BigDept');
INSERT INTO Employees (emp_id, salary, dept) VALUES (10, 500, 'BigDept');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 1000, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 1000, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 800, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 800, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 800, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (6, 500, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (7, 500, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (8, 500, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (9, 500, 'BigDept');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (10, 500, 'BigDept');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 1001, 'Close');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 1000, 'Close');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 999, 'Close');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 1001, 'Close');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 1000, 'Close');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 999, 'Close');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 5000, 'R and D');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 4500, 'R and D');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 5000, 'R and D');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 4500, 'R and D');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (30, 200, 'Z');
INSERT INTO Employees (emp_id, salary, dept) VALUES (31, 100, 'Z');
INSERT INTO Employees (emp_id, salary, dept) VALUES (20, 200, 'Y');
INSERT INTO Employees (emp_id, salary, dept) VALUES (21, 100, 'Y');
INSERT INTO Employees (emp_id, salary, dept) VALUES (10, 200, 'X');
INSERT INTO Employees (emp_id, salary, dept) VALUES (11, 100, 'X');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (30, 200, 'Z');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (31, 100, 'Z');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (20, 200, 'Y');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (21, 100, 'Y');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (10, 200, 'X');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (11, 100, 'X');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 2900, 'TechTeam1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 2800, 'TechTeam2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 2700, 'TechTeam0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 2600, 'TechTeam1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 2500, 'TechTeam2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (6, 2400, 'TechTeam0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (7, 2300, 'TechTeam1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (8, 2200, 'TechTeam2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (9, 2100, 'TechTeam0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (10, 2000, 'TechTeam1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (11, 1900, 'TechTeam2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (12, 1800, 'TechTeam0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (13, 1700, 'TechTeam1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (14, 1600, 'TechTeam2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (15, 1500, 'TechTeam0');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 2900, 'TechTeam1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 2800, 'TechTeam2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 2700, 'TechTeam0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 2600, 'TechTeam1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 2500, 'TechTeam2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (6, 2400, 'TechTeam0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (7, 2300, 'TechTeam1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (8, 2200, 'TechTeam2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (9, 2100, 'TechTeam0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (10, 2000, 'TechTeam1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (11, 1900, 'TechTeam2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (12, 1800, 'TechTeam0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (13, 1700, 'TechTeam1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (14, 1600, 'TechTeam2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (15, 1500, 'TechTeam0');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (emp_id, salary, dept) VALUES (1, 4500, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (2, 4000, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (3, 3500, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (4, 3000, 'Dept0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (5, 5000, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (6, 4500, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (7, 4000, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (8, 3500, 'Dept0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (9, 3000, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (10, 5000, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (11, 4500, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (12, 4000, 'Dept0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (13, 3500, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (14, 3000, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (15, 5000, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (16, 4500, 'Dept0');
INSERT INTO Employees (emp_id, salary, dept) VALUES (17, 4000, 'Dept1');
INSERT INTO Employees (emp_id, salary, dept) VALUES (18, 3500, 'Dept2');
INSERT INTO Employees (emp_id, salary, dept) VALUES (19, 3000, 'Dept3');
INSERT INTO Employees (emp_id, salary, dept) VALUES (20, 5000, 'Dept0');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (1, 4500, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (2, 4000, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (3, 3500, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (4, 3000, 'Dept0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (5, 5000, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (6, 4500, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (7, 4000, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (8, 3500, 'Dept0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (9, 3000, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (10, 5000, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (11, 4500, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (12, 4000, 'Dept0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (13, 3500, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (14, 3000, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (15, 5000, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (16, 4500, 'Dept0');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (17, 4000, 'Dept1');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (18, 3500, 'Dept2');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (19, 3000, 'Dept3');
INSERT INTO [Employees] ([emp_id], [salary], [dept]) VALUES (20, 5000, 'Dept0');
```
