---
title: "Phòng ban chính của từng nhân viên"
slug: "phong-ban-chinh-cua-tung-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "GROUP BY", "CONDITIONAL LOGIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| department_id | int |
| primary_flag | varchar |

`(employee_id, department_id)` là khóa chính của bảng này.  
`employee_id` là mã định danh của nhân viên.  
`department_id` là mã định danh của phòng ban mà nhân viên trực thuộc.  
`primary_flag` có kiểu ENUM ('Y', 'N'). Nếu cờ này là 'Y', đây là phòng ban chính của nhân viên. Nếu là 'N', đây không phải phòng ban chính.

Nhân viên có thể trực thuộc nhiều phòng ban. Khi một nhân viên tham gia nhiều phòng ban, họ cần chọn ra một phòng ban chính. Lưu ý rằng khi một nhân viên chỉ trực thuộc duy nhất một phòng ban, giá trị cột `primary_flag` của họ sẽ là `'N'`.

Viết giải pháp SQL để báo cáo tất cả các nhân viên cùng với phòng ban chính của họ. Đối với nhân viên chỉ thuộc một phòng ban duy nhất, hãy báo cáo chính phòng ban đó.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| employee_id | department_id | primary_flag |
| :--- | :--- | :--- |
| 1 | 1 | N |
| 2 | 1 | Y |
| 2 | 2 | N |
| 3 | 3 | N |
| 4 | 2 | N |
| 4 | 3 | Y |
| 4 | 4 | N |

#### Kết quả đầu ra (Output):

| employee_id | department_id |
| :--- | :--- |
| 1 | 1 |
| 2 | 1 |
| 3 | 3 |
| 4 | 3 |

#### Giải thích:

- Nhân viên 1 chỉ thuộc 1 phòng ban (phòng 1) -> báo cáo phòng 1.
- Nhân viên 2 thuộc 2 phòng ban, trong đó phòng 1 có `primary_flag = 'Y'` -> báo cáo phòng 1.
- Nhân viên 3 chỉ thuộc 1 phòng ban (phòng 3) -> báo cáo phòng 3.
- Nhân viên 4 thuộc 3 phòng ban, trong đó phòng 3 có `primary_flag = 'Y'` -> báo cáo phòng 3.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT employee_id, department_id
FROM Employee
WHERE primary_flag = 'Y'
UNION
SELECT employee_id, department_id
FROM Employee
WHERE employee_id IN (
    SELECT employee_id
    FROM Employee
    GROUP BY employee_id
    HAVING COUNT(*) = 1
);
```

```sql:solution:mssql
SELECT [employee_id], [department_id]
FROM [Employee]
WHERE [primary_flag] = 'Y'
UNION
SELECT [employee_id], [department_id]
FROM [Employee]
WHERE [employee_id] IN (
    SELECT [employee_id]
    FROM [Employee]
    GROUP BY [employee_id]
    HAVING COUNT(*) = 1
);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (
    employee_id INT,
    department_id INT,
    primary_flag ENUM('Y', 'N')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [employee_id] INT,
    [department_id] INT,
    [primary_flag] VARCHAR(1)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Employee (employee_id, department_id, primary_flag) values ('1', '1', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('2', '1', 'Y');

insert into Employee (employee_id, department_id, primary_flag) values ('2', '2', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('3', '3', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '2', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '3', 'Y');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '4', 'N');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('1', '1', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('2', '1', 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('2', '2', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('3', '3', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '2', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '3', 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '4', 'N');
```

```testcase:002-sample:sample:mysql
insert into Employee (employee_id, department_id, primary_flag) values ('1', '1', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('1', '1', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('2', '1', 'Y');

insert into Employee (employee_id, department_id, primary_flag) values ('2', '1', 'Y');

insert into Employee (employee_id, department_id, primary_flag) values ('2', '2', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('2', '2', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('3', '3', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('3', '3', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '2', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '2', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '3', 'Y');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '3', 'Y');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '4', 'N');

insert into Employee (employee_id, department_id, primary_flag) values ('4', '4', 'N');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('1', '1', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('1', '1', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('2', '1', 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('2', '1', 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('2', '2', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('2', '2', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('3', '3', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('3', '3', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '2', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '2', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '3', 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '3', 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '4', 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('4', '4', 'N');
```

```testcase:003-sample:sample:mysql
insert into Employee (employee_id, department_id, primary_flag) values ('1', '1', 'N');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES ('1', '1', 'N');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'Y');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'Y');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 10, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 20, 'Y');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 10, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 20, 'Y');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 8, 'N');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 8, 'N');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 4, 'N');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 4, 'N');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 100, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 100, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 200, 'N');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 100, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 100, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 200, 'N');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 10, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 20, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 10, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 30, 'N');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 10, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 20, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 10, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 30, 'N');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 9, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 6, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 1, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 3, 'N');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 9, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 6, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 1, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 3, 'N');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 5, 'N');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 5, 'N');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 6, 'Y');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 6, 'Y');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 6, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 4, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 10, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (8, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (8, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (8, 4, 'N');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 6, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 4, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 10, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (8, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (8, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (8, 4, 'N');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 10, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 6, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 1, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 7, 'N');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 10, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 6, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 1, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 7, 'N');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 7, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 5, 'N');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 7, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 5, 'N');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 8, 'N');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 8, 'N');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 9, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 9, 'Y');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 9, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 9, 'Y');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 1, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (6, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (7, 3, 'Y');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 1, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (6, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (7, 3, 'Y');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 6, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 8, 'N');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 6, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 8, 'N');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 4, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 9, 'N');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 4, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 9, 'N');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 6, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 9, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 8, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 6, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 7, 'N');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 6, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 9, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 8, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 6, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 7, 'N');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 7, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 1, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 3, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 4, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 4, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 6, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (5, 4, 'N');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 7, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 1, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 3, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 4, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 4, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 6, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (5, 4, 'N');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (1, 10, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 1, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 2, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (2, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 4, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 5, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (3, 8, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 2, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 7, 'Y');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 3, 'N');

INSERT INTO Employee (employee_id, department_id, primary_flag) VALUES (4, 5, 'N');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (1, 10, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 1, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 2, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (2, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 4, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 5, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (3, 8, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 2, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 7, 'Y');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 3, 'N');

INSERT INTO [Employee] ([employee_id], [department_id], [primary_flag]) VALUES (4, 5, 'N');
```
