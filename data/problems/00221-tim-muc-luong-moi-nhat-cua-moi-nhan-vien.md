---
title: "Tìm mức lương mới nhất của mỗi nhân viên"
slug: "tim-muc-luong-moi-nhat-cua-moi-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Salary`

| Column Name | Type |
| :--- | :--- |
| emp_id | int |
| firstname | varchar |
| lastname | varchar |
| salary | int |
| department_id | varchar |

Cặp `(emp_id, salary)` là khóa chính (sự kết hợp của các cột chứa các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin chi tiết về nhân viên và mức lương hàng năm của họ. Tuy nhiên, một số bản ghi là dữ liệu cũ và chứa thông tin mức lương đã lỗi thời.

Viết một giải pháp SQL để tìm mức lương hiện tại (mới nhất) của mỗi nhân viên, giả định rằng mức lương của nhân viên tăng dần qua từng năm (tức mức lương cao nhất chính là mức lương hiện tại).

Xuất các cột: `emp_id`, `firstname`, `lastname`, `salary`, và `department_id`.

Trả về bảng kết quả được sắp xếp theo `emp_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Salary`:

| emp_id | firstname | lastname | salary | department_id |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Todd | Wilson | 110000 | D1006 |
| 1 | Todd | Wilson | 106119 | D1006 |
| 2 | Justin | Simon | 128922 | D1005 |
| 2 | Justin | Simon | 130000 | D1005 |
| 3 | Kelly | Rosario | 42689 | D1002 |
| 4 | Patricia | Powell | 162825 | D1004 |
| 4 | Patricia | Powell | 170000 | D1004 |
| 5 | Sherry | Golden | 44101 | D1002 |
| 6 | Natasha | Swanson | 79632 | D1005 |
| 6 | Natasha | Swanson | 90000 | D1005 |

#### Kết quả đầu ra (Output):

| emp_id | firstname | lastname | salary | department_id |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Todd | Wilson | 110000 | D1006 |
| 2 | Justin | Simon | 130000 | D1005 |
| 3 | Kelly | Rosario | 42689 | D1002 |
| 4 | Patricia | Powell | 170000 | D1004 |
| 5 | Sherry | Golden | 44101 | D1002 |
| 6 | Natasha | Swanson | 90000 | D1005 |

#### Giải thích:

- Nhân viên `emp_id = 1` có hai bản ghi với mức lương lần lượt là 110000 và 106119, mức lương mới nhất là 110000.
- Nhân viên `emp_id = 2` có mức lương mới nhất là 130000.
- Nhân viên `emp_id = 3` chỉ có một bản ghi, nên 42689 chính là mức lương hiện tại.
- Tương tự cho các nhân viên còn lại.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    emp_id,
    firstname,
    lastname,
    salary,
    department_id
FROM (
    SELECT
        emp_id,
        firstname,
        lastname,
        salary,
        department_id,
        ROW_NUMBER() OVER (PARTITION BY emp_id ORDER BY salary DESC) AS rn
    FROM Salary
) t
WHERE rn = 1
ORDER BY emp_id ASC;
```

```sql:solution:mssql
SELECT
    [emp_id],
    [firstname],
    [lastname],
    [salary],
    [department_id]
FROM (
    SELECT
        [emp_id],
        [firstname],
        [lastname],
        [salary],
        [department_id],
        ROW_NUMBER() OVER (PARTITION BY [emp_id] ORDER BY [salary] DESC) AS rn
    FROM [Salary]
) t
WHERE rn = 1
ORDER BY [emp_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Salary (
    emp_id INT,
    firstname VARCHAR(100),
    lastname VARCHAR(100),
    salary INT,
    department_id VARCHAR(100)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salary')
CREATE TABLE [Salary] (
    [emp_id] INT,
    [firstname] VARCHAR(100),
    [lastname] VARCHAR(100),
    [salary] INT,
    [department_id] VARCHAR(100)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Todd', 'Wilson', 110000, 'D1006');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Todd', 'Wilson', 106119, 'D1006');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Justin', 'Simon', 128922, 'D1005');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Justin', 'Simon', 130000, 'D1005');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Kelly', 'Rosario', 42689, 'D1002');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'Patricia', 'Powell', 162825, 'D1004');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'Patricia', 'Powell', 170000, 'D1004');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Sherry', 'Golden', 44101, 'D1002');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'Natasha', 'Swanson', 79632, 'D1005');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'Natasha', 'Swanson', 90000, 'D1005');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Todd', 'Wilson', 110000, 'D1006');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Todd', 'Wilson', 106119, 'D1006');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Justin', 'Simon', 128922, 'D1005');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Justin', 'Simon', 130000, 'D1005');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Kelly', 'Rosario', 42689, 'D1002');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'Patricia', 'Powell', 162825, 'D1004');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'Patricia', 'Powell', 170000, 'D1004');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Sherry', 'Golden', 44101, 'D1002');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'Natasha', 'Swanson', 79632, 'D1005');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'Natasha', 'Swanson', 90000, 'D1005');
```

```testcase:002-sample:sample:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Alice', 'Smith', 50000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Alice', 'Smith', 55000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Bob', 'Johnson', 60000, 'D2');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Alice', 'Smith', 50000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Alice', 'Smith', 55000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Bob', 'Johnson', 60000, 'D2');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Single', 'User', 100000, 'HR');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Single', 'User', 100000, 'HR');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'John', 'Doe', 30000, 'IT');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'John', 'Doe', 45000, 'IT');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'John', 'Doe', 60000, 'IT');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'John', 'Doe', 30000, 'IT');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'John', 'Doe', 45000, 'IT');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'John', 'Doe', 60000, 'IT');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'A', 'B', 80000, 'FIN');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'A', 'B', 70000, 'FIN');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'C', 'D', 90000, 'MKT');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'C', 'D', 85000, 'MKT');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'A', 'B', 80000, 'FIN');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'A', 'B', 70000, 'FIN');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'C', 'D', 90000, 'MKT');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'C', 'D', 85000, 'MKT');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Emp1', 'L1', 50000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Emp2', 'L2', 50000, 'D2');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Emp3', 'L3', 50000, 'D1');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Emp1', 'L1', 50000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Emp2', 'L2', 50000, 'D2');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Emp3', 'L3', 50000, 'D1');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'C', 'Z', 30000, 'D3');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'A', 'X', 10000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'B', 'Y', 20000, 'D2');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'A', 'X', 15000, 'D1');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'C', 'Z', 30000, 'D3');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'A', 'X', 10000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'B', 'Y', 20000, 'D2');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'A', 'X', 15000, 'D1');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Dev', 'One', 50000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Dev', 'One', 75000, 'D2');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Dev', 'One', 50000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Dev', 'One', 75000, 'D2');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Low', 'Earner', 1000, 'Ops');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Low', 'Earner', 1200, 'Ops');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Min', 'Wage', 800, 'Ops');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Low', 'Earner', 1000, 'Ops');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Low', 'Earner', 1200, 'Ops');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Min', 'Wage', 800, 'Ops');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'CEO', 'Big', 5000000, 'EXEC');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'CEO', 'Big', 4000000, 'EXEC');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'CTO', 'Tech', 3500000, 'EXEC');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'CEO', 'Big', 5000000, 'EXEC');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'CEO', 'Big', 4000000, 'EXEC');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'CTO', 'Tech', 3500000, 'EXEC');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'First1', 'Last1', 41000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'First2', 'Last2', 42000, 'D2');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'First3', 'Last3', 43000, 'D3');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'First4', 'Last4', 44000, 'D4');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'First5', 'Last5', 45000, 'D5');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'First1', 'Last1', 41000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'First2', 'Last2', 42000, 'D2');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'First3', 'Last3', 43000, 'D3');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'First4', 'Last4', 44000, 'D4');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'First5', 'Last5', 45000, 'D5');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Name1', 'Test', 35000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Name1', 'Test', 40000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Name1', 'Test', 45000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Name1', 'Test', 50000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Name2', 'Test', 35000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Name2', 'Test', 40000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Name2', 'Test', 45000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Name2', 'Test', 50000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Name3', 'Test', 35000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Name3', 'Test', 40000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Name3', 'Test', 45000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Name3', 'Test', 50000, 'D1');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Name1', 'Test', 35000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Name1', 'Test', 40000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Name1', 'Test', 45000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Name1', 'Test', 50000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Name2', 'Test', 35000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Name2', 'Test', 40000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Name2', 'Test', 45000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Name2', 'Test', 50000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Name3', 'Test', 35000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Name3', 'Test', 40000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Name3', 'Test', 45000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Name3', 'Test', 50000, 'D1');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'Ten', 'X', 20000, 'A');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'Ten', 'X', 25000, 'A');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (50, 'Fifty', 'Y', 60000, 'B');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (20, 'Twenty', 'Z', 40000, 'C');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'Ten', 'X', 20000, 'A');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'Ten', 'X', 25000, 'A');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (50, 'Fifty', 'Y', 60000, 'B');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (20, 'Twenty', 'Z', 40000, 'C');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'O''Connor', 'D''Souza', 70000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'O''Connor', 'D''Souza', 72000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Mary-Jane', 'Watson-Parker', 80000, 'D2');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'O''Connor', 'D''Souza', 70000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'O''Connor', 'D''Souza', 72000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Mary-Jane', 'Watson-Parker', 80000, 'D2');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Emp1', 'Worker', 25000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Emp2', 'Worker', 30000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Emp3', 'Worker', 20000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'Emp4', 'Worker', 25000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Emp5', 'Worker', 30000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'Emp6', 'Worker', 20000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (7, 'Emp7', 'Worker', 25000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (8, 'Emp8', 'Worker', 30000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (9, 'Emp9', 'Worker', 20000, 'D10');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'Emp10', 'Worker', 25000, 'D10');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Emp1', 'Worker', 25000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Emp2', 'Worker', 30000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Emp3', 'Worker', 20000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'Emp4', 'Worker', 25000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Emp5', 'Worker', 30000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'Emp6', 'Worker', 20000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (7, 'Emp7', 'Worker', 25000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (8, 'Emp8', 'Worker', 30000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (9, 'Emp9', 'Worker', 20000, 'D10');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'Emp10', 'Worker', 25000, 'D10');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Mark', 'Twain', 50000, 'Lit');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Mark', 'Twain', 90000, 'Lit');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Mark', 'Twain', 60000, 'Lit');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Mark', 'Twain', 80000, 'Lit');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Mark', 'Twain', 50000, 'Lit');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Mark', 'Twain', 90000, 'Lit');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Mark', 'Twain', 60000, 'Lit');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Mark', 'Twain', 80000, 'Lit');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (101, 'Ana', 'Silva', 95000, 'Eng');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (102, 'Carlos', 'Gomez', 95000, 'Sales');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (101, 'Ana', 'Silva', 95000, 'Eng');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (102, 'Carlos', 'Gomez', 95000, 'Sales');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (9, 'Nine', 'N', 9000, 'D9');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (8, 'Eight', 'E', 8000, 'D8');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (7, 'Seven', 'S', 7000, 'D7');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (9, 'Nine', 'N', 9000, 'D9');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (8, 'Eight', 'E', 8000, 'D8');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (7, 'Seven', 'S', 7000, 'D7');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Active', 'Prog', 10000, 'Tech');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Active', 'Prog', 12000, 'Tech');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Active', 'Prog', 14000, 'Tech');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Active', 'Prog', 16000, 'Tech');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Active', 'Prog', 18000, 'Tech');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Static', 'Prog', 15000, 'Tech');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Active', 'Prog', 10000, 'Tech');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Active', 'Prog', 12000, 'Tech');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Active', 'Prog', 14000, 'Tech');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Active', 'Prog', 16000, 'Tech');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Active', 'Prog', 18000, 'Tech');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Static', 'Prog', 15000, 'Tech');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'John', 'Smith', 40000, 'HR');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'John', 'Smith', 50000, 'HR');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'John', 'Smith', 45000, 'IT');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'John', 'Smith', 55000, 'IT');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'John', 'Smith', 40000, 'HR');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'John', 'Smith', 50000, 'HR');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'John', 'Smith', 45000, 'IT');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'John', 'Smith', 55000, 'IT');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Intern', 'Unpaid', 0, 'D0');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Intern', 'Unpaid', 500, 'D0');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Intern', 'Unpaid', 0, 'D0');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Intern', 'Unpaid', 500, 'D0');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1000000, 'High', 'Id', 99000, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1000000, 'High', 'Id', 105000, 'D1');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1000000, 'High', 'Id', 99000, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1000000, 'High', 'Id', 105000, 'D1');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'F1', 'L1', 51200, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'F1', 'L1', 51600, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'F1', 'L1', 51400, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'F2', 'L2', 52200, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'F2', 'L2', 52600, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'F2', 'L2', 52400, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'F3', 'L3', 53200, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'F3', 'L3', 53600, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'F3', 'L3', 53400, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'F4', 'L4', 54200, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'F4', 'L4', 54600, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'F4', 'L4', 54400, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'F5', 'L5', 55200, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'F5', 'L5', 55600, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'F5', 'L5', 55400, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'F6', 'L6', 56200, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'F6', 'L6', 56600, 'Dept');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'F6', 'L6', 56400, 'Dept');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'F1', 'L1', 51200, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'F1', 'L1', 51600, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'F1', 'L1', 51400, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'F2', 'L2', 52200, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'F2', 'L2', 52600, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'F2', 'L2', 52400, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'F3', 'L3', 53200, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'F3', 'L3', 53600, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'F3', 'L3', 53400, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'F4', 'L4', 54200, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'F4', 'L4', 54600, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'F4', 'L4', 54400, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'F5', 'L5', 55200, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'F5', 'L5', 55600, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'F5', 'L5', 55400, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'F6', 'L6', 56200, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'F6', 'L6', 56600, 'Dept');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'F6', 'L6', 56400, 'Dept');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'A', 'A', 1, 'D');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'A', 'A', 100000000, 'D');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'B', 'B', 50, 'D');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'A', 'A', 1, 'D');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'A', 'A', 100000000, 'D');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'B', 'B', 50, 'D');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (1, 'Name1', 'Surname1', 30731, 'D2');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (2, 'Name2', 'Surname2', 31462, 'D3');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (3, 'Name3', 'Surname3', 32193, 'D4');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (4, 'Name4', 'Surname4', 32924, 'D5');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (5, 'Name5', 'Surname5', 33655, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (6, 'Name6', 'Surname6', 34386, 'D2');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (7, 'Name7', 'Surname7', 35117, 'D3');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (8, 'Name8', 'Surname8', 35848, 'D4');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (9, 'Name9', 'Surname9', 36579, 'D5');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (10, 'Name10', 'Surname10', 37310, 'D1');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (11, 'Name11', 'Surname11', 38041, 'D2');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (12, 'Name12', 'Surname12', 38772, 'D3');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (13, 'Name13', 'Surname13', 39503, 'D4');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (14, 'Name14', 'Surname14', 40234, 'D5');
INSERT INTO Salary (emp_id, firstname, lastname, salary, department_id) VALUES (15, 'Name15', 'Surname15', 40965, 'D1');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (1, 'Name1', 'Surname1', 30731, 'D2');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (2, 'Name2', 'Surname2', 31462, 'D3');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (3, 'Name3', 'Surname3', 32193, 'D4');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (4, 'Name4', 'Surname4', 32924, 'D5');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (5, 'Name5', 'Surname5', 33655, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (6, 'Name6', 'Surname6', 34386, 'D2');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (7, 'Name7', 'Surname7', 35117, 'D3');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (8, 'Name8', 'Surname8', 35848, 'D4');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (9, 'Name9', 'Surname9', 36579, 'D5');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (10, 'Name10', 'Surname10', 37310, 'D1');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (11, 'Name11', 'Surname11', 38041, 'D2');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (12, 'Name12', 'Surname12', 38772, 'D3');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (13, 'Name13', 'Surname13', 39503, 'D4');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (14, 'Name14', 'Surname14', 40234, 'D5');
INSERT INTO [Salary] ([emp_id], [firstname], [lastname], [salary], [department_id]) VALUES (15, 'Name15', 'Surname15', 40965, 'D1');
```
