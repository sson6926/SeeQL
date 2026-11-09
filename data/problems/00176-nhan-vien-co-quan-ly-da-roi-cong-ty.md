---
title: "Nhân viên có quản lý đã rời công ty"
slug: "nhan-vien-co-quan-ly-da-roi-cong-ty"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| name | varchar |
| manager_id | int |
| salary | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về mã nhân viên `employee_id`, tên nhân viên `name`, mã của người quản lý trực tiếp `manager_id`, và mức lương `salary`.  
Nếu nhân viên không có người quản lý, `manager_id` sẽ nhận giá trị `NULL`.

Viết giải pháp SQL để tìm mã `employee_id` của các nhân viên thỏa mãn tất cả các điều kiện sau:
1. Mức lương của nhân viên **nghiêm ngặt nhỏ hơn** `$30,000`.
2. Nhân viên có người quản lý trực tiếp (`manager_id IS NOT NULL`).
3. Người quản lý trực tiếp đó **đã rời khỏi công ty** (tức là giá trị `manager_id` không tồn tại trong danh sách `employee_id` của bảng `Employees`).

Trả về bảng kết quả gồm: `employee_id`, sắp xếp theo `employee_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | name | manager_id | salary |
| :--- | :--- | :--- | :--- |
| 3 | Mila | 9 | 60301 |
| 12 | Antonella | null | 31000 |
| 13 | Emery | null | 67084 |
| 1 | Kalel | 11 | 21241 |
| 9 | Mikaela | null | 50937 |
| 11 | Joziah | 6 | 28485 |

#### Kết quả đầu ra (Output):

| employee_id |
| :--- |
| 11 |

#### Giải thích:

- Nhân viên có mức lương dưới $30,000 gồm: `1` (lương 21241) và `11` (lương 28485).
- Quản lý của nhân viên `1` là nhân viên `11` (vẫn còn làm việc tại công ty trong bảng `Employees`).
- Quản lý của nhân viên `11` là nhân viên `6`. Nhưng không có nhân viên nào có `employee_id = 6` trong bảng (người này đã rời công ty).
- Do đó, chỉ có nhân viên `11` thỏa mãn tất cả điều kiện.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT employee_id
FROM Employees
WHERE salary < 30000
  AND manager_id IS NOT NULL
  AND manager_id NOT IN (
      SELECT employee_id
      FROM Employees
  )
ORDER BY employee_id ASC;
```

```sql:solution:mssql
SELECT [employee_id]
FROM [Employees]
WHERE [salary] < 30000
  AND [manager_id] IS NOT NULL
  AND [manager_id] NOT IN (
      SELECT [employee_id]
      FROM [Employees]
  )
ORDER BY [employee_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    name VARCHAR(20),
    manager_id INT,
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [name] VARCHAR(20),
    [manager_id] INT,
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'Mila', '9', '60301');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('12', 'Antonella', NULL, '31000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('13', 'Emery', NULL, '67084');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Kalel', '11', '21241');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('9', 'Mikaela', NULL, '50937');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('11', 'Joziah', '6', '28485');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'Mila', '9', '60301');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('12', 'Antonella', NULL, '31000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('13', 'Emery', NULL, '67084');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Kalel', '11', '21241');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('9', 'Mikaela', NULL, '50937');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('11', 'Joziah', '6', '28485');
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Alice', '2', '20000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Bob', NULL, '50000');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Alice', '2', '20000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Bob', NULL, '50000');
```

```testcase:003-sample:sample:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Alice', '99', '20000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Bob', '99', '25000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Alice', '99', '20000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Bob', '99', '25000');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', NULL, '35000');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', NULL, '35000');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', NULL, '30500');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', NULL, '30500');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '35000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '37500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', NULL, '40000');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '35000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '37500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', NULL, '40000');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', NULL, '35000');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', NULL, '35000');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', NULL, '30500');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', NULL, '30500');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '35000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '37500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', NULL, '40000');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '35000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '37500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', NULL, '40000');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', NULL, '35000');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', NULL, '35000');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', NULL, '30500');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', NULL, '30500');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '35000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '37500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', NULL, '40000');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '30000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '32500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '35000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '37500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', NULL, '40000');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('6', 'Grace', 7, '29000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('7', 'Henry', 999, '30500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('8', 'Alice', 9, '32000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('9', 'Bob', NULL, '33500');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '27500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '22500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '25000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '27500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', NULL, '30000');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('3', 'David', 999, '24500');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO Employees (employee_id, name, manager_id, salary) VALUES ('5', 'Frank', NULL, '27500');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('1', 'Bob', 999, '21500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('2', 'Charlie', 3, '23000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('3', 'David', 999, '24500');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('4', 'Eva', 5, '26000');
INSERT INTO [Employees] ([employee_id], [name], [manager_id], [salary]) VALUES ('5', 'Frank', NULL, '27500');
```
