---
title: "Tìm số lượng người theo dõi"
slug: "tim-so-luong-nguoi-theo-doi"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Followers`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| follower_id | int |

`(user_id, follower_id)` là khóa chính của bảng này.  
Bảng này chứa mã định danh của một người dùng và người theo dõi họ trên một ứng dụng mạng xã hội, trong đó `follower_id` theo dõi `user_id`.

Viết giải pháp SQL để với mỗi người dùng, hãy trả về số lượng người theo dõi họ (`followers_count`).

Trả về bảng kết quả được sắp xếp theo `user_id` theo thứ tự tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Followers`:

| user_id | follower_id |
| :--- | :--- |
| 0 | 1 |
| 1 | 0 |
| 2 | 0 |
| 2 | 1 |

#### Kết quả đầu ra (Output):

| user_id | followers_count |
| :--- | :--- |
| 0 | 1 |
| 1 | 1 |
| 2 | 2 |

#### Giải thích:

- Người dùng 0 có 1 người theo dõi (người dùng 1).
- Người dùng 1 có 1 người theo dõi (người dùng 0).
- Người dùng 2 có 2 người theo dõi (người dùng 0 và người dùng 1).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    user_id,
    COUNT(follower_id) AS followers_count
FROM Followers
GROUP BY user_id
ORDER BY user_id;
```

```sql:solution:mssql
SELECT
    [user_id],
    COUNT([follower_id]) AS followers_count
FROM [Followers]
GROUP BY [user_id]
ORDER BY [user_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Followers (
    user_id INT,
    follower_id INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Followers')
CREATE TABLE [Followers] (
    [user_id] INT,
    [follower_id] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Followers (user_id, follower_id) values ('0', '1');

insert into Followers (user_id, follower_id) values ('1', '0');

insert into Followers (user_id, follower_id) values ('2', '0');

insert into Followers (user_id, follower_id) values ('2', '1');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('0', '1');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('1', '0');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('2', '0');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('2', '1');
```

```testcase:002-sample:sample:mysql
insert into Followers (user_id, follower_id) values ('0', '1');

insert into Followers (user_id, follower_id) values ('0', '1');

insert into Followers (user_id, follower_id) values ('1', '0');

insert into Followers (user_id, follower_id) values ('1', '0');

insert into Followers (user_id, follower_id) values ('2', '0');

insert into Followers (user_id, follower_id) values ('2', '0');

insert into Followers (user_id, follower_id) values ('2', '1');

insert into Followers (user_id, follower_id) values ('2', '1');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('0', '1');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('0', '1');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('1', '0');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('1', '0');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('2', '0');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('2', '0');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('2', '1');

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('2', '1');
```

```testcase:003-sample:sample:mysql
insert into Followers (user_id, follower_id) values ('0', '1');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES ('0', '1');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (10, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (10, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (10, 3);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (10, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (10, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (10, 3);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (99999, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (99999, 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (99999, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (99999, 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (50, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (30, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (10, 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (50, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (30, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (10, 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 10);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 11);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 10);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 12);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 10);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 11);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 10);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 12);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 6);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 6);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 6);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 6);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 3);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 3);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 2);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 2);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 7);

INSERT INTO Followers (user_id, follower_id) VALUES (7, 2);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 7);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (7, 2);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 6);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (6, 5);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 6);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (6, 5);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 2);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 2);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 3);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 3);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 2);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 2);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 5);

INSERT INTO Followers (user_id, follower_id) VALUES (5, 3);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 5);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (5, 3);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 4);

INSERT INTO Followers (user_id, follower_id) VALUES (4, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 4);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (4, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Followers (user_id, follower_id) VALUES (1, 2);

INSERT INTO Followers (user_id, follower_id) VALUES (1, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 1);

INSERT INTO Followers (user_id, follower_id) VALUES (2, 3);

INSERT INTO Followers (user_id, follower_id) VALUES (3, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 2);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (1, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 1);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (2, 3);

INSERT INTO [Followers] ([user_id], [follower_id]) VALUES (3, 2);
```
