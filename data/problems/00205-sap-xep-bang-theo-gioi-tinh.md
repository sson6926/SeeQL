---
title: "Sắp xếp bảng theo giới tính"
slug: "sap-xep-bang-theo-gioi-tinh"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "ORDER BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Genders`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| gender | varchar / enum |

`user_id` là khóa chính (cột chứa các giá trị duy nhất) của bảng này.  
`gender` là kiểu liệt kê chứa một trong ba giá trị: `'female'`, `'other'`, `'male'`.  
Mỗi dòng của bảng này biểu thị mã người dùng `user_id` và giới tính `gender` của họ.  
Bảng dữ liệu đầu vào luôn đảm bảo rằng số lượng người dùng của cả ba giới tính là bằng nhau.

Viết một giải pháp SQL để sắp xếp lại bảng `Genders` sao cho:
1. Giới tính của các dòng liên tiếp luôn luân phiên theo thứ tự cố định: `'female'`, sau đó đến `'other'`, rồi đến `'male'`. Chu kỳ này lặp lại cho đến hết bảng.
2. Đối với mỗi nhóm giới tính, các người dùng được sắp xếp theo `user_id` tăng dần.

Trả về bảng kết quả gồm hai cột `user_id` và `gender` theo đúng thứ tự sắp xếp được mô tả.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Genders`:

| user_id | gender |
| :--- | :--- |
| 4 | male |
| 7 | female |
| 2 | other |
| 5 | male |
| 3 | female |
| 8 | male |
| 6 | other |
| 1 | other |
| 9 | female |

#### Kết quả đầu ra (Output):

| user_id | gender |
| :--- | :--- |
| 3 | female |
| 1 | other |
| 4 | male |
| 7 | female |
| 2 | other |
| 5 | male |
| 9 | female |
| 6 | other |
| 8 | male |

#### Giải thích:

- Danh sách `female` sắp xếp theo ID: 3, 7, 9.
- Danh sách `other` sắp xếp theo ID: 1, 2, 6.
- Danh sách `male` sắp xếp theo ID: 4, 5, 8.
- Ghép xen kẽ theo chu kỳ Female -> Other -> Male:
  - Vòng 1: 3 (`female`), 1 (`other`), 4 (`male`)
  - Vòng 2: 7 (`female`), 2 (`other`), 5 (`male`)
  - Vòng 3: 9 (`female`), 6 (`other`), 8 (`male`)

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ranked AS (
    SELECT
        user_id,
        gender,
        ROW_NUMBER() OVER (
            PARTITION BY gender
            ORDER BY user_id ASC
        ) AS rn,
        CASE
            WHEN gender = 'female' THEN 1
            WHEN gender = 'other' THEN 2
            WHEN gender = 'male' THEN 3
        END AS g_order
    FROM Genders
)
SELECT user_id, gender
FROM Ranked
ORDER BY rn ASC, g_order ASC;
```

```sql:solution:mssql
WITH Ranked AS (
    SELECT
        [user_id],
        [gender],
        ROW_NUMBER() OVER (
            PARTITION BY [gender]
            ORDER BY [user_id] ASC
        ) AS rn,
        CASE
            WHEN [gender] = 'female' THEN 1
            WHEN [gender] = 'other' THEN 2
            WHEN [gender] = 'male' THEN 3
        END AS g_order
    FROM [Genders]
)
SELECT [user_id], [gender]
FROM Ranked
ORDER BY rn ASC, g_order ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Genders (
    user_id INT,
    gender ENUM('female', 'other', 'male')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Genders')
CREATE TABLE [Genders] (
    [user_id] INT,
    [gender] VARCHAR(10)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Genders (user_id, gender) VALUES ('4', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('7', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('2', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('5', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('3', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('8', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('6', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('1', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('9', 'female');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('4', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('7', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('2', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('5', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('3', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('8', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('6', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('1', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('9', 'female');
```

```testcase:002-sample:sample:mysql
INSERT INTO Genders (user_id, gender) VALUES ('4', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('4', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('7', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('7', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('2', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('2', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('5', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('5', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('3', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('3', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('8', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('8', 'male');
INSERT INTO Genders (user_id, gender) VALUES ('6', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('6', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('1', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('1', 'other');
INSERT INTO Genders (user_id, gender) VALUES ('9', 'female');
INSERT INTO Genders (user_id, gender) VALUES ('9', 'female');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('4', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('4', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('7', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('7', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('2', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('2', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('5', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('5', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('3', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('3', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('8', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('8', 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('6', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('6', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('1', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('1', 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('9', 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('9', 'female');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES ('4', 'male');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES ('4', 'male');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (10, 'male');
INSERT INTO Genders (user_id, gender) VALUES (20, 'female');
INSERT INTO Genders (user_id, gender) VALUES (30, 'other');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (10, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (20, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'other');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (1, 'female');
INSERT INTO Genders (user_id, gender) VALUES (2, 'other');
INSERT INTO Genders (user_id, gender) VALUES (3, 'male');
INSERT INTO Genders (user_id, gender) VALUES (4, 'female');
INSERT INTO Genders (user_id, gender) VALUES (5, 'other');
INSERT INTO Genders (user_id, gender) VALUES (6, 'male');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (1, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (2, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (3, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (4, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (5, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (6, 'male');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (17, 'female');
INSERT INTO Genders (user_id, gender) VALUES (18, 'other');
INSERT INTO Genders (user_id, gender) VALUES (19, 'male');
INSERT INTO Genders (user_id, gender) VALUES (27, 'female');
INSERT INTO Genders (user_id, gender) VALUES (28, 'other');
INSERT INTO Genders (user_id, gender) VALUES (29, 'male');
INSERT INTO Genders (user_id, gender) VALUES (37, 'female');
INSERT INTO Genders (user_id, gender) VALUES (38, 'other');
INSERT INTO Genders (user_id, gender) VALUES (39, 'male');
INSERT INTO Genders (user_id, gender) VALUES (47, 'female');
INSERT INTO Genders (user_id, gender) VALUES (48, 'other');
INSERT INTO Genders (user_id, gender) VALUES (49, 'male');
INSERT INTO Genders (user_id, gender) VALUES (57, 'female');
INSERT INTO Genders (user_id, gender) VALUES (58, 'other');
INSERT INTO Genders (user_id, gender) VALUES (59, 'male');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (17, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (18, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (19, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (27, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (28, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (29, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (37, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (38, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (39, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (47, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (48, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (49, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (57, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (58, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (59, 'male');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (18, 'female');
INSERT INTO Genders (user_id, gender) VALUES (19, 'other');
INSERT INTO Genders (user_id, gender) VALUES (20, 'male');
INSERT INTO Genders (user_id, gender) VALUES (28, 'female');
INSERT INTO Genders (user_id, gender) VALUES (29, 'other');
INSERT INTO Genders (user_id, gender) VALUES (30, 'male');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (18, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (19, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (20, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (28, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (29, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'male');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (19, 'female');
INSERT INTO Genders (user_id, gender) VALUES (20, 'other');
INSERT INTO Genders (user_id, gender) VALUES (21, 'male');
INSERT INTO Genders (user_id, gender) VALUES (29, 'female');
INSERT INTO Genders (user_id, gender) VALUES (30, 'other');
INSERT INTO Genders (user_id, gender) VALUES (31, 'male');
INSERT INTO Genders (user_id, gender) VALUES (39, 'female');
INSERT INTO Genders (user_id, gender) VALUES (40, 'other');
INSERT INTO Genders (user_id, gender) VALUES (41, 'male');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (19, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (20, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (21, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (29, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (31, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (39, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (40, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (41, 'male');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (20, 'female');
INSERT INTO Genders (user_id, gender) VALUES (21, 'other');
INSERT INTO Genders (user_id, gender) VALUES (22, 'male');
INSERT INTO Genders (user_id, gender) VALUES (30, 'female');
INSERT INTO Genders (user_id, gender) VALUES (31, 'other');
INSERT INTO Genders (user_id, gender) VALUES (32, 'male');
INSERT INTO Genders (user_id, gender) VALUES (40, 'female');
INSERT INTO Genders (user_id, gender) VALUES (41, 'other');
INSERT INTO Genders (user_id, gender) VALUES (42, 'male');
INSERT INTO Genders (user_id, gender) VALUES (50, 'female');
INSERT INTO Genders (user_id, gender) VALUES (51, 'other');
INSERT INTO Genders (user_id, gender) VALUES (52, 'male');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (20, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (21, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (22, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (31, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (32, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (40, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (41, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (42, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (50, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (51, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (52, 'male');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (21, 'female');
INSERT INTO Genders (user_id, gender) VALUES (22, 'other');
INSERT INTO Genders (user_id, gender) VALUES (23, 'male');
INSERT INTO Genders (user_id, gender) VALUES (31, 'female');
INSERT INTO Genders (user_id, gender) VALUES (32, 'other');
INSERT INTO Genders (user_id, gender) VALUES (33, 'male');
INSERT INTO Genders (user_id, gender) VALUES (41, 'female');
INSERT INTO Genders (user_id, gender) VALUES (42, 'other');
INSERT INTO Genders (user_id, gender) VALUES (43, 'male');
INSERT INTO Genders (user_id, gender) VALUES (51, 'female');
INSERT INTO Genders (user_id, gender) VALUES (52, 'other');
INSERT INTO Genders (user_id, gender) VALUES (53, 'male');
INSERT INTO Genders (user_id, gender) VALUES (61, 'female');
INSERT INTO Genders (user_id, gender) VALUES (62, 'other');
INSERT INTO Genders (user_id, gender) VALUES (63, 'male');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (21, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (22, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (23, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (31, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (32, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (33, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (41, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (42, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (43, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (51, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (52, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (53, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (61, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (62, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (63, 'male');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (22, 'female');
INSERT INTO Genders (user_id, gender) VALUES (23, 'other');
INSERT INTO Genders (user_id, gender) VALUES (24, 'male');
INSERT INTO Genders (user_id, gender) VALUES (32, 'female');
INSERT INTO Genders (user_id, gender) VALUES (33, 'other');
INSERT INTO Genders (user_id, gender) VALUES (34, 'male');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (22, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (23, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (24, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (32, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (33, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (34, 'male');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (23, 'female');
INSERT INTO Genders (user_id, gender) VALUES (24, 'other');
INSERT INTO Genders (user_id, gender) VALUES (25, 'male');
INSERT INTO Genders (user_id, gender) VALUES (33, 'female');
INSERT INTO Genders (user_id, gender) VALUES (34, 'other');
INSERT INTO Genders (user_id, gender) VALUES (35, 'male');
INSERT INTO Genders (user_id, gender) VALUES (43, 'female');
INSERT INTO Genders (user_id, gender) VALUES (44, 'other');
INSERT INTO Genders (user_id, gender) VALUES (45, 'male');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (23, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (24, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (25, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (33, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (34, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (35, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (43, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (44, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (45, 'male');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (24, 'female');
INSERT INTO Genders (user_id, gender) VALUES (25, 'other');
INSERT INTO Genders (user_id, gender) VALUES (26, 'male');
INSERT INTO Genders (user_id, gender) VALUES (34, 'female');
INSERT INTO Genders (user_id, gender) VALUES (35, 'other');
INSERT INTO Genders (user_id, gender) VALUES (36, 'male');
INSERT INTO Genders (user_id, gender) VALUES (44, 'female');
INSERT INTO Genders (user_id, gender) VALUES (45, 'other');
INSERT INTO Genders (user_id, gender) VALUES (46, 'male');
INSERT INTO Genders (user_id, gender) VALUES (54, 'female');
INSERT INTO Genders (user_id, gender) VALUES (55, 'other');
INSERT INTO Genders (user_id, gender) VALUES (56, 'male');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (24, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (25, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (26, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (34, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (35, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (36, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (44, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (45, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (46, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (54, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (55, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (56, 'male');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (25, 'female');
INSERT INTO Genders (user_id, gender) VALUES (26, 'other');
INSERT INTO Genders (user_id, gender) VALUES (27, 'male');
INSERT INTO Genders (user_id, gender) VALUES (35, 'female');
INSERT INTO Genders (user_id, gender) VALUES (36, 'other');
INSERT INTO Genders (user_id, gender) VALUES (37, 'male');
INSERT INTO Genders (user_id, gender) VALUES (45, 'female');
INSERT INTO Genders (user_id, gender) VALUES (46, 'other');
INSERT INTO Genders (user_id, gender) VALUES (47, 'male');
INSERT INTO Genders (user_id, gender) VALUES (55, 'female');
INSERT INTO Genders (user_id, gender) VALUES (56, 'other');
INSERT INTO Genders (user_id, gender) VALUES (57, 'male');
INSERT INTO Genders (user_id, gender) VALUES (65, 'female');
INSERT INTO Genders (user_id, gender) VALUES (66, 'other');
INSERT INTO Genders (user_id, gender) VALUES (67, 'male');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (25, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (26, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (27, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (35, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (36, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (37, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (45, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (46, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (47, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (55, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (56, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (57, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (65, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (66, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (67, 'male');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (26, 'female');
INSERT INTO Genders (user_id, gender) VALUES (27, 'other');
INSERT INTO Genders (user_id, gender) VALUES (28, 'male');
INSERT INTO Genders (user_id, gender) VALUES (36, 'female');
INSERT INTO Genders (user_id, gender) VALUES (37, 'other');
INSERT INTO Genders (user_id, gender) VALUES (38, 'male');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (26, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (27, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (28, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (36, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (37, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (38, 'male');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (27, 'female');
INSERT INTO Genders (user_id, gender) VALUES (28, 'other');
INSERT INTO Genders (user_id, gender) VALUES (29, 'male');
INSERT INTO Genders (user_id, gender) VALUES (37, 'female');
INSERT INTO Genders (user_id, gender) VALUES (38, 'other');
INSERT INTO Genders (user_id, gender) VALUES (39, 'male');
INSERT INTO Genders (user_id, gender) VALUES (47, 'female');
INSERT INTO Genders (user_id, gender) VALUES (48, 'other');
INSERT INTO Genders (user_id, gender) VALUES (49, 'male');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (27, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (28, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (29, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (37, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (38, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (39, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (47, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (48, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (49, 'male');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (28, 'female');
INSERT INTO Genders (user_id, gender) VALUES (29, 'other');
INSERT INTO Genders (user_id, gender) VALUES (30, 'male');
INSERT INTO Genders (user_id, gender) VALUES (38, 'female');
INSERT INTO Genders (user_id, gender) VALUES (39, 'other');
INSERT INTO Genders (user_id, gender) VALUES (40, 'male');
INSERT INTO Genders (user_id, gender) VALUES (48, 'female');
INSERT INTO Genders (user_id, gender) VALUES (49, 'other');
INSERT INTO Genders (user_id, gender) VALUES (50, 'male');
INSERT INTO Genders (user_id, gender) VALUES (58, 'female');
INSERT INTO Genders (user_id, gender) VALUES (59, 'other');
INSERT INTO Genders (user_id, gender) VALUES (60, 'male');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (28, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (29, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (38, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (39, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (40, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (48, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (49, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (50, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (58, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (59, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (60, 'male');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (29, 'female');
INSERT INTO Genders (user_id, gender) VALUES (30, 'other');
INSERT INTO Genders (user_id, gender) VALUES (31, 'male');
INSERT INTO Genders (user_id, gender) VALUES (39, 'female');
INSERT INTO Genders (user_id, gender) VALUES (40, 'other');
INSERT INTO Genders (user_id, gender) VALUES (41, 'male');
INSERT INTO Genders (user_id, gender) VALUES (49, 'female');
INSERT INTO Genders (user_id, gender) VALUES (50, 'other');
INSERT INTO Genders (user_id, gender) VALUES (51, 'male');
INSERT INTO Genders (user_id, gender) VALUES (59, 'female');
INSERT INTO Genders (user_id, gender) VALUES (60, 'other');
INSERT INTO Genders (user_id, gender) VALUES (61, 'male');
INSERT INTO Genders (user_id, gender) VALUES (69, 'female');
INSERT INTO Genders (user_id, gender) VALUES (70, 'other');
INSERT INTO Genders (user_id, gender) VALUES (71, 'male');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (29, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (31, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (39, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (40, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (41, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (49, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (50, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (51, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (59, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (60, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (61, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (69, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (70, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (71, 'male');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (30, 'female');
INSERT INTO Genders (user_id, gender) VALUES (31, 'other');
INSERT INTO Genders (user_id, gender) VALUES (32, 'male');
INSERT INTO Genders (user_id, gender) VALUES (40, 'female');
INSERT INTO Genders (user_id, gender) VALUES (41, 'other');
INSERT INTO Genders (user_id, gender) VALUES (42, 'male');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (30, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (31, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (32, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (40, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (41, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (42, 'male');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (31, 'female');
INSERT INTO Genders (user_id, gender) VALUES (32, 'other');
INSERT INTO Genders (user_id, gender) VALUES (33, 'male');
INSERT INTO Genders (user_id, gender) VALUES (41, 'female');
INSERT INTO Genders (user_id, gender) VALUES (42, 'other');
INSERT INTO Genders (user_id, gender) VALUES (43, 'male');
INSERT INTO Genders (user_id, gender) VALUES (51, 'female');
INSERT INTO Genders (user_id, gender) VALUES (52, 'other');
INSERT INTO Genders (user_id, gender) VALUES (53, 'male');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (31, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (32, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (33, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (41, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (42, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (43, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (51, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (52, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (53, 'male');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (32, 'female');
INSERT INTO Genders (user_id, gender) VALUES (33, 'other');
INSERT INTO Genders (user_id, gender) VALUES (34, 'male');
INSERT INTO Genders (user_id, gender) VALUES (42, 'female');
INSERT INTO Genders (user_id, gender) VALUES (43, 'other');
INSERT INTO Genders (user_id, gender) VALUES (44, 'male');
INSERT INTO Genders (user_id, gender) VALUES (52, 'female');
INSERT INTO Genders (user_id, gender) VALUES (53, 'other');
INSERT INTO Genders (user_id, gender) VALUES (54, 'male');
INSERT INTO Genders (user_id, gender) VALUES (62, 'female');
INSERT INTO Genders (user_id, gender) VALUES (63, 'other');
INSERT INTO Genders (user_id, gender) VALUES (64, 'male');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (32, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (33, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (34, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (42, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (43, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (44, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (52, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (53, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (54, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (62, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (63, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (64, 'male');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (33, 'female');
INSERT INTO Genders (user_id, gender) VALUES (34, 'other');
INSERT INTO Genders (user_id, gender) VALUES (35, 'male');
INSERT INTO Genders (user_id, gender) VALUES (43, 'female');
INSERT INTO Genders (user_id, gender) VALUES (44, 'other');
INSERT INTO Genders (user_id, gender) VALUES (45, 'male');
INSERT INTO Genders (user_id, gender) VALUES (53, 'female');
INSERT INTO Genders (user_id, gender) VALUES (54, 'other');
INSERT INTO Genders (user_id, gender) VALUES (55, 'male');
INSERT INTO Genders (user_id, gender) VALUES (63, 'female');
INSERT INTO Genders (user_id, gender) VALUES (64, 'other');
INSERT INTO Genders (user_id, gender) VALUES (65, 'male');
INSERT INTO Genders (user_id, gender) VALUES (73, 'female');
INSERT INTO Genders (user_id, gender) VALUES (74, 'other');
INSERT INTO Genders (user_id, gender) VALUES (75, 'male');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (33, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (34, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (35, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (43, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (44, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (45, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (53, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (54, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (55, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (63, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (64, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (65, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (73, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (74, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (75, 'male');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (34, 'female');
INSERT INTO Genders (user_id, gender) VALUES (35, 'other');
INSERT INTO Genders (user_id, gender) VALUES (36, 'male');
INSERT INTO Genders (user_id, gender) VALUES (44, 'female');
INSERT INTO Genders (user_id, gender) VALUES (45, 'other');
INSERT INTO Genders (user_id, gender) VALUES (46, 'male');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (34, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (35, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (36, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (44, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (45, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (46, 'male');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Genders (user_id, gender) VALUES (35, 'female');
INSERT INTO Genders (user_id, gender) VALUES (36, 'other');
INSERT INTO Genders (user_id, gender) VALUES (37, 'male');
INSERT INTO Genders (user_id, gender) VALUES (45, 'female');
INSERT INTO Genders (user_id, gender) VALUES (46, 'other');
INSERT INTO Genders (user_id, gender) VALUES (47, 'male');
INSERT INTO Genders (user_id, gender) VALUES (55, 'female');
INSERT INTO Genders (user_id, gender) VALUES (56, 'other');
INSERT INTO Genders (user_id, gender) VALUES (57, 'male');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Genders] ([user_id], [gender]) VALUES (35, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (36, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (37, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (45, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (46, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (47, 'male');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (55, 'female');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (56, 'other');
INSERT INTO [Genders] ([user_id], [gender]) VALUES (57, 'male');
```

