---
title: "Những người bạn có cùng sở thích trên Leetcodify"
slug: "nhung-nguoi-ban-co-cung-so-thich-tren-leetcodify"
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

Viết giải pháp SQL để tìm tất cả các cặp bạn bè **có cùng sở thích âm nhạc**.  
Một cặp `(user1_id, user2_id)` được coi là có cùng sở thích âm nhạc nếu:
1. Họ **đã là bạn bè** của nhau (tồn tại cặp `user1_id < user2_id` trong bảng `Friendship`).
2. Họ đã nghe **cùng nhau ít nhất 3 bài hát khác nhau** (distinct songs) vào **cùng một ngày**.

Trả về bảng kết quả gồm: `user1_id`, `user2_id` (không trùng lặp dòng) theo **thứ tự bất kỳ**.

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

| user1_id | user2_id |
| :--- | :--- |
| 1 | 2 |

#### Giải thích:

- Người dùng 1 và 2 là bạn bè trong bảng `Friendship`. Vào ngày `2021-03-15`, cả hai đều nghe các bài hát 10, 11, 12 (3 bài distinct) -> Cặp (1, 2) thỏa mãn.
- Cặp 1 và 3 cùng nghe 3 bài nhưng họ **không phải là bạn bè** nên không được chọn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT
    f.user1_id,
    f.user2_id
FROM Friendship f
INNER JOIN Listens l1 ON f.user1_id = l1.user_id
INNER JOIN Listens l2
    ON f.user2_id = l2.user_id
    AND l1.song_id = l2.song_id
    AND l1.day = l2.day
GROUP BY f.user1_id, f.user2_id, l1.day
HAVING COUNT(DISTINCT l1.song_id) >= 3;
```

```sql:solution:mssql
SELECT DISTINCT
    f.[user1_id],
    f.[user2_id]
FROM [Friendship] f
INNER JOIN [Listens] l1 ON f.[user1_id] = l1.[user_id]
INNER JOIN [Listens] l2
    ON f.[user2_id] = l2.[user_id]
    AND l1.[song_id] = l2.[song_id]
    AND l1.[day] = l2.[day]
GROUP BY f.[user1_id], f.[user2_id], l1.[day]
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
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '1', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '2', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '1', '2021-01-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '2', '2021-01-01');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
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
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '202', '2021-06-02');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '202', '2021-06-02');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-02');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-02');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '202', '2021-06-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '202', '2021-06-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '205', '2021-06-02');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '205', '2021-06-02');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-02');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-02');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-01');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-01');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '202', '2021-06-02');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '202', '2021-06-02');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '201', '2021-06-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '201', '2021-06-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '202', '2021-06-02');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '202', '2021-06-02');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '204', '2021-06-01');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '204', '2021-06-01');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '203', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('5', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('6', '203', '2021-06-02');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '203', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('5', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('6', '203', '2021-06-02');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '203', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '201', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-01');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '205', '2021-06-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '3');
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('2', '3');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '203', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '201', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-01');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '205', '2021-06-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '201', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('1', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '205', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('2', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '202', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('3', '204', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '200', '2021-06-02');
INSERT INTO Listens (user_id, song_id, day) VALUES ('4', '202', '2021-06-02');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES ('1', '2');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '201', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('1', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '205', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('2', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '202', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('3', '204', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '200', '2021-06-02');
INSERT INTO [Listens] ([user_id], [song_id], [day]) VALUES ('4', '202', '2021-06-02');
```
