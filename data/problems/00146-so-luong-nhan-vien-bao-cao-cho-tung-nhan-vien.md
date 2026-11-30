---
title: "Số lượng nhân viên báo cáo cho từng nhân viên"
slug: "so-luong-nhan-vien-bao-cao-cho-tung-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |
| reports_to | int |
| age | int |

`employee_id` là khóa chính của bảng này.  
Bảng này chứa thông tin về các nhân viên và mã định danh của người quản lý mà họ báo cáo công việc (`reports_to`). Một số nhân viên không báo cáo cho ai cả (`reports_to` là `null`).

Trong bài toán này, chúng ta định nghĩa **quản lý** (`manager`) là nhân viên có ít nhất một nhân viên khác báo cáo trực tiếp cho họ.

Viết giải pháp SQL để báo cáo mã định danh (`employee_id`) và tên (`name`) của tất cả các quản lý, số lượng nhân viên báo cáo trực tiếp cho họ (`reports_count`), cùng độ tuổi trung bình được làm tròn đến số nguyên gần nhất (`average_age`) của những nhân viên báo cáo trực tiếp đó.

Trả về bảng kết quả được sắp xếp theo `employee_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | name | reports_to | age |
| :--- | :--- | :--- | :--- |
| 9 | Hercy | null | 43 |
| 6 | Alice | 9 | 41 |
| 4 | Bob | 9 | 36 |
| 2 | Winston | null | 37 |

#### Kết quả đầu ra (Output):

| employee_id | name | reports_count | average_age |
| :--- | :--- | :--- | :--- |
| 9 | Hercy | 2 | 39 |

#### Giải thích:

- Hercy có 2 nhân viên báo cáo trực tiếp là Alice và Bob.
- Độ tuổi trung bình của họ là (41 + 36) / 2 = 38.5, làm tròn thành 39.
- Winston không có nhân viên nào báo cáo cho mình nên không phải là quản lý.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    e2.employee_id,
    e2.name,
    COUNT(e1.employee_id) AS reports_count,
    ROUND(AVG(e1.age)) AS average_age
FROM Employees e1
JOIN Employees e2 ON e1.reports_to = e2.employee_id
GROUP BY e2.employee_id, e2.name
ORDER BY e2.employee_id;
```

```sql:solution:mssql
SELECT
    e2.[employee_id],
    e2.[name],
    COUNT(e1.[employee_id]) AS reports_count,
    ROUND(AVG(e1.[age] * 1.0), 0) AS average_age
FROM [Employees] e1
JOIN [Employees] e2 ON e1.[reports_to] = e2.[employee_id]
GROUP BY e2.[employee_id], e2.[name]
ORDER BY e2.[employee_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    name VARCHAR(20),
    reports_to INT,
    age INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [name] VARCHAR(20),
    [reports_to] INT,
    [age] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Employees (employee_id, name, reports_to, age) values ('9', 'Hercy', NULL, '43');

insert into Employees (employee_id, name, reports_to, age) values ('6', 'Alice', '9', '41');

insert into Employees (employee_id, name, reports_to, age) values ('4', 'Bob', '9', '36');

insert into Employees (employee_id, name, reports_to, age) values ('2', 'Winston', NULL, '37');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('9', 'Hercy', NULL, '43');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('6', 'Alice', '9', '41');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('4', 'Bob', '9', '36');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('2', 'Winston', NULL, '37');
```

```testcase:002-sample:sample:mysql
insert into Employees (employee_id, name, reports_to, age) values ('9', 'Hercy', NULL, '43');

insert into Employees (employee_id, name, reports_to, age) values ('9', 'Hercy', NULL, '43');

insert into Employees (employee_id, name, reports_to, age) values ('6', 'Alice', '9', '41');

insert into Employees (employee_id, name, reports_to, age) values ('6', 'Alice', '9', '41');

insert into Employees (employee_id, name, reports_to, age) values ('4', 'Bob', '9', '36');

insert into Employees (employee_id, name, reports_to, age) values ('4', 'Bob', '9', '36');

insert into Employees (employee_id, name, reports_to, age) values ('2', 'Winston', NULL, '37');

insert into Employees (employee_id, name, reports_to, age) values ('2', 'Winston', NULL, '37');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('9', 'Hercy', NULL, '43');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('9', 'Hercy', NULL, '43');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('6', 'Alice', '9', '41');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('6', 'Alice', '9', '41');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('4', 'Bob', '9', '36');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('4', 'Bob', '9', '36');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('2', 'Winston', NULL, '37');

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('2', 'Winston', NULL, '37');
```

```testcase:003-sample:sample:mysql
insert into Employees (employee_id, name, reports_to, age) values ('9', 'Hercy', NULL, '43');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES ('9', 'Hercy', NULL, '43');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Boss', NULL, 50);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Worker', 1, 30);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Boss', NULL, 50);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Worker', 1, 30);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Solo', NULL, 40);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Solo', NULL, 40);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'CEO', NULL, 60);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Manager', 1, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Staff', 2, 25);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'CEO', NULL, 60);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Manager', 1, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Staff', 2, 25);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Boss', NULL, 40);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'E1', 1, 20);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'E2', 1, 21);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Boss', NULL, 40);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'E1', 1, 20);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'E2', 1, 21);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'M1', NULL, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'M2', NULL, 48);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'E1', 1, 30);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'E2', 2, 32);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'M1', NULL, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'M2', NULL, 48);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'E1', 1, 30);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'E2', 2, 32);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'BigBoss', NULL, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'A', 10, 22);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'B', 10, 24);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'C', 10, 26);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'D', 10, 28);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'E', 10, 30);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'BigBoss', NULL, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'A', 10, 22);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'B', 10, 24);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'C', 10, 26);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'D', 10, 28);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'E', 10, 30);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (90, 'Zack', NULL, 50);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Adam', NULL, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'SubA', 10, 25);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'SubZ', 90, 28);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (90, 'Zack', NULL, 50);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Adam', NULL, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'SubA', 10, 25);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'SubZ', 90, 28);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'George', NULL, 43);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Paul', NULL, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'David', 1, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'John', 1, 48);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'David', 2, 31);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'David', 2, 26);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'John', 1, 50);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'John', 2, 30);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'George', NULL, 43);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Paul', NULL, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'David', 1, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'John', 1, 48);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'David', 2, 31);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'David', 2, 26);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'John', 1, 50);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'John', 2, 30);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Ringo', NULL, 51);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Ringo', NULL, 46);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Emma', 2, 50);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Alex', 2, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Alex', 1, 43);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Paul', 1, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'John', 1, 43);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Alex', 2, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'George', 2, 42);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'John', 1, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Emma', 2, 26);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Paul', 1, 50);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'David', 2, 60);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Ringo', NULL, 51);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Ringo', NULL, 46);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Emma', 2, 50);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Alex', 2, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Alex', 1, 43);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Paul', 1, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'John', 1, 43);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Alex', 2, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'George', 2, 42);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'John', 1, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Emma', 2, 26);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Paul', 1, 50);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'David', 2, 60);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Chris', NULL, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Paul', NULL, 29);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'David', 1, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Emma', 2, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Alex', 2, 25);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'David', 1, 30);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'Emma', 1, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'David', 1, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Ringo', 2, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Chris', 1, 48);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'David', 1, 35);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Chris', NULL, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Paul', NULL, 29);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'David', 1, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Emma', 2, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Alex', 2, 25);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'David', 1, 30);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'Emma', 1, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'David', 1, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Ringo', 2, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Chris', 1, 48);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'David', 1, 35);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Emma', NULL, 49);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Ringo', NULL, 29);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'George', 1, 25);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'John', 1, 22);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Chris', 2, 50);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'John', 1, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'George', 1, 35);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Ringo', 1, 43);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'John', 1, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Sarah', 1, 31);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'John', 1, 58);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Paul', 1, 52);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'Emma', 1, 55);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Emma', NULL, 49);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Ringo', NULL, 29);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'George', 1, 25);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'John', 1, 22);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Chris', 2, 50);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'John', 1, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'George', 1, 35);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Ringo', 1, 43);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'John', 1, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Sarah', 1, 31);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'John', 1, 58);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Paul', 1, 52);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'Emma', 1, 55);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Alex', NULL, 60);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Alex', NULL, 54);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Alex', 1, 29);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'David', 1, 56);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Alex', 1, 49);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Alex', 2, 36);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'Emma', 1, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Alex', 2, 36);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Alex', 2, 33);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Sarah', 1, 57);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'David', 1, 25);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'John', 1, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'David', 1, 49);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (14, 'John', 1, 46);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Alex', NULL, 60);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Alex', NULL, 54);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Alex', 1, 29);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'David', 1, 56);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Alex', 1, 49);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Alex', 2, 36);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'Emma', 1, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Alex', 2, 36);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Alex', 2, 33);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Sarah', 1, 57);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'David', 1, 25);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'John', 1, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'David', 1, 49);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (14, 'John', 1, 46);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Alex', NULL, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Ringo', NULL, 60);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'John', 1, 34);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Chris', 1, 57);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Paul', 2, 40);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Chris', 2, 35);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'John', 1, 28);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Paul', 1, 57);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'David', 2, 59);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Emma', 2, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Chris', 2, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'John', 1, 33);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'Alex', 1, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (14, 'Chris', 1, 47);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Alex', NULL, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Ringo', NULL, 60);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'John', 1, 34);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Chris', 1, 57);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Paul', 2, 40);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Chris', 2, 35);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'John', 1, 28);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Paul', 1, 57);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'David', 2, 59);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Emma', 2, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Chris', 2, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'John', 1, 33);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'Alex', 1, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (14, 'Chris', 1, 47);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Paul', NULL, 39);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Chris', NULL, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Sarah', 2, 23);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'David', 1, 24);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Emma', 2, 34);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Chris', 2, 43);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'George', 1, 56);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Emma', 1, 46);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Chris', 1, 46);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Alex', 2, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Chris', 2, 24);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Paul', 2, 45);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Paul', NULL, 39);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Chris', NULL, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Sarah', 2, 23);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'David', 1, 24);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Emma', 2, 34);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Chris', 2, 43);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'George', 1, 56);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Emma', 1, 46);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Chris', 1, 46);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Alex', 2, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Chris', 2, 24);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Paul', 2, 45);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Sarah', NULL, 33);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Chris', NULL, 56);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'John', 2, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'David', 2, 52);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'David', 1, 26);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Sarah', 2, 22);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'Ringo', 1, 57);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Sarah', NULL, 33);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Chris', NULL, 56);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'John', 2, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'David', 2, 52);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'David', 1, 26);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Sarah', 2, 22);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'Ringo', 1, 57);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Sarah', NULL, 30);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'John', NULL, 28);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Chris', 2, 58);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'John', 2, 56);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Chris', 2, 37);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Chris', 1, 28);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'John', 2, 22);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Ringo', 2, 52);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Chris', 2, 37);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Chris', 1, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Sarah', 1, 51);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Emma', 2, 36);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'Alex', 2, 40);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Sarah', NULL, 30);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'John', NULL, 28);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Chris', 2, 58);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'John', 2, 56);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Chris', 2, 37);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Chris', 1, 28);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'John', 2, 22);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Ringo', 2, 52);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Chris', 2, 37);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Chris', 1, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Sarah', 1, 51);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Emma', 2, 36);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'Alex', 2, 40);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Ringo', NULL, 26);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'David', NULL, 37);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'John', 2, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Chris', 2, 33);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'John', 2, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Chris', 2, 40);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'John', 1, 28);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'David', 1, 36);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Ringo', 1, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'John', 2, 23);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Chris', 1, 39);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Emma', 1, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'Sarah', 1, 38);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (14, 'Ringo', 1, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (15, 'Emma', 1, 42);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Ringo', NULL, 26);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'David', NULL, 37);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'John', 2, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Chris', 2, 33);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'John', 2, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Chris', 2, 40);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'John', 1, 28);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'David', 1, 36);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Ringo', 1, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'John', 2, 23);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Chris', 1, 39);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Emma', 1, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'Sarah', 1, 38);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (14, 'Ringo', 1, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (15, 'Emma', 1, 42);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Emma', NULL, 26);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'George', NULL, 45);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'George', 1, 56);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Emma', 2, 25);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Chris', 1, 38);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Ringo', 1, 37);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'Emma', 1, 37);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Emma', NULL, 26);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'George', NULL, 45);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'George', 1, 56);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Emma', 2, 25);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Chris', 1, 38);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Ringo', 1, 37);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'Emma', 1, 37);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'George', NULL, 58);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'George', NULL, 36);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Ringo', 1, 23);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Alex', 1, 58);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'John', 1, 33);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'John', 1, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'John', 2, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'John', 2, 41);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Chris', 1, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'Sarah', 1, 28);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Sarah', 2, 34);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Chris', 1, 46);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'Emma', 2, 26);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'George', NULL, 58);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'George', NULL, 36);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Ringo', 1, 23);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Alex', 1, 58);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'John', 1, 33);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'John', 1, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'John', 2, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'John', 2, 41);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Chris', 1, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'Sarah', 1, 28);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Sarah', 2, 34);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Chris', 1, 46);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'Emma', 2, 26);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Sarah', NULL, 27);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Chris', NULL, 27);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'Emma', 1, 41);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Ringo', 1, 55);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'Emma', 1, 32);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Sarah', 1, 58);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'George', 1, 58);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'Emma', 2, 37);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Emma', 1, 35);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'David', 2, 41);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Sarah', 2, 54);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Sarah', 2, 49);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Sarah', NULL, 27);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Chris', NULL, 27);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'Emma', 1, 41);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Ringo', 1, 55);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'Emma', 1, 32);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Sarah', 1, 58);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'George', 1, 58);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'Emma', 2, 37);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Emma', 1, 35);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'David', 2, 41);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Sarah', 2, 54);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Sarah', 2, 49);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (1, 'Chris', NULL, 47);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (2, 'Emma', NULL, 44);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (3, 'George', 2, 42);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (4, 'Chris', 1, 43);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (5, 'George', 1, 27);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (6, 'Paul', 2, 37);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (7, 'Chris', 2, 39);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (8, 'David', 2, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (9, 'Sarah', 2, 25);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (10, 'John', 1, 29);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (11, 'Ringo', 1, 31);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (12, 'Emma', 2, 53);

INSERT INTO Employees (employee_id, name, reports_to, age) VALUES (13, 'Paul', 2, 40);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (1, 'Chris', NULL, 47);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (2, 'Emma', NULL, 44);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (3, 'George', 2, 42);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (4, 'Chris', 1, 43);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (5, 'George', 1, 27);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (6, 'Paul', 2, 37);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (7, 'Chris', 2, 39);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (8, 'David', 2, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (9, 'Sarah', 2, 25);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (10, 'John', 1, 29);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (11, 'Ringo', 1, 31);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (12, 'Emma', 2, 53);

INSERT INTO [Employees] ([employee_id], [name], [reports_to], [age]) VALUES (13, 'Paul', 2, 40);
```
