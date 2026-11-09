---
title: "Mức lương trung vị của nhân viên"
slug: "muc-luong-trung-vi-cua-nhan-vien"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| id | int |
| company | varchar |
| salary | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về ID nhân viên, tên công ty và mức lương của nhân viên đó.

Viết câu lệnh SQL để tìm mức lương trung vị (**median**) của từng công ty.

Nếu số lượng nhân viên của một công ty là số lẻ, mức lương trung vị là một giá trị duy nhất ở chính giữa. Nếu số lượng nhân viên là số chẵn, trung vị bao gồm cả hai giá trị ở vị trí giữa.

Trả về bảng kết quả gồm `id`, `company`, `salary` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | company | salary |
| :--- | :--- | :--- |
| 1 | A | 2341 |
| 2 | A | 341 |
| 3 | A | 15 |
| 4 | A | 15314 |
| 5 | A | 451 |
| 6 | A | 513 |
| 7 | B | 15 |
| 8 | B | 13 |
| 9 | B | 1154 |
| 10 | B | 1345 |
| 11 | B | 1221 |
| 12 | B | 234 |
| 13 | C | 2345 |
| 14 | C | 2645 |
| 15 | C | 2645 |
| 16 | C | 2652 |
| 17 | C | 65 |

#### Kết quả đầu ra (Output):

| id | company | salary |
| :--- | :--- | :--- |
| 5 | A | 451 |
| 6 | A | 513 |
| 12 | B | 234 |
| 9 | B | 1154 |
| 14 | C | 2645 |

#### Giải thích:

- Công ty A có 6 nhân viên. Sắp xếp lương: 15 (id 3), 341 (id 2), 451 (id 5), 513 (id 6), 2341 (id 1), 15314 (id 4). Vì 6 là số chẵn, hai vị trí giữa là thứ 3 và thứ 4, tương ứng với id 5 (451) và id 6 (513).
- Công ty B có 6 nhân viên. Sắp xếp lương: 13, 15, 234 (id 12), 1154 (id 9), 1221, 1345. Hai vị trí giữa là id 12 và id 9.
- Công ty C có 5 nhân viên. Vị trí ở giữa là thứ 3, tương ứng với id 14 (2645).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ranked AS (
    SELECT id, company, salary,
           ROW_NUMBER() OVER (PARTITION BY company ORDER BY salary, id) AS rn,
           COUNT(*) OVER (PARTITION BY company) AS cnt
    FROM Employee
)
SELECT id, company, salary
FROM Ranked
WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2);
```

```sql:solution:mssql
WITH Ranked AS (
    SELECT [id], [company], [salary],
           ROW_NUMBER() OVER (PARTITION BY [company] ORDER BY [salary], [id]) AS rn,
           COUNT(*) OVER (PARTITION BY [company]) AS cnt
    FROM [Employee]
)
SELECT [id], [company], [salary]
FROM Ranked
WHERE rn IN ((cnt + 1) / 2, (cnt + 2) / 2);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (id INT, company VARCHAR(255), salary INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [id] INT,
    [company] VARCHAR(255),
    [salary] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'A', 2341);
INSERT INTO Employee (id, company, salary) VALUES (2, 'A', 341);
INSERT INTO Employee (id, company, salary) VALUES (3, 'A', 15);
INSERT INTO Employee (id, company, salary) VALUES (4, 'A', 15314);
INSERT INTO Employee (id, company, salary) VALUES (5, 'A', 451);
INSERT INTO Employee (id, company, salary) VALUES (6, 'A', 513);
INSERT INTO Employee (id, company, salary) VALUES (7, 'B', 15);
INSERT INTO Employee (id, company, salary) VALUES (8, 'B', 13);
INSERT INTO Employee (id, company, salary) VALUES (9, 'B', 1154);
INSERT INTO Employee (id, company, salary) VALUES (10, 'B', 1345);
INSERT INTO Employee (id, company, salary) VALUES (11, 'B', 1221);
INSERT INTO Employee (id, company, salary) VALUES (12, 'B', 234);
INSERT INTO Employee (id, company, salary) VALUES (13, 'C', 2345);
INSERT INTO Employee (id, company, salary) VALUES (14, 'C', 2645);
INSERT INTO Employee (id, company, salary) VALUES (15, 'C', 2645);
INSERT INTO Employee (id, company, salary) VALUES (16, 'C', 2652);
INSERT INTO Employee (id, company, salary) VALUES (17, 'C', 65);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'A', 2341);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'A', 341);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'A', 15);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'A', 15314);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'A', 451);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'A', 513);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'B', 15);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'B', 13);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'B', 1154);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'B', 1345);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'B', 1221);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'B', 234);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'C', 2345);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'C', 2645);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'C', 2645);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'C', 2652);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (17, 'C', 65);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Solo', 100);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Solo', 100);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Duo', 100);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Duo', 200);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Duo', 100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Duo', 200);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Trio', 100);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Trio', 200);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Trio', 300);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Trio', 100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Trio', 200);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Trio', 300);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Quad', 100);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Quad', 200);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Quad', 300);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Quad', 400);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Quad', 100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Quad', 200);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Quad', 300);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Quad', 400);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Same', 500);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Same', 500);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Same', 500);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Same', 500);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Same', 500);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Same', 500);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'A', 10);
INSERT INTO Employee (id, company, salary) VALUES (2, 'B', 20);
INSERT INTO Employee (id, company, salary) VALUES (3, 'C', 30);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'A', 10);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'B', 20);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'C', 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'X', 1000);
INSERT INTO Employee (id, company, salary) VALUES (2, 'X', 2000);
INSERT INTO Employee (id, company, salary) VALUES (3, 'X', 2000);
INSERT INTO Employee (id, company, salary) VALUES (4, 'X', 3000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'X', 1000);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'X', 2000);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'X', 2000);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'X', 3000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Five', 100);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Five', 200);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Five', 300);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Five', 400);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Five', 500);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Five', 100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Five', 200);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Five', 300);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Five', 400);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Five', 500);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 9630);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Beta', 3750);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Gamma', 11580);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Gamma', 15750);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 17080);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Beta', 7140);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 9630);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Beta', 3750);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Gamma', 11580);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Gamma', 15750);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 17080);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Beta', 7140);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Gamma', 18580);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 1970);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Beta', 3020);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Gamma', 4340);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Alpha', 5410);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Beta', 10750);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 2970);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Beta', 16240);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Beta', 6320);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Beta', 8370);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Gamma', 12410);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Beta', 8040);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Alpha', 9430);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Alpha', 8190);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Gamma', 18580);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 1970);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Beta', 3020);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Gamma', 4340);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Alpha', 5410);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Beta', 10750);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 2970);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Beta', 16240);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Beta', 6320);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Beta', 8370);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Gamma', 12410);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Beta', 8040);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Alpha', 9430);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Alpha', 8190);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 12810);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 14300);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Gamma', 12020);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 16980);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 8270);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Beta', 14780);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 10980);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 10150);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Alpha', 8800);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Gamma', 6860);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Beta', 13930);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Alpha', 18780);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Alpha', 14110);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Beta', 9630);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Gamma', 13540);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Gamma', 9280);
INSERT INTO Employee (id, company, salary) VALUES (17, 'Alpha', 2620);
INSERT INTO Employee (id, company, salary) VALUES (18, 'Alpha', 8030);
INSERT INTO Employee (id, company, salary) VALUES (19, 'Alpha', 7420);
INSERT INTO Employee (id, company, salary) VALUES (20, 'Beta', 14370);
INSERT INTO Employee (id, company, salary) VALUES (21, 'Beta', 15540);
INSERT INTO Employee (id, company, salary) VALUES (22, 'Beta', 13390);
INSERT INTO Employee (id, company, salary) VALUES (23, 'Gamma', 9090);
INSERT INTO Employee (id, company, salary) VALUES (24, 'Beta', 19170);
INSERT INTO Employee (id, company, salary) VALUES (25, 'Beta', 16990);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 12810);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 14300);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Gamma', 12020);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 16980);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 8270);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Beta', 14780);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 10980);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 10150);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Alpha', 8800);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Gamma', 6860);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Beta', 13930);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Alpha', 18780);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Alpha', 14110);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Beta', 9630);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Gamma', 13540);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Gamma', 9280);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (17, 'Alpha', 2620);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (18, 'Alpha', 8030);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (19, 'Alpha', 7420);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (20, 'Beta', 14370);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (21, 'Beta', 15540);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (22, 'Beta', 13390);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (23, 'Gamma', 9090);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (24, 'Beta', 19170);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (25, 'Beta', 16990);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Gamma', 13020);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 10220);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Beta', 4420);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 18490);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Alpha', 3560);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 5800);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 6150);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 15350);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Gamma', 2630);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Alpha', 4410);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Beta', 3100);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Alpha', 2300);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Beta', 12230);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Alpha', 1530);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Beta', 11730);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Alpha', 3120);
INSERT INTO Employee (id, company, salary) VALUES (17, 'Beta', 13650);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Gamma', 13020);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 10220);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Beta', 4420);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 18490);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Alpha', 3560);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 5800);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 6150);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 15350);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Gamma', 2630);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Alpha', 4410);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Beta', 3100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Alpha', 2300);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Beta', 12230);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Alpha', 1530);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Beta', 11730);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Alpha', 3120);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (17, 'Beta', 13650);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 14410);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Beta', 7330);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Alpha', 6060);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Gamma', 6810);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 13830);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Alpha', 3680);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 18170);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Alpha', 1580);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Alpha', 14580);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Beta', 18620);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 14410);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Beta', 7330);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Alpha', 6060);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Gamma', 6810);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 13830);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Alpha', 3680);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 18170);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Alpha', 1580);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Alpha', 14580);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Beta', 18620);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Beta', 10560);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 6570);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Gamma', 10110);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 15280);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Gamma', 4620);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 13230);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Beta', 13920);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 14020);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Gamma', 9900);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Gamma', 14100);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Gamma', 11930);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Beta', 19610);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Beta', 10860);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Gamma', 5650);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Alpha', 10040);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Beta', 8490);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Beta', 10560);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 6570);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Gamma', 10110);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 15280);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Gamma', 4620);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 13230);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Beta', 13920);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 14020);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Gamma', 9900);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Gamma', 14100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Gamma', 11930);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Beta', 19610);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Beta', 10860);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Gamma', 5650);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Alpha', 10040);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Beta', 8490);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Beta', 4180);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Beta', 1210);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Alpha', 11710);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 8040);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 10600);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 1170);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 19880);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Beta', 16470);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Beta', 7130);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Alpha', 16680);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Beta', 17340);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Beta', 13220);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Alpha', 17310);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Alpha', 12220);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Beta', 4860);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Beta', 19060);
INSERT INTO Employee (id, company, salary) VALUES (17, 'Gamma', 9950);
INSERT INTO Employee (id, company, salary) VALUES (18, 'Beta', 6110);
INSERT INTO Employee (id, company, salary) VALUES (19, 'Alpha', 15640);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Beta', 4180);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Beta', 1210);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Alpha', 11710);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 8040);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 10600);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 1170);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 19880);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Beta', 16470);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Beta', 7130);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Alpha', 16680);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Beta', 17340);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Beta', 13220);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Alpha', 17310);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Alpha', 12220);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Beta', 4860);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Beta', 19060);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (17, 'Gamma', 9950);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (18, 'Beta', 6110);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (19, 'Alpha', 15640);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Beta', 5510);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Beta', 2620);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Beta', 13800);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 11580);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Gamma', 17530);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 15020);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Beta', 6830);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 16210);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Gamma', 17560);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Beta', 9450);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Alpha', 18470);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Alpha', 4730);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Alpha', 6930);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Alpha', 14040);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Beta', 13650);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Beta', 6570);
INSERT INTO Employee (id, company, salary) VALUES (17, 'Gamma', 13750);
INSERT INTO Employee (id, company, salary) VALUES (18, 'Beta', 4840);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Beta', 5510);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Beta', 2620);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Beta', 13800);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 11580);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Gamma', 17530);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 15020);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Beta', 6830);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 16210);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Gamma', 17560);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Beta', 9450);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Alpha', 18470);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Alpha', 4730);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Alpha', 6930);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Alpha', 14040);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Beta', 13650);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Beta', 6570);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (17, 'Gamma', 13750);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (18, 'Beta', 4840);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 4110);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Alpha', 11950);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Alpha', 4800);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 6770);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 3560);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 9970);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 1160);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Alpha', 2840);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Alpha', 1300);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Beta', 5440);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Beta', 9600);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Beta', 17090);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Beta', 8600);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Beta', 15270);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Alpha', 7760);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Alpha', 18270);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 4110);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Alpha', 11950);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Alpha', 4800);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 6770);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 3560);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 9970);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 1160);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Alpha', 2840);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Alpha', 1300);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Beta', 5440);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Beta', 9600);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Beta', 17090);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Beta', 8600);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Beta', 15270);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Alpha', 7760);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Alpha', 18270);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 6450);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Beta', 2460);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Gamma', 10620);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 4930);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 17730);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Beta', 17960);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Alpha', 3490);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 6090);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Beta', 16790);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Beta', 6060);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 6450);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Beta', 2460);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Gamma', 10620);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 4930);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 17730);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Beta', 17960);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Alpha', 3490);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 6090);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Beta', 16790);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Beta', 6060);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 10430);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 16780);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Alpha', 11670);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Gamma', 5260);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 8960);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 7390);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Beta', 4240);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 10430);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 16780);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Alpha', 11670);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Gamma', 5260);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 8960);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 7390);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Beta', 4240);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Gamma', 12250);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 3500);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Beta', 10850);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Gamma', 7110);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Alpha', 8380);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Alpha', 18680);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 5460);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Gamma', 12250);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 3500);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Beta', 10850);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Gamma', 7110);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Alpha', 8380);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Alpha', 18680);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 5460);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 13960);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Beta', 7640);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Alpha', 4420);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Beta', 12970);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Alpha', 9100);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Alpha', 1180);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Alpha', 12900);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 10730);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Gamma', 13210);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 13960);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Beta', 7640);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Alpha', 4420);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Beta', 12970);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Alpha', 9100);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Alpha', 1180);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Alpha', 12900);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 10730);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Gamma', 13210);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Beta', 16780);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Alpha', 6090);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Alpha', 11230);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Alpha', 15040);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Gamma', 7930);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Gamma', 2220);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Alpha', 8280);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Gamma', 4150);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Gamma', 11980);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Alpha', 3570);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Beta', 16780);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Alpha', 6090);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Alpha', 11230);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Alpha', 15040);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Gamma', 7930);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Gamma', 2220);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Alpha', 8280);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Gamma', 4150);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Gamma', 11980);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Alpha', 3570);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, company, salary) VALUES (1, 'Alpha', 7480);
INSERT INTO Employee (id, company, salary) VALUES (2, 'Gamma', 17140);
INSERT INTO Employee (id, company, salary) VALUES (3, 'Gamma', 16490);
INSERT INTO Employee (id, company, salary) VALUES (4, 'Beta', 17490);
INSERT INTO Employee (id, company, salary) VALUES (5, 'Beta', 16010);
INSERT INTO Employee (id, company, salary) VALUES (6, 'Alpha', 1430);
INSERT INTO Employee (id, company, salary) VALUES (7, 'Gamma', 8730);
INSERT INTO Employee (id, company, salary) VALUES (8, 'Beta', 15830);
INSERT INTO Employee (id, company, salary) VALUES (9, 'Alpha', 6130);
INSERT INTO Employee (id, company, salary) VALUES (10, 'Alpha', 10930);
INSERT INTO Employee (id, company, salary) VALUES (11, 'Gamma', 9960);
INSERT INTO Employee (id, company, salary) VALUES (12, 'Gamma', 7030);
INSERT INTO Employee (id, company, salary) VALUES (13, 'Gamma', 15270);
INSERT INTO Employee (id, company, salary) VALUES (14, 'Beta', 4880);
INSERT INTO Employee (id, company, salary) VALUES (15, 'Gamma', 4820);
INSERT INTO Employee (id, company, salary) VALUES (16, 'Gamma', 8120);
INSERT INTO Employee (id, company, salary) VALUES (17, 'Beta', 15990);
INSERT INTO Employee (id, company, salary) VALUES (18, 'Beta', 6630);
INSERT INTO Employee (id, company, salary) VALUES (19, 'Gamma', 19720);
INSERT INTO Employee (id, company, salary) VALUES (20, 'Gamma', 4280);
INSERT INTO Employee (id, company, salary) VALUES (21, 'Alpha', 11870);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (1, 'Alpha', 7480);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (2, 'Gamma', 17140);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (3, 'Gamma', 16490);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (4, 'Beta', 17490);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (5, 'Beta', 16010);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (6, 'Alpha', 1430);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (7, 'Gamma', 8730);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (8, 'Beta', 15830);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (9, 'Alpha', 6130);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (10, 'Alpha', 10930);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (11, 'Gamma', 9960);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (12, 'Gamma', 7030);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (13, 'Gamma', 15270);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (14, 'Beta', 4880);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (15, 'Gamma', 4820);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (16, 'Gamma', 8120);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (17, 'Beta', 15990);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (18, 'Beta', 6630);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (19, 'Gamma', 19720);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (20, 'Gamma', 4280);
INSERT INTO [Employee] ([id], [company], [salary]) VALUES (21, 'Alpha', 11870);
```
