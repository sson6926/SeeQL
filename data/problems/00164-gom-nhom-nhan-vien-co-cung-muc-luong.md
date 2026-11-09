---
title: "Gom nhóm nhân viên có cùng mức lương"
slug: "gom-nhom-nhan-vien-co-cung-muc-luong"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |
| salary | int |

`employee_id` là cột có giá trị duy nhất (unique) của bảng này.  
Mỗi dòng chứa thông tin về mã nhân viên `employee_id`, tên nhân viên `name`, và mức lương `salary`.

Một công ty muốn phân chia các nhân viên vào các nhóm (team) làm việc theo các quy tắc sau:
1. Mỗi nhóm phải có **ít nhất hai nhân viên**.
2. Tất cả các nhân viên trong cùng một nhóm phải có **mức lương hoàn toàn bằng nhau**.
3. Tất cả các nhân viên có cùng mức lương phải thuộc về **cùng một nhóm**.
4. Mã định danh của nhóm (`team_id`) được đánh số bắt đầu từ `1`, gán theo thứ tự mức lương của nhóm tăng dần. Nhóm có mức lương thấp nhất nhận `team_id = 1`, tiếp theo là `2`, `3`,...
5. Những nhân viên có mức lương độc nhất (không trùng với bất kỳ ai khác) sẽ **không được phân vào nhóm nào** và không xuất hiện trong kết quả.

Viết giải pháp SQL để tìm danh sách nhân viên được phân nhóm kèm theo `team_id` của họ.

Trả về bảng kết quả gồm: `employee_id`, `name`, `salary`, `team_id`, sắp xếp theo `team_id` **tăng dần**. Nếu cùng `team_id`, sắp xếp theo `employee_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | name | salary |
| :--- | :--- | :--- |
| 2 | Meir | 3000 |
| 3 | Michael | 3000 |
| 7 | Addilyn | 7400 |
| 8 | Juan | 6100 |
| 9 | Kannon | 7400 |

#### Kết quả đầu ra (Output):

| employee_id | name | salary | team_id |
| :--- | :--- | :--- | :--- |
| 2 | Meir | 3000 | 1 |
| 3 | Michael | 3000 | 1 |
| 7 | Addilyn | 7400 | 2 |
| 9 | Kannon | 7400 | 2 |

#### Giải thích:

- Meir (ID 2) và Michael (ID 3) đều có lương 3000 (ít nhất 2 người) -> Tạo thành nhóm 1 (`team_id = 1` vì mức lương 3000 là nhỏ nhất).
- Juan (ID 8) có mức lương 6100 duy nhất trong công ty -> Không được phân nhóm.
- Addilyn (ID 7) và Kannon (ID 9) đều có lương 7400 (ít nhất 2 người) -> Tạo thành nhóm 2 (`team_id = 2`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH QualifiedSalaries AS (
    SELECT salary
    FROM Employees
    GROUP BY salary
    HAVING COUNT(*) > 1
),
RankedTeams AS (
    SELECT
        salary,
        DENSE_RANK() OVER (ORDER BY salary ASC) AS team_id
    FROM QualifiedSalaries
)
SELECT
    e.employee_id,
    e.name,
    e.salary,
    r.team_id
FROM Employees e
INNER JOIN RankedTeams r ON e.salary = r.salary
ORDER BY r.team_id ASC, e.employee_id ASC;
```

```sql:solution:mssql
WITH QualifiedSalaries AS (
    SELECT [salary]
    FROM [Employees]
    GROUP BY [salary]
    HAVING COUNT(*) > 1
),
RankedTeams AS (
    SELECT
        [salary],
        DENSE_RANK() OVER (ORDER BY [salary] ASC) AS team_id
    FROM QualifiedSalaries
)
SELECT
    e.[employee_id],
    e.[name],
    e.[salary],
    r.team_id
FROM [Employees] e
INNER JOIN RankedTeams r ON e.[salary] = r.[salary]
ORDER BY r.team_id ASC, e.[employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    name VARCHAR(30),
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [name] VARCHAR(30),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Meir', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Michael', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Addilyn', '7400');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Juan', '6100');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Kannon', '7400');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Meir', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Michael', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Addilyn', '7400');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Juan', '6100');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Kannon', '7400');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Alice', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Bob', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Charlie', '7000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Alice', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Bob', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Charlie', '7000');
```

```testcase:003-sample:sample:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'David', '8000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Eva', '8000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'Frank', '8000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'David', '8000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Eva', '8000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'Frank', '8000');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Jack', '3000');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Jack', '3000');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '7000');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '7000');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '3000');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '3000');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '3000');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '3000');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '7000');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '7000');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '5000');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '5000');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Jack', '6000');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Jack', '6000');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '4000');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '4000');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '7000');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '7000');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '6000');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '6000');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '5000');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '5000');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '3000');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '3000');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Jack', '4000');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Jack', '4000');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '5000');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '5000');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '3000');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '3000');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '4000');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '4000');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '6000');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '6000');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '3000');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '3000');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '7000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('6', 'Grace', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('7', 'Henry', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('8', 'Ivy', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('9', 'Jack', '7000');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '7000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('6', 'Grace', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('7', 'Henry', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('8', 'Ivy', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('9', 'Jack', '7000');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '3000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '5000');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '3000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '5000');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, salary) VALUES ('1', 'Bob', '5000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('2', 'Charlie', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('3', 'David', '4000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('4', 'Eva', '6000');
INSERT INTO Employees (employee_id, name, salary) VALUES ('5', 'Frank', '3000');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('1', 'Bob', '5000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('2', 'Charlie', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('3', 'David', '4000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('4', 'Eva', '6000');
INSERT INTO [Employees] ([employee_id], [name], [salary]) VALUES ('5', 'Frank', '3000');
```
