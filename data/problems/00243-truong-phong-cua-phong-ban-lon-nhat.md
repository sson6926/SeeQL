---
title: "Trưởng phòng của phòng ban lớn nhất"
slug: "truong-phong-cua-phong-ban-lon-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "JOIN", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| emp_id | int |
| emp_name | varchar |
| dep_id | int |
| position | varchar |

`emp_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã nhân viên `emp_id`, tên nhân viên `emp_name`, mã phòng ban `dep_id` và chức vụ `position`.

Viết một giải pháp SQL để tìm **tên của trưởng phòng** (`position = 'Manager'`) thuộc **phòng ban có số lượng nhân viên lớn nhất**.  
Có thể có nhiều phòng ban lớn nhất nếu số lượng nhân viên trong các phòng ban đó bằng nhau.

Trả về bảng kết quả gồm hai cột `manager_name` và `dep_id`, được sắp xếp theo `dep_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| emp_id | emp_name | dep_id | position |
| :--- | :--- | :--- | :--- |
| 156 | Michael | 107 | Manager |
| 112 | Lucas | 107 | Consultant |
| 8 | Isabella | 101 | Manager |
| 160 | Joseph | 100 | Manager |
| 80 | Aiden | 100 | Engineer |
| 105 | Ethan | 107 | Administrator |
| 94 | Amelia | 100 | Analyst |
| 197 | Evelyn | 107 | Administrator |
| 47 | Liam | 107 | Analyst |

#### Kết quả đầu ra (Output):

| manager_name | dep_id |
| :--- | :--- |
| Michael | 107 |

#### Giải thích:

- Phòng ban `107` có 5 nhân viên: Michael (Manager), Lucas, Ethan, Evelyn, Liam.
- Phòng ban `100` có 3 nhân viên: Joseph (Manager), Aiden, Amelia.
- Phòng ban `101` có 1 nhân viên: Isabella (Manager).
Phòng ban 107 có nhiều nhân viên nhất (5 người). Trưởng phòng của phòng ban này là `Michael`.
Kết quả sắp xếp theo `dep_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH DepSizes AS (
    SELECT dep_id, COUNT(*) AS cnt
    FROM Employees
    GROUP BY dep_id
)
SELECT e.emp_name AS manager_name, e.dep_id
FROM Employees e
JOIN DepSizes d ON e.dep_id = d.dep_id
WHERE e.position = 'Manager'
  AND d.cnt = (SELECT MAX(cnt) FROM DepSizes)
ORDER BY e.dep_id ASC;
```

```sql:solution:mssql
WITH DepSizes AS (
    SELECT [dep_id], COUNT(*) AS cnt
    FROM [Employees]
    GROUP BY [dep_id]
)
SELECT e.[emp_name] AS manager_name, e.[dep_id]
FROM [Employees] e
JOIN DepSizes d ON e.[dep_id] = d.[dep_id]
WHERE e.[position] = 'Manager'
  AND d.cnt = (SELECT MAX(cnt) FROM DepSizes)
ORDER BY e.[dep_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    emp_id INT,
    emp_name VARCHAR(50),
    dep_id INT,
    position VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [emp_id] INT,
    [emp_name] VARCHAR(50),
    [dep_id] INT,
    [position] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (156, 'Michael', 107, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (112, 'Lucas', 107, 'Consultant');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (8, 'Isabella', 101, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (160, 'Joseph', 100, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (80, 'Aiden', 100, 'Engineer');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (105, 'Ethan', 107, 'Administrator');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (94, 'Amelia', 100, 'Analyst');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (197, 'Evelyn', 107, 'Administrator');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (47, 'Liam', 107, 'Analyst');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (156, 'Michael', 107, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (112, 'Lucas', 107, 'Consultant');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (8, 'Isabella', 101, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (160, 'Joseph', 100, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (80, 'Aiden', 100, 'Engineer');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (105, 'Ethan', 107, 'Administrator');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (94, 'Amelia', 100, 'Analyst');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (197, 'Evelyn', 107, 'Administrator');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (47, 'Liam', 107, 'Analyst');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (1, 'Alice', 1, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (2, 'Bob', 1, 'Engineer');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (3, 'Charlie', 2, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (4, 'David', 2, 'Clerk');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (1, 'Alice', 1, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (2, 'Bob', 1, 'Engineer');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (3, 'Charlie', 2, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (4, 'David', 2, 'Clerk');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (1, 'SingleBoss', 10, 'Manager');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (1, 'SingleBoss', 10, 'Manager');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (1, 'M1', 1, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (2, 'M2', 2, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (3, 'M3', 3, 'Manager');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (1, 'M1', 1, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (2, 'M2', 2, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (3, 'M3', 3, 'Manager');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 6, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 6, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 6, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 106, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 106, 'Staff');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 6, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 6, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 6, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 106, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 106, 'Staff');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 7, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 7, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 7, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 107, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 107, 'Staff');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 7, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 7, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 7, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 107, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 107, 'Staff');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 8, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 8, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 8, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 108, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 108, 'Staff');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 8, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 8, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 8, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 108, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 108, 'Staff');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 9, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 9, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 9, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 109, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 109, 'Staff');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 9, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 9, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 9, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 109, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 109, 'Staff');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 10, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 10, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 10, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 110, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 110, 'Staff');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 10, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 10, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 10, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 110, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 110, 'Staff');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 11, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 11, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 11, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 111, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 111, 'Staff');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 11, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 11, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 11, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 111, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 111, 'Staff');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 12, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 12, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 12, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 112, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 112, 'Staff');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 12, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 12, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 12, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 112, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 112, 'Staff');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 13, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 13, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 13, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 113, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 113, 'Staff');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 13, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 13, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 13, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 113, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 113, 'Staff');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 14, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 14, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 14, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 114, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 114, 'Staff');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 14, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 14, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 14, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 114, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 114, 'Staff');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 15, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 15, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 15, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 115, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 115, 'Staff');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 15, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 15, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 15, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 115, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 115, 'Staff');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 16, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 16, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 16, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 116, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 116, 'Staff');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 16, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 16, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 16, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 116, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 116, 'Staff');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 17, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 17, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 17, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 117, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 117, 'Staff');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 17, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 17, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 17, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 117, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 117, 'Staff');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 18, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 18, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 18, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 118, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 118, 'Staff');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 18, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 18, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 18, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 118, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 118, 'Staff');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 19, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 19, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 19, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 119, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 119, 'Staff');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 19, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 19, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 19, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 119, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 119, 'Staff');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 20, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 20, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 20, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 120, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 120, 'Staff');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 20, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 20, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 20, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 120, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 120, 'Staff');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 21, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 21, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 21, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 121, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 121, 'Staff');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 21, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 21, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 21, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 121, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 121, 'Staff');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 22, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 22, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 22, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 122, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 122, 'Staff');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 22, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 22, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 22, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 122, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 122, 'Staff');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 23, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 23, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 23, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 123, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 123, 'Staff');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 23, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 23, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 23, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 123, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 123, 'Staff');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 24, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 24, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 24, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 124, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 124, 'Staff');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 24, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 24, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 24, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 124, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 124, 'Staff');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (101, 'BossA', 25, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (102, 'StaffA1', 25, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (103, 'StaffA2', 25, 'Staff');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (201, 'BossB', 125, 'Manager');
INSERT INTO Employees (emp_id, emp_name, dep_id, position) VALUES (202, 'StaffB1', 125, 'Staff');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (101, 'BossA', 25, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (102, 'StaffA1', 25, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (103, 'StaffA2', 25, 'Staff');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (201, 'BossB', 125, 'Manager');
INSERT INTO [Employees] ([emp_id], [emp_name], [dep_id], [position]) VALUES (202, 'StaffB1', 125, 'Staff');
```
