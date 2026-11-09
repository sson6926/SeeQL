---
title: "Mức lương cao thứ hai"
slug: "muc-luong-cao-thu-hai"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SUBQUERY"]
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

Viết câu lệnh SQL để tìm mức lương cao thứ hai **khác biệt (distinct)** từ bảng `Employee`. Nếu không tồn tại mức lương cao thứ hai, trả về giá trị `null`.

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

#### Kết quả đầu ra (Output):

| SecondHighestSalary |
| :--- |
| 200 |

#### Giải thích:

Mức lương cao nhất là 300. Mức lương cao thứ hai khác biệt là 200.

---

### Ví dụ 2

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| id | salary |
| :--- | :--- |
| 1 | 100 |

#### Kết quả đầu ra (Output):

| SecondHighestSalary |
| :--- |
| null |

#### Giải thích:

Chỉ có một mức lương duy nhất là 100, do đó không tồn tại mức lương cao thứ hai và kết quả trả về là null.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT (
    SELECT DISTINCT salary
    FROM Employee
    ORDER BY salary DESC
    LIMIT 1 OFFSET 1
) AS SecondHighestSalary;
```

```sql:solution:mssql
SELECT (
    SELECT MAX([salary])
    FROM [Employee]
    WHERE [salary] < (SELECT MAX([salary]) FROM [Employee])
) AS [SecondHighestSalary];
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
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 200);
INSERT INTO Employee (id, salary) VALUES (3, 300);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 300);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (id, salary) VALUES (1, 100);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 100);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 100);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 100);
INSERT INTO Employee (id, salary) VALUES (2, 200);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 200);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 300);
INSERT INTO Employee (id, salary) VALUES (2, 300);
INSERT INTO Employee (id, salary) VALUES (3, 200);
INSERT INTO Employee (id, salary) VALUES (4, 100);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 300);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 300);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 200);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 500);
INSERT INTO Employee (id, salary) VALUES (2, 400);
INSERT INTO Employee (id, salary) VALUES (3, 400);
INSERT INTO Employee (id, salary) VALUES (4, 200);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 500);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 400);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 400);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 200);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 1000);
INSERT INTO Employee (id, salary) VALUES (2, 1000);
INSERT INTO Employee (id, salary) VALUES (3, 1000);
INSERT INTO Employee (id, salary) VALUES (4, 1000);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 1000);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 1000);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 1000);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 1000);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, -100);
INSERT INTO Employee (id, salary) VALUES (2, -200);
INSERT INTO Employee (id, salary) VALUES (3, -300);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, -100);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, -200);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, -300);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, -50);
INSERT INTO Employee (id, salary) VALUES (2, 0);
INSERT INTO Employee (id, salary) VALUES (3, 50);
INSERT INTO Employee (id, salary) VALUES (4, 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, -50);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 0);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 50);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 1250);
INSERT INTO Employee (id, salary) VALUES (2, 8590);
INSERT INTO Employee (id, salary) VALUES (3, 3810);
INSERT INTO Employee (id, salary) VALUES (4, 3500);
INSERT INTO Employee (id, salary) VALUES (5, 3280);
INSERT INTO Employee (id, salary) VALUES (6, 2420);
INSERT INTO Employee (id, salary) VALUES (7, 8540);
INSERT INTO Employee (id, salary) VALUES (8, 2040);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 1250);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 8590);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 3810);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 3500);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 3280);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 2420);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 8540);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 2040);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 7040);
INSERT INTO Employee (id, salary) VALUES (2, 5320);
INSERT INTO Employee (id, salary) VALUES (3, 1320);
INSERT INTO Employee (id, salary) VALUES (4, 1300);
INSERT INTO Employee (id, salary) VALUES (5, 1950);
INSERT INTO Employee (id, salary) VALUES (6, 3230);
INSERT INTO Employee (id, salary) VALUES (7, 3380);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 7040);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 5320);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 1320);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 1300);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 1950);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3230);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 3380);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 6740);
INSERT INTO Employee (id, salary) VALUES (2, 3030);
INSERT INTO Employee (id, salary) VALUES (3, 8330);
INSERT INTO Employee (id, salary) VALUES (4, 7650);
INSERT INTO Employee (id, salary) VALUES (5, 8180);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 6740);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 3030);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 8330);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 7650);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 8180);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 3250);
INSERT INTO Employee (id, salary) VALUES (2, 5590);
INSERT INTO Employee (id, salary) VALUES (3, 7030);
INSERT INTO Employee (id, salary) VALUES (4, 3840);
INSERT INTO Employee (id, salary) VALUES (5, 9280);
INSERT INTO Employee (id, salary) VALUES (6, 9900);
INSERT INTO Employee (id, salary) VALUES (7, 1060);
INSERT INTO Employee (id, salary) VALUES (8, 8770);
INSERT INTO Employee (id, salary) VALUES (9, 9250);
INSERT INTO Employee (id, salary) VALUES (10, 2630);
INSERT INTO Employee (id, salary) VALUES (11, 8140);
INSERT INTO Employee (id, salary) VALUES (12, 5320);
INSERT INTO Employee (id, salary) VALUES (13, 4480);
INSERT INTO Employee (id, salary) VALUES (14, 3840);
INSERT INTO Employee (id, salary) VALUES (15, 2590);
INSERT INTO Employee (id, salary) VALUES (16, 3200);
INSERT INTO Employee (id, salary) VALUES (17, 8810);
INSERT INTO Employee (id, salary) VALUES (18, 4440);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 3250);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 5590);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 7030);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 3840);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 9280);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 9900);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 1060);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 8770);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 9250);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 2630);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 8140);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 5320);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 4480);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 3840);
INSERT INTO [Employee] ([id], [salary]) VALUES (15, 2590);
INSERT INTO [Employee] ([id], [salary]) VALUES (16, 3200);
INSERT INTO [Employee] ([id], [salary]) VALUES (17, 8810);
INSERT INTO [Employee] ([id], [salary]) VALUES (18, 4440);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 1940);
INSERT INTO Employee (id, salary) VALUES (2, 4890);
INSERT INTO Employee (id, salary) VALUES (3, 1990);
INSERT INTO Employee (id, salary) VALUES (4, 4670);
INSERT INTO Employee (id, salary) VALUES (5, 9670);
INSERT INTO Employee (id, salary) VALUES (6, 4520);
INSERT INTO Employee (id, salary) VALUES (7, 7180);
INSERT INTO Employee (id, salary) VALUES (8, 3700);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 1940);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 4890);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 1990);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 4670);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 9670);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4520);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 7180);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 3700);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 8470);
INSERT INTO Employee (id, salary) VALUES (2, 5700);
INSERT INTO Employee (id, salary) VALUES (3, 6490);
INSERT INTO Employee (id, salary) VALUES (4, 2270);
INSERT INTO Employee (id, salary) VALUES (5, 4870);
INSERT INTO Employee (id, salary) VALUES (6, 1800);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 8470);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 5700);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 6490);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 2270);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 4870);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 1800);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 9490);
INSERT INTO Employee (id, salary) VALUES (2, 7430);
INSERT INTO Employee (id, salary) VALUES (3, 7330);
INSERT INTO Employee (id, salary) VALUES (4, 9820);
INSERT INTO Employee (id, salary) VALUES (5, 4700);
INSERT INTO Employee (id, salary) VALUES (6, 6910);
INSERT INTO Employee (id, salary) VALUES (7, 2960);
INSERT INTO Employee (id, salary) VALUES (8, 8210);
INSERT INTO Employee (id, salary) VALUES (9, 1710);
INSERT INTO Employee (id, salary) VALUES (10, 1460);
INSERT INTO Employee (id, salary) VALUES (11, 7770);
INSERT INTO Employee (id, salary) VALUES (12, 3330);
INSERT INTO Employee (id, salary) VALUES (13, 8910);
INSERT INTO Employee (id, salary) VALUES (14, 3960);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 9490);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 7430);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 7330);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 9820);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 4700);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 6910);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 2960);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 8210);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 1710);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 1460);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 7770);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 3330);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 8910);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 3960);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 9750);
INSERT INTO Employee (id, salary) VALUES (2, 3380);
INSERT INTO Employee (id, salary) VALUES (3, 9870);
INSERT INTO Employee (id, salary) VALUES (4, 2030);
INSERT INTO Employee (id, salary) VALUES (5, 4890);
INSERT INTO Employee (id, salary) VALUES (6, 3840);
INSERT INTO Employee (id, salary) VALUES (7, 5640);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 9750);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 3380);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 9870);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 2030);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 4890);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3840);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 5640);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 2660);
INSERT INTO Employee (id, salary) VALUES (2, 4790);
INSERT INTO Employee (id, salary) VALUES (3, 4630);
INSERT INTO Employee (id, salary) VALUES (4, 3140);
INSERT INTO Employee (id, salary) VALUES (5, 7860);
INSERT INTO Employee (id, salary) VALUES (6, 3730);
INSERT INTO Employee (id, salary) VALUES (7, 8180);
INSERT INTO Employee (id, salary) VALUES (8, 7990);
INSERT INTO Employee (id, salary) VALUES (9, 7630);
INSERT INTO Employee (id, salary) VALUES (10, 1730);
INSERT INTO Employee (id, salary) VALUES (11, 7230);
INSERT INTO Employee (id, salary) VALUES (12, 7500);
INSERT INTO Employee (id, salary) VALUES (13, 2750);
INSERT INTO Employee (id, salary) VALUES (14, 6460);
INSERT INTO Employee (id, salary) VALUES (15, 8460);
INSERT INTO Employee (id, salary) VALUES (16, 3500);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 2660);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 4790);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 4630);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 3140);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 7860);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3730);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 8180);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 7990);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 7630);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 1730);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 7230);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 7500);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 2750);
INSERT INTO [Employee] ([id], [salary]) VALUES (14, 6460);
INSERT INTO [Employee] ([id], [salary]) VALUES (15, 8460);
INSERT INTO [Employee] ([id], [salary]) VALUES (16, 3500);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 5730);
INSERT INTO Employee (id, salary) VALUES (2, 4880);
INSERT INTO Employee (id, salary) VALUES (3, 3760);
INSERT INTO Employee (id, salary) VALUES (4, 7550);
INSERT INTO Employee (id, salary) VALUES (5, 8040);
INSERT INTO Employee (id, salary) VALUES (6, 6700);
INSERT INTO Employee (id, salary) VALUES (7, 3240);
INSERT INTO Employee (id, salary) VALUES (8, 8010);
INSERT INTO Employee (id, salary) VALUES (9, 4320);
INSERT INTO Employee (id, salary) VALUES (10, 9630);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 5730);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 4880);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 3760);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 7550);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 8040);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 6700);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 3240);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 8010);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 4320);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 9630);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 3340);
INSERT INTO Employee (id, salary) VALUES (2, 9410);
INSERT INTO Employee (id, salary) VALUES (3, 1320);
INSERT INTO Employee (id, salary) VALUES (4, 9240);
INSERT INTO Employee (id, salary) VALUES (5, 4230);
INSERT INTO Employee (id, salary) VALUES (6, 5100);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 3340);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 9410);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 1320);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 9240);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 4230);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 5100);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 1670);
INSERT INTO Employee (id, salary) VALUES (2, 3160);
INSERT INTO Employee (id, salary) VALUES (3, 6800);
INSERT INTO Employee (id, salary) VALUES (4, 9970);
INSERT INTO Employee (id, salary) VALUES (5, 8350);
INSERT INTO Employee (id, salary) VALUES (6, 4220);
INSERT INTO Employee (id, salary) VALUES (7, 3170);
INSERT INTO Employee (id, salary) VALUES (8, 7710);
INSERT INTO Employee (id, salary) VALUES (9, 6110);
INSERT INTO Employee (id, salary) VALUES (10, 5050);
INSERT INTO Employee (id, salary) VALUES (11, 7580);
INSERT INTO Employee (id, salary) VALUES (12, 5690);
INSERT INTO Employee (id, salary) VALUES (13, 2460);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 1670);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 3160);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 6800);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 9970);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 8350);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4220);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 3170);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 7710);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 6110);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 5050);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 7580);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 5690);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 2460);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 2420);
INSERT INTO Employee (id, salary) VALUES (2, 3520);
INSERT INTO Employee (id, salary) VALUES (3, 8620);
INSERT INTO Employee (id, salary) VALUES (4, 6740);
INSERT INTO Employee (id, salary) VALUES (5, 6510);
INSERT INTO Employee (id, salary) VALUES (6, 3690);
INSERT INTO Employee (id, salary) VALUES (7, 8640);
INSERT INTO Employee (id, salary) VALUES (8, 6980);
INSERT INTO Employee (id, salary) VALUES (9, 5380);
INSERT INTO Employee (id, salary) VALUES (10, 6970);
INSERT INTO Employee (id, salary) VALUES (11, 5080);
INSERT INTO Employee (id, salary) VALUES (12, 4700);
INSERT INTO Employee (id, salary) VALUES (13, 3240);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 2420);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 3520);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 8620);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 6740);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 6510);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 3690);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 8640);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 6980);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 5380);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 6970);
INSERT INTO [Employee] ([id], [salary]) VALUES (11, 5080);
INSERT INTO [Employee] ([id], [salary]) VALUES (12, 4700);
INSERT INTO [Employee] ([id], [salary]) VALUES (13, 3240);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 6210);
INSERT INTO Employee (id, salary) VALUES (2, 6050);
INSERT INTO Employee (id, salary) VALUES (3, 1930);
INSERT INTO Employee (id, salary) VALUES (4, 8730);
INSERT INTO Employee (id, salary) VALUES (5, 1480);
INSERT INTO Employee (id, salary) VALUES (6, 9810);
INSERT INTO Employee (id, salary) VALUES (7, 2120);
INSERT INTO Employee (id, salary) VALUES (8, 2560);
INSERT INTO Employee (id, salary) VALUES (9, 7420);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 6210);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 6050);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 1930);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 8730);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 1480);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 9810);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 2120);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 2560);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 7420);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (id, salary) VALUES (1, 9110);
INSERT INTO Employee (id, salary) VALUES (2, 7960);
INSERT INTO Employee (id, salary) VALUES (3, 5320);
INSERT INTO Employee (id, salary) VALUES (4, 7100);
INSERT INTO Employee (id, salary) VALUES (5, 1650);
INSERT INTO Employee (id, salary) VALUES (6, 4940);
INSERT INTO Employee (id, salary) VALUES (7, 4900);
INSERT INTO Employee (id, salary) VALUES (8, 7100);
INSERT INTO Employee (id, salary) VALUES (9, 5790);
INSERT INTO Employee (id, salary) VALUES (10, 6410);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([id], [salary]) VALUES (1, 9110);
INSERT INTO [Employee] ([id], [salary]) VALUES (2, 7960);
INSERT INTO [Employee] ([id], [salary]) VALUES (3, 5320);
INSERT INTO [Employee] ([id], [salary]) VALUES (4, 7100);
INSERT INTO [Employee] ([id], [salary]) VALUES (5, 1650);
INSERT INTO [Employee] ([id], [salary]) VALUES (6, 4940);
INSERT INTO [Employee] ([id], [salary]) VALUES (7, 4900);
INSERT INTO [Employee] ([id], [salary]) VALUES (8, 7100);
INSERT INTO [Employee] ([id], [salary]) VALUES (9, 5790);
INSERT INTO [Employee] ([id], [salary]) VALUES (10, 6410);
```
