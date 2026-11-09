---
title: "Bạn bè không có bạn chung"
slug: "ban-be-khong-co-ban-chung"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "SUBQUERY", "UNION ALL"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Friends`

| Column Name | Type |
| :--- | :--- |
| user_id1 | int |
| user_id2 | int |

`(user_id1, user_id2)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết hai người dùng `user_id1` và `user_id2` là bạn bè của nhau (quan hệ bạn bè hai chiều: nếu A là bạn của B thì B cũng là bạn của A).  
Quy ước trong bảng dữ liệu: `user_id1 < user_id2`.

Viết một giải pháp SQL để tìm tất cả các **cặp bạn bè** mà **không có bất kỳ bạn chung nào** (không có người thứ ba C nào đồng thời là bạn của cả `user_id1` và `user_id2`).

Trả về bảng kết quả gồm các cột `user_id1` và `user_id2`, được sắp xếp theo `user_id1` **tăng dần**, sau đó theo `user_id2` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Friends`:

| user_id1 | user_id2 |
| :--- | :--- |
| 1 | 2 |
| 2 | 3 |
| 2 | 4 |
| 1 | 5 |
| 6 | 7 |
| 3 | 4 |
| 2 | 5 |
| 8 | 9 |

#### Kết quả đầu ra (Output):

| user_id1 | user_id2 |
| :--- | :--- |
| 6 | 7 |
| 8 | 9 |

#### Giải thích:

- Cặp `(1, 2)`: Bạn chung là 5 (vì 1 kết bạn với 5, và 2 cũng kết bạn với 5) -> Bị loại.
- Cặp `(2, 3)`: Bạn chung là 4 -> Bị loại.
- Cặp `(2, 4)`: Bạn chung là 3 -> Bị loại.
- Cặp `(1, 5)`: Bạn chung là 2 -> Bị loại.
- Cặp `(3, 4)`: Bạn chung là 2 -> Bị loại.
- Cặp `(2, 5)`: Bạn chung là 1 -> Bị loại.
- Cặp `(6, 7)`: Không có bạn chung nào -> Thỏa mãn.
- Cặp `(8, 9)`: Không có bạn chung nào -> Thỏa mãn.
Bảng kết quả được sắp xếp theo `user_id1` tăng dần, rồi `user_id2` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH AllFriends AS (
    SELECT user_id1 AS u1, user_id2 AS u2 FROM Friends
    UNION ALL
    SELECT user_id2 AS u1, user_id1 AS u2 FROM Friends
)
SELECT f.user_id1, f.user_id2
FROM Friends f
WHERE NOT EXISTS (
    SELECT 1
    FROM AllFriends af1
    JOIN AllFriends af2 ON af1.u2 = af2.u2
    WHERE af1.u1 = f.user_id1 AND af2.u1 = f.user_id2
)
ORDER BY f.user_id1 ASC, f.user_id2 ASC;
```

```sql:solution:mssql
WITH AllFriends AS (
    SELECT [user_id1] AS u1, [user_id2] AS u2 FROM [Friends]
    UNION ALL
    SELECT [user_id2] AS u1, [user_id1] AS u2 FROM [Friends]
)
SELECT f.[user_id1], f.[user_id2]
FROM [Friends] f
WHERE NOT EXISTS (
    SELECT 1
    FROM AllFriends af1
    JOIN AllFriends af2 ON af1.u2 = af2.u2
    WHERE af1.u1 = f.[user_id1] AND af2.u1 = f.[user_id2]
)
ORDER BY f.[user_id1] ASC, f.[user_id2] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Friends (
    user_id1 INT,
    user_id2 INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Friends')
CREATE TABLE [Friends] (
    [user_id1] INT,
    [user_id2] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (1, 2);
INSERT INTO Friends (user_id1, user_id2) VALUES (2, 3);
INSERT INTO Friends (user_id1, user_id2) VALUES (2, 4);
INSERT INTO Friends (user_id1, user_id2) VALUES (1, 5);
INSERT INTO Friends (user_id1, user_id2) VALUES (6, 7);
INSERT INTO Friends (user_id1, user_id2) VALUES (3, 4);
INSERT INTO Friends (user_id1, user_id2) VALUES (2, 5);
INSERT INTO Friends (user_id1, user_id2) VALUES (8, 9);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (1, 2);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (2, 3);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (2, 4);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (1, 5);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (6, 7);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (3, 4);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (2, 5);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (8, 9);
```

```testcase:002-sample:sample:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (1, 2);
INSERT INTO Friends (user_id1, user_id2) VALUES (3, 4);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (1, 2);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (3, 4);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (10, 20);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (10, 20);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (1, 2);
INSERT INTO Friends (user_id1, user_id2) VALUES (1, 3);
INSERT INTO Friends (user_id1, user_id2) VALUES (2, 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (1, 2);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (1, 3);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (2, 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (60, 61);
INSERT INTO Friends (user_id1, user_id2) VALUES (62, 63);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (60, 61);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (62, 63);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (70, 71);
INSERT INTO Friends (user_id1, user_id2) VALUES (72, 73);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (70, 71);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (72, 73);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (80, 81);
INSERT INTO Friends (user_id1, user_id2) VALUES (82, 83);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (80, 81);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (82, 83);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (90, 91);
INSERT INTO Friends (user_id1, user_id2) VALUES (92, 93);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (90, 91);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (92, 93);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (100, 101);
INSERT INTO Friends (user_id1, user_id2) VALUES (102, 103);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (100, 101);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (102, 103);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (110, 111);
INSERT INTO Friends (user_id1, user_id2) VALUES (112, 113);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (110, 111);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (112, 113);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (120, 121);
INSERT INTO Friends (user_id1, user_id2) VALUES (122, 123);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (120, 121);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (122, 123);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (130, 131);
INSERT INTO Friends (user_id1, user_id2) VALUES (132, 133);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (130, 131);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (132, 133);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (140, 141);
INSERT INTO Friends (user_id1, user_id2) VALUES (142, 143);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (140, 141);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (142, 143);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (150, 151);
INSERT INTO Friends (user_id1, user_id2) VALUES (152, 153);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (150, 151);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (152, 153);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (160, 161);
INSERT INTO Friends (user_id1, user_id2) VALUES (162, 163);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (160, 161);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (162, 163);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (170, 171);
INSERT INTO Friends (user_id1, user_id2) VALUES (172, 173);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (170, 171);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (172, 173);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (180, 181);
INSERT INTO Friends (user_id1, user_id2) VALUES (182, 183);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (180, 181);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (182, 183);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (190, 191);
INSERT INTO Friends (user_id1, user_id2) VALUES (192, 193);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (190, 191);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (192, 193);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (200, 201);
INSERT INTO Friends (user_id1, user_id2) VALUES (202, 203);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (200, 201);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (202, 203);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (210, 211);
INSERT INTO Friends (user_id1, user_id2) VALUES (212, 213);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (210, 211);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (212, 213);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (220, 221);
INSERT INTO Friends (user_id1, user_id2) VALUES (222, 223);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (220, 221);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (222, 223);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (230, 231);
INSERT INTO Friends (user_id1, user_id2) VALUES (232, 233);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (230, 231);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (232, 233);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (240, 241);
INSERT INTO Friends (user_id1, user_id2) VALUES (242, 243);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (240, 241);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (242, 243);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Friends (user_id1, user_id2) VALUES (250, 251);
INSERT INTO Friends (user_id1, user_id2) VALUES (252, 253);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (250, 251);
INSERT INTO [Friends] ([user_id1], [user_id2]) VALUES (252, 253);
```
