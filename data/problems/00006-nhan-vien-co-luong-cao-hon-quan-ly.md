---
title: "Nhân viên có lương cao hơn quản lý"
slug: "nhan-vien-co-luong-cao-hon-quan-ly"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN"]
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
Mỗi dòng trong bảng chứa thông tin về ID nhân viên, tên nhân viên, mức lương và ID người quản lý (`managerId`).

Viết câu lệnh SQL để tìm những nhân viên có mức lương cao hơn người quản lý trực tiếp của họ.

Trả về bảng kết quả gồm cột `Employee` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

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

Joe có mức lương 70000, cao hơn mức lương của người quản lý là Sam (60000).  
Henry có mức lương 80000, thấp hơn mức lương của người quản lý là Max (90000).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT e1.name AS Employee
FROM Employee e1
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
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'Joe', 70000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Henry', 80000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'Sam', 60000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Max', 90000, NULL);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Joe', 70000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Henry', 80000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'Sam', 60000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Max', 90000, NULL);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'Alice', 50000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Bob', 60000, NULL);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Alice', 50000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Bob', 60000, NULL);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'Alice', 60000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Bob', 60000, NULL);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Alice', 60000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Bob', 60000, NULL);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'Boss', 100000, NULL);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Boss', 100000, NULL);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'Joe', 90000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Boss', 50000, NULL);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'Joe', 90000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Boss', 50000, NULL);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'E1', 30000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'E2', 20000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'E3', 10000, NULL);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'E1', 30000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'E2', 20000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'E3', 10000, NULL);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'E1', 10000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'E2', 20000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'E3', 30000, NULL);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'E1', 10000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'E2', 20000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'E3', 30000, NULL);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'A', 80000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'B', 85000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'Boss', 70000, NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'A', 80000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'B', 85000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'Boss', 70000, NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'A', 50000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'B', 60000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'Boss', 70000, NULL);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'A', 50000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'B', 60000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'Boss', 70000, NULL);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 141000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 60000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 103000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 103000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 119000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 32000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 80000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 31000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 107000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 136000, 8);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 129000, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 141000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 103000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 103000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 119000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 32000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 80000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 31000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 107000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 136000, 8);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 129000, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 109000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 58000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 109000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 116000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 110000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 110000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 35000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 130000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 34000, 8);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 123000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 41000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 71000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (13, 'George13', 83000, 12);
INSERT INTO Employee (id, name, salary, managerId) VALUES (14, 'Ringo14', 55000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (15, 'David15', 130000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (16, 'Sarah16', 76000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (17, 'Emma17', 136000, 9);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 109000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 58000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 109000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 116000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 110000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 110000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 35000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 130000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 34000, 8);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 123000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 41000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 71000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (13, 'George13', 83000, 12);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (14, 'Ringo14', 55000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (15, 'David15', 130000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (16, 'Sarah16', 76000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (17, 'Emma17', 136000, 9);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 112000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 133000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 125000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 132000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 89000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 48000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 140000, 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 112000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 133000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 125000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 132000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 89000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 48000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 140000, 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 130000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 41000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 31000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 98000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 88000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 116000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 116000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 104000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 135000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 43000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 90000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 109000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (13, 'George13', 71000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (14, 'Ringo14', 58000, 10);
INSERT INTO Employee (id, name, salary, managerId) VALUES (15, 'David15', 38000, 11);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 130000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 41000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 31000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 98000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 88000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 116000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 116000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 104000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 135000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 43000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 90000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 109000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (13, 'George13', 71000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (14, 'Ringo14', 58000, 10);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (15, 'David15', 38000, 11);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 139000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 113000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 44000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 35000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 68000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 44000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 60000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 47000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 88000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 115000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 83000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 125000, 10);
INSERT INTO Employee (id, name, salary, managerId) VALUES (13, 'George13', 49000, 12);
INSERT INTO Employee (id, name, salary, managerId) VALUES (14, 'Ringo14', 113000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (15, 'David15', 136000, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 139000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 113000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 44000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 35000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 68000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 44000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 60000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 47000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 88000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 115000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 83000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 125000, 10);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (13, 'George13', 49000, 12);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (14, 'Ringo14', 113000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (15, 'David15', 136000, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 132000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 34000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 57000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 86000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 139000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 42000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 77000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 112000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 37000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 65000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 45000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 41000, 8);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 132000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 34000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 57000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 86000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 139000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 42000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 77000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 112000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 37000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 65000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 45000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 41000, 8);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 107000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 36000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 61000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 130000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 38000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 56000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 57000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 59000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 129000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 130000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 30000, 10);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 139000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (13, 'George13', 46000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (14, 'Ringo14', 62000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (15, 'David15', 52000, 13);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 107000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 36000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 61000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 130000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 38000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 56000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 57000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 59000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 129000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 130000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 30000, 10);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 139000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (13, 'George13', 46000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (14, 'Ringo14', 62000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (15, 'David15', 52000, 13);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 83000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 31000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 131000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 105000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 32000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 63000, 2);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 83000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 31000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 131000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 105000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 32000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 63000, 2);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 96000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 97000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 125000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 90000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 129000, 4);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 96000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 97000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 125000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 90000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 129000, 4);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 145000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 87000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 108000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 123000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 88000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 37000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 138000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 84000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 92000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 39000, 8);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 145000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 87000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 108000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 123000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 88000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 37000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 138000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 84000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 92000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 39000, 8);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 121000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 38000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 65000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 111000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 78000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 97000, 5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 121000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 38000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 65000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 111000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 78000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 97000, 5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 138000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 42000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 139000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 113000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 85000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 59000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 73000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 88000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 83000, 7);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 138000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 42000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 139000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 113000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 85000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 59000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 73000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 88000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 83000, 7);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 92000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 84000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 115000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 77000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 117000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 38000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 136000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 41000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 42000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 133000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 101000, 3);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 105000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (13, 'George13', 101000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (14, 'Ringo14', 115000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (15, 'David15', 82000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (16, 'Sarah16', 115000, 6);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 92000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 84000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 115000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 77000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 117000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 38000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 136000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 41000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 42000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 133000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 101000, 3);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 105000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (13, 'George13', 101000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (14, 'Ringo14', 115000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (15, 'David15', 82000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (16, 'Sarah16', 115000, 6);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 134000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 66000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 75000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 103000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 49000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 58000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 74000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (8, 'Oliver8', 101000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (9, 'Lucas9', 44000, 6);
INSERT INTO Employee (id, name, salary, managerId) VALUES (10, 'Mia10', 103000, 5);
INSERT INTO Employee (id, name, salary, managerId) VALUES (11, 'John11', 133000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (12, 'Paul12', 138000, 7);
INSERT INTO Employee (id, name, salary, managerId) VALUES (13, 'George13', 128000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (14, 'Ringo14', 108000, 10);
INSERT INTO Employee (id, name, salary, managerId) VALUES (15, 'David15', 112000, 11);
INSERT INTO Employee (id, name, salary, managerId) VALUES (16, 'Sarah16', 33000, 9);
INSERT INTO Employee (id, name, salary, managerId) VALUES (17, 'Emma17', 33000, 9);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 134000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 66000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 75000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 103000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 49000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 58000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 74000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (8, 'Oliver8', 101000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (9, 'Lucas9', 44000, 6);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (10, 'Mia10', 103000, 5);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (11, 'John11', 133000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (12, 'Paul12', 138000, 7);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (13, 'George13', 128000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (14, 'Ringo14', 108000, 10);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (15, 'David15', 112000, 11);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (16, 'Sarah16', 33000, 9);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (17, 'Emma17', 33000, 9);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, name, salary, managerId) VALUES (1, 'CEO', 114000, NULL);
INSERT INTO Employee (id, name, salary, managerId) VALUES (2, 'Paul2', 73000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (3, 'George3', 30000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (4, 'Ringo4', 48000, 1);
INSERT INTO Employee (id, name, salary, managerId) VALUES (5, 'David5', 38000, 4);
INSERT INTO Employee (id, name, salary, managerId) VALUES (6, 'Sarah6', 124000, 2);
INSERT INTO Employee (id, name, salary, managerId) VALUES (7, 'Emma7', 33000, 6);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (1, 'CEO', 114000, NULL);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (2, 'Paul2', 73000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (3, 'George3', 30000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (4, 'Ringo4', 48000, 1);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (5, 'David5', 38000, 4);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (6, 'Sarah6', 124000, 2);
INSERT INTO [Employee] ([id], [name], [salary], [managerId]) VALUES (7, 'Emma7', 33000, 6);
```
