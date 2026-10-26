---
title: "Nhân viên có lương cao hơn quản lý"
slug: "nhan-vien-co-luong-cao-hon-quan-ly"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["Database", "SQL", "Self Join"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| salary | int |
| managerId | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này cho biết ID của nhân viên, tên, mức lương, và ID người quản lý trực tiếp của họ.

Viết giải pháp SQL để tìm tất cả các nhân viên có mức lương cao hơn người quản lý trực tiếp của mình.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | name | salary | managerId |
| :--- | :--- | :--- | :--- |
| 1 | Joe | 70000 | 3 |
| 2 | Henry | 80000 | 4 |
| 3 | Sam | 60000 | Null |
| 4 | Max | 90000 | Null |

#### Kết quả đầu ra (Output):

| Employee |
| :--- |
| Joe |

#### Giải thích:

Joe là nhân viên duy nhất có mức lương (70,000) cao hơn người quản lý của mình là Sam (60,000).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT e1.name AS Employee
FROM
    Employee e1
    JOIN Employee e2 ON e1.managerId = e2.id
WHERE e1.salary > e2.salary;
```

```sql:solution:mssql
SELECT e1.[name] AS [Employee]
FROM [Employee] e1
JOIN [Employee] e2 ON e1.[managerId] = e2.[id]
WHERE e1.[salary] > e2.[salary];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (id INT, name VARCHAR(255), salary INT, managerId INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [id] INT,
    [name] VARCHAR(255),
    [salary] INT,
    [managerId] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES ('1', 'Joe', '70000', '3');
INSERT INTO Employee (id, name, salary, managerId) VALUES ('2', 'Henry', '80000', '4');
INSERT INTO Employee (id, name, salary, managerId) VALUES ('3', 'Sam', '60000', NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES ('4', 'Max', '90000', NULL);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Joe', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Henry', 80000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'Sam', 60000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Max', 90000, NULL);
```

```testcase:002-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES ('1', 'Joe', '70000', '3');
INSERT INTO Employee (id, name, salary, managerId) VALUES ('2', 'Henry', '80000', '4');
INSERT INTO Employee (id, name, salary, managerId) VALUES ('3', 'Sam', '60000', NULL);
```

```testcase:002-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Joe', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Henry', 80000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'Sam', 60000, NULL);
```
