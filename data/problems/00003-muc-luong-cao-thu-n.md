---
title: "Mức lương cao thứ N"
slug: "muc-luong-cao-thu-n"
difficulty: "MEDIUM"
questionType: "FUNCTION"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FUNCTION", "SUBQUERY"]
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

Viết một hàm SQL để tìm mức lương cao thứ `N` **khác biệt (distinct)** từ bảng `Employee`. Nếu không tồn tại mức lương cao thứ `N`, hàm cần trả về giá trị `null`.

Định dạng kết quả trả về như trong các ví dụ dưới đây.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | salary |
| :--- | :--- |
| 1 | 100 |
| 2 | 200 |
| 3 | 300 |

Tham số: `N = 2`

#### Kết quả đầu ra (Output):

| getNthHighestSalary(2) |
| :--- |
| 200 |

#### Giải thích:

Mức lương cao nhất là 300, mức lương cao thứ 2 khác biệt là 200.

---

### Ví dụ 2

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | salary |
| :--- | :--- |
| 1 | 100 |

Tham số: `N = 2`

#### Kết quả đầu ra (Output):

| getNthHighestSalary(2) |
| :--- |
| null |

#### Giải thích:

Chỉ có 1 mức lương duy nhất trong bảng, do đó không có mức lương cao thứ 2.

```sql:starter:mysql
CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
BEGIN
  RETURN (
      # Viết câu truy vấn MySQL của bạn bên dưới
      
  );
END
```

```sql:starter:mssql
CREATE FUNCTION getNthHighestSalary(@N INT) RETURNS INT AS
BEGIN
    RETURN (
        -- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
        
    );
END
```

```sql:solution:mysql
CREATE FUNCTION getNthHighestSalary(N INT) RETURNS INT
BEGIN
  SET N = N - 1;
  RETURN (
      SELECT (
          SELECT DISTINCT salary
          FROM Employee
          ORDER BY salary DESC
          LIMIT 1 OFFSET N
      )
  );
END
```

```sql:solution:mssql
CREATE FUNCTION getNthHighestSalary(@N INT) RETURNS INT AS
BEGIN
    RETURN (
        SELECT DISTINCT salary
        FROM (
            SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rk
            FROM Employee
        ) t
        WHERE rk = @N
    );
END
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
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 200);
INSERT INTO Employee (id, salary) VALUES (3, 300);
```

```testcase:001-sample:sample:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 300);
```

```testcase:002-sample:sample:mysql
SET @N = 3;
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 100);
INSERT INTO Employee (id, salary) VALUES (3, 200);
INSERT INTO Employee (id, salary) VALUES (4, 200);
INSERT INTO Employee (id, salary) VALUES (5, 300);
INSERT INTO Employee (id, salary) VALUES (6, 300);
```

```testcase:002-sample:sample:mssql
DECLARE @N INT = 3;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 300);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 300);
```

```testcase:003-sample:sample:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 100);
```

```testcase:003-sample:sample:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
```

```testcase:004-hidden:hidden:mysql
SET @N = 1;
```

```testcase:004-hidden:hidden:mssql
DECLARE @N INT = 1;
```

```testcase:005-hidden:hidden:mysql
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, 100);
```

```testcase:005-hidden:hidden:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
```

```testcase:006-hidden:hidden:mysql
SET @N = 4;
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 200);
INSERT INTO Employee (id, salary) VALUES (3, 300);
```

```testcase:006-hidden:hidden:mssql
DECLARE @N INT = 4;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 300);
```

```testcase:007-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 500);
INSERT INTO Employee (id, salary) VALUES (2, 400);
INSERT INTO Employee (id, salary) VALUES (3, 300);
```

```testcase:007-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 500);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 400);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 300);
```

```testcase:008-hidden:hidden:mysql
SET @N = 3;
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 100);
INSERT INTO Employee (id, salary) VALUES (3, 100);
```

```testcase:008-hidden:hidden:mssql
DECLARE @N INT = 3;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 100);
```

```testcase:009-hidden:hidden:mysql
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, -50);
INSERT INTO Employee (id, salary) VALUES (2, 0);
INSERT INTO Employee (id, salary) VALUES (3, 50);
```

```testcase:009-hidden:hidden:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, -50);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 0);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 50);
```

```testcase:010-hidden:hidden:mysql
SET @N = 5;
INSERT INTO Employee (id, salary) VALUES (1, 0);
INSERT INTO Employee (id, salary) VALUES (2, 100);
INSERT INTO Employee (id, salary) VALUES (3, 200);
INSERT INTO Employee (id, salary) VALUES (4, 300);
INSERT INTO Employee (id, salary) VALUES (5, 400);
INSERT INTO Employee (id, salary) VALUES (6, 500);
INSERT INTO Employee (id, salary) VALUES (7, 600);
INSERT INTO Employee (id, salary) VALUES (8, 700);
INSERT INTO Employee (id, salary) VALUES (9, 800);
INSERT INTO Employee (id, salary) VALUES (10, 900);
```

```testcase:010-hidden:hidden:mssql
DECLARE @N INT = 5;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 0);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 300);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 400);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 500);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 600);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 700);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 800);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 900);
```

```testcase:011-hidden:hidden:mysql
SET @N = 3;
INSERT INTO Employee (id, salary) VALUES (1, 1100);
INSERT INTO Employee (id, salary) VALUES (2, 9700);
INSERT INTO Employee (id, salary) VALUES (3, 2400);
INSERT INTO Employee (id, salary) VALUES (4, 9700);
INSERT INTO Employee (id, salary) VALUES (5, 7800);
INSERT INTO Employee (id, salary) VALUES (6, 4400);
INSERT INTO Employee (id, salary) VALUES (7, 9200);
INSERT INTO Employee (id, salary) VALUES (8, 5300);
INSERT INTO Employee (id, salary) VALUES (9, 2400);
INSERT INTO Employee (id, salary) VALUES (10, 4700);
INSERT INTO Employee (id, salary) VALUES (11, 6500);
INSERT INTO Employee (id, salary) VALUES (12, 3000);
INSERT INTO Employee (id, salary) VALUES (13, 6800);
INSERT INTO Employee (id, salary) VALUES (14, 1000);
```

```testcase:011-hidden:hidden:mssql
DECLARE @N INT = 3;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 1100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 9700);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 2400);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 9700);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 7800);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4400);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 9200);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 5300);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 2400);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 4700);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 6500);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 3000);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 6800);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 1000);
```

```testcase:012-hidden:hidden:mysql
SET @N = 3;
INSERT INTO Employee (id, salary) VALUES (1, 3200);
INSERT INTO Employee (id, salary) VALUES (2, 7400);
INSERT INTO Employee (id, salary) VALUES (3, 2300);
INSERT INTO Employee (id, salary) VALUES (4, 9000);
INSERT INTO Employee (id, salary) VALUES (5, 4800);
INSERT INTO Employee (id, salary) VALUES (6, 9100);
INSERT INTO Employee (id, salary) VALUES (7, 7400);
INSERT INTO Employee (id, salary) VALUES (8, 8700);
INSERT INTO Employee (id, salary) VALUES (9, 3500);
INSERT INTO Employee (id, salary) VALUES (10, 2900);
INSERT INTO Employee (id, salary) VALUES (11, 5700);
INSERT INTO Employee (id, salary) VALUES (12, 3000);
INSERT INTO Employee (id, salary) VALUES (13, 7900);
INSERT INTO Employee (id, salary) VALUES (14, 7700);
```

```testcase:012-hidden:hidden:mssql
DECLARE @N INT = 3;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 3200);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 7400);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 2300);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 9000);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 4800);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 9100);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 7400);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 8700);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 3500);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 2900);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 5700);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 3000);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 7900);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 7700);
```

```testcase:013-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 5100);
INSERT INTO Employee (id, salary) VALUES (2, 7200);
INSERT INTO Employee (id, salary) VALUES (3, 1200);
INSERT INTO Employee (id, salary) VALUES (4, 2400);
INSERT INTO Employee (id, salary) VALUES (5, 5600);
INSERT INTO Employee (id, salary) VALUES (6, 4900);
INSERT INTO Employee (id, salary) VALUES (7, 4000);
INSERT INTO Employee (id, salary) VALUES (8, 1700);
INSERT INTO Employee (id, salary) VALUES (9, 4000);
INSERT INTO Employee (id, salary) VALUES (10, 8200);
INSERT INTO Employee (id, salary) VALUES (11, 2000);
INSERT INTO Employee (id, salary) VALUES (12, 2000);
INSERT INTO Employee (id, salary) VALUES (13, 7200);
INSERT INTO Employee (id, salary) VALUES (14, 1800);
INSERT INTO Employee (id, salary) VALUES (15, 7800);
```

```testcase:013-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 5100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 7200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 1200);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 2400);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 5600);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4900);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 4000);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 1700);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 4000);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 8200);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 2000);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 2000);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 7200);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 1800);
INSERT INTO [Employee] ([id], [salary]) VALUES (15, 7800);
```

```testcase:014-hidden:hidden:mysql
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, 9400);
INSERT INTO Employee (id, salary) VALUES (2, 7000);
INSERT INTO Employee (id, salary) VALUES (3, 8000);
INSERT INTO Employee (id, salary) VALUES (4, 3100);
INSERT INTO Employee (id, salary) VALUES (5, 4300);
INSERT INTO Employee (id, salary) VALUES (6, 7700);
INSERT INTO Employee (id, salary) VALUES (7, 8700);
INSERT INTO Employee (id, salary) VALUES (8, 6400);
```

```testcase:014-hidden:hidden:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 9400);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 7000);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 8000);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 3100);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 4300);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 7700);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 8700);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 6400);
```

```testcase:015-hidden:hidden:mysql
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, 7900);
INSERT INTO Employee (id, salary) VALUES (2, 9800);
INSERT INTO Employee (id, salary) VALUES (3, 3500);
INSERT INTO Employee (id, salary) VALUES (4, 4900);
INSERT INTO Employee (id, salary) VALUES (5, 6100);
INSERT INTO Employee (id, salary) VALUES (6, 9500);
INSERT INTO Employee (id, salary) VALUES (7, 9300);
INSERT INTO Employee (id, salary) VALUES (8, 5700);
INSERT INTO Employee (id, salary) VALUES (9, 6600);
INSERT INTO Employee (id, salary) VALUES (10, 7600);
INSERT INTO Employee (id, salary) VALUES (11, 6700);
INSERT INTO Employee (id, salary) VALUES (12, 2500);
INSERT INTO Employee (id, salary) VALUES (13, 4100);
INSERT INTO Employee (id, salary) VALUES (14, 3800);
INSERT INTO Employee (id, salary) VALUES (15, 1800);
INSERT INTO Employee (id, salary) VALUES (16, 5300);
INSERT INTO Employee (id, salary) VALUES (17, 1200);
INSERT INTO Employee (id, salary) VALUES (18, 8500);
INSERT INTO Employee (id, salary) VALUES (19, 8000);
INSERT INTO Employee (id, salary) VALUES (20, 3900);
```

```testcase:015-hidden:hidden:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 7900);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 9800);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 3500);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 4900);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 6100);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 9500);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 9300);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 5700);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 6600);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 7600);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 6700);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 2500);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 4100);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 3800);
INSERT INTO [Employee] ([id], [salary]) VALUES (15, 1800);
INSERT INTO [Employee] ([id], [salary]) VALUES (16, 5300);
INSERT INTO [Employee] ([id], [salary]) VALUES (17, 1200);
INSERT INTO [Employee] ([id], [salary]) VALUES (18, 8500);
INSERT INTO [Employee] ([id], [salary]) VALUES (19, 8000);
INSERT INTO [Employee] ([id], [salary]) VALUES (20, 3900);
```

```testcase:016-hidden:hidden:mysql
SET @N = 5;
INSERT INTO Employee (id, salary) VALUES (1, 1000);
INSERT INTO Employee (id, salary) VALUES (2, 1900);
INSERT INTO Employee (id, salary) VALUES (3, 10000);
INSERT INTO Employee (id, salary) VALUES (4, 9000);
INSERT INTO Employee (id, salary) VALUES (5, 1700);
INSERT INTO Employee (id, salary) VALUES (6, 3900);
INSERT INTO Employee (id, salary) VALUES (7, 1800);
INSERT INTO Employee (id, salary) VALUES (8, 1400);
INSERT INTO Employee (id, salary) VALUES (9, 5200);
```

```testcase:016-hidden:hidden:mssql
DECLARE @N INT = 5;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 1000);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 1900);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 10000);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 9000);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 1700);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3900);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 1800);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 1400);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 5200);
```

```testcase:017-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 4000);
INSERT INTO Employee (id, salary) VALUES (2, 4500);
INSERT INTO Employee (id, salary) VALUES (3, 9500);
INSERT INTO Employee (id, salary) VALUES (4, 7200);
INSERT INTO Employee (id, salary) VALUES (5, 3700);
INSERT INTO Employee (id, salary) VALUES (6, 7900);
INSERT INTO Employee (id, salary) VALUES (7, 2600);
INSERT INTO Employee (id, salary) VALUES (8, 8300);
INSERT INTO Employee (id, salary) VALUES (9, 8300);
INSERT INTO Employee (id, salary) VALUES (10, 7000);
INSERT INTO Employee (id, salary) VALUES (11, 4100);
INSERT INTO Employee (id, salary) VALUES (12, 7000);
INSERT INTO Employee (id, salary) VALUES (13, 6200);
INSERT INTO Employee (id, salary) VALUES (14, 3400);
```

```testcase:017-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 4000);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 4500);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 9500);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 7200);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 3700);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 7900);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 2600);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 8300);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 8300);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 7000);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 4100);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 7000);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 6200);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 3400);
```

```testcase:018-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 9400);
INSERT INTO Employee (id, salary) VALUES (2, 6500);
INSERT INTO Employee (id, salary) VALUES (3, 5500);
INSERT INTO Employee (id, salary) VALUES (4, 6400);
INSERT INTO Employee (id, salary) VALUES (5, 6200);
INSERT INTO Employee (id, salary) VALUES (6, 6900);
INSERT INTO Employee (id, salary) VALUES (7, 1600);
```

```testcase:018-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 9400);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 6500);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 5500);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 6400);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 6200);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 6900);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 1600);
```

```testcase:019-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 6100);
INSERT INTO Employee (id, salary) VALUES (2, 5300);
INSERT INTO Employee (id, salary) VALUES (3, 2300);
INSERT INTO Employee (id, salary) VALUES (4, 4100);
INSERT INTO Employee (id, salary) VALUES (5, 3400);
INSERT INTO Employee (id, salary) VALUES (6, 3400);
```

```testcase:019-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 6100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 5300);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 2300);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 4100);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 3400);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3400);
```

```testcase:020-hidden:hidden:mysql
SET @N = 5;
INSERT INTO Employee (id, salary) VALUES (1, 2700);
INSERT INTO Employee (id, salary) VALUES (2, 6400);
INSERT INTO Employee (id, salary) VALUES (3, 3300);
INSERT INTO Employee (id, salary) VALUES (4, 4500);
INSERT INTO Employee (id, salary) VALUES (5, 6900);
INSERT INTO Employee (id, salary) VALUES (6, 4100);
INSERT INTO Employee (id, salary) VALUES (7, 1900);
INSERT INTO Employee (id, salary) VALUES (8, 6600);
INSERT INTO Employee (id, salary) VALUES (9, 8000);
INSERT INTO Employee (id, salary) VALUES (10, 2200);
INSERT INTO Employee (id, salary) VALUES (11, 1600);
INSERT INTO Employee (id, salary) VALUES (12, 9300);
INSERT INTO Employee (id, salary) VALUES (13, 7900);
```

```testcase:020-hidden:hidden:mssql
DECLARE @N INT = 5;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 2700);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 6400);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 3300);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 4500);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 6900);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4100);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 1900);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 6600);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 8000);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 2200);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 1600);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 9300);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 7900);
```

```testcase:021-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 4000);
INSERT INTO Employee (id, salary) VALUES (2, 3100);
INSERT INTO Employee (id, salary) VALUES (3, 6200);
INSERT INTO Employee (id, salary) VALUES (4, 7200);
INSERT INTO Employee (id, salary) VALUES (5, 7100);
INSERT INTO Employee (id, salary) VALUES (6, 3700);
INSERT INTO Employee (id, salary) VALUES (7, 6100);
```

```testcase:021-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 4000);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 3100);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 6200);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 7200);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 7100);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3700);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 6100);
```

```testcase:022-hidden:hidden:mysql
SET @N = 1;
INSERT INTO Employee (id, salary) VALUES (1, 5800);
INSERT INTO Employee (id, salary) VALUES (2, 1000);
INSERT INTO Employee (id, salary) VALUES (3, 5900);
INSERT INTO Employee (id, salary) VALUES (4, 4300);
INSERT INTO Employee (id, salary) VALUES (5, 6800);
INSERT INTO Employee (id, salary) VALUES (6, 4600);
INSERT INTO Employee (id, salary) VALUES (7, 6400);
INSERT INTO Employee (id, salary) VALUES (8, 9900);
```

```testcase:022-hidden:hidden:mssql
DECLARE @N INT = 1;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 5800);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 1000);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 5900);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 4300);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 6800);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4600);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 6400);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 9900);
```

```testcase:023-hidden:hidden:mysql
SET @N = 5;
INSERT INTO Employee (id, salary) VALUES (1, 7200);
INSERT INTO Employee (id, salary) VALUES (2, 2900);
INSERT INTO Employee (id, salary) VALUES (3, 3400);
INSERT INTO Employee (id, salary) VALUES (4, 4700);
INSERT INTO Employee (id, salary) VALUES (5, 3700);
INSERT INTO Employee (id, salary) VALUES (6, 1700);
INSERT INTO Employee (id, salary) VALUES (7, 8400);
INSERT INTO Employee (id, salary) VALUES (8, 7900);
INSERT INTO Employee (id, salary) VALUES (9, 1700);
INSERT INTO Employee (id, salary) VALUES (10, 5000);
INSERT INTO Employee (id, salary) VALUES (11, 1700);
INSERT INTO Employee (id, salary) VALUES (12, 1600);
INSERT INTO Employee (id, salary) VALUES (13, 8400);
INSERT INTO Employee (id, salary) VALUES (14, 7100);
INSERT INTO Employee (id, salary) VALUES (15, 7400);
INSERT INTO Employee (id, salary) VALUES (16, 7700);
```

```testcase:023-hidden:hidden:mssql
DECLARE @N INT = 5;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 7200);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 2900);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 3400);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 4700);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 3700);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 1700);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 8400);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 7900);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 1700);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 5000);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 1700);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 1600);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 8400);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 7100);
INSERT INTO [Employee] ([id], [salary]) VALUES (15, 7400);
INSERT INTO [Employee] ([id], [salary]) VALUES (16, 7700);
```

```testcase:024-hidden:hidden:mysql
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, 7500);
INSERT INTO Employee (id, salary) VALUES (2, 2000);
INSERT INTO Employee (id, salary) VALUES (3, 3300);
INSERT INTO Employee (id, salary) VALUES (4, 1800);
INSERT INTO Employee (id, salary) VALUES (5, 8600);
INSERT INTO Employee (id, salary) VALUES (6, 1800);
```

```testcase:024-hidden:hidden:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 7500);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 2000);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 3300);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 1800);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 8600);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 1800);
```

```testcase:025-hidden:hidden:mysql
SET @N = 2;
INSERT INTO Employee (id, salary) VALUES (1, 2500);
INSERT INTO Employee (id, salary) VALUES (2, 8200);
INSERT INTO Employee (id, salary) VALUES (3, 4100);
INSERT INTO Employee (id, salary) VALUES (4, 8400);
INSERT INTO Employee (id, salary) VALUES (5, 8600);
INSERT INTO Employee (id, salary) VALUES (6, 1500);
INSERT INTO Employee (id, salary) VALUES (7, 8900);
INSERT INTO Employee (id, salary) VALUES (8, 2000);
INSERT INTO Employee (id, salary) VALUES (9, 6300);
INSERT INTO Employee (id, salary) VALUES (10, 9400);
INSERT INTO Employee (id, salary) VALUES (11, 8400);
INSERT INTO Employee (id, salary) VALUES (12, 8200);
```

```testcase:025-hidden:hidden:mssql
DECLARE @N INT = 2;
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 2500);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 8200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 4100);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 8400);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 8600);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 1500);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 8900);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 2000);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 6300);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 9400);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 8400);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 8200);
```
