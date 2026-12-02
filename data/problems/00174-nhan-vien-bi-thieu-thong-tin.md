---
title: "Nhân viên bị thiếu thông tin"
slug: "nhan-vien-bi-thieu-thong-tin"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "UNION", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về mã nhân viên `employee_id` và tên của nhân viên `name`.

Bảng: `Salaries`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| salary | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về mã nhân viên `employee_id` và mức lương `salary`.

Viết giải pháp SQL để tìm mã `employee_id` của tất cả các nhân viên bị **thiếu thông tin**. Một nhân viên bị coi là thiếu thông tin nếu:
- Thiếu thông tin về tên (có trong bảng `Salaries` nhưng không có trong bảng `Employees`), HOẶC
- Thiếu thông tin về mức lương (có trong bảng `Employees` nhưng không có trong bảng `Salaries`).

Trả về bảng kết quả gồm: `employee_id`, sắp xếp theo `employee_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | name |
| :--- | :--- |
| 2 | Crew |
| 4 | Haven |
| 5 | Kristian |

Bảng `Salaries`:

| employee_id | salary |
| :--- | :--- |
| 5 | 76071 |
| 1 | 22517 |
| 4 | 63539 |

#### Kết quả đầu ra (Output):

| employee_id |
| :--- |
| 1 |
| 2 |

#### Giải thích:

- Nhân viên 1: Có trong `Salaries` nhưng thiếu tên trong `Employees`.
- Nhân viên 2: Có trong `Employees` nhưng thiếu mức lương trong `Salaries`.
- Nhân viên 4 và 5: Có đầy đủ thông tin ở cả hai bảng.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT employee_id FROM Employees WHERE employee_id NOT IN (SELECT employee_id FROM Salaries)
UNION
SELECT employee_id FROM Salaries WHERE employee_id NOT IN (SELECT employee_id FROM Employees)
ORDER BY employee_id ASC;
```

```sql:solution:mssql
SELECT [employee_id] FROM [Employees] WHERE [employee_id] NOT IN (SELECT [employee_id] FROM [Salaries])
UNION
SELECT [employee_id] FROM [Salaries] WHERE [employee_id] NOT IN (SELECT [employee_id] FROM [Employees])
ORDER BY [employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Salaries (
    employee_id INT,
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salaries')
CREATE TABLE [Salaries] (
    [employee_id] INT,
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Crew');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Haven');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Kristian');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '76071');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '22517');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '63539');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Crew');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Haven');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Kristian');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '76071');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '22517');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '63539');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Alice');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '50000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Alice');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '50000');
```

```testcase:003-sample:sample:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Alice');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '60000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Alice');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '60000');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
INSERT INTO Salaries (employee_id, salary) VALUES ('9', '90000');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('9', '90000');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('6', 'Grace');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('6', 'Grace');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Salaries (employee_id, salary) VALUES ('6', '60000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('6', '60000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('6', 'Grace');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('6', 'Grace');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
INSERT INTO Salaries (employee_id, salary) VALUES ('9', '90000');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('9', '90000');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('6', 'Grace');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('6', 'Grace');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Salaries (employee_id, salary) VALUES ('6', '60000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('6', '60000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('6', 'Grace');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('6', 'Grace');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
INSERT INTO Salaries (employee_id, salary) VALUES ('9', '90000');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('9', '90000');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('6', 'Grace');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('6', 'Grace');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Salaries (employee_id, salary) VALUES ('6', '60000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('6', '60000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('6', 'Grace');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('6', 'Grace');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
INSERT INTO Employees (employee_id, name) VALUES ('7', 'Henry');
INSERT INTO Salaries (employee_id, salary) VALUES ('7', '70000');
INSERT INTO Employees (employee_id, name) VALUES ('8', 'Alice');
INSERT INTO Salaries (employee_id, salary) VALUES ('9', '90000');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('7', 'Henry');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('7', '70000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('8', 'Alice');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('9', '90000');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('2', '20000');
INSERT INTO Employees (employee_id, name) VALUES ('3', 'David');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Salaries (employee_id, salary) VALUES ('4', '40000');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('2', '20000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('3', 'David');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('4', '40000');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name) VALUES ('1', 'Bob');
INSERT INTO Salaries (employee_id, salary) VALUES ('1', '10000');
INSERT INTO Employees (employee_id, name) VALUES ('2', 'Charlie');
INSERT INTO Salaries (employee_id, salary) VALUES ('3', '30000');
INSERT INTO Employees (employee_id, name) VALUES ('4', 'Eva');
INSERT INTO Employees (employee_id, name) VALUES ('5', 'Frank');
INSERT INTO Salaries (employee_id, salary) VALUES ('5', '50000');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('1', 'Bob');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('1', '10000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('2', 'Charlie');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('3', '30000');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('4', 'Eva');
INSERT INTO [Employees] ([employee_id], [name]) VALUES ('5', 'Frank');
INSERT INTO [Salaries] ([employee_id], [salary]) VALUES ('5', '50000');
```
