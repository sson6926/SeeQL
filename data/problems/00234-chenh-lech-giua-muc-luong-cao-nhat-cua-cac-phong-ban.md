---
title: "Chênh lệch giữa mức lương cao nhất của các phòng ban"
slug: "chenh-lech-giua-muc-luong-cao-nhat-cua-cac-phong-ban"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY", "AGGREGATION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Salaries`

| Column Name | Type |
| :--- | :--- |
| emp_name | varchar |
| department | varchar |
| salary | int |

Cặp `(emp_name, department)` là khóa chính (sự kết hợp các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa tên nhân viên (`emp_name`), phòng ban (`department`) và mức lương (`salary`).  
Bảng luôn đảm bảo có ít nhất một bản ghi cho phòng ban **Engineering** và phòng ban **Marketing**.

Viết một giải pháp SQL để tính mức chênh lệch tuyệt đối giữa mức lương cao nhất trong phòng ban **Marketing** và phòng ban **Engineering**.

Xuất ra độ chênh lệch tuyệt đối này với tên cột là `salary_difference`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Salaries`:

| emp_name | department | salary |
| :--- | :--- | :--- |
| Kathy | Engineering | 50000 |
| Roy | Marketing | 30000 |
| Charles | Engineering | 45000 |
| Jack | Engineering | 85000 |
| Benjamin | Marketing | 34000 |
| Anthony | Marketing | 42000 |
| Edward | Engineering | 102000 |
| Terry | Engineering | 44000 |
| Evelyn | Marketing | 53000 |
| Arthur | Engineering | 32000 |

#### Kết quả đầu ra (Output):

| salary_difference |
| :--- |
| 49000 |

#### Giải thích:

- Mức lương cao nhất của phòng ban Engineering là 102,000 (của Edward).
- Mức lương cao nhất của phòng ban Marketing là 53,000 (của Evelyn).
- Độ chênh lệch tuyệt đối: |102000 - 53000| = 49,000.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    ABS(
        MAX(CASE WHEN department = 'Engineering' THEN salary END) -
        MAX(CASE WHEN department = 'Marketing' THEN salary END)
    ) AS salary_difference
FROM Salaries;
```

```sql:solution:mssql
SELECT
    ABS(
        MAX(CASE WHEN [department] = 'Engineering' THEN [salary] END) -
        MAX(CASE WHEN [department] = 'Marketing' THEN [salary] END)
    ) AS salary_difference
FROM [Salaries];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Salaries (
    emp_name VARCHAR(30),
    department VARCHAR(30),
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salaries')
CREATE TABLE [Salaries] (
    [emp_name] VARCHAR(30),
    [department] VARCHAR(30),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Kathy', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Roy', 'Marketing', 30000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Charles', 'Engineering', 45000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Jack', 'Engineering', 85000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Benjamin', 'Marketing', 34000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Anthony', 'Marketing', 42000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Edward', 'Engineering', 102000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Terry', 'Engineering', 44000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Evelyn', 'Marketing', 53000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Arthur', 'Engineering', 32000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Kathy', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Roy', 'Marketing', 30000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Charles', 'Engineering', 45000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Jack', 'Engineering', 85000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Benjamin', 'Marketing', 34000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Anthony', 'Marketing', 42000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Edward', 'Engineering', 102000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Terry', 'Engineering', 44000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Evelyn', 'Marketing', 53000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Arthur', 'Engineering', 32000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Alice', 'Engineering', 80000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Bob', 'Marketing', 60000);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Alice', 'Engineering', 80000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Bob', 'Marketing', 60000);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Emp1', 'Engineering', 70000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Emp2', 'Marketing', 70000);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Emp1', 'Engineering', 70000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Emp2', 'Marketing', 70000);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Emp1', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Emp2', 'Marketing', 90000);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Emp1', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Emp2', 'Marketing', 90000);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('John', 'Engineering', 100000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Jane', 'Marketing', 40000);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('John', 'Engineering', 100000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Jane', 'Marketing', 40000);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 80000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E2', 'Engineering', 80000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 60000);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 80000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E2', 'Engineering', 80000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 60000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 60000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 90000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M2', 'Marketing', 90000);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 60000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 90000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M2', 'Marketing', 90000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 10);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 15);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 10);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 15);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 50000000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 20000000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 50000000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 20000000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 80000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 60000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('H1', 'HR', 120000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('F1', 'Finance', 200000);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 80000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 60000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('H1', 'HR', 120000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('F1', 'Finance', 200000);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('O''Connor', 'Engineering', 95000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mary-Jane', 'Marketing', 75000);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('O''Connor', 'Engineering', 95000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mary-Jane', 'Marketing', 75000);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_1', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_2', 'Engineering', 60000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_3', 'Engineering', 70000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_4', 'Engineering', 80000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_5', 'Engineering', 90000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_1', 'Marketing', 38000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_2', 'Marketing', 46000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_3', 'Marketing', 54000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_4', 'Marketing', 62000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_5', 'Marketing', 70000);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_1', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_2', 'Engineering', 60000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_3', 'Engineering', 70000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_4', 'Engineering', 80000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_5', 'Engineering', 90000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_1', 'Marketing', 38000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_2', 'Marketing', 46000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_3', 'Marketing', 54000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_4', 'Marketing', 62000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_5', 'Marketing', 70000);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 100000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 100001);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 100000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 100001);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 1000000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 1000000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 200000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E2', 'Engineering', 150000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 100000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M2', 'Marketing', 90000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 200000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E2', 'Engineering', 150000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 100000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M2', 'Marketing', 90000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 0);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 0);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 0);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 40000);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 0);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 40000);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 40000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('S1', 'Sales', 500000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 40000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('S1', 'Sales', 500000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_1', 'Engineering', 23000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_2', 'Engineering', 26000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_3', 'Engineering', 29000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_4', 'Engineering', 32000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_5', 'Engineering', 35000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_6', 'Engineering', 38000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_7', 'Engineering', 41000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_8', 'Engineering', 44000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_9', 'Engineering', 47000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_10', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_Solo', 'Marketing', 45000);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_1', 'Engineering', 23000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_2', 'Engineering', 26000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_3', 'Engineering', 29000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_4', 'Engineering', 32000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_5', 'Engineering', 35000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_6', 'Engineering', 38000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_7', 'Engineering', 41000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_8', 'Engineering', 44000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_9', 'Engineering', 47000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_10', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_Solo', 'Marketing', 45000);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_1', 'Marketing', 23000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_2', 'Marketing', 26000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_3', 'Marketing', 29000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_4', 'Marketing', 32000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_5', 'Marketing', 35000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_6', 'Marketing', 38000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_7', 'Marketing', 41000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_8', 'Marketing', 44000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_9', 'Marketing', 47000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Mkt_10', 'Marketing', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Eng_Solo', 'Engineering', 45000);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_1', 'Marketing', 23000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_2', 'Marketing', 26000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_3', 'Marketing', 29000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_4', 'Marketing', 32000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_5', 'Marketing', 35000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_6', 'Marketing', 38000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_7', 'Marketing', 41000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_8', 'Marketing', 44000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_9', 'Marketing', 47000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Mkt_10', 'Marketing', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Eng_Solo', 'Engineering', 45000);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 0);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E2', 'Engineering', 60000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 0);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M2', 'Marketing', 60000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 0);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E2', 'Engineering', 60000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 0);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M2', 'Marketing', 60000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 13579);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 24680);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 13579);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 24680);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E1', 'Engineering', 55000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E2', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E3', 'Engineering', 55000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('E4', 'Engineering', 50000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M1', 'Marketing', 46000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M2', 'Marketing', 52000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M3', 'Marketing', 40000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('M4', 'Marketing', 46000);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E1', 'Engineering', 55000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E2', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E3', 'Engineering', 55000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('E4', 'Engineering', 50000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M1', 'Marketing', 46000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M2', 'Marketing', 52000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M3', 'Marketing', 40000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('M4', 'Marketing', 46000);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Alex', 'Engineering', 90000);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Alex', 'Marketing', 70000);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Alex', 'Engineering', 90000);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Alex', 'Marketing', 70000);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_1', 'Marketing', 32719);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_2', 'Sales', 35438);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_3', 'Sales', 38157);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_4', 'Engineering', 40876);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_5', 'Marketing', 43595);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_6', 'Sales', 46314);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_7', 'Sales', 49033);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_8', 'Engineering', 51752);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_9', 'Marketing', 54471);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_10', 'Sales', 57190);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_11', 'Sales', 59909);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_12', 'Engineering', 62628);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_13', 'Marketing', 65347);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_14', 'Sales', 68066);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_15', 'Sales', 70785);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_16', 'Engineering', 73504);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_17', 'Marketing', 76223);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_18', 'Sales', 78942);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_19', 'Sales', 81661);
INSERT INTO Salaries (emp_name, department, salary) VALUES ('Staff_20', 'Engineering', 84380);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_1', 'Marketing', 32719);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_2', 'Sales', 35438);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_3', 'Sales', 38157);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_4', 'Engineering', 40876);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_5', 'Marketing', 43595);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_6', 'Sales', 46314);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_7', 'Sales', 49033);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_8', 'Engineering', 51752);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_9', 'Marketing', 54471);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_10', 'Sales', 57190);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_11', 'Sales', 59909);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_12', 'Engineering', 62628);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_13', 'Marketing', 65347);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_14', 'Sales', 68066);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_15', 'Sales', 70785);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_16', 'Engineering', 73504);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_17', 'Marketing', 76223);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_18', 'Sales', 78942);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_19', 'Sales', 81661);
INSERT INTO [Salaries] ([emp_name], [department], [salary]) VALUES ('Staff_20', 'Engineering', 84380);
```
