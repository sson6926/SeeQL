---
title: "Phân bổ dự án nhân viên"
slug: "phan-bo-du-an-nhan-vien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "WINDOW FUNCTION", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Project`

| Column Name | Type |
| :--- | :--- |
| project_id | int |
| employee_id | int |
| workload | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết nhân viên `employee_id` đang phụ trách dự án `project_id` với khối lượng công việc là `workload`.

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |
| team | varchar |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã nhân viên `employee_id`, tên nhân viên `name` và đội nhóm `team`.

Viết một giải pháp SQL để tìm các **nhân viên** được phân bổ dự án có **khối lượng công việc vượt quá mức trung bình** của tất cả các nhân viên trong **cùng đội nhóm** của họ.

Trả về bảng kết quả gồm các cột `employee_id`, `project_id`, `employee_name` (lấy từ cột `name`), và `project_workload` (lấy từ cột `workload`), được sắp xếp theo `employee_id` **tăng dần**, sau đó theo `project_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Project`:

| project_id | employee_id | workload |
| :--- | :--- | :--- |
| 1 | 1 | 45 |
| 1 | 2 | 90 |
| 2 | 3 | 12 |
| 2 | 4 | 68 |

Bảng `Employees`:

| employee_id | name | team |
| :--- | :--- | :--- |
| 1 | Khaled | A |
| 2 | Ali | B |
| 3 | John | B |
| 4 | Doe | A |

#### Kết quả đầu ra (Output):

| employee_id | project_id | employee_name | project_workload |
| :--- | :--- | :--- | :--- |
| 2 | 1 | Ali | 90 |
| 4 | 2 | Doe | 68 |

#### Giải thích:

- Đội A gồm nhân viên 1 (khối lượng 45) và nhân viên 4 (khối lượng 68). Mức trung bình của đội A là `(45 + 68) / 2 = 56.5`. Nhân viên 4 có khối lượng công việc 68 > 56.5 nên thỏa mãn; nhân viên 1 (45 <= 56.5) bị loại.
- Đội B gồm nhân viên 2 (khối lượng 90) và nhân viên 3 (khối lượng 12). Mức trung bình của đội B là `(90 + 12) / 2 = 51.0`. Nhân viên 2 có khối lượng 90 > 51.0 nên thỏa mãn; nhân viên 3 (12 <= 51.0) bị loại.
Bảng kết quả được sắp xếp theo `employee_id` tăng dần, rồi `project_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH TeamAvg AS (
    SELECT
        p.project_id,
        p.employee_id,
        p.workload,
        e.name,
        e.team,
        AVG(1.0 * p.workload) OVER (PARTITION BY e.team) AS avg_workload
    FROM Project p
    JOIN Employees e ON p.employee_id = e.employee_id
)
SELECT
    employee_id,
    project_id,
    name AS employee_name,
    workload AS project_workload
FROM TeamAvg
WHERE workload > avg_workload
ORDER BY employee_id ASC, project_id ASC;
```

```sql:solution:mssql
WITH TeamAvg AS (
    SELECT
        p.[project_id],
        p.[employee_id],
        p.[workload],
        e.[name],
        e.[team],
        AVG(1.0 * p.[workload]) OVER (PARTITION BY e.[team]) AS avg_workload
    FROM [Project] p
    JOIN [Employees] e ON p.[employee_id] = e.[employee_id]
)
SELECT
    [employee_id],
    [project_id],
    [name] AS employee_name,
    [workload] AS project_workload
FROM TeamAvg
WHERE [workload] > avg_workload
ORDER BY [employee_id] ASC, [project_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Project (
    project_id INT,
    employee_id INT,
    workload INT
);

CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    name VARCHAR(20),
    team VARCHAR(20)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Project')
CREATE TABLE [Project] (
    [project_id] INT,
    [employee_id] INT,
    [workload] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [name] VARCHAR(20),
    [team] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (1, 1, 45);
INSERT INTO Project (project_id, employee_id, workload) VALUES (1, 2, 90);
INSERT INTO Project (project_id, employee_id, workload) VALUES (2, 3, 12);
INSERT INTO Project (project_id, employee_id, workload) VALUES (2, 4, 68);
INSERT INTO Employees (employee_id, name, team) VALUES (1, 'Khaled', 'A');
INSERT INTO Employees (employee_id, name, team) VALUES (2, 'Ali', 'B');
INSERT INTO Employees (employee_id, name, team) VALUES (3, 'John', 'B');
INSERT INTO Employees (employee_id, name, team) VALUES (4, 'Doe', 'A');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (1, 1, 45);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (1, 2, 90);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (2, 3, 12);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (2, 4, 68);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (1, 'Khaled', 'A');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (2, 'Ali', 'B');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (3, 'John', 'B');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (4, 'Doe', 'A');
```

```testcase:002-sample:sample:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (1, 1, 100);
INSERT INTO Project (project_id, employee_id, workload) VALUES (1, 2, 50);
INSERT INTO Employees (employee_id, name, team) VALUES (1, 'Leader', 'T1');
INSERT INTO Employees (employee_id, name, team) VALUES (2, 'Junior', 'T1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (1, 1, 100);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (1, 2, 50);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (1, 'Leader', 'T1');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (2, 'Junior', 'T1');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (1, 1, 50);
INSERT INTO Employees (employee_id, name, team) VALUES (1, 'Single', 'SoloTeam');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (1, 1, 50);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (1, 'Single', 'SoloTeam');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (1, 1, 40);
INSERT INTO Project (project_id, employee_id, workload) VALUES (2, 2, 40);
INSERT INTO Employees (employee_id, name, team) VALUES (1, 'Emp1', 'SameTeam');
INSERT INTO Employees (employee_id, name, team) VALUES (2, 'Emp2', 'SameTeam');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (1, 1, 40);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (2, 2, 40);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (1, 'Emp1', 'SameTeam');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (2, 'Emp2', 'SameTeam');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (6, 12, 130);
INSERT INTO Project (project_id, employee_id, workload) VALUES (6, 13, 62);
INSERT INTO Employees (employee_id, name, team) VALUES (12, 'DevA', 'Team6');
INSERT INTO Employees (employee_id, name, team) VALUES (13, 'DevB', 'Team6');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (6, 12, 130);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (6, 13, 62);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (12, 'DevA', 'Team6');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (13, 'DevB', 'Team6');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (7, 14, 135);
INSERT INTO Project (project_id, employee_id, workload) VALUES (7, 15, 64);
INSERT INTO Employees (employee_id, name, team) VALUES (14, 'DevA', 'Team7');
INSERT INTO Employees (employee_id, name, team) VALUES (15, 'DevB', 'Team7');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (7, 14, 135);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (7, 15, 64);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (14, 'DevA', 'Team7');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (15, 'DevB', 'Team7');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (8, 16, 140);
INSERT INTO Project (project_id, employee_id, workload) VALUES (8, 17, 66);
INSERT INTO Employees (employee_id, name, team) VALUES (16, 'DevA', 'Team8');
INSERT INTO Employees (employee_id, name, team) VALUES (17, 'DevB', 'Team8');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (8, 16, 140);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (8, 17, 66);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (16, 'DevA', 'Team8');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (17, 'DevB', 'Team8');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (9, 18, 145);
INSERT INTO Project (project_id, employee_id, workload) VALUES (9, 19, 68);
INSERT INTO Employees (employee_id, name, team) VALUES (18, 'DevA', 'Team9');
INSERT INTO Employees (employee_id, name, team) VALUES (19, 'DevB', 'Team9');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (9, 18, 145);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (9, 19, 68);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (18, 'DevA', 'Team9');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (19, 'DevB', 'Team9');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (10, 20, 150);
INSERT INTO Project (project_id, employee_id, workload) VALUES (10, 21, 70);
INSERT INTO Employees (employee_id, name, team) VALUES (20, 'DevA', 'Team10');
INSERT INTO Employees (employee_id, name, team) VALUES (21, 'DevB', 'Team10');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (10, 20, 150);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (10, 21, 70);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (20, 'DevA', 'Team10');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (21, 'DevB', 'Team10');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (11, 22, 155);
INSERT INTO Project (project_id, employee_id, workload) VALUES (11, 23, 72);
INSERT INTO Employees (employee_id, name, team) VALUES (22, 'DevA', 'Team11');
INSERT INTO Employees (employee_id, name, team) VALUES (23, 'DevB', 'Team11');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (11, 22, 155);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (11, 23, 72);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (22, 'DevA', 'Team11');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (23, 'DevB', 'Team11');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (12, 24, 160);
INSERT INTO Project (project_id, employee_id, workload) VALUES (12, 25, 74);
INSERT INTO Employees (employee_id, name, team) VALUES (24, 'DevA', 'Team12');
INSERT INTO Employees (employee_id, name, team) VALUES (25, 'DevB', 'Team12');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (12, 24, 160);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (12, 25, 74);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (24, 'DevA', 'Team12');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (25, 'DevB', 'Team12');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (13, 26, 165);
INSERT INTO Project (project_id, employee_id, workload) VALUES (13, 27, 76);
INSERT INTO Employees (employee_id, name, team) VALUES (26, 'DevA', 'Team13');
INSERT INTO Employees (employee_id, name, team) VALUES (27, 'DevB', 'Team13');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (13, 26, 165);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (13, 27, 76);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (26, 'DevA', 'Team13');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (27, 'DevB', 'Team13');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (14, 28, 170);
INSERT INTO Project (project_id, employee_id, workload) VALUES (14, 29, 78);
INSERT INTO Employees (employee_id, name, team) VALUES (28, 'DevA', 'Team14');
INSERT INTO Employees (employee_id, name, team) VALUES (29, 'DevB', 'Team14');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (14, 28, 170);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (14, 29, 78);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (28, 'DevA', 'Team14');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (29, 'DevB', 'Team14');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (15, 30, 175);
INSERT INTO Project (project_id, employee_id, workload) VALUES (15, 31, 80);
INSERT INTO Employees (employee_id, name, team) VALUES (30, 'DevA', 'Team15');
INSERT INTO Employees (employee_id, name, team) VALUES (31, 'DevB', 'Team15');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (15, 30, 175);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (15, 31, 80);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (30, 'DevA', 'Team15');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (31, 'DevB', 'Team15');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (16, 32, 180);
INSERT INTO Project (project_id, employee_id, workload) VALUES (16, 33, 82);
INSERT INTO Employees (employee_id, name, team) VALUES (32, 'DevA', 'Team16');
INSERT INTO Employees (employee_id, name, team) VALUES (33, 'DevB', 'Team16');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (16, 32, 180);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (16, 33, 82);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (32, 'DevA', 'Team16');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (33, 'DevB', 'Team16');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (17, 34, 185);
INSERT INTO Project (project_id, employee_id, workload) VALUES (17, 35, 84);
INSERT INTO Employees (employee_id, name, team) VALUES (34, 'DevA', 'Team17');
INSERT INTO Employees (employee_id, name, team) VALUES (35, 'DevB', 'Team17');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (17, 34, 185);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (17, 35, 84);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (34, 'DevA', 'Team17');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (35, 'DevB', 'Team17');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (18, 36, 190);
INSERT INTO Project (project_id, employee_id, workload) VALUES (18, 37, 86);
INSERT INTO Employees (employee_id, name, team) VALUES (36, 'DevA', 'Team18');
INSERT INTO Employees (employee_id, name, team) VALUES (37, 'DevB', 'Team18');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (18, 36, 190);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (18, 37, 86);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (36, 'DevA', 'Team18');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (37, 'DevB', 'Team18');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (19, 38, 195);
INSERT INTO Project (project_id, employee_id, workload) VALUES (19, 39, 88);
INSERT INTO Employees (employee_id, name, team) VALUES (38, 'DevA', 'Team19');
INSERT INTO Employees (employee_id, name, team) VALUES (39, 'DevB', 'Team19');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (19, 38, 195);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (19, 39, 88);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (38, 'DevA', 'Team19');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (39, 'DevB', 'Team19');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (20, 40, 200);
INSERT INTO Project (project_id, employee_id, workload) VALUES (20, 41, 90);
INSERT INTO Employees (employee_id, name, team) VALUES (40, 'DevA', 'Team20');
INSERT INTO Employees (employee_id, name, team) VALUES (41, 'DevB', 'Team20');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (20, 40, 200);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (20, 41, 90);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (40, 'DevA', 'Team20');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (41, 'DevB', 'Team20');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (21, 42, 205);
INSERT INTO Project (project_id, employee_id, workload) VALUES (21, 43, 92);
INSERT INTO Employees (employee_id, name, team) VALUES (42, 'DevA', 'Team21');
INSERT INTO Employees (employee_id, name, team) VALUES (43, 'DevB', 'Team21');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (21, 42, 205);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (21, 43, 92);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (42, 'DevA', 'Team21');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (43, 'DevB', 'Team21');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (22, 44, 210);
INSERT INTO Project (project_id, employee_id, workload) VALUES (22, 45, 94);
INSERT INTO Employees (employee_id, name, team) VALUES (44, 'DevA', 'Team22');
INSERT INTO Employees (employee_id, name, team) VALUES (45, 'DevB', 'Team22');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (22, 44, 210);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (22, 45, 94);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (44, 'DevA', 'Team22');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (45, 'DevB', 'Team22');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (23, 46, 215);
INSERT INTO Project (project_id, employee_id, workload) VALUES (23, 47, 96);
INSERT INTO Employees (employee_id, name, team) VALUES (46, 'DevA', 'Team23');
INSERT INTO Employees (employee_id, name, team) VALUES (47, 'DevB', 'Team23');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (23, 46, 215);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (23, 47, 96);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (46, 'DevA', 'Team23');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (47, 'DevB', 'Team23');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (24, 48, 220);
INSERT INTO Project (project_id, employee_id, workload) VALUES (24, 49, 98);
INSERT INTO Employees (employee_id, name, team) VALUES (48, 'DevA', 'Team24');
INSERT INTO Employees (employee_id, name, team) VALUES (49, 'DevB', 'Team24');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (24, 48, 220);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (24, 49, 98);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (48, 'DevA', 'Team24');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (49, 'DevB', 'Team24');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Project (project_id, employee_id, workload) VALUES (25, 50, 225);
INSERT INTO Project (project_id, employee_id, workload) VALUES (25, 51, 100);
INSERT INTO Employees (employee_id, name, team) VALUES (50, 'DevA', 'Team25');
INSERT INTO Employees (employee_id, name, team) VALUES (51, 'DevB', 'Team25');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (25, 50, 225);
INSERT INTO [Project] ([project_id], [employee_id], [workload]) VALUES (25, 51, 100);
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (50, 'DevA', 'Team25');
INSERT INTO [Employees] ([employee_id], [name], [team]) VALUES (51, 'DevB', 'Team25');
```
