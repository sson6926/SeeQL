---
title: "Gợi ý trang Fanpage"
slug: "goi-y-trang-fanpage"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Friendship`

| Column Name | Type |
| :--- | :--- |
| user1_id | int |
| user2_id | int |

Tổ hợp `(user1_id, user2_id)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng cho biết có mối quan hệ bạn bè giữa `user1_id` và `user2_id`. Quan hệ bạn bè là quan hệ hai chiều (nếu A là bạn của B thì B cũng là bạn của A).

Bảng: `Likes`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| page_id | int |

Tổ hợp `(user_id, page_id)` là khóa chính của bảng này.  
Mỗi dòng ghi nhận người dùng `user_id` đã nhấn thích trang Fanpage `page_id`.

Viết giải pháp SQL để gợi ý các trang Fanpage cho người dùng có `user_id = 1`.  
Một trang được gợi ý nếu có ít nhất một người bạn của người dùng 1 thích trang đó, nhưng bản thân người dùng 1 chưa từng thích trang này.

Bảng kết quả không chứa các giá trị trùng lặp (`recommended_page`).  
Trả về bảng kết quả theo **thứ tự bất kỳ**.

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
| 2 | 4 |
| 2 | 5 |
| 6 | 1 |

Bảng `Likes`:

| user_id | page_id |
| :--- | :--- |
| 1 | 88 |
| 2 | 23 |
| 3 | 24 |
| 4 | 56 |
| 5 | 11 |
| 6 | 33 |
| 2 | 77 |
| 3 | 77 |
| 6 | 88 |

#### Kết quả đầu ra (Output):

| recommended_page |
| :--- |
| 23 |
| 24 |
| 56 |
| 33 |
| 77 |

#### Giải thích:

- Các bạn của người dùng 1 là người dùng 2, 3, 4, và 6.
- Các trang được bạn bè của người dùng 1 thích là: 23, 24, 56, 11 (do người dùng 5 thích - nhưng 5 không phải bạn của 1), 33, 77, và 88.
- Người dùng 1 đã thích trang 88, nên trang 88 bị loại bỏ.
- Vậy các trang được gợi ý là: 23, 24, 56, 33, 77.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT page_id AS recommended_page
FROM Likes
WHERE user_id IN (
    SELECT CASE WHEN user1_id = 1 THEN user2_id ELSE user1_id END
    FROM Friendship
    WHERE user1_id = 1 OR user2_id = 1
)
AND page_id NOT IN (
    SELECT page_id FROM Likes WHERE user_id = 1
);
```

```sql:solution:mssql
SELECT DISTINCT [page_id] AS recommended_page
FROM [Likes]
WHERE [user_id] IN (
    SELECT CASE WHEN [user1_id] = 1 THEN [user2_id] ELSE [user1_id] END
    FROM [Friendship]
    WHERE [user1_id] = 1 OR [user2_id] = 1
)
AND [page_id] NOT IN (
    SELECT [page_id] FROM [Likes] WHERE [user_id] = 1
);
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

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '1');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '88');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '23');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '24');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '56');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '11');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '33');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '88');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 5);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 1);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 88);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 23);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 24);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 56);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 11);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 33);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 88);
```

```testcase:002-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '4');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '4');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '5');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '1');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '88');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '88');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '23');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '23');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '24');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '24');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '56');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '56');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '11');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '11');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '33');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '33');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '88');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '88');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 5);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 5);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 1);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 88);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 88);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 23);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 23);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 24);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 24);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 56);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 56);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 11);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 11);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 33);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 33);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 88);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 88);
```

```testcase:003-sample:sample:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '3');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 3);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 10);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '10');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 10);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '10');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '10');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 10);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 10);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '1');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '99');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 1);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 99);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '77');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '77');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 3);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 77);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 77);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '8');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('9', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('19', '9');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '15');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '2');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('8', '111');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 8);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (9, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (19, 9);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 15);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 2);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (8, 111);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '3');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '104');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 6);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 3);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 104);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('13', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('19', '6');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '6');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '11');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('13', '10');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '10');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '115');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (13, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (19, 6);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 6);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 11);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (13, 10);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 10);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 115);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '18');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('17', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('9', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('12', '4');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('9', '8');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('12', '5');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('18', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '117');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '100');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 18);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (17, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (9, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (12, 4);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (9, 8);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (12, 5);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (18, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 117);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '10');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '11');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '11');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('10', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('10', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('10', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '104');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (4, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 10);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 6);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 11);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 11);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (10, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (10, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (10, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 104);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('10', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '9');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '3');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '13');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('10', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('5', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '117');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '107');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (10, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 9);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (4, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 13);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (10, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (5, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 117);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 107);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '13');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('17', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '8');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('19', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('5', '9');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '17');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '108');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 13);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (17, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 6);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 8);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (19, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (5, 9);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 17);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 108);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '10');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('10', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '6');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '117');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('10', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('10', '106');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (3, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 10);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (10, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 6);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 117);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (10, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (10, 106);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('12', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '7');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '19');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '2');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('13', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('18', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('14', '15');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '108');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (12, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 7);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 19);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 2);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (13, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (18, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (14, 15);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 108);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '16');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('15', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('19', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('2', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('9', '19');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('14', '13');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('19', '13');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('2', '113');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 16);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (15, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (19, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (2, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (9, 19);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (14, 13);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (19, 13);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (2, 113);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '15');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '14');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '11');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '18');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('8', '10');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('11', '10');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('18', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('18', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('18', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('18', '107');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 15);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 14);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 11);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 18);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (8, 10);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (11, 10);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (18, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (18, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (18, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (18, 107);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('15', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '16');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('12', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '15');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('10', '4');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('7', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('15', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '103');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (15, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 16);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (12, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 15);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (10, 4);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (7, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (15, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 103);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '6');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('9', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '11');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '9');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('6', '18');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('14', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '3');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '102');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('6', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('11', '104');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 6);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (9, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 11);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (3, 9);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (6, 18);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (14, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 3);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 102);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (6, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (11, 104);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('17', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('14', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('13', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('19', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '8');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('15', '5');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('11', '17');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('14', '6');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '118');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('14', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '117');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('13', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('19', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('8', '109');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (17, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (14, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (13, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (19, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 8);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (4, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (15, 5);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (11, 17);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (14, 6);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 118);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (14, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 117);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (13, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (19, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (8, 109);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '9');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '16');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('12', '5');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('14', '13');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '110');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '103');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '116');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '107');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '111');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 9);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 16);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (12, 5);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (14, 13);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 110);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 103);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 116);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 107);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 111);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '17');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '12');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('3', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('16', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('4', '1');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('1', '9');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '5');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('7', '3');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('10', '11');

INSERT INTO Friendship (user1_id, user2_id) VALUES ('12', '13');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '105');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '106');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('1', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '109');

INSERT INTO Likes (user_id, page_id) VALUES ('17', '104');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '108');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('12', '112');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '111');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '114');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('3', '119');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '100');

INSERT INTO Likes (user_id, page_id) VALUES ('16', '117');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '113');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '101');

INSERT INTO Likes (user_id, page_id) VALUES ('4', '115');

INSERT INTO Likes (user_id, page_id) VALUES ('9', '117');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 17);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 12);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (3, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (16, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (4, 1);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (1, 9);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 5);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (7, 3);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (10, 11);

INSERT INTO [Friendship] ([user1_id], [user2_id]) VALUES (12, 13);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 105);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 106);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (1, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 109);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (17, 104);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 108);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (12, 112);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 111);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 114);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (3, 119);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 100);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (16, 117);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 113);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 101);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (4, 115);

INSERT INTO [Likes] ([user_id], [page_id]) VALUES (9, 117);
```
