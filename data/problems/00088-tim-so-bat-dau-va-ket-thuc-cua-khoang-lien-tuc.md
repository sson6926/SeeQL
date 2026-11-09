---
title: "Tìm số bắt đầu và kết thúc của khoảng liên tục"
slug: "tim-so-bat-dau-va-ket-thuc-cua-khoang-lien-tuc"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Logs`

| Column Name | Type |
| :--- | :--- |
| log_id | int |

`log_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh (ID) trong bảng nhật ký hệ thống.

Viết giải pháp SQL để tìm số bắt đầu (`start_id`) và số kết thúc (`end_id`) của tất cả các khoảng số nguyên liên tục tồn tại trong bảng `Logs`.

Trả về bảng kết quả được sắp xếp theo `start_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Logs`:

| log_id |
| :--- |
| 1 |
| 2 |
| 3 |
| 7 |
| 8 |
| 10 |

#### Kết quả đầu ra (Output):

| start_id | end_id |
| :--- | :--- |
| 1 | 3 |
| 7 | 8 |
| 10 | 10 |

#### Giải thích:

- Khoảng từ 1 đến 3 gồm các số liên tục: 1, 2, 3.
- Khoảng từ 7 đến 8 gồm các số liên tục: 7, 8.
- Số 10 đứng đơn lẻ, tạo thành khoảng liên tục từ 10 đến 10.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT log_id, log_id - ROW_NUMBER() OVER (ORDER BY log_id) AS grp
    FROM Logs
)
SELECT MIN(log_id) AS start_id, MAX(log_id) AS end_id
FROM T
GROUP BY grp
ORDER BY start_id ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT [log_id], [log_id] - ROW_NUMBER() OVER (ORDER BY [log_id]) AS grp
    FROM [Logs]
)
SELECT MIN([log_id]) AS start_id, MAX([log_id]) AS end_id
FROM T
GROUP BY grp
ORDER BY start_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Logs (
    log_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Logs')
CREATE TABLE [Logs] (
    [log_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Logs (log_id) VALUES ('1');

INSERT INTO Logs (log_id) VALUES ('2');

INSERT INTO Logs (log_id) VALUES ('3');

INSERT INTO Logs (log_id) VALUES ('7');

INSERT INTO Logs (log_id) VALUES ('8');

INSERT INTO Logs (log_id) VALUES ('10');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Logs] ([log_id]) VALUES (1);

INSERT INTO [Logs] ([log_id]) VALUES (2);

INSERT INTO [Logs] ([log_id]) VALUES (3);

INSERT INTO [Logs] ([log_id]) VALUES (7);

INSERT INTO [Logs] ([log_id]) VALUES (8);

INSERT INTO [Logs] ([log_id]) VALUES (10);
```

```testcase:002-sample:sample:mysql
INSERT INTO Logs (log_id) VALUES ('1');

INSERT INTO Logs (log_id) VALUES ('1');

INSERT INTO Logs (log_id) VALUES ('2');

INSERT INTO Logs (log_id) VALUES ('2');

INSERT INTO Logs (log_id) VALUES ('3');

INSERT INTO Logs (log_id) VALUES ('3');

INSERT INTO Logs (log_id) VALUES ('7');

INSERT INTO Logs (log_id) VALUES ('7');

INSERT INTO Logs (log_id) VALUES ('8');

INSERT INTO Logs (log_id) VALUES ('8');

INSERT INTO Logs (log_id) VALUES ('10');

INSERT INTO Logs (log_id) VALUES ('10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Logs] ([log_id]) VALUES (1);

INSERT INTO [Logs] ([log_id]) VALUES (1);

INSERT INTO [Logs] ([log_id]) VALUES (2);

INSERT INTO [Logs] ([log_id]) VALUES (2);

INSERT INTO [Logs] ([log_id]) VALUES (3);

INSERT INTO [Logs] ([log_id]) VALUES (3);

INSERT INTO [Logs] ([log_id]) VALUES (7);

INSERT INTO [Logs] ([log_id]) VALUES (7);

INSERT INTO [Logs] ([log_id]) VALUES (8);

INSERT INTO [Logs] ([log_id]) VALUES (8);

INSERT INTO [Logs] ([log_id]) VALUES (10);

INSERT INTO [Logs] ([log_id]) VALUES (10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Logs (log_id) VALUES ('1');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Logs] ([log_id]) VALUES (1);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('42');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (42);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('10');

INSERT INTO Logs (log_id) VALUES ('11');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (10);

INSERT INTO [Logs] ([log_id]) VALUES (11);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('5');

INSERT INTO Logs (log_id) VALUES ('8');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (5);

INSERT INTO [Logs] ([log_id]) VALUES (8);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('1');

INSERT INTO Logs (log_id) VALUES ('2');

INSERT INTO Logs (log_id) VALUES ('3');

INSERT INTO Logs (log_id) VALUES ('4');

INSERT INTO Logs (log_id) VALUES ('5');

INSERT INTO Logs (log_id) VALUES ('6');

INSERT INTO Logs (log_id) VALUES ('7');

INSERT INTO Logs (log_id) VALUES ('8');

INSERT INTO Logs (log_id) VALUES ('9');

INSERT INTO Logs (log_id) VALUES ('10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (1);

INSERT INTO [Logs] ([log_id]) VALUES (2);

INSERT INTO [Logs] ([log_id]) VALUES (3);

INSERT INTO [Logs] ([log_id]) VALUES (4);

INSERT INTO [Logs] ([log_id]) VALUES (5);

INSERT INTO [Logs] ([log_id]) VALUES (6);

INSERT INTO [Logs] ([log_id]) VALUES (7);

INSERT INTO [Logs] ([log_id]) VALUES (8);

INSERT INTO [Logs] ([log_id]) VALUES (9);

INSERT INTO [Logs] ([log_id]) VALUES (10);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('1');

INSERT INTO Logs (log_id) VALUES ('3');

INSERT INTO Logs (log_id) VALUES ('5');

INSERT INTO Logs (log_id) VALUES ('7');

INSERT INTO Logs (log_id) VALUES ('9');

INSERT INTO Logs (log_id) VALUES ('11');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (1);

INSERT INTO [Logs] ([log_id]) VALUES (3);

INSERT INTO [Logs] ([log_id]) VALUES (5);

INSERT INTO [Logs] ([log_id]) VALUES (7);

INSERT INTO [Logs] ([log_id]) VALUES (9);

INSERT INTO [Logs] ([log_id]) VALUES (11);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('26');

INSERT INTO Logs (log_id) VALUES ('27');

INSERT INTO Logs (log_id) VALUES ('28');

INSERT INTO Logs (log_id) VALUES ('32');

INSERT INTO Logs (log_id) VALUES ('33');

INSERT INTO Logs (log_id) VALUES ('34');

INSERT INTO Logs (log_id) VALUES ('35');

INSERT INTO Logs (log_id) VALUES ('36');

INSERT INTO Logs (log_id) VALUES ('37');

INSERT INTO Logs (log_id) VALUES ('40');

INSERT INTO Logs (log_id) VALUES ('41');

INSERT INTO Logs (log_id) VALUES ('42');

INSERT INTO Logs (log_id) VALUES ('43');

INSERT INTO Logs (log_id) VALUES ('44');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (26);

INSERT INTO [Logs] ([log_id]) VALUES (27);

INSERT INTO [Logs] ([log_id]) VALUES (28);

INSERT INTO [Logs] ([log_id]) VALUES (32);

INSERT INTO [Logs] ([log_id]) VALUES (33);

INSERT INTO [Logs] ([log_id]) VALUES (34);

INSERT INTO [Logs] ([log_id]) VALUES (35);

INSERT INTO [Logs] ([log_id]) VALUES (36);

INSERT INTO [Logs] ([log_id]) VALUES (37);

INSERT INTO [Logs] ([log_id]) VALUES (40);

INSERT INTO [Logs] ([log_id]) VALUES (41);

INSERT INTO [Logs] ([log_id]) VALUES (42);

INSERT INTO [Logs] ([log_id]) VALUES (43);

INSERT INTO [Logs] ([log_id]) VALUES (44);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('47');

INSERT INTO Logs (log_id) VALUES ('55');

INSERT INTO Logs (log_id) VALUES ('56');

INSERT INTO Logs (log_id) VALUES ('57');

INSERT INTO Logs (log_id) VALUES ('58');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (47);

INSERT INTO [Logs] ([log_id]) VALUES (55);

INSERT INTO [Logs] ([log_id]) VALUES (56);

INSERT INTO [Logs] ([log_id]) VALUES (57);

INSERT INTO [Logs] ([log_id]) VALUES (58);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('15');

INSERT INTO Logs (log_id) VALUES ('16');

INSERT INTO Logs (log_id) VALUES ('17');

INSERT INTO Logs (log_id) VALUES ('18');

INSERT INTO Logs (log_id) VALUES ('19');

INSERT INTO Logs (log_id) VALUES ('20');

INSERT INTO Logs (log_id) VALUES ('24');

INSERT INTO Logs (log_id) VALUES ('25');

INSERT INTO Logs (log_id) VALUES ('26');

INSERT INTO Logs (log_id) VALUES ('27');

INSERT INTO Logs (log_id) VALUES ('28');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (15);

INSERT INTO [Logs] ([log_id]) VALUES (16);

INSERT INTO [Logs] ([log_id]) VALUES (17);

INSERT INTO [Logs] ([log_id]) VALUES (18);

INSERT INTO [Logs] ([log_id]) VALUES (19);

INSERT INTO [Logs] ([log_id]) VALUES (20);

INSERT INTO [Logs] ([log_id]) VALUES (24);

INSERT INTO [Logs] ([log_id]) VALUES (25);

INSERT INTO [Logs] ([log_id]) VALUES (26);

INSERT INTO [Logs] ([log_id]) VALUES (27);

INSERT INTO [Logs] ([log_id]) VALUES (28);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('29');

INSERT INTO Logs (log_id) VALUES ('30');

INSERT INTO Logs (log_id) VALUES ('31');

INSERT INTO Logs (log_id) VALUES ('39');

INSERT INTO Logs (log_id) VALUES ('40');

INSERT INTO Logs (log_id) VALUES ('41');

INSERT INTO Logs (log_id) VALUES ('42');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('47');

INSERT INTO Logs (log_id) VALUES ('48');

INSERT INTO Logs (log_id) VALUES ('52');

INSERT INTO Logs (log_id) VALUES ('58');

INSERT INTO Logs (log_id) VALUES ('59');

INSERT INTO Logs (log_id) VALUES ('60');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (29);

INSERT INTO [Logs] ([log_id]) VALUES (30);

INSERT INTO [Logs] ([log_id]) VALUES (31);

INSERT INTO [Logs] ([log_id]) VALUES (39);

INSERT INTO [Logs] ([log_id]) VALUES (40);

INSERT INTO [Logs] ([log_id]) VALUES (41);

INSERT INTO [Logs] ([log_id]) VALUES (42);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (47);

INSERT INTO [Logs] ([log_id]) VALUES (48);

INSERT INTO [Logs] ([log_id]) VALUES (52);

INSERT INTO [Logs] ([log_id]) VALUES (58);

INSERT INTO [Logs] ([log_id]) VALUES (59);

INSERT INTO [Logs] ([log_id]) VALUES (60);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('10');

INSERT INTO Logs (log_id) VALUES ('11');

INSERT INTO Logs (log_id) VALUES ('12');

INSERT INTO Logs (log_id) VALUES ('13');

INSERT INTO Logs (log_id) VALUES ('17');

INSERT INTO Logs (log_id) VALUES ('18');

INSERT INTO Logs (log_id) VALUES ('22');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (10);

INSERT INTO [Logs] ([log_id]) VALUES (11);

INSERT INTO [Logs] ([log_id]) VALUES (12);

INSERT INTO [Logs] ([log_id]) VALUES (13);

INSERT INTO [Logs] ([log_id]) VALUES (17);

INSERT INTO [Logs] ([log_id]) VALUES (18);

INSERT INTO [Logs] ([log_id]) VALUES (22);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('42');

INSERT INTO Logs (log_id) VALUES ('43');

INSERT INTO Logs (log_id) VALUES ('44');

INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('54');

INSERT INTO Logs (log_id) VALUES ('55');

INSERT INTO Logs (log_id) VALUES ('56');

INSERT INTO Logs (log_id) VALUES ('57');

INSERT INTO Logs (log_id) VALUES ('58');

INSERT INTO Logs (log_id) VALUES ('61');

INSERT INTO Logs (log_id) VALUES ('62');

INSERT INTO Logs (log_id) VALUES ('63');

INSERT INTO Logs (log_id) VALUES ('64');

INSERT INTO Logs (log_id) VALUES ('72');

INSERT INTO Logs (log_id) VALUES ('73');

INSERT INTO Logs (log_id) VALUES ('74');

INSERT INTO Logs (log_id) VALUES ('75');

INSERT INTO Logs (log_id) VALUES ('82');

INSERT INTO Logs (log_id) VALUES ('83');

INSERT INTO Logs (log_id) VALUES ('84');

INSERT INTO Logs (log_id) VALUES ('85');

INSERT INTO Logs (log_id) VALUES ('91');

INSERT INTO Logs (log_id) VALUES ('92');

INSERT INTO Logs (log_id) VALUES ('93');

INSERT INTO Logs (log_id) VALUES ('94');

INSERT INTO Logs (log_id) VALUES ('95');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (42);

INSERT INTO [Logs] ([log_id]) VALUES (43);

INSERT INTO [Logs] ([log_id]) VALUES (44);

INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (54);

INSERT INTO [Logs] ([log_id]) VALUES (55);

INSERT INTO [Logs] ([log_id]) VALUES (56);

INSERT INTO [Logs] ([log_id]) VALUES (57);

INSERT INTO [Logs] ([log_id]) VALUES (58);

INSERT INTO [Logs] ([log_id]) VALUES (61);

INSERT INTO [Logs] ([log_id]) VALUES (62);

INSERT INTO [Logs] ([log_id]) VALUES (63);

INSERT INTO [Logs] ([log_id]) VALUES (64);

INSERT INTO [Logs] ([log_id]) VALUES (72);

INSERT INTO [Logs] ([log_id]) VALUES (73);

INSERT INTO [Logs] ([log_id]) VALUES (74);

INSERT INTO [Logs] ([log_id]) VALUES (75);

INSERT INTO [Logs] ([log_id]) VALUES (82);

INSERT INTO [Logs] ([log_id]) VALUES (83);

INSERT INTO [Logs] ([log_id]) VALUES (84);

INSERT INTO [Logs] ([log_id]) VALUES (85);

INSERT INTO [Logs] ([log_id]) VALUES (91);

INSERT INTO [Logs] ([log_id]) VALUES (92);

INSERT INTO [Logs] ([log_id]) VALUES (93);

INSERT INTO [Logs] ([log_id]) VALUES (94);

INSERT INTO [Logs] ([log_id]) VALUES (95);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('32');

INSERT INTO Logs (log_id) VALUES ('33');

INSERT INTO Logs (log_id) VALUES ('34');

INSERT INTO Logs (log_id) VALUES ('35');

INSERT INTO Logs (log_id) VALUES ('38');

INSERT INTO Logs (log_id) VALUES ('39');

INSERT INTO Logs (log_id) VALUES ('43');

INSERT INTO Logs (log_id) VALUES ('44');

INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('46');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (32);

INSERT INTO [Logs] ([log_id]) VALUES (33);

INSERT INTO [Logs] ([log_id]) VALUES (34);

INSERT INTO [Logs] ([log_id]) VALUES (35);

INSERT INTO [Logs] ([log_id]) VALUES (38);

INSERT INTO [Logs] ([log_id]) VALUES (39);

INSERT INTO [Logs] ([log_id]) VALUES (43);

INSERT INTO [Logs] ([log_id]) VALUES (44);

INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (46);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('47');

INSERT INTO Logs (log_id) VALUES ('50');

INSERT INTO Logs (log_id) VALUES ('51');

INSERT INTO Logs (log_id) VALUES ('52');

INSERT INTO Logs (log_id) VALUES ('53');

INSERT INTO Logs (log_id) VALUES ('54');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (47);

INSERT INTO [Logs] ([log_id]) VALUES (50);

INSERT INTO [Logs] ([log_id]) VALUES (51);

INSERT INTO [Logs] ([log_id]) VALUES (52);

INSERT INTO [Logs] ([log_id]) VALUES (53);

INSERT INTO [Logs] ([log_id]) VALUES (54);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('6');

INSERT INTO Logs (log_id) VALUES ('7');

INSERT INTO Logs (log_id) VALUES ('8');

INSERT INTO Logs (log_id) VALUES ('13');

INSERT INTO Logs (log_id) VALUES ('14');

INSERT INTO Logs (log_id) VALUES ('15');

INSERT INTO Logs (log_id) VALUES ('16');

INSERT INTO Logs (log_id) VALUES ('17');

INSERT INTO Logs (log_id) VALUES ('18');

INSERT INTO Logs (log_id) VALUES ('22');

INSERT INTO Logs (log_id) VALUES ('23');

INSERT INTO Logs (log_id) VALUES ('24');

INSERT INTO Logs (log_id) VALUES ('25');

INSERT INTO Logs (log_id) VALUES ('30');

INSERT INTO Logs (log_id) VALUES ('31');

INSERT INTO Logs (log_id) VALUES ('32');

INSERT INTO Logs (log_id) VALUES ('33');

INSERT INTO Logs (log_id) VALUES ('34');

INSERT INTO Logs (log_id) VALUES ('37');

INSERT INTO Logs (log_id) VALUES ('38');

INSERT INTO Logs (log_id) VALUES ('39');

INSERT INTO Logs (log_id) VALUES ('40');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (6);

INSERT INTO [Logs] ([log_id]) VALUES (7);

INSERT INTO [Logs] ([log_id]) VALUES (8);

INSERT INTO [Logs] ([log_id]) VALUES (13);

INSERT INTO [Logs] ([log_id]) VALUES (14);

INSERT INTO [Logs] ([log_id]) VALUES (15);

INSERT INTO [Logs] ([log_id]) VALUES (16);

INSERT INTO [Logs] ([log_id]) VALUES (17);

INSERT INTO [Logs] ([log_id]) VALUES (18);

INSERT INTO [Logs] ([log_id]) VALUES (22);

INSERT INTO [Logs] ([log_id]) VALUES (23);

INSERT INTO [Logs] ([log_id]) VALUES (24);

INSERT INTO [Logs] ([log_id]) VALUES (25);

INSERT INTO [Logs] ([log_id]) VALUES (30);

INSERT INTO [Logs] ([log_id]) VALUES (31);

INSERT INTO [Logs] ([log_id]) VALUES (32);

INSERT INTO [Logs] ([log_id]) VALUES (33);

INSERT INTO [Logs] ([log_id]) VALUES (34);

INSERT INTO [Logs] ([log_id]) VALUES (37);

INSERT INTO [Logs] ([log_id]) VALUES (38);

INSERT INTO [Logs] ([log_id]) VALUES (39);

INSERT INTO [Logs] ([log_id]) VALUES (40);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('23');

INSERT INTO Logs (log_id) VALUES ('24');

INSERT INTO Logs (log_id) VALUES ('25');

INSERT INTO Logs (log_id) VALUES ('32');

INSERT INTO Logs (log_id) VALUES ('33');

INSERT INTO Logs (log_id) VALUES ('34');

INSERT INTO Logs (log_id) VALUES ('35');

INSERT INTO Logs (log_id) VALUES ('36');

INSERT INTO Logs (log_id) VALUES ('43');

INSERT INTO Logs (log_id) VALUES ('44');

INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('50');

INSERT INTO Logs (log_id) VALUES ('51');

INSERT INTO Logs (log_id) VALUES ('52');

INSERT INTO Logs (log_id) VALUES ('57');

INSERT INTO Logs (log_id) VALUES ('58');

INSERT INTO Logs (log_id) VALUES ('59');

INSERT INTO Logs (log_id) VALUES ('60');

INSERT INTO Logs (log_id) VALUES ('61');

INSERT INTO Logs (log_id) VALUES ('62');

INSERT INTO Logs (log_id) VALUES ('68');

INSERT INTO Logs (log_id) VALUES ('69');

INSERT INTO Logs (log_id) VALUES ('70');

INSERT INTO Logs (log_id) VALUES ('71');

INSERT INTO Logs (log_id) VALUES ('72');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (23);

INSERT INTO [Logs] ([log_id]) VALUES (24);

INSERT INTO [Logs] ([log_id]) VALUES (25);

INSERT INTO [Logs] ([log_id]) VALUES (32);

INSERT INTO [Logs] ([log_id]) VALUES (33);

INSERT INTO [Logs] ([log_id]) VALUES (34);

INSERT INTO [Logs] ([log_id]) VALUES (35);

INSERT INTO [Logs] ([log_id]) VALUES (36);

INSERT INTO [Logs] ([log_id]) VALUES (43);

INSERT INTO [Logs] ([log_id]) VALUES (44);

INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (50);

INSERT INTO [Logs] ([log_id]) VALUES (51);

INSERT INTO [Logs] ([log_id]) VALUES (52);

INSERT INTO [Logs] ([log_id]) VALUES (57);

INSERT INTO [Logs] ([log_id]) VALUES (58);

INSERT INTO [Logs] ([log_id]) VALUES (59);

INSERT INTO [Logs] ([log_id]) VALUES (60);

INSERT INTO [Logs] ([log_id]) VALUES (61);

INSERT INTO [Logs] ([log_id]) VALUES (62);

INSERT INTO [Logs] ([log_id]) VALUES (68);

INSERT INTO [Logs] ([log_id]) VALUES (69);

INSERT INTO [Logs] ([log_id]) VALUES (70);

INSERT INTO [Logs] ([log_id]) VALUES (71);

INSERT INTO [Logs] ([log_id]) VALUES (72);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('37');

INSERT INTO Logs (log_id) VALUES ('38');

INSERT INTO Logs (log_id) VALUES ('39');

INSERT INTO Logs (log_id) VALUES ('40');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('54');

INSERT INTO Logs (log_id) VALUES ('55');

INSERT INTO Logs (log_id) VALUES ('56');

INSERT INTO Logs (log_id) VALUES ('62');

INSERT INTO Logs (log_id) VALUES ('63');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (37);

INSERT INTO [Logs] ([log_id]) VALUES (38);

INSERT INTO [Logs] ([log_id]) VALUES (39);

INSERT INTO [Logs] ([log_id]) VALUES (40);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (54);

INSERT INTO [Logs] ([log_id]) VALUES (55);

INSERT INTO [Logs] ([log_id]) VALUES (56);

INSERT INTO [Logs] ([log_id]) VALUES (62);

INSERT INTO [Logs] ([log_id]) VALUES (63);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('23');

INSERT INTO Logs (log_id) VALUES ('28');

INSERT INTO Logs (log_id) VALUES ('29');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (23);

INSERT INTO [Logs] ([log_id]) VALUES (28);

INSERT INTO [Logs] ([log_id]) VALUES (29);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('29');

INSERT INTO Logs (log_id) VALUES ('36');

INSERT INTO Logs (log_id) VALUES ('44');

INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('50');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (29);

INSERT INTO [Logs] ([log_id]) VALUES (36);

INSERT INTO [Logs] ([log_id]) VALUES (44);

INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (50);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('36');

INSERT INTO Logs (log_id) VALUES ('37');

INSERT INTO Logs (log_id) VALUES ('38');

INSERT INTO Logs (log_id) VALUES ('39');

INSERT INTO Logs (log_id) VALUES ('40');

INSERT INTO Logs (log_id) VALUES ('41');

INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('47');

INSERT INTO Logs (log_id) VALUES ('48');

INSERT INTO Logs (log_id) VALUES ('49');

INSERT INTO Logs (log_id) VALUES ('50');

INSERT INTO Logs (log_id) VALUES ('53');

INSERT INTO Logs (log_id) VALUES ('54');

INSERT INTO Logs (log_id) VALUES ('55');

INSERT INTO Logs (log_id) VALUES ('56');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (36);

INSERT INTO [Logs] ([log_id]) VALUES (37);

INSERT INTO [Logs] ([log_id]) VALUES (38);

INSERT INTO [Logs] ([log_id]) VALUES (39);

INSERT INTO [Logs] ([log_id]) VALUES (40);

INSERT INTO [Logs] ([log_id]) VALUES (41);

INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (47);

INSERT INTO [Logs] ([log_id]) VALUES (48);

INSERT INTO [Logs] ([log_id]) VALUES (49);

INSERT INTO [Logs] ([log_id]) VALUES (50);

INSERT INTO [Logs] ([log_id]) VALUES (53);

INSERT INTO [Logs] ([log_id]) VALUES (54);

INSERT INTO [Logs] ([log_id]) VALUES (55);

INSERT INTO [Logs] ([log_id]) VALUES (56);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('9');

INSERT INTO Logs (log_id) VALUES ('17');

INSERT INTO Logs (log_id) VALUES ('18');

INSERT INTO Logs (log_id) VALUES ('19');

INSERT INTO Logs (log_id) VALUES ('20');

INSERT INTO Logs (log_id) VALUES ('21');

INSERT INTO Logs (log_id) VALUES ('29');

INSERT INTO Logs (log_id) VALUES ('30');

INSERT INTO Logs (log_id) VALUES ('31');

INSERT INTO Logs (log_id) VALUES ('32');

INSERT INTO Logs (log_id) VALUES ('33');

INSERT INTO Logs (log_id) VALUES ('34');

INSERT INTO Logs (log_id) VALUES ('38');

INSERT INTO Logs (log_id) VALUES ('39');

INSERT INTO Logs (log_id) VALUES ('40');

INSERT INTO Logs (log_id) VALUES ('41');

INSERT INTO Logs (log_id) VALUES ('42');

INSERT INTO Logs (log_id) VALUES ('43');

INSERT INTO Logs (log_id) VALUES ('52');

INSERT INTO Logs (log_id) VALUES ('53');

INSERT INTO Logs (log_id) VALUES ('54');

INSERT INTO Logs (log_id) VALUES ('55');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (9);

INSERT INTO [Logs] ([log_id]) VALUES (17);

INSERT INTO [Logs] ([log_id]) VALUES (18);

INSERT INTO [Logs] ([log_id]) VALUES (19);

INSERT INTO [Logs] ([log_id]) VALUES (20);

INSERT INTO [Logs] ([log_id]) VALUES (21);

INSERT INTO [Logs] ([log_id]) VALUES (29);

INSERT INTO [Logs] ([log_id]) VALUES (30);

INSERT INTO [Logs] ([log_id]) VALUES (31);

INSERT INTO [Logs] ([log_id]) VALUES (32);

INSERT INTO [Logs] ([log_id]) VALUES (33);

INSERT INTO [Logs] ([log_id]) VALUES (34);

INSERT INTO [Logs] ([log_id]) VALUES (38);

INSERT INTO [Logs] ([log_id]) VALUES (39);

INSERT INTO [Logs] ([log_id]) VALUES (40);

INSERT INTO [Logs] ([log_id]) VALUES (41);

INSERT INTO [Logs] ([log_id]) VALUES (42);

INSERT INTO [Logs] ([log_id]) VALUES (43);

INSERT INTO [Logs] ([log_id]) VALUES (52);

INSERT INTO [Logs] ([log_id]) VALUES (53);

INSERT INTO [Logs] ([log_id]) VALUES (54);

INSERT INTO [Logs] ([log_id]) VALUES (55);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Logs (log_id) VALUES ('44');

INSERT INTO Logs (log_id) VALUES ('45');

INSERT INTO Logs (log_id) VALUES ('46');

INSERT INTO Logs (log_id) VALUES ('47');

INSERT INTO Logs (log_id) VALUES ('48');

INSERT INTO Logs (log_id) VALUES ('53');

INSERT INTO Logs (log_id) VALUES ('61');

INSERT INTO Logs (log_id) VALUES ('62');

INSERT INTO Logs (log_id) VALUES ('63');

INSERT INTO Logs (log_id) VALUES ('70');

INSERT INTO Logs (log_id) VALUES ('71');

INSERT INTO Logs (log_id) VALUES ('72');

INSERT INTO Logs (log_id) VALUES ('73');

INSERT INTO Logs (log_id) VALUES ('74');

INSERT INTO Logs (log_id) VALUES ('80');

INSERT INTO Logs (log_id) VALUES ('81');

INSERT INTO Logs (log_id) VALUES ('86');

INSERT INTO Logs (log_id) VALUES ('87');

INSERT INTO Logs (log_id) VALUES ('88');

INSERT INTO Logs (log_id) VALUES ('89');

INSERT INTO Logs (log_id) VALUES ('90');

INSERT INTO Logs (log_id) VALUES ('91');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Logs] ([log_id]) VALUES (44);

INSERT INTO [Logs] ([log_id]) VALUES (45);

INSERT INTO [Logs] ([log_id]) VALUES (46);

INSERT INTO [Logs] ([log_id]) VALUES (47);

INSERT INTO [Logs] ([log_id]) VALUES (48);

INSERT INTO [Logs] ([log_id]) VALUES (53);

INSERT INTO [Logs] ([log_id]) VALUES (61);

INSERT INTO [Logs] ([log_id]) VALUES (62);

INSERT INTO [Logs] ([log_id]) VALUES (63);

INSERT INTO [Logs] ([log_id]) VALUES (70);

INSERT INTO [Logs] ([log_id]) VALUES (71);

INSERT INTO [Logs] ([log_id]) VALUES (72);

INSERT INTO [Logs] ([log_id]) VALUES (73);

INSERT INTO [Logs] ([log_id]) VALUES (74);

INSERT INTO [Logs] ([log_id]) VALUES (80);

INSERT INTO [Logs] ([log_id]) VALUES (81);

INSERT INTO [Logs] ([log_id]) VALUES (86);

INSERT INTO [Logs] ([log_id]) VALUES (87);

INSERT INTO [Logs] ([log_id]) VALUES (88);

INSERT INTO [Logs] ([log_id]) VALUES (89);

INSERT INTO [Logs] ([log_id]) VALUES (90);

INSERT INTO [Logs] ([log_id]) VALUES (91);
```
