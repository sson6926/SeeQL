---
title: "Mức lương cao thứ hai"
slug: "muc-luong-cao-thu-hai"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Subquery"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| id | int |
| salary | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về mức lương của một nhân viên.

Viết câu lệnh SQL để tìm mức lương cao thứ hai **khác biệt (distinct)** từ bảng `Employee`. Nếu không tồn tại mức lương cao thứ hai, trả về giá trị `null`.

Định dạng kết quả trả về như trong các ví dụ dưới đây.

---

### Ví dụ minh họa 1 (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | salary |
| :--- | :--- |
| 1 | 100 |
| 2 | 200 |
| 3 | 300 |

#### Kết quả đầu ra (Output):

| SecondHighestSalary |
| :--- |
| 200 |

---

### Ví dụ minh họa 2 (Example 2)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | salary |
| :--- | :--- |
| 1 | 100 |

#### Kết quả đầu ra (Output):

| SecondHighestSalary |
| :--- |
| null |

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    (
        SELECT DISTINCT salary
        FROM Employee
        ORDER BY salary DESC
        LIMIT 1, 1
    ) AS SecondHighestSalary;
```

```sql:solution:mssql
SELECT (
    SELECT MAX([salary])
    FROM [Employee]
    WHERE [salary] < (SELECT MAX([salary]) FROM [Employee])
) AS [SecondHighestSalary];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (id INT, salary INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [id] INT,
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (id, salary) VALUES ('1', '100');
INSERT INTO Employee (id, salary) VALUES ('2', '200');
INSERT INTO Employee (id, salary) VALUES ('3', '300');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 300);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES ('1', '100');
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES ('1', '100');
INSERT INTO Employee (id, salary) VALUES ('2', '200');
INSERT INTO Employee (id, salary) VALUES ('3', '300');
INSERT INTO Employee (id, salary) VALUES ('4', '300');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 300);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 300);
```
