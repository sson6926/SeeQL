---
title: "Tính lương nhân viên sau thuế"
slug: "tinh-luong-nhan-vien-sau-thue"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "CASE WHEN", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Salaries`

| Column Name | Type |
| :--- | :--- |
| company_id | int |
| employee_id | int |
| employee_name | varchar |
| salary | int |

Tổ hợp `(company_id, employee_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này chứa mã công ty `company_id`, mã nhân viên `employee_id`, tên nhân viên `employee_name` và mức lương `salary` trước thuế.

Tìm mức lương của các nhân viên sau khi đã khấu trừ thuế. Làm tròn lương sau thuế về **số nguyên gần nhất**.

Mức thuế suất của mỗi công ty được áp dụng chung cho tất cả nhân viên trong công ty đó dựa trên mức lương cao nhất (`max_salary`) của công ty:
- Thuế suất `0%` nếu mức lương cao nhất trong công ty nhỏ hơn `$1000`.
- Thuế suất `24%` (lương còn `76%`) nếu mức lương cao nhất nằm trong đoạn `[1000, 10000]`.
- Thuế suất `49%` (lương còn `51%`) nếu mức lương cao nhất lớn hơn `$10000`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Salaries`:

| company_id | employee_id | employee_name | salary |
| :--- | :--- | :--- | :--- |
| 1 | 1 | Tony | 2000 |
| 1 | 2 | Pronub | 21300 |
| 1 | 3 | Tyrion | 10800 |
| 2 | 1 | Pam | 300 |
| 2 | 7 | Bassem | 450 |
| 2 | 9 | Hermione | 700 |
| 3 | 7 | Bocchi | 100 |
| 3 | 2 | Nene | 10000 |
| 3 | 4 | Senko | 1000 |

#### Kết quả đầu ra (Output):

| company_id | employee_id | employee_name | salary |
| :--- | :--- | :--- | :--- |
| 1 | 1 | Tony | 1020 |
| 1 | 2 | Pronub | 10863 |
| 1 | 3 | Tyrion | 5508 |
| 2 | 1 | Pam | 300 |
| 2 | 7 | Bassem | 450 |
| 2 | 9 | Hermione | 700 |
| 3 | 7 | Bocchi | 76 |
| 3 | 2 | Nene | 7600 |
| 3 | 4 | Senko | 760 |

#### Giải thích:

- Công ty 1: Lương cao nhất là 21300 (> 10000) -> Thuế 49% (nhận 51% lương):
  - Tony: 2000 * 0.51 = 1020.
  - Pronub: 21300 * 0.51 = 10863.
  - Tyrion: 10800 * 0.51 = 5508.
- Công ty 2: Lương cao nhất là 700 (< 1000) -> Thuế 0% (nhận 100% lương).
- Công ty 3: Lương cao nhất là 10000 (nằm trong [1000, 10000]) -> Thuế 24% (nhận 76% lương):
  - Bocchi: 100 * 0.76 = 76.
  - Nene: 10000 * 0.76 = 7600.
  - Senko: 1000 * 0.76 = 760.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s.company_id,
    s.employee_id,
    s.employee_name,
    ROUND(
        CASE
            WHEN m.max_salary < 1000 THEN s.salary
            WHEN m.max_salary <= 10000 THEN s.salary * 0.76
            ELSE s.salary * 0.51
        END
    ) AS salary
FROM Salaries s
JOIN (
    SELECT company_id, MAX(salary) AS max_salary
    FROM Salaries
    GROUP BY company_id
) m ON s.company_id = m.company_id;
```

```sql:solution:mssql
SELECT
    s.[company_id],
    s.[employee_id],
    s.[employee_name],
    CAST(ROUND(
        CASE
            WHEN m.[max_salary] < 1000 THEN s.[salary] * 1.0
            WHEN m.[max_salary] <= 10000 THEN s.[salary] * 0.76
            ELSE s.[salary] * 0.51
        END, 0
    ) AS INT) AS salary
FROM [Salaries] s
JOIN (
    SELECT [company_id], MAX([salary]) AS max_salary
    FROM [Salaries]
    GROUP BY [company_id]
) m ON s.[company_id] = m.[company_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Salaries (
    company_id INT,
    employee_id INT,
    employee_name VARCHAR(13),
    salary INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Salaries')
CREATE TABLE [Salaries] (
    [company_id] INT,
    [employee_id] INT,
    [employee_name] VARCHAR(13),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Tony', '2000');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Pronub', '21300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Tyrrox', '10800');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Pam', '300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '7', 'Bassem', '450');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '9', 'Hermione', '700');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '7', 'Bocaben', '100');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Ognjen', '2200');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '13', 'Nyancat', '3300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '15', 'Morninngcat', '7777');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Tony', 2000);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Pronub', 21300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Tyrrox', 10800);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Pam', 300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 7, 'Bassem', 450);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 9, 'Hermione', 700);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 7, 'Bocaben', 100);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Ognjen', 2200);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 13, 'Nyancat', 3300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 15, 'Morninngcat', 7777);
```

```testcase:002-sample:sample:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Tony', '2000');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Tony', '2000');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Pronub', '21300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Pronub', '21300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Tyrrox', '10800');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Tyrrox', '10800');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Pam', '300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Pam', '300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '7', 'Bassem', '450');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '7', 'Bassem', '450');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '9', 'Hermione', '700');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '9', 'Hermione', '700');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '7', 'Bocaben', '100');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '7', 'Bocaben', '100');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Ognjen', '2200');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Ognjen', '2200');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '13', 'Nyancat', '3300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '13', 'Nyancat', '3300');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '15', 'Morninngcat', '7777');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '15', 'Morninngcat', '7777');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Tony', 2000);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Tony', 2000);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Pronub', 21300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Pronub', 21300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Tyrrox', 10800);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Tyrrox', 10800);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Pam', 300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Pam', 300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 7, 'Bassem', 450);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 7, 'Bassem', 450);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 9, 'Hermione', 700);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 9, 'Hermione', 700);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 7, 'Bocaben', 100);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 7, 'Bocaben', 100);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Ognjen', 2200);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Ognjen', 2200);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 13, 'Nyancat', 3300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 13, 'Nyancat', 3300);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 15, 'Morninngcat', 7777);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 15, 'Morninngcat', 7777);
```

```testcase:003-sample:sample:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Tony', '2000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Tony', 2000);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'A', '500');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'B', '999');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'A', 500);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'B', 999);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'A', '500');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'B', '1000');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'A', 500);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'B', 1000);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'A', '10000');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'A', 10000);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'A', '10001');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'A', 10001);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'A', '1500');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'B', '2000');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'A', 1500);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'B', 2000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '11172');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '41352');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '46041');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '32797');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '131');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '974');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '169');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '408');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '5', 'Emma', '229');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 11172);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 41352);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 46041);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 32797);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 131);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 974);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 169);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 408);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 5, 'Emma', 229);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '5959');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '8095');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '6550');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '7467');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '493');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '419');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '848');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '972');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '5', 'Emma', '139');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '21369');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '24404');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '49739');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '4', 'David', '27547');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '1', 'Alice', '40325');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '2', 'Bob', '20772');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '3', 'Charlie', '28117');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '4', 'David', '36651');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '5', 'Emma', '28201');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 5959);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 8095);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 6550);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 7467);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 493);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 419);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 848);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 972);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 5, 'Emma', 139);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 21369);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 24404);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 49739);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 4, 'David', 27547);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 1, 'Alice', 40325);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 2, 'Bob', 20772);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 3, 'Charlie', 28117);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 4, 'David', 36651);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 5, 'Emma', 28201);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '136');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '556');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '827');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '683');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '44730');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '18510');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '20067');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '4', 'David', '11885');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 136);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 556);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 827);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 683);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 44730);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 18510);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 20067);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 4, 'David', 11885);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '9461');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '2556');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '24068');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '31450');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '19135');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '13336');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '40605');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '4', 'David', '16902');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 9461);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 2556);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 24068);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 31450);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 19135);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 13336);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 40605);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 4, 'David', 16902);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '41020');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '23159');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '16986');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '28205');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '49464');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '30291');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '2077');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '3266');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '3821');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 41020);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 23159);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 16986);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 28205);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 49464);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 30291);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 2077);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 3266);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 3821);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '4332');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '6091');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '5646');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '1252');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '1454');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '7712');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '517');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '685');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '287');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '4', 'David', '459');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '5', 'Emma', '317');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 4332);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 6091);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 5646);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 1252);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 1454);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 7712);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 517);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 685);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 287);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 4, 'David', 459);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 5, 'Emma', 317);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '563');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '554');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '712');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '434');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '5', 'Emma', '682');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '20997');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '26553');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '40365');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '25561');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '5', 'Emma', '20556');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '25806');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '41579');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '23228');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '1', 'Alice', '5680');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '2', 'Bob', '9005');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '3', 'Charlie', '8927');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 563);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 554);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 712);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 434);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 5, 'Emma', 682);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 20997);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 26553);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 40365);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 25561);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 5, 'Emma', 20556);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 25806);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 41579);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 23228);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 1, 'Alice', 5680);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 2, 'Bob', 9005);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 3, 'Charlie', 8927);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '7274');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '1854');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '6836');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '8992');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '5', 'Emma', '4671');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '5384');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '1887');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '8503');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '6953');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '5', 'Emma', '2672');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '4452');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '1576');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '9475');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '1', 'Alice', '8973');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '2', 'Bob', '9454');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '3', 'Charlie', '5776');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 7274);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 1854);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 6836);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 8992);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 5, 'Emma', 4671);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 5384);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 1887);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 8503);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 6953);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 5, 'Emma', 2672);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 4452);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 1576);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 9475);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 1, 'Alice', 8973);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 2, 'Bob', 9454);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 3, 'Charlie', 5776);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '5587');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '3545');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '5097');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '6428');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '1046');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '2611');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '4644');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 5587);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 3545);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 5097);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 6428);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 1046);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 2611);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 4644);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '5098');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '6825');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '2869');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '4309');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '5', 'Emma', '3785');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '8988');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '7891');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '8602');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '5562');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '1235');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '3', 'Charlie', '3858');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '4', 'David', '4182');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 5098);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 6825);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 2869);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 4309);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 5, 'Emma', 3785);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 8988);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 7891);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 8602);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 5562);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 1235);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 3, 'Charlie', 3858);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 4, 'David', 4182);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '775');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '199');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '8612');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '5045');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '1149');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '7092');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '5', 'Emma', '8042');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 775);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 199);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 8612);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 5045);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 1149);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 7092);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 5, 'Emma', 8042);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '8895');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '5914');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '9305');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '36472');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '39740');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '46164');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '7072');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '9700');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 8895);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 5914);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 9305);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 36472);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 39740);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 46164);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 7072);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 9700);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '15559');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '19439');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '30180');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '18839');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '5', 'Emma', '12931');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '548');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '788');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '631');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '305');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 15559);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 19439);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 30180);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 18839);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 5, 'Emma', 12931);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 548);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 788);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 631);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 305);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '37070');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '38541');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '22702');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '28131');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '47943');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '15472');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 37070);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 38541);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 22702);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 28131);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 47943);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 15472);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '5975');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '7474');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '8115');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '2095');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '4866');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '5995');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '3', 'Charlie', '7634');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '4', 'David', '5259');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '5', 'Emma', '5332');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 5975);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 7474);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 8115);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 2095);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 4866);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 5995);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 3, 'Charlie', 7634);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 4, 'David', 5259);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 5, 'Emma', 5332);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '1', 'Alice', '1272');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '2', 'Bob', '4566');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '3', 'Charlie', '8281');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('1', '4', 'David', '6375');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '1', 'Alice', '17367');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('2', '2', 'Bob', '34722');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '1', 'Alice', '9287');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('3', '2', 'Bob', '2827');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '1', 'Alice', '3576');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '2', 'Bob', '6909');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '3', 'Charlie', '1442');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '4', 'David', '3129');

INSERT INTO Salaries (company_id, employee_id, employee_name, salary) VALUES ('4', '5', 'Emma', '7392');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 1, 'Alice', 1272);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 2, 'Bob', 4566);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 3, 'Charlie', 8281);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (1, 4, 'David', 6375);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 1, 'Alice', 17367);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (2, 2, 'Bob', 34722);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 1, 'Alice', 9287);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (3, 2, 'Bob', 2827);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 1, 'Alice', 3576);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 2, 'Bob', 6909);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 3, 'Charlie', 1442);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 4, 'David', 3129);

INSERT INTO [Salaries] ([company_id], [employee_id], [employee_name], [salary]) VALUES (4, 5, 'Emma', 7392);
```
