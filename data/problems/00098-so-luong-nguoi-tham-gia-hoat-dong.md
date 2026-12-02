---
title: "Số lượng người tham gia hoạt động"
slug: "so-luong-nguoi-tham-gia-hoat-dong"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Friends`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |
| activity | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết bạn bè có tên `name` đang tham gia vào hoạt động `activity`.

Bảng: `Activities`

| Column Name | Type |
| :--- | :--- |
| id | int |
| name | varchar |

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa danh sách tên của tất cả các hoạt động hiện có.

Viết giải pháp SQL để tìm tên của các hoạt động không có số lượng người tham gia nhiều nhất và cũng không có số lượng người tham gia ít nhất (tức loại trừ các hoạt động đạt cực đại và cực tiểu về số người tham gia).  
Nếu tất cả các hoạt động đều có số lượng người tham gia bằng nhau, kết quả trả về sẽ là rỗng.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Friends`:

| id | name | activity |
| :--- | :--- | :--- |
| 1 | Jonathan D. | Eating |
| 2 | Jade W. | Singing |
| 3 | Victor J. | Singing |
| 4 | Elvis Q. | Eating |
| 5 | Daniel A. | Eating |
| 6 | Bob B. | Horse Riding |

Bảng `Activities`:

| id | name |
| :--- | :--- |
| 1 | Eating |
| 2 | Singing |
| 3 | Horse Riding |

#### Kết quả đầu ra (Output):

| activity |
| :--- |
| Singing |

#### Giải thích:

- Hoạt động Eating có 3 người tham gia (nhiều nhất).
- Hoạt động Horse Riding có 1 người tham gia (ít nhất).
- Hoạt động Singing có 2 người tham gia (nằm giữa cực đại và cực tiểu) -> Được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH ActivityCount AS (
    SELECT activity, COUNT(*) AS cnt
    FROM Friends
    GROUP BY activity
)
SELECT activity
FROM ActivityCount
WHERE cnt > (SELECT MIN(cnt) FROM ActivityCount)
  AND cnt < (SELECT MAX(cnt) FROM ActivityCount);
```

```sql:solution:mssql
WITH ActivityCount AS (
    SELECT [activity], COUNT(*) AS cnt
    FROM [Friends]
    GROUP BY [activity]
)
SELECT [activity]
FROM ActivityCount
WHERE cnt > (SELECT MIN(cnt) FROM ActivityCount)
  AND cnt < (SELECT MAX(cnt) FROM ActivityCount);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Friends (
    id INT,
    name VARCHAR(30),
    activity VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS Activities (
    id INT,
    name VARCHAR(30)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Friends')
CREATE TABLE [Friends] (
    [id] INT,
    [name] VARCHAR(30),
    [activity] VARCHAR(30)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Activities')
CREATE TABLE [Activities] (
    [id] INT,
    [name] VARCHAR(30)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Friends (id, name, activity) VALUES ('1', 'Jonathan D.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Jade W.', 'Singing');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Victor J.', 'Singing');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Elvis Q.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Daniel A.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Bob B.', 'Horse Riding');

INSERT INTO Activities (id, name) VALUES ('1', 'Eating');

INSERT INTO Activities (id, name) VALUES ('2', 'Singing');

INSERT INTO Activities (id, name) VALUES ('3', 'Horse Riding');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Jonathan D.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Jade W.', 'Singing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Victor J.', 'Singing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Elvis Q.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Daniel A.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Bob B.', 'Horse Riding');

INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Eating');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Singing');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Horse Riding');
```

```testcase:002-sample:sample:mysql
INSERT INTO Friends (id, name, activity) VALUES ('1', 'Jonathan D.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Jonathan D.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Jade W.', 'Singing');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Jade W.', 'Singing');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Victor J.', 'Singing');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Victor J.', 'Singing');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Elvis Q.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Elvis Q.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Daniel A.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Daniel A.', 'Eating');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Bob B.', 'Horse Riding');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Bob B.', 'Horse Riding');

INSERT INTO Activities (id, name) VALUES ('1', 'Eating');

INSERT INTO Activities (id, name) VALUES ('1', 'Eating');

INSERT INTO Activities (id, name) VALUES ('2', 'Singing');

INSERT INTO Activities (id, name) VALUES ('2', 'Singing');

INSERT INTO Activities (id, name) VALUES ('3', 'Horse Riding');

INSERT INTO Activities (id, name) VALUES ('3', 'Horse Riding');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Jonathan D.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Jonathan D.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Jade W.', 'Singing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Jade W.', 'Singing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Victor J.', 'Singing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Victor J.', 'Singing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Elvis Q.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Elvis Q.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Daniel A.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Daniel A.', 'Eating');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Bob B.', 'Horse Riding');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Bob B.', 'Horse Riding');

INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Eating');

INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Eating');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Singing');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Singing');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Horse Riding');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Horse Riding');
```

```testcase:003-sample:sample:mysql
INSERT INTO Friends (id, name, activity) VALUES ('1', 'Jonathan D.', 'Eating');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Jonathan D.', 'Eating');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'A');

INSERT INTO Activities (id, name) VALUES ('2', 'B');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'F1', 'A');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'F2', 'B');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'A');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'B');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'F1', 'A');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'F2', 'B');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'A');

INSERT INTO Activities (id, name) VALUES ('2', 'B');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'F1', 'A');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'F2', 'A');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'F3', 'B');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'A');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'B');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'F1', 'A');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'F2', 'A');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'F3', 'B');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'A');

INSERT INTO Activities (id, name) VALUES ('2', 'B');

INSERT INTO Activities (id, name) VALUES ('3', 'C');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'F1', 'A');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'F2', 'B');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'F3', 'B');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'F4', 'C');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'F5', 'C');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'F6', 'C');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'A');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'B');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'C');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'F1', 'A');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'F2', 'B');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'F3', 'B');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'F4', 'C');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'F5', 'C');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'F6', 'C');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'A');

INSERT INTO Activities (id, name) VALUES ('2', 'B');

INSERT INTO Activities (id, name) VALUES ('3', 'C');

INSERT INTO Activities (id, name) VALUES ('4', 'D');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'F1', 'A');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'F2', 'B');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'F3', 'B');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'F4', 'C');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'F5', 'C');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'F6', 'D');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'F7', 'D');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'F8', 'D');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'F9', 'D');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'A');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'B');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'C');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'D');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'F1', 'A');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'F2', 'B');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'F3', 'B');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'F4', 'C');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'F5', 'C');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'F6', 'D');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'F7', 'D');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'F8', 'D');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'F9', 'D');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Swim');

INSERT INTO Activities (id, name) VALUES ('2', 'Run');

INSERT INTO Activities (id, name) VALUES ('3', 'Walk');

INSERT INTO Activities (id, name) VALUES ('4', 'Cycle');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'F1', 'Swim');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'F2', 'Run');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'F3', 'Run');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'F4', 'Run');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'F5', 'Walk');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'F6', 'Walk');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'F7', 'Cycle');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'F8', 'Cycle');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'F9', 'Cycle');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'F10', 'Cycle');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'F11', 'Cycle');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Swim');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Run');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Walk');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Cycle');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'F1', 'Swim');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'F2', 'Run');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'F3', 'Run');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'F4', 'Run');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'F5', 'Walk');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'F6', 'Walk');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'F7', 'Cycle');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'F8', 'Cycle');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'F9', 'Cycle');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'F10', 'Cycle');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'F11', 'Cycle');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Dancing');

INSERT INTO Activities (id, name) VALUES ('2', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('3', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('4', 'Painting');

INSERT INTO Activities (id, name) VALUES ('5', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('16', 'Friend_16', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('17', 'Friend_17', 'Yoga');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Dancing');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (16, 'Friend_16', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (17, 'Friend_17', 'Yoga');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Painting');

INSERT INTO Activities (id, name) VALUES ('2', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('3', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('4', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Yoga');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Yoga');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('2', 'Chess');

INSERT INTO Activities (id, name) VALUES ('3', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Painting');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Painting');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Reading');

INSERT INTO Activities (id, name) VALUES ('2', 'Dancing');

INSERT INTO Activities (id, name) VALUES ('3', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('4', 'Chess');

INSERT INTO Activities (id, name) VALUES ('5', 'Painting');

INSERT INTO Activities (id, name) VALUES ('6', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('16', 'Friend_16', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('17', 'Friend_17', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('18', 'Friend_18', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('19', 'Friend_19', 'Cooking');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Reading');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Dancing');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (6, 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (16, 'Friend_16', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (17, 'Friend_17', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (18, 'Friend_18', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (19, 'Friend_19', 'Cooking');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Chess');

INSERT INTO Activities (id, name) VALUES ('2', 'Painting');

INSERT INTO Activities (id, name) VALUES ('3', 'Reading');

INSERT INTO Activities (id, name) VALUES ('4', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Gaming');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Reading');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Gaming');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Chess');

INSERT INTO Activities (id, name) VALUES ('2', 'Reading');

INSERT INTO Activities (id, name) VALUES ('3', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Cooking');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Reading');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Cooking');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('2', 'Chess');

INSERT INTO Activities (id, name) VALUES ('3', 'Dancing');

INSERT INTO Activities (id, name) VALUES ('4', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('5', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Gaming');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Dancing');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Gaming');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('2', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('3', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('4', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Dancing');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Dancing');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Chess');

INSERT INTO Activities (id, name) VALUES ('2', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('3', 'Painting');

INSERT INTO Activities (id, name) VALUES ('4', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('5', 'Reading');

INSERT INTO Activities (id, name) VALUES ('6', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('16', 'Friend_16', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('17', 'Friend_17', 'Yoga');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Reading');

INSERT INTO [Activities] ([id], [name]) VALUES (6, 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (16, 'Friend_16', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (17, 'Friend_17', 'Yoga');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('2', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('3', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Cooking');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Cooking');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Dancing');

INSERT INTO Activities (id, name) VALUES ('2', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Chess');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Dancing');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Chess');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('2', 'Painting');

INSERT INTO Activities (id, name) VALUES ('3', 'Reading');

INSERT INTO Activities (id, name) VALUES ('4', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Chess');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Reading');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Chess');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Painting');

INSERT INTO Activities (id, name) VALUES ('2', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('3', 'Chess');

INSERT INTO Activities (id, name) VALUES ('4', 'Dancing');

INSERT INTO Activities (id, name) VALUES ('5', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('6', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('16', 'Friend_16', 'Reading');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Dancing');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (6, 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (16, 'Friend_16', 'Reading');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Painting');

INSERT INTO Activities (id, name) VALUES ('2', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('3', 'Dancing');

INSERT INTO Activities (id, name) VALUES ('4', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('5', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('16', 'Friend_16', 'Chess');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Painting');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Dancing');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (16, 'Friend_16', 'Chess');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Yoga');

INSERT INTO Activities (id, name) VALUES ('2', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('3', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('4', 'Reading');

INSERT INTO Activities (id, name) VALUES ('5', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Yoga');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('14', 'Friend_14', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('15', 'Friend_15', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('16', 'Friend_16', 'Reading');

INSERT INTO Friends (id, name, activity) VALUES ('17', 'Friend_17', 'Dancing');

INSERT INTO Friends (id, name, activity) VALUES ('18', 'Friend_18', 'Dancing');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Yoga');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Reading');

INSERT INTO [Activities] ([id], [name]) VALUES (5, 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Yoga');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (14, 'Friend_14', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (15, 'Friend_15', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (16, 'Friend_16', 'Reading');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (17, 'Friend_17', 'Dancing');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (18, 'Friend_18', 'Dancing');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activities (id, name) VALUES ('1', 'Chess');

INSERT INTO Activities (id, name) VALUES ('2', 'Cooking');

INSERT INTO Activities (id, name) VALUES ('3', 'Gaming');

INSERT INTO Activities (id, name) VALUES ('4', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('1', 'Friend_1', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('2', 'Friend_2', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('3', 'Friend_3', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('4', 'Friend_4', 'Chess');

INSERT INTO Friends (id, name, activity) VALUES ('5', 'Friend_5', 'Cooking');

INSERT INTO Friends (id, name, activity) VALUES ('6', 'Friend_6', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('7', 'Friend_7', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('8', 'Friend_8', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('9', 'Friend_9', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('10', 'Friend_10', 'Gaming');

INSERT INTO Friends (id, name, activity) VALUES ('11', 'Friend_11', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('12', 'Friend_12', 'Painting');

INSERT INTO Friends (id, name, activity) VALUES ('13', 'Friend_13', 'Painting');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activities] ([id], [name]) VALUES (1, 'Chess');

INSERT INTO [Activities] ([id], [name]) VALUES (2, 'Cooking');

INSERT INTO [Activities] ([id], [name]) VALUES (3, 'Gaming');

INSERT INTO [Activities] ([id], [name]) VALUES (4, 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (1, 'Friend_1', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (2, 'Friend_2', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (3, 'Friend_3', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (4, 'Friend_4', 'Chess');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (5, 'Friend_5', 'Cooking');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (6, 'Friend_6', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (7, 'Friend_7', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (8, 'Friend_8', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (9, 'Friend_9', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (10, 'Friend_10', 'Gaming');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (11, 'Friend_11', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (12, 'Friend_12', 'Painting');

INSERT INTO [Friends] ([id], [name], [activity]) VALUES (13, 'Friend_13', 'Painting');
```
