---
title: "Người theo dõi bậc hai"
slug: "nguoi-theo-doi-bac-hai"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["SELF JOIN", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Follow`

| Column Name | Type |
| :--- | :--- |
| followee | varchar |
| follower | varchar |

`(followee, follower)` là khóa chính (sự kết hợp giữa các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chỉ ra người dùng `follower` đang theo dõi người dùng `followee` trên mạng xã hội.  
Đảm bảo rằng không có ai tự theo dõi chính mình (`followee != follower`).

Một **người dùng bậc hai** là một người dùng thỏa mãn cả hai điều kiện:
- Đang theo dõi ít nhất một người dùng khác (xuất hiện trong cột `follower`).
- Đồng thời có ít nhất một người dùng khác theo dõi mình (xuất hiện trong cột `followee`).

Viết truy vấn SQL để báo cáo danh sách tất cả các người dùng bậc hai và số lượng người đang theo dõi họ (`num`).  
Tên cột chứa tên người dùng trong kết quả là `follower`.

Trả về kết quả sắp xếp theo `follower` theo thứ tự bảng chữ cái **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Follow`:

| followee | follower |
| :--- | :--- |
| Alice | Bob |
| Bob | Cena |
| Bob | Donald |
| Donald | Edward |

#### Kết quả đầu ra (Output):

| follower | num |
| :--- | :--- |
| Bob | 2 |
| Donald | 1 |

#### Giải thích:

- Bob theo dõi Alice và được 2 người (Cena, Donald) theo dõi. Bob là người dùng bậc hai có 2 người theo dõi.
- Donald theo dõi Bob và được 1 người (Edward) theo dõi. Donald là người dùng bậc hai có 1 người theo dõi.
- Alice được 1 người theo dõi nhưng không theo dõi ai nên không phải người dùng bậc hai.
- Cena và Edward theo dõi người khác nhưng không được ai theo dõi nên không phải người dùng bậc hai.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    followee AS follower,
    COUNT(DISTINCT follower) AS num
FROM Follow
WHERE followee IN (SELECT DISTINCT follower FROM Follow)
GROUP BY followee
ORDER BY follower ASC;
```

```sql:solution:mssql
SELECT
    [followee] AS [follower],
    COUNT(DISTINCT [follower]) AS [num]
FROM [Follow]
WHERE [followee] IN (SELECT DISTINCT [follower] FROM [Follow])
GROUP BY [followee]
ORDER BY [follower] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Follow (
    followee VARCHAR(255),
    follower VARCHAR(255)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Follow')
CREATE TABLE [Follow] (
    [followee] VARCHAR(255),
    [follower] VARCHAR(255)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Follow (followee, follower) VALUES ('Alice', 'Bob');
INSERT INTO Follow (followee, follower) VALUES ('Bob', 'Cena');
INSERT INTO Follow (followee, follower) VALUES ('Bob', 'Donald');
INSERT INTO Follow (followee, follower) VALUES ('Donald', 'Edward');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Alice', 'Bob');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Bob', 'Cena');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Bob', 'Donald');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Donald', 'Edward');
```

```testcase:002-sample:sample:mysql
INSERT INTO Follow (followee, follower) VALUES ('A', 'B');
INSERT INTO Follow (followee, follower) VALUES ('B', 'C');
INSERT INTO Follow (followee, follower) VALUES ('C', 'D');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('A', 'B');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('B', 'C');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('C', 'D');
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Anna');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Anna');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Hugo');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Hugo');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Hugo');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Hugo');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Ben');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Ben');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Ben');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Ben');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Anna');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Anna');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Hugo');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Hugo');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Hugo');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Hugo');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Ben');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Ben');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Ben');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Ben');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Anna');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Anna');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Hugo');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Hugo');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Hugo');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Hugo');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Ben');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Ben');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Ben');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Ben');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Anna');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Anna');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('David', 'Eva');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Gina', 'Hugo');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Gina');
INSERT INTO Follow (followee, follower) VALUES ('Eva', 'Frank');
INSERT INTO Follow (followee, follower) VALUES ('Hugo', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Frank', 'Hugo');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Eva');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Gina', 'Hugo');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Gina');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Eva', 'Frank');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Hugo', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Frank', 'Hugo');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'Ben');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'Ben');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'Chris');
INSERT INTO Follow (followee, follower) VALUES ('Anna', 'Ben');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Anna');
INSERT INTO Follow (followee, follower) VALUES ('Ben', 'David');
INSERT INTO Follow (followee, follower) VALUES ('Chris', 'David');
INSERT INTO Follow (followee, follower) VALUES ('David', 'Ben');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'Chris');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Anna', 'Ben');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Anna');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Ben', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('Chris', 'David');
INSERT INTO [Follow] ([followee], [follower]) VALUES ('David', 'Ben');
```
