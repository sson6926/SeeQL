---
title: "Tình bạn khăng khít"
slug: "tinh-ban-khang-khit"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Friendship`

| Column Name | Type |
| :--- | :--- |
| user1_id | int |
| user2_id | int |

`(user1_id, user2_id)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này. Luôn có `user1_id < user2_id`.  
Mỗi dòng biểu thị quan hệ bạn bè hai chiều giữa hai người dùng `user1_id` và `user2_id`.

Một tình bạn giữa `user1_id` và `user2_id` được coi là **khăng khít** (strong) nếu họ có **ít nhất ba bạn chung** (common friends).

Viết giải pháp SQL để tìm tất cả các tình bạn khăng khít và số lượng bạn chung của họ (`common_friend`).

Trả về bảng kết quả gồm: `user1_id`, `user2_id`, `common_friend` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Friendship`:

| user1_id | user2_id |
| :--- | :--- |
| 1 | 2 |
| 1 | 3 |
| 2 | 3 |
| 1 | 4 |
| 2 | 4 |
| 1 | 5 |
| 2 | 5 |
| 1 | 7 |
| 3 | 7 |
| 1 | 6 |
| 3 | 6 |
| 2 | 6 |

#### Kết quả đầu ra (Output):

| user1_id | user2_id | common_friend |
| :--- | :--- | :--- |
| 1 | 2 | 4 |
| 1 | 3 | 3 |

#### Giải thích:

- Xét cặp `(1, 2)`:
  - Bạn của 1: `2, 3, 4, 5, 6, 7`.
  - Bạn của 2: `1, 3, 4, 5, 6`.
  - Bạn chung: `3, 4, 5, 6` (tổng cộng 4 bạn chung >= 3) -> Thỏa mãn với `common_friend = 4`.
- Xét cặp `(1, 3)`:
  - Bạn của 1: `2, 3, 4, 5, 6, 7`.
  - Bạn của 3: `1, 2, 6, 7`.
  - Bạn chung: `2, 6, 7` (tổng cộng 3 bạn chung >= 3) -> Thỏa mãn với `common_friend = 3`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH AllFriends AS (
    SELECT user1_id AS u1, user2_id AS u2 FROM Friendship
    UNION
    SELECT user2_id AS u1, user1_id AS u2 FROM Friendship
)
SELECT
    f.user1_id,
    f.user2_id,
    COUNT(a1.u2) AS common_friend
FROM Friendship f
INNER JOIN AllFriends a1 ON f.user1_id = a1.u1
INNER JOIN AllFriends a2 ON f.user2_id = a2.u1 AND a1.u2 = a2.u2
GROUP BY f.user1_id, f.user2_id
HAVING COUNT(a1.u2) >= 3;
```

```sql:solution:mssql
WITH AllFriends AS (
    SELECT [user1_id] AS u1, [user2_id] AS u2 FROM [Friendship]
    UNION
    SELECT [user2_id] AS u1, [user1_id] AS u2 FROM [Friendship]
)
SELECT
    f.[user1_id],
    f.[user2_id],
    COUNT(a1.u2) AS common_friend
FROM [Friendship] f
INNER JOIN AllFriends a1 ON f.[user1_id] = a1.u1
INNER JOIN AllFriends a2 ON f.[user2_id] = a2.u1 AND a1.u2 = a2.u2
GROUP BY f.[user1_id], f.[user2_id]
HAVING COUNT(a1.u2) >= 3;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Friendship (
    user1_id INT,
    user2_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Friendship')
CREATE TABLE [Friendship] (
    [user1_id] INT,
    [user2_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
```

```testcase:002-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
```

```testcase:003-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '7');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '7');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '9');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '9');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '7');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '7');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '8');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '8');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '8');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '8');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '8');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('7', '8');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '8');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '8');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '8');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('7', '8');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '8');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('7', '8');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '9');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '9');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '9');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('7', '9');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
```
