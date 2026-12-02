---
title: "Tất cả nhân viên báo cáo cho quản lý"
slug: "tat-ca-nhan-vien-bao-cao-cho-quan-ly"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "RECURSIVE"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employees`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| employee_name | varchar |
| manager_id | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết nhân viên có mã `employee_id` và họ tên `employee_name` báo cáo công việc cho người quản lý có mã `manager_id`.  
Người đứng đầu công ty có `employee_id = 1` và tự báo cáo cho chính mình (`manager_id = 1`).

Viết giải pháp SQL để tìm tất cả các nhân viên báo cáo công việc trực tiếp hoặc gián tiếp cho Tổng giám đốc (`employee_id = 1`).  
Mối quan hệ báo cáo gián tiếp được giới hạn tối đa không quá **3 cấp quản lý** (chuỗi phân cấp: Nhân viên -> Quản lý 1 -> Quản lý 2 -> Tổng giám đốc).  
Không bao gồm chính Tổng giám đốc (`employee_id = 1`) trong kết quả.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employees`:

| employee_id | employee_name | manager_id |
| :--- | :--- | :--- |
| 1 | Boss | 1 |
| 3 | Alice | 3 |
| 2 | Bob | 1 |
| 4 | Daniel | 2 |
| 7 | Luis | 4 |
| 8 | Jhon | 3 |
| 9 | Angela | 8 |
| 77 | Robert | 1 |

#### Kết quả đầu ra (Output):

| employee_id |
| :--- |
| 2 |
| 77 |
| 4 |
| 7 |

#### Giải thích:

- Nhân viên 2 và 77 báo cáo trực tiếp cho Tổng giám đốc 1 (Cấp 1).
- Nhân viên 4 báo cáo cho nhân viên 2, nhân viên 2 báo cáo cho Tổng giám đốc 1 (Cấp 2).
- Nhân viên 7 báo cáo cho nhân viên 4, nhân viên 4 báo cáo cho 2, và 2 báo cáo cho 1 (Cấp 3).
- Nhân viên 3, 8, 9 không thuộc chuỗi báo cáo dẫn tới Tổng giám đốc 1.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT e1.employee_id
FROM Employees e1
JOIN Employees e2 ON e1.manager_id = e2.employee_id
JOIN Employees e3 ON e2.manager_id = e3.employee_id
WHERE e1.employee_id != 1 AND e3.manager_id = 1;
```

```sql:solution:mssql
SELECT e1.[employee_id]
FROM [Employees] e1
JOIN [Employees] e2 ON e1.[manager_id] = e2.[employee_id]
JOIN [Employees] e3 ON e2.[manager_id] = e3.[employee_id]
WHERE e1.[employee_id] != 1 AND e3.[manager_id] = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employees (
    employee_id INT,
    employee_name VARCHAR(30),
    manager_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employees')
CREATE TABLE [Employees] (
    [employee_id] INT,
    [employee_name] VARCHAR(30),
    [manager_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Alice', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Bob', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Daniel', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('7', 'Luis', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('8', 'John', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('9', 'Angela', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('77', 'Robert', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Alice', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Bob', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Daniel', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (7, 'Luis', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (8, 'John', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (9, 'Angela', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (77, 'Robert', 1);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Alice', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Alice', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Bob', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Bob', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Daniel', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Daniel', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('7', 'Luis', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('7', 'Luis', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('8', 'John', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('8', 'John', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('9', 'Angela', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('9', 'Angela', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('77', 'Robert', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('77', 'Robert', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Alice', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Alice', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Bob', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Bob', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Daniel', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Daniel', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (7, 'Luis', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (7, 'Luis', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (8, 'John', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (8, 'John', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (9, 'Angela', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (9, 'Angela', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (77, 'Robert', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (77, 'Robert', 1);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Sub', '1');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Sub', 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'L1', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'L2', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'L3', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('5', 'L4', '4');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'L1', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'L2', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'L3', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (5, 'L4', 4);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('10', 'OtherBoss', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'OtherEmp', '10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (10, 'OtherBoss', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'OtherEmp', 10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'A', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'B', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'C', '1');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'A', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'B', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'C', 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('7', 'Emp_7', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('10', 'Emp_10', '7');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'Emp_11', '7');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '7');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('16', 'Emp_16', '7');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('20', 'Emp_20', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('23', 'Emp_23', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('28', 'Emp_28', '11');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (7, 'Emp_7', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (10, 'Emp_10', 7);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'Emp_11', 7);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 7);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (16, 'Emp_16', 7);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (20, 'Emp_20', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (23, 'Emp_23', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (28, 'Emp_28', 11);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('6', 'Emp_6', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Emp_2', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('16', 'Emp_16', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'Emp_11', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('26', 'Emp_26', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('29', 'Emp_29', '16');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('28', 'Emp_28', '16');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (6, 'Emp_6', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Emp_2', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (16, 'Emp_16', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'Emp_11', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (26, 'Emp_26', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (29, 'Emp_29', 16);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (28, 'Emp_28', 16);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Emp_2', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('8', 'Emp_8', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('5', 'Emp_5', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('15', 'Emp_15', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('18', 'Emp_18', '5');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('19', 'Emp_19', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('26', 'Emp_26', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('29', 'Emp_29', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('24', 'Emp_24', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('21', 'Emp_21', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Emp_2', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (8, 'Emp_8', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (5, 'Emp_5', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (15, 'Emp_15', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (18, 'Emp_18', 5);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (19, 'Emp_19', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (26, 'Emp_26', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (29, 'Emp_29', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (24, 'Emp_24', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (21, 'Emp_21', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('9', 'Emp_9', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('5', 'Emp_5', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Emp_2', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('10', 'Emp_10', '9');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('12', 'Emp_12', '5');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('23', 'Emp_23', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('28', 'Emp_28', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('20', 'Emp_20', '12');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (9, 'Emp_9', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (5, 'Emp_5', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Emp_2', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (10, 'Emp_10', 9);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (12, 'Emp_12', 5);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (23, 'Emp_23', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (28, 'Emp_28', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (20, 'Emp_20', 12);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('5', 'Emp_5', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('9', 'Emp_9', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('18', 'Emp_18', '5');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '9');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('26', 'Emp_26', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('27', 'Emp_27', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('23', 'Emp_23', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('24', 'Emp_24', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (5, 'Emp_5', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (9, 'Emp_9', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (18, 'Emp_18', 5);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 9);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (26, 'Emp_26', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (27, 'Emp_27', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (23, 'Emp_23', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (24, 'Emp_24', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('6', 'Emp_6', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('9', 'Emp_9', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Emp_2', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '9');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('10', 'Emp_10', '9');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('19', 'Emp_19', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('24', 'Emp_24', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('29', 'Emp_29', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('26', 'Emp_26', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (6, 'Emp_6', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (9, 'Emp_9', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Emp_2', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 9);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (10, 'Emp_10', 9);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (19, 'Emp_19', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (24, 'Emp_24', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (29, 'Emp_29', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (26, 'Emp_26', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Emp_3', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('12', 'Emp_12', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'Emp_11', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('20', 'Emp_20', '11');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('26', 'Emp_26', '11');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('28', 'Emp_28', '12');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Emp_3', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (12, 'Emp_12', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'Emp_11', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (20, 'Emp_20', 11);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (26, 'Emp_26', 11);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (28, 'Emp_28', 12);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('6', 'Emp_6', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('7', 'Emp_7', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Emp_3', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('10', 'Emp_10', '7');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('18', 'Emp_18', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('29', 'Emp_29', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('25', 'Emp_25', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (6, 'Emp_6', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (7, 'Emp_7', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Emp_3', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (10, 'Emp_10', 7);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (18, 'Emp_18', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (29, 'Emp_29', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (25, 'Emp_25', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('8', 'Emp_8', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('10', 'Emp_10', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('19', 'Emp_19', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'Emp_11', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('18', 'Emp_18', '8');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('22', 'Emp_22', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('29', 'Emp_29', '10');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('25', 'Emp_25', '11');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (8, 'Emp_8', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (10, 'Emp_10', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (19, 'Emp_19', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'Emp_11', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (18, 'Emp_18', 8);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (22, 'Emp_22', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (29, 'Emp_29', 10);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (25, 'Emp_25', 11);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Emp_3', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Emp_2', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Emp_4', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('19', 'Emp_19', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('12', 'Emp_12', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('13', 'Emp_13', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('18', 'Emp_18', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('22', 'Emp_22', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('28', 'Emp_28', '12');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('24', 'Emp_24', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('21', 'Emp_21', '12');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Emp_3', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Emp_2', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Emp_4', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (19, 'Emp_19', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (12, 'Emp_12', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (13, 'Emp_13', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (18, 'Emp_18', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (22, 'Emp_22', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (28, 'Emp_28', 12);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (24, 'Emp_24', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (21, 'Emp_21', 12);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Emp_4', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('5', 'Emp_5', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('6', 'Emp_6', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('12', 'Emp_12', '5');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('17', 'Emp_17', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('16', 'Emp_16', '5');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('23', 'Emp_23', '17');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('22', 'Emp_22', '12');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Emp_4', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (5, 'Emp_5', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (6, 'Emp_6', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (12, 'Emp_12', 5);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (17, 'Emp_17', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (16, 'Emp_16', 5);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (23, 'Emp_23', 17);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (22, 'Emp_22', 12);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('7', 'Emp_7', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('6', 'Emp_6', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('5', 'Emp_5', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'Emp_11', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('17', 'Emp_17', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('19', 'Emp_19', '6');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('12', 'Emp_12', '7');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('21', 'Emp_21', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('23', 'Emp_23', '19');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (7, 'Emp_7', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (6, 'Emp_6', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (5, 'Emp_5', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'Emp_11', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (17, 'Emp_17', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (19, 'Emp_19', 6);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (12, 'Emp_12', 7);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (21, 'Emp_21', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (23, 'Emp_23', 19);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Emp_4', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('17', 'Emp_17', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('16', 'Emp_16', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('13', 'Emp_13', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('20', 'Emp_20', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('22', 'Emp_22', '16');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('27', 'Emp_27', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('25', 'Emp_25', '16');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Emp_4', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (17, 'Emp_17', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (16, 'Emp_16', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (13, 'Emp_13', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (20, 'Emp_20', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (22, 'Emp_22', 16);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (27, 'Emp_27', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (25, 'Emp_25', 16);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('4', 'Emp_4', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('16', 'Emp_16', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('18', 'Emp_18', '4');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('26', 'Emp_26', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('23', 'Emp_23', '18');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (4, 'Emp_4', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (16, 'Emp_16', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (18, 'Emp_18', 4);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (26, 'Emp_26', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (23, 'Emp_23', 18);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Emp_3', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('11', 'Emp_11', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('17', 'Emp_17', '3');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('27', 'Emp_27', '17');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('25', 'Emp_25', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('22', 'Emp_22', '17');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Emp_3', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (11, 'Emp_11', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (17, 'Emp_17', 3);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (27, 'Emp_27', 17);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (25, 'Emp_25', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (22, 'Emp_22', 17);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('1', 'Boss', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('2', 'Emp_2', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('3', 'Emp_3', '1');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('15', 'Emp_15', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('14', 'Emp_14', '2');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('21', 'Emp_21', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('24', 'Emp_24', '14');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('99', 'Rogue', '99');

INSERT INTO Employees (employee_id, employee_name, manager_id) VALUES ('98', 'RogueSub', '99');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (1, 'Boss', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (2, 'Emp_2', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (3, 'Emp_3', 1);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (15, 'Emp_15', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (14, 'Emp_14', 2);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (21, 'Emp_21', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (24, 'Emp_24', 14);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (99, 'Rogue', 99);

INSERT INTO [Employees] ([employee_id], [employee_name], [manager_id]) VALUES (98, 'RogueSub', 99);
```
