---
title: "Thay thế mã định danh nhân viên"
slug: "thay-the-ma-dinh-danh-nhan-vien"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "LEFT JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh `id` và tên của một nhân viên trong công ty.

Bảng: `EmployeeUNI`

| Column Name | Type |
| :--- | :--- |
| id | int |
| unique_id | int |

Tổ hợp `(id, unique_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh `id` và mã định danh duy nhất `unique_id` tương ứng của một nhân viên trong công ty.

Viết giải pháp SQL để hiển thị mã định danh duy nhất (`unique_id`) của từng nhân viên. Nếu một nhân viên không có mã định danh duy nhất tương ứng trong bảng `EmployeeUNI`, hãy hiển thị giá trị `null`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| id | name |
| :--- | :--- |
| 1 | Alice |
| 7 | Bob |
| 11 | Meir |
| 90 | Winston |
| 3 | Jonathan |

Bảng `EmployeeUNI`:

| id | unique_id |
| :--- | :--- |
| 3 | 1 |
| 11 | 2 |
| 90 | 3 |

#### Kết quả đầu ra (Output):

| unique_id | name |
| :--- | :--- |
| null | Alice |
| null | Bob |
| 2 | Meir |
| 3 | Winston |
| 1 | Jonathan |

#### Giải thích:

- Alice và Bob không có thông tin trong bảng `EmployeeUNI` nên `unique_id` của họ là `null`.
- Meir có `id = 11`, tương ứng với `unique_id = 2`.
- Winston có `id = 90`, tương ứng với `unique_id = 3`.
- Jonathan có `id = 3`, tương ứng với `unique_id = 1`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    u.unique_id,
    e.name
FROM Employees e
LEFT JOIN EmployeeUNI u ON e.id = u.id;
```

```sql:solution:mssql
SELECT
    u.[unique_id],
    e.[name]
FROM [Employees] e
LEFT JOIN [EmployeeUNI] u ON e.[id] = u.[id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    id INT,
    name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS EmployeeUNI (
    id INT,
    unique_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [id] INT,
    [name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'EmployeeUNI')
CREATE TABLE [EmployeeUNI] (
    [id] INT,
    [unique_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (id, name) VALUES ('1', 'Alice');

INSERT INTO Employees (id, name) VALUES ('7', 'Bob');

INSERT INTO Employees (id, name) VALUES ('11', 'Meir');

INSERT INTO Employees (id, name) VALUES ('90', 'Winston');

INSERT INTO Employees (id, name) VALUES ('3', 'Jonathan');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('3', '1');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('11', '2');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('90', '3');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Employees] ([id], [name]) VALUES (7, 'Bob');

INSERT INTO [Employees] ([id], [name]) VALUES (11, 'Meir');

INSERT INTO [Employees] ([id], [name]) VALUES (90, 'Winston');

INSERT INTO [Employees] ([id], [name]) VALUES (3, 'Jonathan');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (3, 1);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (11, 2);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (90, 3);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (id, name) VALUES ('1', 'Alice');

INSERT INTO Employees (id, name) VALUES ('1', 'Alice');

INSERT INTO Employees (id, name) VALUES ('7', 'Bob');

INSERT INTO Employees (id, name) VALUES ('7', 'Bob');

INSERT INTO Employees (id, name) VALUES ('11', 'Meir');

INSERT INTO Employees (id, name) VALUES ('11', 'Meir');

INSERT INTO Employees (id, name) VALUES ('90', 'Winston');

INSERT INTO Employees (id, name) VALUES ('90', 'Winston');

INSERT INTO Employees (id, name) VALUES ('3', 'Jonathan');

INSERT INTO Employees (id, name) VALUES ('3', 'Jonathan');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('3', '1');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('3', '1');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('11', '2');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('11', '2');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('90', '3');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('90', '3');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Employees] ([id], [name]) VALUES (1, 'Alice');

INSERT INTO [Employees] ([id], [name]) VALUES (7, 'Bob');

INSERT INTO [Employees] ([id], [name]) VALUES (7, 'Bob');

INSERT INTO [Employees] ([id], [name]) VALUES (11, 'Meir');

INSERT INTO [Employees] ([id], [name]) VALUES (11, 'Meir');

INSERT INTO [Employees] ([id], [name]) VALUES (90, 'Winston');

INSERT INTO [Employees] ([id], [name]) VALUES (90, 'Winston');

INSERT INTO [Employees] ([id], [name]) VALUES (3, 'Jonathan');

INSERT INTO [Employees] ([id], [name]) VALUES (3, 'Jonathan');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (3, 1);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (3, 1);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (11, 2);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (11, 2);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (90, 3);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (90, 3);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employees (id, name) VALUES ('1', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (1, 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('1', 'David');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('1', '100');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (1, 'David');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (1, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('2', 'Sarah');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (2, 'Sarah');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('10', 'Alex');

INSERT INTO Employees (id, name) VALUES ('20', 'Emma');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('10', '101');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('20', '102');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (10, 'Alex');

INSERT INTO [Employees] ([id], [name]) VALUES (20, 'Emma');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (10, 101);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (20, 102);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('1', 'User_A');

INSERT INTO Employees (id, name) VALUES ('2', 'User_B');

INSERT INTO Employees (id, name) VALUES ('3', 'User_C');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (1, 'User_A');

INSERT INTO [Employees] ([id], [name]) VALUES (2, 'User_B');

INSERT INTO [Employees] ([id], [name]) VALUES (3, 'User_C');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('5', 'Ken');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('5', '50');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('99', '990');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (5, 'Ken');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (5, 50);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (99, 990);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('7', 'Grace_7');

INSERT INTO Employees (id, name) VALUES ('25', 'Kate_25');

INSERT INTO Employees (id, name) VALUES ('28', 'Olivia_28');

INSERT INTO Employees (id, name) VALUES ('29', 'Charlie_29');

INSERT INTO Employees (id, name) VALUES ('37', 'Ivy_37');

INSERT INTO Employees (id, name) VALUES ('46', 'Grace_46');

INSERT INTO Employees (id, name) VALUES ('60', 'Frank_60');

INSERT INTO Employees (id, name) VALUES ('63', 'Charlie_63');

INSERT INTO Employees (id, name) VALUES ('65', 'Olivia_65');

INSERT INTO Employees (id, name) VALUES ('70', 'Rose_70');

INSERT INTO Employees (id, name) VALUES ('78', 'Leo_78');

INSERT INTO Employees (id, name) VALUES ('85', 'Grace_85');

INSERT INTO Employees (id, name) VALUES ('89', 'Paul_89');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('46', '466');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('29', '295');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('78', '787');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('60', '607');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('70', '704');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('85', '857');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('7', '72');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('63', '637');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('89', '897');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('28', '281');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('65', '658');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('37', '374');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (7, 'Grace_7');

INSERT INTO [Employees] ([id], [name]) VALUES (25, 'Kate_25');

INSERT INTO [Employees] ([id], [name]) VALUES (28, 'Olivia_28');

INSERT INTO [Employees] ([id], [name]) VALUES (29, 'Charlie_29');

INSERT INTO [Employees] ([id], [name]) VALUES (37, 'Ivy_37');

INSERT INTO [Employees] ([id], [name]) VALUES (46, 'Grace_46');

INSERT INTO [Employees] ([id], [name]) VALUES (60, 'Frank_60');

INSERT INTO [Employees] ([id], [name]) VALUES (63, 'Charlie_63');

INSERT INTO [Employees] ([id], [name]) VALUES (65, 'Olivia_65');

INSERT INTO [Employees] ([id], [name]) VALUES (70, 'Rose_70');

INSERT INTO [Employees] ([id], [name]) VALUES (78, 'Leo_78');

INSERT INTO [Employees] ([id], [name]) VALUES (85, 'Grace_85');

INSERT INTO [Employees] ([id], [name]) VALUES (89, 'Paul_89');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (46, 466);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (29, 295);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (78, 787);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (60, 607);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (70, 704);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (85, 857);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (7, 72);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (63, 637);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (89, 897);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (28, 281);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (65, 658);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (37, 374);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('2', 'Frank_2');

INSERT INTO Employees (id, name) VALUES ('3', 'Ivy_3');

INSERT INTO Employees (id, name) VALUES ('5', 'Charlie_5');

INSERT INTO Employees (id, name) VALUES ('13', 'Emma_13');

INSERT INTO Employees (id, name) VALUES ('20', 'Mia_20');

INSERT INTO Employees (id, name) VALUES ('34', 'Leo_34');

INSERT INTO Employees (id, name) VALUES ('45', 'Sam_45');

INSERT INTO Employees (id, name) VALUES ('47', 'Paul_47');

INSERT INTO Employees (id, name) VALUES ('48', 'Frank_48');

INSERT INTO Employees (id, name) VALUES ('56', 'Paul_56');

INSERT INTO Employees (id, name) VALUES ('73', 'Quinn_73');

INSERT INTO Employees (id, name) VALUES ('91', 'Jack_91');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('91', '911');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('48', '482');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (2, 'Frank_2');

INSERT INTO [Employees] ([id], [name]) VALUES (3, 'Ivy_3');

INSERT INTO [Employees] ([id], [name]) VALUES (5, 'Charlie_5');

INSERT INTO [Employees] ([id], [name]) VALUES (13, 'Emma_13');

INSERT INTO [Employees] ([id], [name]) VALUES (20, 'Mia_20');

INSERT INTO [Employees] ([id], [name]) VALUES (34, 'Leo_34');

INSERT INTO [Employees] ([id], [name]) VALUES (45, 'Sam_45');

INSERT INTO [Employees] ([id], [name]) VALUES (47, 'Paul_47');

INSERT INTO [Employees] ([id], [name]) VALUES (48, 'Frank_48');

INSERT INTO [Employees] ([id], [name]) VALUES (56, 'Paul_56');

INSERT INTO [Employees] ([id], [name]) VALUES (73, 'Quinn_73');

INSERT INTO [Employees] ([id], [name]) VALUES (91, 'Jack_91');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (91, 911);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (48, 482);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('5', 'Olivia_5');

INSERT INTO Employees (id, name) VALUES ('45', 'David_45');

INSERT INTO Employees (id, name) VALUES ('69', 'Tom_69');

INSERT INTO Employees (id, name) VALUES ('74', 'Tom_74');

INSERT INTO Employees (id, name) VALUES ('90', 'Olivia_90');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('45', '452');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('90', '903');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('5', '55');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('74', '746');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('69', '697');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (5, 'Olivia_5');

INSERT INTO [Employees] ([id], [name]) VALUES (45, 'David_45');

INSERT INTO [Employees] ([id], [name]) VALUES (69, 'Tom_69');

INSERT INTO [Employees] ([id], [name]) VALUES (74, 'Tom_74');

INSERT INTO [Employees] ([id], [name]) VALUES (90, 'Olivia_90');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (45, 452);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (90, 903);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (5, 55);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (74, 746);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (69, 697);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('8', 'Bob_8');

INSERT INTO Employees (id, name) VALUES ('45', 'Grace_45');

INSERT INTO Employees (id, name) VALUES ('60', 'Ivy_60');

INSERT INTO Employees (id, name) VALUES ('71', 'Kate_71');

INSERT INTO Employees (id, name) VALUES ('89', 'Charlie_89');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('45', '458');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('60', '604');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (8, 'Bob_8');

INSERT INTO [Employees] ([id], [name]) VALUES (45, 'Grace_45');

INSERT INTO [Employees] ([id], [name]) VALUES (60, 'Ivy_60');

INSERT INTO [Employees] ([id], [name]) VALUES (71, 'Kate_71');

INSERT INTO [Employees] ([id], [name]) VALUES (89, 'Charlie_89');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (45, 458);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (60, 604);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('2', 'Mia_2');

INSERT INTO Employees (id, name) VALUES ('13', 'Tom_13');

INSERT INTO Employees (id, name) VALUES ('15', 'Olivia_15');

INSERT INTO Employees (id, name) VALUES ('23', 'Sam_23');

INSERT INTO Employees (id, name) VALUES ('32', 'Bob_32');

INSERT INTO Employees (id, name) VALUES ('36', 'Kate_36');

INSERT INTO Employees (id, name) VALUES ('41', 'Henry_41');

INSERT INTO Employees (id, name) VALUES ('68', 'Ivy_68');

INSERT INTO Employees (id, name) VALUES ('82', 'Paul_82');

INSERT INTO Employees (id, name) VALUES ('84', 'Grace_84');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('84', '846');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('82', '827');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('36', '367');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('15', '151');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('2', '24');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('13', '139');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('41', '412');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('32', '324');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (2, 'Mia_2');

INSERT INTO [Employees] ([id], [name]) VALUES (13, 'Tom_13');

INSERT INTO [Employees] ([id], [name]) VALUES (15, 'Olivia_15');

INSERT INTO [Employees] ([id], [name]) VALUES (23, 'Sam_23');

INSERT INTO [Employees] ([id], [name]) VALUES (32, 'Bob_32');

INSERT INTO [Employees] ([id], [name]) VALUES (36, 'Kate_36');

INSERT INTO [Employees] ([id], [name]) VALUES (41, 'Henry_41');

INSERT INTO [Employees] ([id], [name]) VALUES (68, 'Ivy_68');

INSERT INTO [Employees] ([id], [name]) VALUES (82, 'Paul_82');

INSERT INTO [Employees] ([id], [name]) VALUES (84, 'Grace_84');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (84, 846);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (82, 827);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (36, 367);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (15, 151);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (2, 24);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (13, 139);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (41, 412);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (32, 324);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('4', 'Olivia_4');

INSERT INTO Employees (id, name) VALUES ('16', 'Grace_16');

INSERT INTO Employees (id, name) VALUES ('19', 'Leo_19');

INSERT INTO Employees (id, name) VALUES ('44', 'Quinn_44');

INSERT INTO Employees (id, name) VALUES ('48', 'Rose_48');

INSERT INTO Employees (id, name) VALUES ('86', 'Grace_86');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('44', '449');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (4, 'Olivia_4');

INSERT INTO [Employees] ([id], [name]) VALUES (16, 'Grace_16');

INSERT INTO [Employees] ([id], [name]) VALUES (19, 'Leo_19');

INSERT INTO [Employees] ([id], [name]) VALUES (44, 'Quinn_44');

INSERT INTO [Employees] ([id], [name]) VALUES (48, 'Rose_48');

INSERT INTO [Employees] ([id], [name]) VALUES (86, 'Grace_86');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (44, 449);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('6', 'Bob_6');

INSERT INTO Employees (id, name) VALUES ('27', 'Sam_27');

INSERT INTO Employees (id, name) VALUES ('31', 'Kate_31');

INSERT INTO Employees (id, name) VALUES ('32', 'Olivia_32');

INSERT INTO Employees (id, name) VALUES ('33', 'Olivia_33');

INSERT INTO Employees (id, name) VALUES ('39', 'Bob_39');

INSERT INTO Employees (id, name) VALUES ('41', 'Ivy_41');

INSERT INTO Employees (id, name) VALUES ('56', 'Rose_56');

INSERT INTO Employees (id, name) VALUES ('59', 'Grace_59');

INSERT INTO Employees (id, name) VALUES ('87', 'Bob_87');

INSERT INTO Employees (id, name) VALUES ('95', 'Olivia_95');

INSERT INTO Employees (id, name) VALUES ('97', 'Tom_97');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (6, 'Bob_6');

INSERT INTO [Employees] ([id], [name]) VALUES (27, 'Sam_27');

INSERT INTO [Employees] ([id], [name]) VALUES (31, 'Kate_31');

INSERT INTO [Employees] ([id], [name]) VALUES (32, 'Olivia_32');

INSERT INTO [Employees] ([id], [name]) VALUES (33, 'Olivia_33');

INSERT INTO [Employees] ([id], [name]) VALUES (39, 'Bob_39');

INSERT INTO [Employees] ([id], [name]) VALUES (41, 'Ivy_41');

INSERT INTO [Employees] ([id], [name]) VALUES (56, 'Rose_56');

INSERT INTO [Employees] ([id], [name]) VALUES (59, 'Grace_59');

INSERT INTO [Employees] ([id], [name]) VALUES (87, 'Bob_87');

INSERT INTO [Employees] ([id], [name]) VALUES (95, 'Olivia_95');

INSERT INTO [Employees] ([id], [name]) VALUES (97, 'Tom_97');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('36', 'Tom_36');

INSERT INTO Employees (id, name) VALUES ('53', 'Emma_53');

INSERT INTO Employees (id, name) VALUES ('58', 'Paul_58');

INSERT INTO Employees (id, name) VALUES ('86', 'Bob_86');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (36, 'Tom_36');

INSERT INTO [Employees] ([id], [name]) VALUES (53, 'Emma_53');

INSERT INTO [Employees] ([id], [name]) VALUES (58, 'Paul_58');

INSERT INTO [Employees] ([id], [name]) VALUES (86, 'Bob_86');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('10', 'Noah_10');

INSERT INTO Employees (id, name) VALUES ('12', 'David_12');

INSERT INTO Employees (id, name) VALUES ('16', 'Ivy_16');

INSERT INTO Employees (id, name) VALUES ('19', 'Alice_19');

INSERT INTO Employees (id, name) VALUES ('35', 'Henry_35');

INSERT INTO Employees (id, name) VALUES ('44', 'Leo_44');

INSERT INTO Employees (id, name) VALUES ('58', 'Grace_58');

INSERT INTO Employees (id, name) VALUES ('61', 'Rose_61');

INSERT INTO Employees (id, name) VALUES ('67', 'David_67');

INSERT INTO Employees (id, name) VALUES ('78', 'Henry_78');

INSERT INTO Employees (id, name) VALUES ('80', 'Grace_80');

INSERT INTO Employees (id, name) VALUES ('82', 'Frank_82');

INSERT INTO Employees (id, name) VALUES ('89', 'Frank_89');

INSERT INTO Employees (id, name) VALUES ('92', 'Sam_92');

INSERT INTO Employees (id, name) VALUES ('94', 'Grace_94');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('16', '168');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('10', '103');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('19', '192');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('67', '672');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('80', '801');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('82', '828');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('89', '892');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('12', '125');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('35', '357');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('58', '583');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('92', '921');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('94', '942');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('78', '785');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('44', '449');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (10, 'Noah_10');

INSERT INTO [Employees] ([id], [name]) VALUES (12, 'David_12');

INSERT INTO [Employees] ([id], [name]) VALUES (16, 'Ivy_16');

INSERT INTO [Employees] ([id], [name]) VALUES (19, 'Alice_19');

INSERT INTO [Employees] ([id], [name]) VALUES (35, 'Henry_35');

INSERT INTO [Employees] ([id], [name]) VALUES (44, 'Leo_44');

INSERT INTO [Employees] ([id], [name]) VALUES (58, 'Grace_58');

INSERT INTO [Employees] ([id], [name]) VALUES (61, 'Rose_61');

INSERT INTO [Employees] ([id], [name]) VALUES (67, 'David_67');

INSERT INTO [Employees] ([id], [name]) VALUES (78, 'Henry_78');

INSERT INTO [Employees] ([id], [name]) VALUES (80, 'Grace_80');

INSERT INTO [Employees] ([id], [name]) VALUES (82, 'Frank_82');

INSERT INTO [Employees] ([id], [name]) VALUES (89, 'Frank_89');

INSERT INTO [Employees] ([id], [name]) VALUES (92, 'Sam_92');

INSERT INTO [Employees] ([id], [name]) VALUES (94, 'Grace_94');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (16, 168);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (10, 103);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (19, 192);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (67, 672);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (80, 801);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (82, 828);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (89, 892);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (12, 125);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (35, 357);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (58, 583);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (92, 921);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (94, 942);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (78, 785);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (44, 449);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('13', 'Frank_13');

INSERT INTO Employees (id, name) VALUES ('31', 'Mia_31');

INSERT INTO Employees (id, name) VALUES ('37', 'Rose_37');

INSERT INTO Employees (id, name) VALUES ('39', 'Mia_39');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('37', '371');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (13, 'Frank_13');

INSERT INTO [Employees] ([id], [name]) VALUES (31, 'Mia_31');

INSERT INTO [Employees] ([id], [name]) VALUES (37, 'Rose_37');

INSERT INTO [Employees] ([id], [name]) VALUES (39, 'Mia_39');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (37, 371);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('26', 'Emma_26');

INSERT INTO Employees (id, name) VALUES ('31', 'Tom_31');

INSERT INTO Employees (id, name) VALUES ('32', 'Frank_32');

INSERT INTO Employees (id, name) VALUES ('40', 'Paul_40');

INSERT INTO Employees (id, name) VALUES ('50', 'Olivia_50');

INSERT INTO Employees (id, name) VALUES ('53', 'Paul_53');

INSERT INTO Employees (id, name) VALUES ('61', 'Grace_61');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('61', '611');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('26', '264');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('31', '315');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('32', '329');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (26, 'Emma_26');

INSERT INTO [Employees] ([id], [name]) VALUES (31, 'Tom_31');

INSERT INTO [Employees] ([id], [name]) VALUES (32, 'Frank_32');

INSERT INTO [Employees] ([id], [name]) VALUES (40, 'Paul_40');

INSERT INTO [Employees] ([id], [name]) VALUES (50, 'Olivia_50');

INSERT INTO [Employees] ([id], [name]) VALUES (53, 'Paul_53');

INSERT INTO [Employees] ([id], [name]) VALUES (61, 'Grace_61');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (61, 611);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (26, 264);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (31, 315);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (32, 329);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('5', 'Tom_5');

INSERT INTO Employees (id, name) VALUES ('17', 'Leo_17');

INSERT INTO Employees (id, name) VALUES ('33', 'Olivia_33');

INSERT INTO Employees (id, name) VALUES ('49', 'Tom_49');

INSERT INTO Employees (id, name) VALUES ('76', 'Ivy_76');

INSERT INTO Employees (id, name) VALUES ('85', 'Bob_85');

INSERT INTO Employees (id, name) VALUES ('93', 'Olivia_93');

INSERT INTO Employees (id, name) VALUES ('97', 'Jack_97');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('33', '331');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (5, 'Tom_5');

INSERT INTO [Employees] ([id], [name]) VALUES (17, 'Leo_17');

INSERT INTO [Employees] ([id], [name]) VALUES (33, 'Olivia_33');

INSERT INTO [Employees] ([id], [name]) VALUES (49, 'Tom_49');

INSERT INTO [Employees] ([id], [name]) VALUES (76, 'Ivy_76');

INSERT INTO [Employees] ([id], [name]) VALUES (85, 'Bob_85');

INSERT INTO [Employees] ([id], [name]) VALUES (93, 'Olivia_93');

INSERT INTO [Employees] ([id], [name]) VALUES (97, 'Jack_97');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (33, 331);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('1', 'Paul_1');

INSERT INTO Employees (id, name) VALUES ('6', 'Mia_6');

INSERT INTO Employees (id, name) VALUES ('8', 'David_8');

INSERT INTO Employees (id, name) VALUES ('17', 'Frank_17');

INSERT INTO Employees (id, name) VALUES ('30', 'Noah_30');

INSERT INTO Employees (id, name) VALUES ('46', 'Olivia_46');

INSERT INTO Employees (id, name) VALUES ('49', 'Ivy_49');

INSERT INTO Employees (id, name) VALUES ('50', 'Leo_50');

INSERT INTO Employees (id, name) VALUES ('62', 'Grace_62');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('30', '309');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('49', '491');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('6', '61');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('50', '509');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('62', '622');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('17', '171');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('46', '468');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('1', '15');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('8', '88');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (1, 'Paul_1');

INSERT INTO [Employees] ([id], [name]) VALUES (6, 'Mia_6');

INSERT INTO [Employees] ([id], [name]) VALUES (8, 'David_8');

INSERT INTO [Employees] ([id], [name]) VALUES (17, 'Frank_17');

INSERT INTO [Employees] ([id], [name]) VALUES (30, 'Noah_30');

INSERT INTO [Employees] ([id], [name]) VALUES (46, 'Olivia_46');

INSERT INTO [Employees] ([id], [name]) VALUES (49, 'Ivy_49');

INSERT INTO [Employees] ([id], [name]) VALUES (50, 'Leo_50');

INSERT INTO [Employees] ([id], [name]) VALUES (62, 'Grace_62');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (30, 309);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (49, 491);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (6, 61);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (50, 509);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (62, 622);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (17, 171);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (46, 468);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (1, 15);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (8, 88);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('9', 'Paul_9');

INSERT INTO Employees (id, name) VALUES ('13', 'David_13');

INSERT INTO Employees (id, name) VALUES ('18', 'Rose_18');

INSERT INTO Employees (id, name) VALUES ('32', 'Bob_32');

INSERT INTO Employees (id, name) VALUES ('37', 'Olivia_37');

INSERT INTO Employees (id, name) VALUES ('47', 'Ivy_47');

INSERT INTO Employees (id, name) VALUES ('48', 'Leo_48');

INSERT INTO Employees (id, name) VALUES ('50', 'Mia_50');

INSERT INTO Employees (id, name) VALUES ('57', 'Frank_57');

INSERT INTO Employees (id, name) VALUES ('62', 'Charlie_62');

INSERT INTO Employees (id, name) VALUES ('80', 'Rose_80');

INSERT INTO Employees (id, name) VALUES ('96', 'Henry_96');

INSERT INTO Employees (id, name) VALUES ('98', 'Rose_98');

INSERT INTO Employees (id, name) VALUES ('99', 'Quinn_99');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('48', '483');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('96', '969');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('99', '995');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('18', '189');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('9', '94');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('47', '479');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('13', '132');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('62', '624');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('50', '503');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('80', '801');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('57', '579');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('37', '374');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (9, 'Paul_9');

INSERT INTO [Employees] ([id], [name]) VALUES (13, 'David_13');

INSERT INTO [Employees] ([id], [name]) VALUES (18, 'Rose_18');

INSERT INTO [Employees] ([id], [name]) VALUES (32, 'Bob_32');

INSERT INTO [Employees] ([id], [name]) VALUES (37, 'Olivia_37');

INSERT INTO [Employees] ([id], [name]) VALUES (47, 'Ivy_47');

INSERT INTO [Employees] ([id], [name]) VALUES (48, 'Leo_48');

INSERT INTO [Employees] ([id], [name]) VALUES (50, 'Mia_50');

INSERT INTO [Employees] ([id], [name]) VALUES (57, 'Frank_57');

INSERT INTO [Employees] ([id], [name]) VALUES (62, 'Charlie_62');

INSERT INTO [Employees] ([id], [name]) VALUES (80, 'Rose_80');

INSERT INTO [Employees] ([id], [name]) VALUES (96, 'Henry_96');

INSERT INTO [Employees] ([id], [name]) VALUES (98, 'Rose_98');

INSERT INTO [Employees] ([id], [name]) VALUES (99, 'Quinn_99');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (48, 483);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (96, 969);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (99, 995);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (18, 189);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (9, 94);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (47, 479);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (13, 132);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (62, 624);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (50, 503);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (80, 801);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (57, 579);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (37, 374);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('8', 'Frank_8');

INSERT INTO Employees (id, name) VALUES ('16', 'Leo_16');

INSERT INTO Employees (id, name) VALUES ('18', 'Charlie_18');

INSERT INTO Employees (id, name) VALUES ('19', 'Sam_19');

INSERT INTO Employees (id, name) VALUES ('21', 'Ivy_21');

INSERT INTO Employees (id, name) VALUES ('24', 'Frank_24');

INSERT INTO Employees (id, name) VALUES ('40', 'Alice_40');

INSERT INTO Employees (id, name) VALUES ('55', 'Alice_55');

INSERT INTO Employees (id, name) VALUES ('62', 'Kate_62');

INSERT INTO Employees (id, name) VALUES ('64', 'Bob_64');

INSERT INTO Employees (id, name) VALUES ('78', 'Emma_78');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('19', '194');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('18', '186');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('40', '403');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('78', '786');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (8, 'Frank_8');

INSERT INTO [Employees] ([id], [name]) VALUES (16, 'Leo_16');

INSERT INTO [Employees] ([id], [name]) VALUES (18, 'Charlie_18');

INSERT INTO [Employees] ([id], [name]) VALUES (19, 'Sam_19');

INSERT INTO [Employees] ([id], [name]) VALUES (21, 'Ivy_21');

INSERT INTO [Employees] ([id], [name]) VALUES (24, 'Frank_24');

INSERT INTO [Employees] ([id], [name]) VALUES (40, 'Alice_40');

INSERT INTO [Employees] ([id], [name]) VALUES (55, 'Alice_55');

INSERT INTO [Employees] ([id], [name]) VALUES (62, 'Kate_62');

INSERT INTO [Employees] ([id], [name]) VALUES (64, 'Bob_64');

INSERT INTO [Employees] ([id], [name]) VALUES (78, 'Emma_78');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (19, 194);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (18, 186);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (40, 403);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (78, 786);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (id, name) VALUES ('29', 'Noah_29');

INSERT INTO Employees (id, name) VALUES ('37', 'Frank_37');

INSERT INTO Employees (id, name) VALUES ('38', 'Emma_38');

INSERT INTO Employees (id, name) VALUES ('39', 'Alice_39');

INSERT INTO Employees (id, name) VALUES ('41', 'Mia_41');

INSERT INTO Employees (id, name) VALUES ('50', 'David_50');

INSERT INTO Employees (id, name) VALUES ('67', 'Quinn_67');

INSERT INTO Employees (id, name) VALUES ('74', 'Noah_74');

INSERT INTO Employees (id, name) VALUES ('90', 'Frank_90');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('39', '394');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('74', '743');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('90', '902');

INSERT INTO EmployeeUNI (id, unique_id) VALUES ('41', '412');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([id], [name]) VALUES (29, 'Noah_29');

INSERT INTO [Employees] ([id], [name]) VALUES (37, 'Frank_37');

INSERT INTO [Employees] ([id], [name]) VALUES (38, 'Emma_38');

INSERT INTO [Employees] ([id], [name]) VALUES (39, 'Alice_39');

INSERT INTO [Employees] ([id], [name]) VALUES (41, 'Mia_41');

INSERT INTO [Employees] ([id], [name]) VALUES (50, 'David_50');

INSERT INTO [Employees] ([id], [name]) VALUES (67, 'Quinn_67');

INSERT INTO [Employees] ([id], [name]) VALUES (74, 'Noah_74');

INSERT INTO [Employees] ([id], [name]) VALUES (90, 'Frank_90');

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (39, 394);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (74, 743);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (90, 902);

INSERT INTO [EmployeeUNI] ([id], [unique_id]) VALUES (41, 412);
```
