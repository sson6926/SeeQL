---
title: "Lương trung bình: Phòng ban so với công ty"
slug: "luong-trung-binh-phong-ban-so-voi-cong-ty"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "WINDOW FUNCTION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Salary`

| Column Name | Type |
| :--- | :--- |
| id | int |
| employee_id | int |
| amount | int |
| pay_date | date |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng chứa thông tin về mã khoản lương, mã nhân viên nhận lương, số tiền lương (`amount`) và ngày chi trả (`pay_date`).

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| department_id | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng biểu thị thông tin phòng ban (`department_id`) mà nhân viên đó trực thuộc.

Viết giải pháp SQL để so sánh mức lương trung bình của nhân viên trong từng phòng ban với mức lương trung bình của toàn công ty theo từng tháng chi trả (`pay_month` có định dạng `YYYY-MM`).

Bảng kết quả trả về gồm các cột:
- `pay_month`: Tháng chi trả lương theo định dạng `YYYY-MM`.
- `department_id`: Mã định danh phòng ban.
- `comparison`: Nhận một trong ba giá trị:
  - `'higher'` nếu lương trung bình của phòng ban trong tháng đó cao hơn lương trung bình toàn công ty.
  - `'lower'` nếu lương trung bình của phòng ban trong tháng đó thấp hơn lương trung bình toàn công ty.
  - `'same'` nếu lương trung bình của phòng ban bằng lương trung bình toàn công ty.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Salary`:

| id | employee_id | amount | pay_date |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 9000 | 2017/03/31 |
| 2 | 2 | 6000 | 2017/03/31 |
| 3 | 3 | 10000 | 2017/03/31 |
| 4 | 1 | 7000 | 2017/02/28 |
| 5 | 2 | 6000 | 2017/02/28 |
| 6 | 3 | 8000 | 2017/02/28 |

Bảng `Employee`:

| employee_id | department_id |
| :--- | :--- |
| 1 | 1 |
| 2 | 2 |
| 3 | 2 |

#### Kết quả đầu ra (Output):

| pay_month | department_id | comparison |
| :--- | :--- | :--- |
| 2017-02 | 1 | same |
| 2017-03 | 1 | higher |
| 2017-02 | 2 | same |
| 2017-03 | 2 | lower |

#### Giải thích:

- Trong tháng `2017-03`, lương trung bình của công ty là `(9000 + 6000 + 10000) / 3 = 8333.33`.
  - Phòng ban 1 chỉ có nhân viên 1, lương trung bình là `9000`, cao hơn mức trung bình của công ty nên hiển thị `'higher'`.
  - Phòng ban 2 có nhân viên 2 và 3, lương trung bình là `(6000 + 10000) / 2 = 8000`, thấp hơn mức trung bình của công ty nên hiển thị `'lower'`.
- Trong tháng `2017-02`, lương trung bình của công ty là `(7000 + 6000 + 8000) / 3 = 7000`.
  - Phòng ban 1 có lương trung bình là `7000`, bằng mức trung bình của công ty nên hiển thị `'same'`.
  - Phòng ban 2 có lương trung bình là `(6000 + 8000) / 2 = 7000`, bằng mức trung bình của công ty nên hiển thị `'same'`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH dept_avg AS (
    SELECT DATE_FORMAT(s.pay_date, '%Y-%m') AS pay_month, e.department_id, AVG(s.amount) AS dept_avg_amount
    FROM Salary s
    JOIN Employee e ON s.employee_id = e.employee_id
    GROUP BY DATE_FORMAT(s.pay_date, '%Y-%m'), e.department_id
),
comp_avg AS (
    SELECT DATE_FORMAT(pay_date, '%Y-%m') AS pay_month, AVG(amount) AS comp_avg_amount
    FROM Salary
    GROUP BY DATE_FORMAT(pay_date, '%Y-%m')
)
SELECT d.pay_month, d.department_id,
    CASE 
        WHEN d.dept_avg_amount > c.comp_avg_amount THEN 'higher'
        WHEN d.dept_avg_amount < c.comp_avg_amount THEN 'lower'
        ELSE 'same'
    END AS comparison
FROM dept_avg d
JOIN comp_avg c ON d.pay_month = c.pay_month;
```

```sql:solution:mssql
WITH dept_avg AS (
    SELECT FORMAT(s.pay_date, 'yyyy-MM') AS pay_month, e.department_id, AVG(CAST(s.amount AS FLOAT)) AS dept_avg_amount
    FROM Salary s
    JOIN Employee e ON s.employee_id = e.employee_id
    GROUP BY FORMAT(s.pay_date, 'yyyy-MM'), e.department_id
),
comp_avg AS (
    SELECT FORMAT(pay_date, 'yyyy-MM') AS pay_month, AVG(CAST(amount AS FLOAT)) AS comp_avg_amount
    FROM Salary
    GROUP BY FORMAT(pay_date, 'yyyy-MM')
)
SELECT d.pay_month, d.department_id,
    CASE 
        WHEN d.dept_avg_amount > c.comp_avg_amount THEN 'higher'
        WHEN d.dept_avg_amount < c.comp_avg_amount THEN 'lower'
        ELSE 'same'
    END AS comparison
FROM dept_avg d
JOIN comp_avg c ON d.pay_month = c.pay_month;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Salary (
    id INT,
    employee_id INT,
    amount INT,
    pay_date DATE
);

CREATE TABLE IF NOT EXISTS Employee (
    employee_id INT,
    department_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salary')
CREATE TABLE [Salary] (
    [id] INT,
    [employee_id] INT,
    [amount] INT,
    [pay_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [employee_id] INT,
    [department_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 9000, '2017-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 6000, '2017-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 10000, '2017-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 1, 7000, '2017-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 2, 6000, '2017-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 3, 8000, '2017-02-28');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 9000, '2017-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 6000, '2017-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 10000, '2017-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 1, 7000, '2017-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 2, 6000, '2017-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 3, 8000, '2017-02-28');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
```

```testcase:002-sample:sample:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 5000, '2019-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 5000, '2019-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 5000, '2019-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 5000, '2019-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 2);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 10, 8500, '2020-05-15');
INSERT INTO Employee (employee_id, department_id) VALUES (10, 5);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 10, 8500, '2020-05-15');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 5);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 15000, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 15000, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 11, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 12, 12000, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (11, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (12, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 11, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 12, 12000, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (11, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (12, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 11, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 12, 6000, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (11, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (12, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 11, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 12, 6000, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (11, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (12, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 1, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 2, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 3, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 4, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 5, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 6, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 7, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 8, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 9, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 10, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 1, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 2, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (23, 3, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (24, 4, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (25, 5, 12000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (26, 6, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (27, 7, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (28, 8, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (29, 9, 12000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (30, 10, 12000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 1, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 2, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 3, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 4, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 5, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 6, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 7, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 8, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 9, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 10, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 1, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 2, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (23, 3, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (24, 4, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (25, 5, 12000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (26, 6, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (27, 7, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (28, 8, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (29, 9, 12000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (30, 10, 12000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 12000, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 5);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 5);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 12000, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 5);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 5);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 3000, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 3000, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 1, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 2, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 3, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 1, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 2, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 3, 9000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 1, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 2, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 3, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 1, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 2, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 3, 9000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 15000, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 15000, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 1, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 2, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 3, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 4, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 5, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 6, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 7, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 8, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 9, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 10, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 1, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 2, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (23, 3, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (24, 4, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (25, 5, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (26, 6, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (27, 7, 12000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (28, 8, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (29, 9, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (30, 10, 4500, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 1, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 2, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 3, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 4, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 5, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 6, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 7, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 8, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 9, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 10, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 1, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 2, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (23, 3, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (24, 4, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (25, 5, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (26, 6, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (27, 7, 12000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (28, 8, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (29, 9, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (30, 10, 4500, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 11, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 1, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 2, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 3, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 4, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 5, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 6, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 7, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 8, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 9, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 10, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 11, 3000, '2021-02-28');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (11, 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 11, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 1, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 2, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 3, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 4, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 5, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 6, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 7, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 8, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 9, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 10, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 11, 3000, '2021-02-28');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (11, 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 1, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 2, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 3, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 4, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 5, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 1, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 2, 12000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 3, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 4, 12000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 5, 6000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 3);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 1, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 2, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 3, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 4, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 5, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 1, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 2, 12000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 3, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 4, 12000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 5, 6000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 3);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 1, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 2, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 3, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 4, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 5, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 6, 6000, '2021-02-28');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 5);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 1, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 2, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 3, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 4, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 5, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 6, 6000, '2021-02-28');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 5);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 11, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 12, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 1, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 2, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 3, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 4, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 5, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 6, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 7, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 8, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 9, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 10, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (23, 11, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (24, 12, 3000, '2021-02-28');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 5);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 5);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (11, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (12, 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 11, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 12, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 1, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 2, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 3, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 4, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 5, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 6, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 7, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 8, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 9, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 10, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (23, 11, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (24, 12, 3000, '2021-02-28');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 5);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 5);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (11, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (12, 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 11, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 12, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 1, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 2, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 3, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 4, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 5, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 6, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 7, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 8, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 9, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 10, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (23, 11, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (24, 12, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (25, 1, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (26, 2, 15000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (27, 3, 15000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (28, 4, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (29, 5, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (30, 6, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (31, 7, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (32, 8, 15000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (33, 9, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (34, 10, 12000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (35, 11, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (36, 12, 7500, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (11, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (12, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 11, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 12, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 1, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 2, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 3, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 4, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 5, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 6, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 7, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 8, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 9, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 10, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (23, 11, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (24, 12, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (25, 1, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (26, 2, 15000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (27, 3, 15000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (28, 4, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (29, 5, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (30, 6, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (31, 7, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (32, 8, 15000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (33, 9, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (34, 10, 12000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (35, 11, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (36, 12, 7500, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (11, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (12, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 1, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 2, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 3, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 4, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 5, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 1, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 2, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 3, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 4, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 5, 6000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 1, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 2, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 3, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 4, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 5, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 1, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 2, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 3, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 4, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 5, 6000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 1, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 2, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 3, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 4, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 5, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 6, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 7, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 8, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 9, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 10, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 1, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 2, 15000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (23, 3, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (24, 4, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (25, 5, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (26, 6, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (27, 7, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (28, 8, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (29, 9, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (30, 10, 15000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 1, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 2, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 3, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 4, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 5, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 6, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 7, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 8, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 9, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 10, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 1, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 2, 15000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (23, 3, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (24, 4, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (25, 5, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (26, 6, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (27, 7, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (28, 8, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (29, 9, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (30, 10, 15000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 1, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 2, 4500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 3, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 4, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 5, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 6, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 7, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 8, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 9, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 10, 4500, '2021-02-28');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 1, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 2, 4500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 3, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 4, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 5, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 6, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 7, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 8, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 9, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 10, 4500, '2021-02-28');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 1, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 2, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 3, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 4, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 5, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 6, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 7, 9000, '2021-02-28');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 7500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 1, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 2, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 3, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 4, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 5, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 6, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 7, 9000, '2021-02-28');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 7, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 8, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 9, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (10, 10, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (11, 11, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (12, 1, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (13, 2, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (14, 3, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (15, 4, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (16, 5, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (17, 6, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (18, 7, 15000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (19, 8, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (20, 9, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (21, 10, 6000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (22, 11, 3000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (23, 1, 3000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (24, 2, 15000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (25, 3, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (26, 4, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (27, 5, 6000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (28, 6, 4500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (29, 7, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (30, 8, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (31, 9, 9000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (32, 10, 15000, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (33, 11, 12000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (7, 4);
INSERT INTO Employee (employee_id, department_id) VALUES (8, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (9, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (10, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (11, 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 12000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 7, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 8, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 9, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (10, 10, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (11, 11, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (12, 1, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (13, 2, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (14, 3, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (15, 4, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (16, 5, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (17, 6, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (18, 7, 15000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (19, 8, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (20, 9, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (21, 10, 6000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (22, 11, 3000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (23, 1, 3000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (24, 2, 15000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (25, 3, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (26, 4, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (27, 5, 6000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (28, 6, 4500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (29, 7, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (30, 8, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (31, 9, 9000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (32, 10, 15000, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (33, 11, 12000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (7, 4);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (8, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (9, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (10, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (11, 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 1, 7500, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 2, 9000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 3, 12000, '2021-02-28');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (7, 1, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (8, 2, 7500, '2021-03-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (9, 3, 12000, '2021-03-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 3);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 4500, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 15000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 1, 7500, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 2, 9000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 3, 12000, '2021-02-28');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (7, 1, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (8, 2, 7500, '2021-03-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (9, 3, 12000, '2021-03-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 3);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (1, 1, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (2, 2, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (4, 4, 6000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (5, 5, 3000, '2021-01-31');
INSERT INTO Salary (id, employee_id, amount, pay_date) VALUES (6, 6, 4500, '2021-01-31');
INSERT INTO Employee (employee_id, department_id) VALUES (1, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (2, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (3, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (4, 1);
INSERT INTO Employee (employee_id, department_id) VALUES (5, 2);
INSERT INTO Employee (employee_id, department_id) VALUES (6, 1);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (1, 1, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (2, 2, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (3, 3, 9000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (4, 4, 6000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (5, 5, 3000, '2021-01-31');
INSERT INTO [Salary] ([id], [employee_id], [amount], [pay_date]) VALUES (6, 6, 4500, '2021-01-31');
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (1, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (2, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (3, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (4, 1);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (5, 2);
INSERT INTO [Employee] ([employee_id], [department_id]) VALUES (6, 1);
```
