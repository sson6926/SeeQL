---
title: "Tìm quy mô đội nhóm"
slug: "tim-quy-mo-doi-nhom"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Employee`

| Column Name | Type |
| :--- | :--- |
| employee_id | int |
| team_id | int |

`employee_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh của nhân viên và mã đội nhóm mà nhân viên đó trực thuộc.

Viết giải pháp SQL để tìm quy mô đội nhóm (`team_size`) cho từng nhân viên. Quy mô đội nhóm là tổng số lượng nhân viên thuộc về cùng một đội nhóm đó.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Employee`:

| employee_id | team_id |
| :--- | :--- |
| 1 | 8 |
| 2 | 8 |
| 3 | 8 |
| 4 | 7 |
| 5 | 9 |
| 6 | 9 |

#### Kết quả đầu ra (Output):

| employee_id | team_size |
| :--- | :--- |
| 1 | 3 |
| 2 | 3 |
| 3 | 3 |
| 4 | 1 |
| 5 | 2 |
| 6 | 2 |

#### Giải thích:

- Nhân viên có ID 1, 2, 3 cùng thuộc đội nhóm 8 -> Quy mô đội nhóm là 3.
- Nhân viên có ID 4 thuộc đội nhóm 7 (chỉ có duy nhất 1 người) -> Quy mô đội nhóm là 1.
- Nhân viên có ID 5, 6 cùng thuộc đội nhóm 9 -> Quy mô đội nhóm là 2.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    employee_id,
    COUNT(*) OVER (PARTITION BY team_id) AS team_size
FROM Employee;
```

```sql:solution:mssql
SELECT
    [employee_id],
    COUNT(*) OVER (PARTITION BY [team_id]) AS team_size
FROM [Employee];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Employee (
    employee_id INT,
    team_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Employee')
CREATE TABLE [Employee] (
    [employee_id] INT,
    [team_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '7');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '9');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '9');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 7);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 9);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 9);
```

```testcase:002-sample:sample:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('1', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '8');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '7');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '7');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '9');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '9');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '9');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '9');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 8);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 7);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 7);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 9);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 9);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 9);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 9);
```

```testcase:003-sample:sample:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '8');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 8);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '100');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '50');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '50');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 50);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 50);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '1');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '2');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '3');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 1);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 2);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('7', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('8', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('9', '999');

INSERT INTO Employee (employee_id, team_id) VALUES ('10', '999');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (7, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (8, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (9, 999);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (10, 999);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '1');

INSERT INTO Employee (employee_id, team_id) VALUES ('2', '1');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '2');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '2');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '2');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '2');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 1);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 1);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 2);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 2);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 2);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('6', '24');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '24');

INSERT INTO Employee (employee_id, team_id) VALUES ('31', '24');

INSERT INTO Employee (employee_id, team_id) VALUES ('37', '24');

INSERT INTO Employee (employee_id, team_id) VALUES ('38', '24');

INSERT INTO Employee (employee_id, team_id) VALUES ('43', '35');

INSERT INTO Employee (employee_id, team_id) VALUES ('46', '28');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 24);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 24);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (31, 24);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (37, 24);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (38, 24);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (43, 35);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (46, 28);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('2', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('7', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('9', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('10', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('12', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('24', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('25', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('30', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('34', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('35', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('41', '26');

INSERT INTO Employee (employee_id, team_id) VALUES ('44', '26');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (7, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (9, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (10, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (24, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (25, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (30, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (34, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (35, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (41, 26);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (44, 26);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('12', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('18', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('22', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('24', '31');

INSERT INTO Employee (employee_id, team_id) VALUES ('29', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('37', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('39', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('48', '27');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (18, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (22, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (24, 31);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (29, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (37, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (39, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (48, 27);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('4', '13');

INSERT INTO Employee (employee_id, team_id) VALUES ('12', '13');

INSERT INTO Employee (employee_id, team_id) VALUES ('13', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('17', '13');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '13');

INSERT INTO Employee (employee_id, team_id) VALUES ('26', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('28', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('35', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('38', '14');

INSERT INTO Employee (employee_id, team_id) VALUES ('44', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('47', '27');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 13);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 13);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (13, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (17, 13);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 13);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (26, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (28, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (35, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (38, 14);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (44, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (47, 27);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('20', '23');

INSERT INTO Employee (employee_id, team_id) VALUES ('32', '23');

INSERT INTO Employee (employee_id, team_id) VALUES ('41', '23');

INSERT INTO Employee (employee_id, team_id) VALUES ('45', '23');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 23);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (32, 23);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (41, 23);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (45, 23);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('10', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('27', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('37', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('47', '22');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (10, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (27, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (37, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (47, 22);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('3', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('5', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('7', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('10', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('13', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('28', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('35', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('36', '21');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (5, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (7, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (10, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (13, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (28, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (35, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (36, 21);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('4', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('15', '30');

INSERT INTO Employee (employee_id, team_id) VALUES ('17', '17');

INSERT INTO Employee (employee_id, team_id) VALUES ('25', '13');

INSERT INTO Employee (employee_id, team_id) VALUES ('27', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('29', '30');

INSERT INTO Employee (employee_id, team_id) VALUES ('30', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('39', '17');

INSERT INTO Employee (employee_id, team_id) VALUES ('42', '30');

INSERT INTO Employee (employee_id, team_id) VALUES ('46', '17');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (15, 30);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (17, 17);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (25, 13);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (27, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (29, 30);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (30, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (39, 17);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (42, 30);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (46, 17);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('2', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('11', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('12', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('14', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('15', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('17', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('23', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('24', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('26', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('33', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('34', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('39', '15');

INSERT INTO Employee (employee_id, team_id) VALUES ('43', '15');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (11, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (14, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (15, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (17, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (23, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (24, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (26, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (33, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (34, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (39, 15);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (43, 15);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('3', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('16', '16');

INSERT INTO Employee (employee_id, team_id) VALUES ('17', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('21', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('23', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('28', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('33', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('34', '28');

INSERT INTO Employee (employee_id, team_id) VALUES ('36', '28');

INSERT INTO Employee (employee_id, team_id) VALUES ('40', '28');

INSERT INTO Employee (employee_id, team_id) VALUES ('42', '16');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (16, 16);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (17, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (21, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (23, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (28, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (33, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (34, 28);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (36, 28);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (40, 28);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (42, 16);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('8', '36');

INSERT INTO Employee (employee_id, team_id) VALUES ('19', '25');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '38');

INSERT INTO Employee (employee_id, team_id) VALUES ('26', '25');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (8, 36);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (19, 25);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 38);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (26, 25);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('10', '16');

INSERT INTO Employee (employee_id, team_id) VALUES ('14', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('17', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('18', '21');

INSERT INTO Employee (employee_id, team_id) VALUES ('24', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('33', '16');

INSERT INTO Employee (employee_id, team_id) VALUES ('36', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('40', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('41', '16');

INSERT INTO Employee (employee_id, team_id) VALUES ('43', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('44', '33');

INSERT INTO Employee (employee_id, team_id) VALUES ('46', '22');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (10, 16);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (14, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (17, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (18, 21);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (24, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (33, 16);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (36, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (40, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (41, 16);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (43, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (44, 33);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (46, 22);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('2', '10');

INSERT INTO Employee (employee_id, team_id) VALUES ('4', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('6', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('12', '39');

INSERT INTO Employee (employee_id, team_id) VALUES ('15', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('16', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('18', '10');

INSERT INTO Employee (employee_id, team_id) VALUES ('19', '37');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('22', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('24', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('25', '39');

INSERT INTO Employee (employee_id, team_id) VALUES ('32', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('40', '27');

INSERT INTO Employee (employee_id, team_id) VALUES ('49', '37');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 10);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (4, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (6, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 39);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (15, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (16, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (18, 10);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (19, 37);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (22, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (24, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (25, 39);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (32, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (40, 27);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (49, 37);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('11', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('16', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('17', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('20', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('22', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('29', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('31', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('44', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('45', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('46', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('48', '29');

INSERT INTO Employee (employee_id, team_id) VALUES ('49', '29');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (11, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (16, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (17, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (20, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (22, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (29, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (31, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (44, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (45, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (46, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (48, 29);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (49, 29);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('1', '35');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '35');

INSERT INTO Employee (employee_id, team_id) VALUES ('12', '35');

INSERT INTO Employee (employee_id, team_id) VALUES ('15', '20');

INSERT INTO Employee (employee_id, team_id) VALUES ('32', '20');

INSERT INTO Employee (employee_id, team_id) VALUES ('40', '35');

INSERT INTO Employee (employee_id, team_id) VALUES ('43', '35');

INSERT INTO Employee (employee_id, team_id) VALUES ('44', '20');

INSERT INTO Employee (employee_id, team_id) VALUES ('49', '35');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (1, 35);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 35);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 35);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (15, 20);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (32, 20);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (40, 35);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (43, 35);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (44, 20);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (49, 35);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Employee (employee_id, team_id) VALUES ('2', '12');

INSERT INTO Employee (employee_id, team_id) VALUES ('3', '12');

INSERT INTO Employee (employee_id, team_id) VALUES ('12', '12');

INSERT INTO Employee (employee_id, team_id) VALUES ('13', '38');

INSERT INTO Employee (employee_id, team_id) VALUES ('26', '38');

INSERT INTO Employee (employee_id, team_id) VALUES ('30', '38');

INSERT INTO Employee (employee_id, team_id) VALUES ('32', '38');

INSERT INTO Employee (employee_id, team_id) VALUES ('35', '12');

INSERT INTO Employee (employee_id, team_id) VALUES ('45', '22');

INSERT INTO Employee (employee_id, team_id) VALUES ('47', '38');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (2, 12);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (3, 12);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (12, 12);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (13, 38);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (26, 38);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (30, 38);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (32, 38);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (35, 12);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (45, 22);

INSERT INTO [Employee] ([employee_id], [team_id]) VALUES (47, 38);
```
