---
title: "Sinh viên có khoa không hợp lệ"
slug: "sinh-vien-co-khoa-khong-hop-le"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Departments`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa danh sách mã định danh và tên của các khoa trong trường đại học.

Bảng: `Students`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| department_id | int |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về mã số sinh viên, tên sinh viên và mã khoa `department_id` mà sinh viên đó đang theo học.

Viết giải pháp SQL để tìm mã số `id` và tên `name` của tất cả các sinh viên đang theo học tại các khoa không hợp lệ (mã khoa `department_id` không tồn tại trong bảng `Departments`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Departments`:

| id | name |
| :--- | :--- |
| 1 | Electrical Engineering |
| 7 | Computer Engineering |
| 13 | Business Administration |

Bảng `Students`:

| id | name | department_id |
| :--- | :--- | :--- |
| 23 | Alice | 1 |
| 1 | Bob | 7 |
| 5 | Jennifer | 13 |
| 2 | John | 14 |
| 4 | Jasmine | 77 |
| 3 | Steve | 74 |
| 6 | Luis | 1 |
| 8 | Jonathan | 7 |
| 7 | Nia | 11 |
| 11 | Chloe | 7 |

#### Kết quả đầu ra (Output):

| id | name |
| :--- | :--- |
| 2 | John |
| 7 | Nia |
| 4 | Jasmine |
| 3 | Steve |

#### Giải thích:

- John theo học khoa 14, không có trong bảng `Departments`.
- Jasmine theo học khoa 77, không có trong bảng `Departments`.
- Steve theo học khoa 74, không có trong bảng `Departments`.
- Nia theo học khoa 11, không có trong bảng `Departments`.
- Các sinh viên khác đều theo học tại các khoa hợp lệ (1, 7, 13).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT id, name
FROM Students
WHERE department_id NOT IN (SELECT id FROM Departments);
```

```sql:solution:mssql
SELECT [id], [name]
FROM [Students]
WHERE [department_id] NOT IN (SELECT [id] FROM [Departments]);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Departments (
    id INT,
    name VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Students (
    id INT,
    name VARCHAR(30),
    department_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Departments')
CREATE TABLE [Departments] (
    [id] INT,
    [name] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Students')
CREATE TABLE [Students] (
    [id] INT,
    [name] VARCHAR(30),
    [department_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'Electrical Engineering');

INSERT INTO Departments (id, name) VALUES ('7', 'Computer Engineering');

INSERT INTO Departments (id, name) VALUES ('13', 'Bussiness Administration');

INSERT INTO Students (id, name, department_id) VALUES ('23', 'Alice', '1');

INSERT INTO Students (id, name, department_id) VALUES ('1', 'Bob', '7');

INSERT INTO Students (id, name, department_id) VALUES ('5', 'Jennifer', '13');

INSERT INTO Students (id, name, department_id) VALUES ('2', 'John', '14');

INSERT INTO Students (id, name, department_id) VALUES ('4', 'Jasmine', '77');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'Steve', '74');

INSERT INTO Students (id, name, department_id) VALUES ('6', 'Luis', '1');

INSERT INTO Students (id, name, department_id) VALUES ('8', 'Jonathan', '7');

INSERT INTO Students (id, name, department_id) VALUES ('7', 'Daiana', '33');

INSERT INTO Students (id, name, department_id) VALUES ('11', 'Madelynn', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Electrical Engineering');

INSERT INTO [Departments] ([id], [name]) VALUES (7, 'Computer Engineering');

INSERT INTO [Departments] ([id], [name]) VALUES (13, 'Bussiness Administration');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (23, 'Alice', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'Bob', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (5, 'Jennifer', 13);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (2, 'John', 14);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (4, 'Jasmine', 77);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'Steve', 74);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (6, 'Luis', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (8, 'Jonathan', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (7, 'Daiana', 33);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (11, 'Madelynn', 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'Electrical Engineering');

INSERT INTO Departments (id, name) VALUES ('1', 'Electrical Engineering');

INSERT INTO Departments (id, name) VALUES ('7', 'Computer Engineering');

INSERT INTO Departments (id, name) VALUES ('7', 'Computer Engineering');

INSERT INTO Departments (id, name) VALUES ('13', 'Bussiness Administration');

INSERT INTO Departments (id, name) VALUES ('13', 'Bussiness Administration');

INSERT INTO Students (id, name, department_id) VALUES ('23', 'Alice', '1');

INSERT INTO Students (id, name, department_id) VALUES ('23', 'Alice', '1');

INSERT INTO Students (id, name, department_id) VALUES ('1', 'Bob', '7');

INSERT INTO Students (id, name, department_id) VALUES ('1', 'Bob', '7');

INSERT INTO Students (id, name, department_id) VALUES ('5', 'Jennifer', '13');

INSERT INTO Students (id, name, department_id) VALUES ('5', 'Jennifer', '13');

INSERT INTO Students (id, name, department_id) VALUES ('2', 'John', '14');

INSERT INTO Students (id, name, department_id) VALUES ('2', 'John', '14');

INSERT INTO Students (id, name, department_id) VALUES ('4', 'Jasmine', '77');

INSERT INTO Students (id, name, department_id) VALUES ('4', 'Jasmine', '77');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'Steve', '74');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'Steve', '74');

INSERT INTO Students (id, name, department_id) VALUES ('6', 'Luis', '1');

INSERT INTO Students (id, name, department_id) VALUES ('6', 'Luis', '1');

INSERT INTO Students (id, name, department_id) VALUES ('8', 'Jonathan', '7');

INSERT INTO Students (id, name, department_id) VALUES ('8', 'Jonathan', '7');

INSERT INTO Students (id, name, department_id) VALUES ('7', 'Daiana', '33');

INSERT INTO Students (id, name, department_id) VALUES ('7', 'Daiana', '33');

INSERT INTO Students (id, name, department_id) VALUES ('11', 'Madelynn', '1');

INSERT INTO Students (id, name, department_id) VALUES ('11', 'Madelynn', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Electrical Engineering');

INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Electrical Engineering');

INSERT INTO [Departments] ([id], [name]) VALUES (7, 'Computer Engineering');

INSERT INTO [Departments] ([id], [name]) VALUES (7, 'Computer Engineering');

INSERT INTO [Departments] ([id], [name]) VALUES (13, 'Bussiness Administration');

INSERT INTO [Departments] ([id], [name]) VALUES (13, 'Bussiness Administration');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (23, 'Alice', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (23, 'Alice', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'Bob', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'Bob', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (5, 'Jennifer', 13);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (5, 'Jennifer', 13);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (2, 'John', 14);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (2, 'John', 14);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (4, 'Jasmine', 77);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (4, 'Jasmine', 77);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'Steve', 74);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'Steve', 74);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (6, 'Luis', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (6, 'Luis', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (8, 'Jonathan', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (8, 'Jonathan', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (7, 'Daiana', 33);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (7, 'Daiana', 33);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (11, 'Madelynn', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (11, 'Madelynn', 1);
```

```testcase:003-sample:sample:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'Electrical Engineering');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Electrical Engineering');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'CS');

INSERT INTO Students (id, name, department_id) VALUES ('10', 'Alex', '1');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'CS');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (10, 'Alex', 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'CS');

INSERT INTO Students (id, name, department_id) VALUES ('10', 'Alex', '99');

INSERT INTO Students (id, name, department_id) VALUES ('20', 'Bob', '88');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'CS');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (10, 'Alex', 99);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (20, 'Bob', 88);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Students (id, name, department_id) VALUES ('1', 'A', '1');

INSERT INTO Students (id, name, department_id) VALUES ('2', 'B', '2');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'A', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (2, 'B', 2);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'Math');

INSERT INTO Students (id, name, department_id) VALUES ('5', 'Eve', '2');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Math');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (5, 'Eve', 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'Math');

INSERT INTO Departments (id, name) VALUES ('2', 'Physics');

INSERT INTO Students (id, name, department_id) VALUES ('1', 'S1', '1');

INSERT INTO Students (id, name, department_id) VALUES ('2', 'S2', '2');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'InvalidS', '3');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Math');

INSERT INTO [Departments] ([id], [name]) VALUES (2, 'Physics');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'S1', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (2, 'S2', 2);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'InvalidS', 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('14', 'Dept_14');

INSERT INTO Departments (id, name) VALUES ('12', 'Dept_12');

INSERT INTO Departments (id, name) VALUES ('2', 'Dept_2');

INSERT INTO Students (id, name, department_id) VALUES ('36', 'Student_36', '12');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'Student_3', '23');

INSERT INTO Students (id, name, department_id) VALUES ('2', 'Student_2', '12');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (14, 'Dept_14');

INSERT INTO [Departments] ([id], [name]) VALUES (12, 'Dept_12');

INSERT INTO [Departments] ([id], [name]) VALUES (2, 'Dept_2');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (36, 'Student_36', 12);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'Student_3', 23);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (2, 'Student_2', 12);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('11', 'Dept_11');

INSERT INTO Departments (id, name) VALUES ('8', 'Dept_8');

INSERT INTO Students (id, name, department_id) VALUES ('12', 'Student_12', '38');

INSERT INTO Students (id, name, department_id) VALUES ('17', 'Student_17', '45');

INSERT INTO Students (id, name, department_id) VALUES ('27', 'Student_27', '11');

INSERT INTO Students (id, name, department_id) VALUES ('35', 'Student_35', '8');

INSERT INTO Students (id, name, department_id) VALUES ('13', 'Student_13', '11');

INSERT INTO Students (id, name, department_id) VALUES ('49', 'Student_49', '8');

INSERT INTO Students (id, name, department_id) VALUES ('7', 'Student_7', '46');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (11, 'Dept_11');

INSERT INTO [Departments] ([id], [name]) VALUES (8, 'Dept_8');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (12, 'Student_12', 38);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (17, 'Student_17', 45);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (27, 'Student_27', 11);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (35, 'Student_35', 8);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (13, 'Student_13', 11);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (49, 'Student_49', 8);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (7, 'Student_7', 46);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('6', 'Dept_6');

INSERT INTO Departments (id, name) VALUES ('1', 'Dept_1');

INSERT INTO Departments (id, name) VALUES ('5', 'Dept_5');

INSERT INTO Students (id, name, department_id) VALUES ('24', 'Student_24', '21');

INSERT INTO Students (id, name, department_id) VALUES ('6', 'Student_6', '6');

INSERT INTO Students (id, name, department_id) VALUES ('45', 'Student_45', '39');

INSERT INTO Students (id, name, department_id) VALUES ('38', 'Student_38', '1');

INSERT INTO Students (id, name, department_id) VALUES ('16', 'Student_16', '44');

INSERT INTO Students (id, name, department_id) VALUES ('1', 'Student_1', '35');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (6, 'Dept_6');

INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Dept_1');

INSERT INTO [Departments] ([id], [name]) VALUES (5, 'Dept_5');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (24, 'Student_24', 21);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (6, 'Student_6', 6);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (45, 'Student_45', 39);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (38, 'Student_38', 1);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (16, 'Student_16', 44);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'Student_1', 35);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('4', 'Dept_4');

INSERT INTO Departments (id, name) VALUES ('2', 'Dept_2');

INSERT INTO Departments (id, name) VALUES ('17', 'Dept_17');

INSERT INTO Departments (id, name) VALUES ('1', 'Dept_1');

INSERT INTO Departments (id, name) VALUES ('14', 'Dept_14');

INSERT INTO Students (id, name, department_id) VALUES ('35', 'Student_35', '14');

INSERT INTO Students (id, name, department_id) VALUES ('44', 'Student_44', '34');

INSERT INTO Students (id, name, department_id) VALUES ('40', 'Student_40', '45');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (4, 'Dept_4');

INSERT INTO [Departments] ([id], [name]) VALUES (2, 'Dept_2');

INSERT INTO [Departments] ([id], [name]) VALUES (17, 'Dept_17');

INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Dept_1');

INSERT INTO [Departments] ([id], [name]) VALUES (14, 'Dept_14');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (35, 'Student_35', 14);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (44, 'Student_44', 34);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (40, 'Student_40', 45);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('15', 'Dept_15');

INSERT INTO Departments (id, name) VALUES ('4', 'Dept_4');

INSERT INTO Departments (id, name) VALUES ('12', 'Dept_12');

INSERT INTO Students (id, name, department_id) VALUES ('22', 'Student_22', '38');

INSERT INTO Students (id, name, department_id) VALUES ('4', 'Student_4', '12');

INSERT INTO Students (id, name, department_id) VALUES ('14', 'Student_14', '12');

INSERT INTO Students (id, name, department_id) VALUES ('16', 'Student_16', '4');

INSERT INTO Students (id, name, department_id) VALUES ('12', 'Student_12', '21');

INSERT INTO Students (id, name, department_id) VALUES ('49', 'Student_49', '15');

INSERT INTO Students (id, name, department_id) VALUES ('19', 'Student_19', '37');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (15, 'Dept_15');

INSERT INTO [Departments] ([id], [name]) VALUES (4, 'Dept_4');

INSERT INTO [Departments] ([id], [name]) VALUES (12, 'Dept_12');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (22, 'Student_22', 38);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (4, 'Student_4', 12);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (14, 'Student_14', 12);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (16, 'Student_16', 4);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (12, 'Student_12', 21);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (49, 'Student_49', 15);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (19, 'Student_19', 37);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('6', 'Dept_6');

INSERT INTO Departments (id, name) VALUES ('18', 'Dept_18');

INSERT INTO Students (id, name, department_id) VALUES ('33', 'Student_33', '44');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'Student_3', '40');

INSERT INTO Students (id, name, department_id) VALUES ('7', 'Student_7', '37');

INSERT INTO Students (id, name, department_id) VALUES ('35', 'Student_35', '25');

INSERT INTO Students (id, name, department_id) VALUES ('18', 'Student_18', '37');

INSERT INTO Students (id, name, department_id) VALUES ('26', 'Student_26', '6');

INSERT INTO Students (id, name, department_id) VALUES ('13', 'Student_13', '6');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (6, 'Dept_6');

INSERT INTO [Departments] ([id], [name]) VALUES (18, 'Dept_18');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (33, 'Student_33', 44);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'Student_3', 40);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (7, 'Student_7', 37);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (35, 'Student_35', 25);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (18, 'Student_18', 37);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (26, 'Student_26', 6);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (13, 'Student_13', 6);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('16', 'Dept_16');

INSERT INTO Departments (id, name) VALUES ('6', 'Dept_6');

INSERT INTO Departments (id, name) VALUES ('3', 'Dept_3');

INSERT INTO Students (id, name, department_id) VALUES ('49', 'Student_49', '3');

INSERT INTO Students (id, name, department_id) VALUES ('20', 'Student_20', '39');

INSERT INTO Students (id, name, department_id) VALUES ('46', 'Student_46', '25');

INSERT INTO Students (id, name, department_id) VALUES ('11', 'Student_11', '29');

INSERT INTO Students (id, name, department_id) VALUES ('13', 'Student_13', '3');

INSERT INTO Students (id, name, department_id) VALUES ('3', 'Student_3', '25');

INSERT INTO Students (id, name, department_id) VALUES ('1', 'Student_1', '16');

INSERT INTO Students (id, name, department_id) VALUES ('17', 'Student_17', '41');

INSERT INTO Students (id, name, department_id) VALUES ('45', 'Student_45', '6');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (16, 'Dept_16');

INSERT INTO [Departments] ([id], [name]) VALUES (6, 'Dept_6');

INSERT INTO [Departments] ([id], [name]) VALUES (3, 'Dept_3');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (49, 'Student_49', 3);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (20, 'Student_20', 39);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (46, 'Student_46', 25);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (11, 'Student_11', 29);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (13, 'Student_13', 3);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (3, 'Student_3', 25);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (1, 'Student_1', 16);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (17, 'Student_17', 41);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (45, 'Student_45', 6);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('5', 'Dept_5');

INSERT INTO Departments (id, name) VALUES ('9', 'Dept_9');

INSERT INTO Students (id, name, department_id) VALUES ('43', 'Student_43', '21');

INSERT INTO Students (id, name, department_id) VALUES ('8', 'Student_8', '33');

INSERT INTO Students (id, name, department_id) VALUES ('11', 'Student_11', '9');

INSERT INTO Students (id, name, department_id) VALUES ('15', 'Student_15', '9');

INSERT INTO Students (id, name, department_id) VALUES ('10', 'Student_10', '9');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (5, 'Dept_5');

INSERT INTO [Departments] ([id], [name]) VALUES (9, 'Dept_9');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (43, 'Student_43', 21);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (8, 'Student_8', 33);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (11, 'Student_11', 9);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (15, 'Student_15', 9);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (10, 'Student_10', 9);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('14', 'Dept_14');

INSERT INTO Departments (id, name) VALUES ('13', 'Dept_13');

INSERT INTO Departments (id, name) VALUES ('18', 'Dept_18');

INSERT INTO Departments (id, name) VALUES ('8', 'Dept_8');

INSERT INTO Students (id, name, department_id) VALUES ('29', 'Student_29', '13');

INSERT INTO Students (id, name, department_id) VALUES ('19', 'Student_19', '27');

INSERT INTO Students (id, name, department_id) VALUES ('14', 'Student_14', '8');

INSERT INTO Students (id, name, department_id) VALUES ('37', 'Student_37', '27');

INSERT INTO Students (id, name, department_id) VALUES ('30', 'Student_30', '43');

INSERT INTO Students (id, name, department_id) VALUES ('32', 'Student_32', '14');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (14, 'Dept_14');

INSERT INTO [Departments] ([id], [name]) VALUES (13, 'Dept_13');

INSERT INTO [Departments] ([id], [name]) VALUES (18, 'Dept_18');

INSERT INTO [Departments] ([id], [name]) VALUES (8, 'Dept_8');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (29, 'Student_29', 13);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (19, 'Student_19', 27);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (14, 'Student_14', 8);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (37, 'Student_37', 27);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (30, 'Student_30', 43);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (32, 'Student_32', 14);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('19', 'Dept_19');

INSERT INTO Departments (id, name) VALUES ('13', 'Dept_13');

INSERT INTO Departments (id, name) VALUES ('5', 'Dept_5');

INSERT INTO Departments (id, name) VALUES ('4', 'Dept_4');

INSERT INTO Students (id, name, department_id) VALUES ('28', 'Student_28', '36');

INSERT INTO Students (id, name, department_id) VALUES ('7', 'Student_7', '4');

INSERT INTO Students (id, name, department_id) VALUES ('36', 'Student_36', '45');

INSERT INTO Students (id, name, department_id) VALUES ('33', 'Student_33', '4');

INSERT INTO Students (id, name, department_id) VALUES ('30', 'Student_30', '19');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (19, 'Dept_19');

INSERT INTO [Departments] ([id], [name]) VALUES (13, 'Dept_13');

INSERT INTO [Departments] ([id], [name]) VALUES (5, 'Dept_5');

INSERT INTO [Departments] ([id], [name]) VALUES (4, 'Dept_4');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (28, 'Student_28', 36);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (7, 'Student_7', 4);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (36, 'Student_36', 45);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (33, 'Student_33', 4);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (30, 'Student_30', 19);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('1', 'Dept_1');

INSERT INTO Departments (id, name) VALUES ('9', 'Dept_9');

INSERT INTO Departments (id, name) VALUES ('17', 'Dept_17');

INSERT INTO Departments (id, name) VALUES ('12', 'Dept_12');

INSERT INTO Students (id, name, department_id) VALUES ('16', 'Student_16', '43');

INSERT INTO Students (id, name, department_id) VALUES ('21', 'Student_21', '9');

INSERT INTO Students (id, name, department_id) VALUES ('5', 'Student_5', '17');

INSERT INTO Students (id, name, department_id) VALUES ('26', 'Student_26', '25');

INSERT INTO Students (id, name, department_id) VALUES ('31', 'Student_31', '9');

INSERT INTO Students (id, name, department_id) VALUES ('35', 'Student_35', '27');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Dept_1');

INSERT INTO [Departments] ([id], [name]) VALUES (9, 'Dept_9');

INSERT INTO [Departments] ([id], [name]) VALUES (17, 'Dept_17');

INSERT INTO [Departments] ([id], [name]) VALUES (12, 'Dept_12');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (16, 'Student_16', 43);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (21, 'Student_21', 9);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (5, 'Student_5', 17);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (26, 'Student_26', 25);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (31, 'Student_31', 9);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (35, 'Student_35', 27);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('3', 'Dept_3');

INSERT INTO Departments (id, name) VALUES ('7', 'Dept_7');

INSERT INTO Departments (id, name) VALUES ('17', 'Dept_17');

INSERT INTO Departments (id, name) VALUES ('8', 'Dept_8');

INSERT INTO Students (id, name, department_id) VALUES ('18', 'Student_18', '3');

INSERT INTO Students (id, name, department_id) VALUES ('8', 'Student_8', '8');

INSERT INTO Students (id, name, department_id) VALUES ('16', 'Student_16', '38');

INSERT INTO Students (id, name, department_id) VALUES ('19', 'Student_19', '7');

INSERT INTO Students (id, name, department_id) VALUES ('34', 'Student_34', '8');

INSERT INTO Students (id, name, department_id) VALUES ('11', 'Student_11', '17');

INSERT INTO Students (id, name, department_id) VALUES ('12', 'Student_12', '8');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (3, 'Dept_3');

INSERT INTO [Departments] ([id], [name]) VALUES (7, 'Dept_7');

INSERT INTO [Departments] ([id], [name]) VALUES (17, 'Dept_17');

INSERT INTO [Departments] ([id], [name]) VALUES (8, 'Dept_8');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (18, 'Student_18', 3);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (8, 'Student_8', 8);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (16, 'Student_16', 38);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (19, 'Student_19', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (34, 'Student_34', 8);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (11, 'Student_11', 17);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (12, 'Student_12', 8);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('8', 'Dept_8');

INSERT INTO Departments (id, name) VALUES ('14', 'Dept_14');

INSERT INTO Departments (id, name) VALUES ('11', 'Dept_11');

INSERT INTO Students (id, name, department_id) VALUES ('23', 'Student_23', '21');

INSERT INTO Students (id, name, department_id) VALUES ('34', 'Student_34', '29');

INSERT INTO Students (id, name, department_id) VALUES ('4', 'Student_4', '42');

INSERT INTO Students (id, name, department_id) VALUES ('38', 'Student_38', '49');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (8, 'Dept_8');

INSERT INTO [Departments] ([id], [name]) VALUES (14, 'Dept_14');

INSERT INTO [Departments] ([id], [name]) VALUES (11, 'Dept_11');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (23, 'Student_23', 21);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (34, 'Student_34', 29);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (4, 'Student_4', 42);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (38, 'Student_38', 49);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('18', 'Dept_18');

INSERT INTO Departments (id, name) VALUES ('6', 'Dept_6');

INSERT INTO Departments (id, name) VALUES ('19', 'Dept_19');

INSERT INTO Departments (id, name) VALUES ('12', 'Dept_12');

INSERT INTO Departments (id, name) VALUES ('16', 'Dept_16');

INSERT INTO Students (id, name, department_id) VALUES ('14', 'Student_14', '40');

INSERT INTO Students (id, name, department_id) VALUES ('45', 'Student_45', '45');

INSERT INTO Students (id, name, department_id) VALUES ('37', 'Student_37', '21');

INSERT INTO Students (id, name, department_id) VALUES ('9', 'Student_9', '6');

INSERT INTO Students (id, name, department_id) VALUES ('48', 'Student_48', '29');

INSERT INTO Students (id, name, department_id) VALUES ('10', 'Student_10', '18');

INSERT INTO Students (id, name, department_id) VALUES ('12', 'Student_12', '6');

INSERT INTO Students (id, name, department_id) VALUES ('42', 'Student_42', '41');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (18, 'Dept_18');

INSERT INTO [Departments] ([id], [name]) VALUES (6, 'Dept_6');

INSERT INTO [Departments] ([id], [name]) VALUES (19, 'Dept_19');

INSERT INTO [Departments] ([id], [name]) VALUES (12, 'Dept_12');

INSERT INTO [Departments] ([id], [name]) VALUES (16, 'Dept_16');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (14, 'Student_14', 40);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (45, 'Student_45', 45);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (37, 'Student_37', 21);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (9, 'Student_9', 6);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (48, 'Student_48', 29);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (10, 'Student_10', 18);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (12, 'Student_12', 6);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (42, 'Student_42', 41);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('4', 'Dept_4');

INSERT INTO Departments (id, name) VALUES ('1', 'Dept_1');

INSERT INTO Departments (id, name) VALUES ('2', 'Dept_2');

INSERT INTO Departments (id, name) VALUES ('8', 'Dept_8');

INSERT INTO Students (id, name, department_id) VALUES ('9', 'Student_9', '49');

INSERT INTO Students (id, name, department_id) VALUES ('30', 'Student_30', '49');

INSERT INTO Students (id, name, department_id) VALUES ('21', 'Student_21', '47');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (4, 'Dept_4');

INSERT INTO [Departments] ([id], [name]) VALUES (1, 'Dept_1');

INSERT INTO [Departments] ([id], [name]) VALUES (2, 'Dept_2');

INSERT INTO [Departments] ([id], [name]) VALUES (8, 'Dept_8');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (9, 'Student_9', 49);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (30, 'Student_30', 49);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (21, 'Student_21', 47);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Departments (id, name) VALUES ('6', 'Dept_6');

INSERT INTO Departments (id, name) VALUES ('7', 'Dept_7');

INSERT INTO Departments (id, name) VALUES ('17', 'Dept_17');

INSERT INTO Departments (id, name) VALUES ('3', 'Dept_3');

INSERT INTO Students (id, name, department_id) VALUES ('23', 'Student_23', '7');

INSERT INTO Students (id, name, department_id) VALUES ('43', 'Student_43', '6');

INSERT INTO Students (id, name, department_id) VALUES ('25', 'Student_25', '7');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Departments] ([id], [name]) VALUES (6, 'Dept_6');

INSERT INTO [Departments] ([id], [name]) VALUES (7, 'Dept_7');

INSERT INTO [Departments] ([id], [name]) VALUES (17, 'Dept_17');

INSERT INTO [Departments] ([id], [name]) VALUES (3, 'Dept_3');

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (23, 'Student_23', 7);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (43, 'Student_43', 6);

INSERT INTO [Students] ([id], [name], [department_id]) VALUES (25, 'Student_25', 7);
```
