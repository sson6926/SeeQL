---
title: "Tiền thưởng của nhân viên"
slug: "tien-thuong-cua-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| empId | int |
| name | varchar |
| supervisor | int |
| salary | int |

`empId` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về mã nhân viên, họ tên, mã người quản lý trực tiếp (`supervisor`) và mức lương của nhân viên đó.

Bảng: `Bonus`

| Column Name | Type |
| :--- | :--- |
| empId | int |
| bonus | int |

`empId` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`empId` là khóa ngoại tham chiếu đến cột `empId` của bảng `Employee`.  
Mỗi dòng trong bảng này chứa mã nhân viên và số tiền thưởng tương ứng của họ.

Viết truy vấn SQL để báo cáo tên (`name`) và số tiền thưởng (`bonus`) của những nhân viên thỏa mãn một trong hai điều kiện sau:
- Nhân viên có tiền thưởng **nhỏ hơn** `1000`.
- Nhân viên **không nhận được tiền thưởng** (giá trị thưởng là `null`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| empId | name | supervisor | salary |
| :--- | :--- | :--- | :--- |
| 3 | Brad | null | 4000 |
| 1 | John | 3 | 1000 |
| 2 | Dan | 3 | 2000 |
| 4 | Thomas | 3 | 4000 |

Bảng `Bonus`:

| empId | bonus |
| :--- | :--- |
| 2 | 500 |
| 4 | 2000 |

#### Kết quả đầu ra (Output):

| name | bonus |
| :--- | :--- |
| Brad | null |
| John | null |
| Dan | 500 |

#### Giải thích:

- Brad và John không có bản ghi trong bảng `Bonus`, do đó tiền thưởng là `null`.
- Dan có tiền thưởng 500 (< 1000).
- Thomas có tiền thưởng 2000 (>= 1000) nên không được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT e.name, b.bonus
FROM Employee e
LEFT JOIN Bonus b ON e.empId = b.empId
WHERE b.bonus < 1000 OR b.bonus IS NULL;
```

```sql:solution:mssql
SELECT e.[name], b.[bonus]
FROM [Employee] e
LEFT JOIN [Bonus] b ON e.[empId] = b.[empId]
WHERE b.[bonus] < 1000 OR b.[bonus] IS NULL;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (
    empId INT,
    name VARCHAR(255),
    supervisor INT,
    salary INT
);

CREATE TABLE IF NOT EXISTS Bonus (
    empId INT,
    bonus INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [empId] INT,
    [name] VARCHAR(255),
    [supervisor] INT,
    [salary] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Bonus')
CREATE TABLE [Bonus] (
    [empId] INT,
    [bonus] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Brad', NULL, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'John', 3, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Dan', 3, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Thomas', 3, 4000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 500);
INSERT INTO Bonus (empId, bonus) VALUES (4, 2000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Brad', NULL, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'John', 3, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Dan', 3, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Thomas', 3, 4000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 500);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 2000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alice', NULL, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Bob', 1, 3500);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 999);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alice', NULL, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Bob', 1, 3500);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 999);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 0);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (4, 1400);
INSERT INTO Bonus (empId, bonus) VALUES (5, 400);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 1400);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 400);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1350);
INSERT INTO Bonus (empId, bonus) VALUES (4, 420);
INSERT INTO Bonus (empId, bonus) VALUES (5, 0);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1350);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 420);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 0);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (7, 'George', 1, 7000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1300);
INSERT INTO Bonus (empId, bonus) VALUES (3, 440);
INSERT INTO Bonus (empId, bonus) VALUES (4, 0);
INSERT INTO Bonus (empId, bonus) VALUES (6, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (7, 1550);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (7, 'George', 1, 7000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1300);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 440);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (7, 1550);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (7, 'George', 1, 7000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (8, 'Hannah', 1, 8000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1250);
INSERT INTO Bonus (empId, bonus) VALUES (2, 460);
INSERT INTO Bonus (empId, bonus) VALUES (3, 0);
INSERT INTO Bonus (empId, bonus) VALUES (5, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (6, 1500);
INSERT INTO Bonus (empId, bonus) VALUES (7, 360);
INSERT INTO Bonus (empId, bonus) VALUES (8, 0);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (7, 'George', 1, 7000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (8, 'Hannah', 1, 8000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1250);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 460);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 1500);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (7, 360);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (8, 0);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 480);
INSERT INTO Bonus (empId, bonus) VALUES (2, 0);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 480);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 0);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 0);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1350);
INSERT INTO Bonus (empId, bonus) VALUES (4, 420);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1350);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 420);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1300);
INSERT INTO Bonus (empId, bonus) VALUES (3, 440);
INSERT INTO Bonus (empId, bonus) VALUES (4, 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1300);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 440);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1250);
INSERT INTO Bonus (empId, bonus) VALUES (2, 460);
INSERT INTO Bonus (empId, bonus) VALUES (3, 0);
INSERT INTO Bonus (empId, bonus) VALUES (5, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (6, 1500);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1250);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 460);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 1500);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (7, 'George', 1, 7000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 480);
INSERT INTO Bonus (empId, bonus) VALUES (2, 0);
INSERT INTO Bonus (empId, bonus) VALUES (4, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (5, 1450);
INSERT INTO Bonus (empId, bonus) VALUES (6, 380);
INSERT INTO Bonus (empId, bonus) VALUES (7, 0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (7, 'George', 1, 7000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 480);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 1450);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 380);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (7, 0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (7, 'George', 1, 7000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (8, 'Hannah', 1, 8000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 0);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (4, 1400);
INSERT INTO Bonus (empId, bonus) VALUES (5, 400);
INSERT INTO Bonus (empId, bonus) VALUES (6, 0);
INSERT INTO Bonus (empId, bonus) VALUES (8, 1000);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (7, 'George', 1, 7000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (8, 'Hannah', 1, 8000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 1400);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 400);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (8, 1000);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1000);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1000);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1300);
INSERT INTO Bonus (empId, bonus) VALUES (3, 440);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1300);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 440);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1250);
INSERT INTO Bonus (empId, bonus) VALUES (2, 460);
INSERT INTO Bonus (empId, bonus) VALUES (3, 0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1250);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 460);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 480);
INSERT INTO Bonus (empId, bonus) VALUES (2, 0);
INSERT INTO Bonus (empId, bonus) VALUES (4, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (5, 1450);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 480);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 1450);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 0);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (4, 1400);
INSERT INTO Bonus (empId, bonus) VALUES (5, 400);
INSERT INTO Bonus (empId, bonus) VALUES (6, 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 1400);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 400);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (7, 'George', 1, 7000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1350);
INSERT INTO Bonus (empId, bonus) VALUES (4, 420);
INSERT INTO Bonus (empId, bonus) VALUES (5, 0);
INSERT INTO Bonus (empId, bonus) VALUES (7, 1000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (7, 'George', 1, 7000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1350);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 420);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (7, 1000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (7, 'George', 1, 7000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (8, 'Hannah', 1, 8000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1300);
INSERT INTO Bonus (empId, bonus) VALUES (3, 440);
INSERT INTO Bonus (empId, bonus) VALUES (4, 0);
INSERT INTO Bonus (empId, bonus) VALUES (6, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (7, 1550);
INSERT INTO Bonus (empId, bonus) VALUES (8, 340);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (7, 'George', 1, 7000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (8, 'Hannah', 1, 8000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1300);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 440);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (7, 1550);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (8, 340);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1250);
INSERT INTO Bonus (empId, bonus) VALUES (2, 460);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1250);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 460);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 480);
INSERT INTO Bonus (empId, bonus) VALUES (2, 0);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 480);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 0);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 0);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (4, 1400);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 1400);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (3, 1350);
INSERT INTO Bonus (empId, bonus) VALUES (4, 420);
INSERT INTO Bonus (empId, bonus) VALUES (5, 0);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 1350);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 420);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (5, 0);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (2, 'Brian', 1, 2000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO Employee (empId, name, supervisor, salary) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO Bonus (empId, bonus) VALUES (1, 1000);
INSERT INTO Bonus (empId, bonus) VALUES (2, 1300);
INSERT INTO Bonus (empId, bonus) VALUES (3, 440);
INSERT INTO Bonus (empId, bonus) VALUES (4, 0);
INSERT INTO Bonus (empId, bonus) VALUES (6, 1000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (1, 'Alex', NULL, 1000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (2, 'Brian', 1, 2000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (3, 'Chloe', 1, 3000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (4, 'Daniel', 1, 4000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (5, 'Ethan', 1, 5000);
INSERT INTO [Employee] ([empId], [name], [supervisor], [salary]) VALUES (6, 'Fiona', 1, 6000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (1, 1000);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (2, 1300);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (3, 440);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (4, 0);
INSERT INTO [Bonus] ([empId], [bonus]) VALUES (6, 1000);
```
