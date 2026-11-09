---
title: "Gợi ý trang người dùng quan tâm phần hai"
slug: "goi-y-trang-nguoi-dung-quan-tam-phan-hai"
difficulty: "HARD"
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

`(user1_id, user2_id)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng biểu thị quan hệ bạn bè giữa `user1_id` và `user2_id`. Quan hệ bạn bè luôn là **hai chiều** (nếu `A` là bạn của `B` thì `B` cũng là bạn của `A`).

Bảng: `Likes`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| page_id | int |

`(user_id, page_id)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết người dùng `user_id` đã thích (like) trang `page_id`.

Viết giải pháp SQL để gợi ý các trang mà bạn bè của người dùng thích nhưng người dùng đó **chưa từng thích**.  
Đối với mỗi người dùng:
- Gợi ý trang `page_id` nếu có ít nhất một người bạn của họ thích trang đó, và chính người dùng đó **chưa thích** trang này.
- Tính số lượng bạn bè của người dùng đó đã thích trang này (`friends_likes`).

Trả về bảng kết quả gồm: `user_id`, `page_id`, `friends_likes` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Friendship`:

| user1_id | user2_id |
| :--- | :--- |
| 1 | 2 |
| 1 | 3 |
| 1 | 4 |
| 2 | 3 |
| 3 | 4 |
| 7 | 8 |

Bảng `Likes`:

| user_id | page_id |
| :--- | :--- |
| 1 | 88 |
| 2 | 23 |
| 3 | 24 |
| 4 | 56 |
| 4 | 11 |
| 4 | 23 |
| 5 | 77 |
| 7 | 45 |

#### Kết quả đầu ra (Output):

| user_id | page_id | friends_likes |
| :--- | :--- | :--- |
| 1 | 23 | 2 |
| 1 | 24 | 1 |
| 1 | 56 | 1 |
| 1 | 11 | 1 |
| 2 | 24 | 1 |
| 2 | 56 | 1 |
| 2 | 11 | 1 |
| 2 | 88 | 1 |
| 3 | 88 | 1 |
| 3 | 23 | 2 |
| 3 | 56 | 1 |
| 3 | 11 | 1 |
| 4 | 88 | 1 |
| 4 | 24 | 1 |
| 8 | 45 | 1 |

#### Giải thích:

- Xét người dùng `1`: Bạn bè gồm `2`, `3`, `4`.
  - Bạn bè thích các trang: `23` (bạn 2 và 4 thích -> `friends_likes = 2`), `24` (bạn 3 thích -> 1), `56` (bạn 4 thích -> 1), `11` (bạn 4 thích -> 1). Người dùng 1 chưa thích trang nào trong các trang này, nên cả 4 trang đều được gợi ý.
  - Trang `88` đã được người dùng 1 thích nên không gợi ý cho chính họ.
- Tương tự phân tích cho các người dùng khác.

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
    f.u1 AS user_id,
    l.page_id,
    COUNT(DISTINCT f.u2) AS friends_likes
FROM AllFriends f
INNER JOIN Likes l ON f.u2 = l.user_id
WHERE NOT EXISTS (
    SELECT 1 FROM Likes my_l
    WHERE my_l.user_id = f.u1 AND my_l.page_id = l.page_id
)
GROUP BY f.u1, l.page_id;
```

```sql:solution:mssql
WITH AllFriends AS (
    SELECT [user1_id] AS u1, [user2_id] AS u2 FROM [Friendship]
    UNION
    SELECT [user2_id] AS u1, [user1_id] AS u2 FROM [Friendship]
)
SELECT
    f.u1 AS user_id,
    l.[page_id],
    COUNT(DISTINCT f.u2) AS friends_likes
FROM AllFriends f
INNER JOIN [Likes] l ON f.u2 = l.[user_id]
WHERE NOT EXISTS (
    SELECT 1 FROM [Likes] my_l
    WHERE my_l.[user_id] = f.u1 AND my_l.[page_id] = l.[page_id]
)
GROUP BY f.u1, l.[page_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Friendship (
    user1_id INT,
    user2_id INT
);

CREATE TABLE IF NOT EXISTS Likes (
    user_id INT,
    page_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Friendship')
CREATE TABLE [Friendship] (
    [user1_id] INT,
    [user2_id] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Likes')
CREATE TABLE [Likes] (
    [user_id] INT,
    [page_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '8');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '88');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '23');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '24');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '56');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '11');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '23');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '77');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '45');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('7', '8');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '88');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '23');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '24');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '56');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '11');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '23');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '77');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '45');
```

```testcase:002-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '10');
```

```testcase:003-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '100');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '100');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '50');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '50');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '50');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '50');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '50');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '50');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '60');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '60');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '60');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '60');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '40');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '40');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '40');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '40');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '40');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '40');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '7');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '60');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '7');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '60');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '60');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '60');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '60');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '60');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '50');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '50');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '60');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '60');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '40');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '40');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '40');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '40');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '5');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '6');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '6');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('5', '50');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '60');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '5');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '6');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('5', '6');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('5', '50');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '60');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '4');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '7');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '7');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('2', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('4', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('6', '20');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('7', '60');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '4');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('3', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('4', '7');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('6', '7');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('2', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('4', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('6', '20');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('7', '60');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '40');
INSERT INTO Likes (user_id, page_id) VALUES ('1', '60');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '30');
INSERT INTO Likes (user_id, page_id) VALUES ('3', '60');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '40');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('1', '60');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '10');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '30');
INSERT INTO [Likes] ([user_id], [page_id]) VALUES ('3', '60');
```
