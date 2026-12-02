---
title: "Quản lý có ít nhất 5 nhân viên trực tiếp"
slug: "quan-ly-co-it-nhat-5-nhan-vien-truc-tiep"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| department | varchar |
| managerId | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng ghi lại tên của một nhân viên, phòng ban và ID của người quản lý trực tiếp (`managerId`). Nếu `managerId` là null, nhân viên đó không có người quản lý trực tiếp.

Viết câu lệnh SQL để tìm những người quản lý có **ít nhất 5 nhân viên báo cáo trực tiếp**.

Trả về bảng kết quả gồm cột `name` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | name | department | managerId |
| :--- | :--- | :--- | :--- |
| 101 | John | A | Null |
| 102 | Dan | A | 101 |
| 103 | James | A | 101 |
| 104 | Amy | A | 101 |
| 105 | Anne | A | 101 |
| 106 | Ron | B | 101 |

#### Kết quả đầu ra (Output):

| name |
| :--- |
| John |

#### Giải thích:

John (id = 101) có 5 nhân viên báo cáo trực tiếp là Dan, James, Amy, Anne và Ron.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT m.name
FROM Employee m
JOIN Employee e ON m.id = e.managerId
GROUP BY m.id, m.name
HAVING COUNT(e.id) >= 5;
```

```sql:solution:mssql
SELECT m.[name]
FROM [Employee] m
JOIN [Employee] e ON m.[id] = e.[managerId]
GROUP BY m.[id], m.[name]
HAVING COUNT(e.[id]) >= 5;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (id INT, name VARCHAR(255), department VARCHAR(255), managerId INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [id] INT,
    [name] VARCHAR(255),
    [department] VARCHAR(255),
    [managerId] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (101, 'John', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (102, 'Dan', 'A', 101);
INSERT INTO Employee (id, name, department, managerId) VALUES (103, 'James', 'A', 101);
INSERT INTO Employee (id, name, department, managerId) VALUES (104, 'Amy', 'A', 101);
INSERT INTO Employee (id, name, department, managerId) VALUES (105, 'Anne', 'A', 101);
INSERT INTO Employee (id, name, department, managerId) VALUES (106, 'Ron', 'B', 101);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (101, 'John', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (102, 'Dan', 'A', 101);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (103, 'James', 'A', 101);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (104, 'Amy', 'A', 101);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (105, 'Anne', 'A', 101);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (106, 'Ron', 'B', 101);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Boss', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'E1', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'E2', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'E3', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'E4', 'A', 1);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Boss', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'E1', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'E2', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'E3', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'E4', 'A', 1);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'BigBoss', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'E1', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'E2', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'E3', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'E4', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'E5', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'E6', 'A', 1);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'BigBoss', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'E1', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'E2', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'E3', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'E4', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'E5', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'E6', 'A', 1);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Solo', 'Dept', NULL);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Solo', 'Dept', NULL);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Mgr1', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Mgr2', 'B', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'E1', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'E2', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'E3', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'E4', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'E5', 'A', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (21, 'F1', 'B', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (22, 'F2', 'B', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (23, 'F3', 'B', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (24, 'F4', 'B', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (25, 'F5', 'B', 2);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Mgr1', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Mgr2', 'B', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'E1', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'E2', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'E3', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'E4', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'E5', 'A', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (21, 'F1', 'B', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (22, 'F2', 'B', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (23, 'F3', 'B', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (24, 'F4', 'B', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (25, 'F5', 'B', 2);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Emp1', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Emp2', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Emp3', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emp4', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Emp5', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Emp6', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Emp7', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Emp8', 'A', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Emp9', 'A', NULL);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Emp1', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Emp2', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Emp3', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emp4', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Emp5', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Emp6', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Emp7', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Emp8', 'A', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Emp9', 'A', NULL);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'A', 'X', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'B', 'X', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'C', 'X', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'D', 'X', 3);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'A', 'X', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'B', 'X', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'C', 'X', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'D', 'X', 3);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Leader', 'Sales', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'A', 'Sales', 10);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'B', 'Sales', 10);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'C', 'Sales', 10);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'D', 'Sales', 10);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'E', 'Sales', 10);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'F', 'Sales', 10);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'G', 'Sales', 10);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Leader', 'Sales', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'A', 'Sales', 10);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'B', 'Sales', 10);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'C', 'Sales', 10);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'D', 'Sales', 10);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'E', 'Sales', 10);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'F', 'Sales', 10);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'G', 'Sales', 10);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'M', 'Ops', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'N', 'Ops', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'P', 'Ops', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Q', 'Ops', 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'M', 'Ops', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'N', 'Ops', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'P', 'Ops', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Q', 'Ops', 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', 3);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', 3);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (18, 'Gina18', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (19, 'Harry19', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (20, 'Ivy20', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (21, 'Jack21', 'Tech', NULL);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (18, 'Gina18', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (19, 'Harry19', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (20, 'Ivy20', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (21, 'Jack21', 'Tech', NULL);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (18, 'Gina18', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (19, 'Harry19', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (20, 'Ivy20', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (21, 'Jack21', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (22, 'Kate22', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (23, 'Leo23', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (24, 'Alex24', 'Tech', NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (18, 'Gina18', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (19, 'Harry19', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (20, 'Ivy20', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (21, 'Jack21', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (22, 'Kate22', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (23, 'Leo23', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (24, 'Alex24', 'Tech', NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (18, 'Gina18', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (19, 'Harry19', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (20, 'Ivy20', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (21, 'Jack21', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (22, 'Kate22', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (23, 'Leo23', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (24, 'Alex24', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (25, 'Brian25', 'Tech', 2);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (18, 'Gina18', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (19, 'Harry19', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (20, 'Ivy20', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (21, 'Jack21', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (22, 'Kate22', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (23, 'Leo23', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (24, 'Alex24', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (25, 'Brian25', 'Tech', 2);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (18, 'Gina18', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (19, 'Harry19', 'Tech', 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (18, 'Gina18', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (19, 'Harry19', 'Tech', 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 1);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 1);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (18, 'Gina18', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (19, 'Harry19', 'Tech', 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (18, 'Gina18', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (19, 'Harry19', 'Tech', 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', NULL);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', NULL);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', NULL);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', NULL);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, name, department, managerId) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (8, 'Ivy8', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (10, 'Kate10', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (11, 'Leo11', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (12, 'Alex12', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO Employee (id, name, department, managerId) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO Employee (id, name, department, managerId) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (16, 'Emily16', 'Tech', 2);
INSERT INTO Employee (id, name, department, managerId) VALUES (17, 'Felix17', 'Tech', 3);
INSERT INTO Employee (id, name, department, managerId) VALUES (18, 'Gina18', 'Tech', 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (1, 'Chief', 'HQ', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (2, 'Chloe2', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (3, 'Dylan3', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (4, 'Emily4', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (5, 'Felix5', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (6, 'Gina6', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (7, 'Harry7', 'HQ', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (8, 'Ivy8', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (9, 'Jack9', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (10, 'Kate10', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (11, 'Leo11', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (12, 'Alex12', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (13, 'Brian13', 'Tech', NULL);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (14, 'Chloe14', 'Tech', 1);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (15, 'Dylan15', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (16, 'Emily16', 'Tech', 2);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (17, 'Felix17', 'Tech', 3);
INSERT INTO [Employee] ([id], [name], [department], [managerId]) VALUES (18, 'Gina18', 'Tech', 1);
```
