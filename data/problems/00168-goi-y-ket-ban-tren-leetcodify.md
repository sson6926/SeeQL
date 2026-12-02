---
title: "Gợi ý kết bạn trên Leetcodify"
slug: "goi-y-ket-ban-tren-leetcodify"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Listens`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| song_id | int |
| day | date |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng cho biết người dùng `user_id` đã nghe bài hát `song_id` vào ngày `day`.

Bảng: `Friendship`

| Column Name | Type |
| :--- | :--- |
| user1_id | int |
| user2_id | int |

`(user1_id, user2_id)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này. Luôn có `user1_id < user2_id`.  
Mỗi dòng biểu thị quan hệ bạn bè hai chiều giữa `user1_id` và `user2_id`.

Ứng dụng âm nhạc Leetcodify muốn đề xuất kết bạn cho người dùng.  
Một người dùng `recommended_id` sẽ được gợi ý cho `user_id` nếu thỏa mãn tất cả các điều kiện sau:
1. Họ **chưa phải là bạn bè** của nhau (không có quan hệ bạn bè giữa họ trong `Friendship` theo cả 2 chiều).
2. Họ không phải là cùng một người (`user_id != recommended_id`).
3. Họ đã nghe **cùng nhau ít nhất 3 bài hát khác nhau** (distinct songs) vào **cùng một ngày**.

Lưu ý: Nếu người dùng `A` đủ điều kiện được gợi ý cho `B`, thì `B` cũng sẽ đủ điều kiện được gợi ý cho `A` (trả về cả hai dòng `(A, B)` và `(B, A)` nếu thỏa mãn).

Trả về bảng kết quả gồm: `user_id`, `recommended_id` (không trùng lặp dòng) theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Listens`:

| user_id | song_id | day |
| :--- | :--- | :--- |
| 1 | 10 | 2021-03-15 |
| 1 | 11 | 2021-03-15 |
| 1 | 12 | 2021-03-15 |
| 2 | 10 | 2021-03-15 |
| 2 | 11 | 2021-03-15 |
| 2 | 12 | 2021-03-15 |
| 3 | 10 | 2021-03-15 |
| 3 | 11 | 2021-03-15 |
| 3 | 12 | 2021-03-15 |
| 4 | 10 | 2021-03-15 |
| 4 | 11 | 2021-03-15 |
| 4 | 13 | 2021-03-15 |
| 5 | 10 | 2021-03-16 |
| 5 | 11 | 2021-03-16 |
| 5 | 12 | 2021-03-16 |

Bảng `Friendship`:

| user1_id | user2_id |
| :--- | :--- |
| 1 | 2 |

#### Kết quả đầu ra (Output):

| user_id | recommended_id |
| :--- | :--- |
| 1 | 3 |
| 2 | 3 |
| 3 | 1 |
| 3 | 2 |

#### Giải thích:

- Người dùng 1 và 2 đã là bạn bè -> không gợi ý cho nhau.
- Vào ngày `2021-03-15`, người dùng 1 và 3 cùng nghe các bài hát 10, 11, 12 (3 bài distinct) và chưa phải bạn bè -> Gợi ý (1, 3) và (3, 1).
- Tương tự, người dùng 2 và 3 cùng nghe các bài hát 10, 11, 12 (3 bài distinct) và chưa phải bạn bè -> Gợi ý (2, 3) và (3, 2).
- Người dùng 4 chỉ nghe chung 2 bài (10, 11) với người dùng 1, 2, 3 -> Không đủ 3 bài.
- Người dùng 5 nghe vào ngày `2021-03-16` (khác ngày) -> Không tính.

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
SELECT DISTINCT
    l1.user_id,
    l2.user_id AS recommended_id
FROM Listens l1
INNER JOIN Listens l2
    ON l1.song_id = l2.song_id
    AND l1.day = l2.day
    AND l1.user_id != l2.user_id
WHERE NOT EXISTS (
    SELECT 1 FROM AllFriends f
    WHERE f.u1 = l1.user_id AND f.u2 = l2.user_id
)
GROUP BY l1.user_id, l2.user_id, l1.day
HAVING COUNT(DISTINCT l1.song_id) >= 3;
```

```sql:solution:mssql
WITH AllFriends AS (
    SELECT [user1_id] AS u1, [user2_id] AS u2 FROM [Friendship]
    UNION
    SELECT [user2_id] AS u1, [user1_id] AS u2 FROM [Friendship]
)
SELECT DISTINCT
    l1.[user_id],
    l2.[user_id] AS recommended_id
FROM [Listens] l1
INNER JOIN [Listens] l2
    ON l1.[song_id] = l2.[song_id]
    AND l1.[day] = l2.[day]
    AND l1.[user_id] != l2.[user_id]
WHERE NOT EXISTS (
    SELECT 1 FROM AllFriends f
    WHERE f.u1 = l1.[user_id] AND f.u2 = l2.[user_id]
)
GROUP BY l1.[user_id], l2.[user_id], l1.[day]
HAVING COUNT(DISTINCT l1.[song_id]) >= 3;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Listens (
    user_id INT,
    song_id INT,
    day DATE
);

CREATE TABLE IF NOT EXISTS Friendship (
    user1_id INT,
    user2_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Listens')
CREATE TABLE [Listens] (
    [user_id] INT,
    [song_id] INT,
    [day] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Friendship')
CREATE TABLE [Friendship] (
    [user1_id] INT,
    [user2_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '10', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '11', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '12', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '10', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '11', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '12', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '10', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '11', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '12', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '10', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '11', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '13', '2021-03-15');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '10', '2021-03-16');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '11', '2021-03-16');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '12', '2021-03-16');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '10', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '11', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '12', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '10', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '11', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '12', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '10', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '11', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '12', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '10', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '11', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '13', '2021-03-15');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '10', '2021-03-16');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '11', '2021-03-16');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '12', '2021-03-16');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
```

```testcase:002-sample:sample:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '1', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '2', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '1', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '2', '2021-01-01');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '1', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '2', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '1', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '2', '2021-01-01');
```

```testcase:003-sample:sample:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '1', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '2', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '3', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '1', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '2', '2021-01-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '3', '2021-01-01');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '1', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '2', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '3', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '1', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '2', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '3', '2021-01-01');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-02');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-02');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '102', '2021-05-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '102', '2021-05-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '101', '2021-05-02');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '101', '2021-05-02');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-02');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-02');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '102', '2021-05-02');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '102', '2021-05-02');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-02');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-02');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-01');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-01');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '104', '2021-05-02');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '104', '2021-05-02');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-01');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-01');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-02');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-02');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '104', '2021-05-02');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '104', '2021-05-02');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-01');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-01');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '103', '2021-05-02');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '103', '2021-05-02');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '104', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '100', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '103', '2021-05-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '104', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '100', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '103', '2021-05-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '105', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '102', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '101', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '103', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '100', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '104', '2021-05-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '102', '2021-05-02');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '105', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '102', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '101', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '103', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '100', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '104', '2021-05-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '102', '2021-05-02');
```
