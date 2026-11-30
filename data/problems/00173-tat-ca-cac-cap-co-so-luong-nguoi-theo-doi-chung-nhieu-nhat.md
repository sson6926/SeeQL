---
title: "Tất cả các cặp có số lượng người theo dõi chung nhiều nhất"
slug: "tat-ca-cac-cap-co-so-luong-nguoi-theo-doi-chung-nhieu-nhat"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Relations`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| follower_id | int |

`(user_id, follower_id)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng biểu thị người dùng `follower_id` đang theo dõi người dùng `user_id`.

Viết giải pháp SQL để tìm tất cả các cặp người dùng `(user1_id, user2_id)` thỏa mãn `user1_id < user2_id` và có **số lượng người theo dõi chung (common followers) nhiều nhất**.

Nếu có nhiều cặp cùng đạt số lượng người theo dõi chung lớn nhất, hãy trả về tất cả các cặp đó.  
Nếu không có cặp nào có người theo dõi chung, trả về bảng rỗng.

Trả về bảng kết quả gồm: `user1_id`, `user2_id` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Relations`:

| user_id | follower_id |
| :--- | :--- |
| 1 | 3 |
| 2 | 3 |
| 7 | 3 |
| 1 | 4 |
| 2 | 4 |
| 7 | 4 |
| 1 | 5 |
| 2 | 6 |
| 7 | 5 |

#### Kết quả đầu ra (Output):

| user1_id | user2_id |
| :--- | :--- |
| 1 | 7 |

#### Giải thích:

- Người theo dõi của người dùng 1: `{3, 4, 5}`
- Người theo dõi của người dùng 2: `{3, 4, 6}`
- Người theo dõi của người dùng 7: `{3, 4, 5}`
- Các cặp và số người theo dõi chung:
  - Cặp `(1, 2)`: `{3, 4}` -> 2 người.
  - Cặp `(1, 7)`: `{3, 4, 5}` -> 3 người.
  - Cặp `(2, 7)`: `{3, 4}` -> 2 người.
- Số lượng người theo dõi chung tối đa là 3, đạt được bởi cặp `(1, 7)`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH CommonFollowers AS (
    SELECT
        r1.user_id AS user1_id,
        r2.user_id AS user2_id,
        DENSE_RANK() OVER (ORDER BY COUNT(*) DESC) AS rnk
    FROM Relations r1
    INNER JOIN Relations r2
        ON r1.follower_id = r2.follower_id
        AND r1.user_id < r2.user_id
    GROUP BY r1.user_id, r2.user_id
)
SELECT user1_id, user2_id
FROM CommonFollowers
WHERE rnk = 1;
```

```sql:solution:mssql
WITH CommonFollowers AS (
    SELECT
        r1.[user_id] AS user1_id,
        r2.[user_id] AS user2_id,
        DENSE_RANK() OVER (ORDER BY COUNT(*) DESC) AS rnk
    FROM [Relations] r1
    INNER JOIN [Relations] r2
        ON r1.[follower_id] = r2.[follower_id]
        AND r1.[user_id] < r2.[user_id]
    GROUP BY r1.[user_id], r2.[user_id]
)
SELECT user1_id, user2_id
FROM CommonFollowers
WHERE rnk = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Relations (
    user_id INT,
    follower_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Relations')
CREATE TABLE [Relations] (
    [user_id] INT,
    [follower_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '3');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '3');
INSERT INTO Relations (user_id, follower_id) VALUES ('7', '3');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '4');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '4');
INSERT INTO Relations (user_id, follower_id) VALUES ('7', '4');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '5');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '6');
INSERT INTO Relations (user_id, follower_id) VALUES ('7', '5');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '3');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '3');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('7', '3');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '4');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '4');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('7', '4');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '5');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '6');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('7', '5');
```

```testcase:002-sample:sample:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
```

```testcase:003-sample:sample:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '20');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '20');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '17');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '17');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '17');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '17');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '19');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '19');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '18');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '18');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '18');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '18');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '17');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '17');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '19');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '19');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '18');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '18');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '14');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '14');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '18');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '18');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '19');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '19');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '19');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '19');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '10');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '10');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '19');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '19');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '14');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '14');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '19');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '19');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '19');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '19');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('5', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('6', '14');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('5', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('6', '14');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '13');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '19');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '13');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '19');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '14');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '16');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '18');
INSERT INTO Relations (user_id, follower_id) VALUES ('1', '19');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '10');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '15');
INSERT INTO Relations (user_id, follower_id) VALUES ('2', '17');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('3', '12');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '11');
INSERT INTO Relations (user_id, follower_id) VALUES ('4', '17');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '14');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '16');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '18');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('1', '19');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '10');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '15');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('2', '17');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('3', '12');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '11');
INSERT INTO [Relations] ([user_id], [follower_id]) VALUES ('4', '17');
```
