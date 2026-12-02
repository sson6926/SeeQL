---
title: "Khoảng thời gian lớn nhất giữa các lần ghé thăm"
slug: "khoang-thoi-gian-lon-nhat-giua-cac-lan-ghe-tham"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `UserVisits`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| visit_date | date |

Bảng này không có khóa chính, có thể chứa các dòng trùng lặp.  
Bảng này ghi lại nhật ký ngày người dùng ghé thăm một cửa hàng bán lẻ.

Giả định rằng ngày hôm nay là `'2021-01-01'`.

Viết giải pháp SQL để với mỗi `user_id`, hãy tìm khoảng cách ngày lớn nhất (`biggest_window`) giữa hai lần ghé thăm liên tiếp (hoặc giữa lần ghé thăm cuối cùng và ngày hôm nay).

Trả về bảng kết quả được sắp xếp theo `user_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `UserVisits`:

| user_id | visit_date |
| :--- | :--- |
| 1 | 2020-11-28 |
| 1 | 2020-10-20 |
| 1 | 2020-12-03 |
| 2 | 2020-10-05 |
| 2 | 2020-12-09 |
| 3 | 2020-11-11 |

#### Kết quả đầu ra (Output):

| user_id | biggest_window |
| :--- | :--- |
| 1 | 39 |
| 2 | 65 |
| 3 | 51 |

#### Giải thích:

- Đối với người dùng 1:
  - Lần 1: 2020-10-20 đến 2020-11-28 -> khoảng cách là 39 ngày.
  - Lần 2: 2020-11-28 đến 2020-12-03 -> khoảng cách là 5 ngày.
  - Lần 3: 2020-12-03 đến 2021-01-01 -> khoảng cách là 29 ngày.
  - Khoảng cách lớn nhất là 39 ngày.
- Đối với người dùng 2:
  - Lần 1: 2020-10-05 đến 2020-12-09 -> khoảng cách là 65 ngày.
  - Lần 2: 2020-12-09 đến 2021-01-01 -> khoảng cách là 23 ngày.
  - Khoảng cách lớn nhất là 65 ngày.
- Đối với người dùng 3:
  - Chỉ có 1 lần ghé thăm vào ngày 2020-11-11.
  - Khoảng cách từ 2020-11-11 đến 2021-01-01 là 51 ngày.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        user_id,
        DATEDIFF(
            LEAD(visit_date, 1, '2021-01-01') OVER (
                PARTITION BY user_id
                ORDER BY visit_date
            ),
            visit_date
        ) AS diff
    FROM UserVisits
)
SELECT user_id, MAX(diff) AS biggest_window
FROM T
GROUP BY user_id
ORDER BY user_id;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [user_id],
        DATEDIFF(
            day,
            [visit_date],
            LEAD([visit_date], 1, '2021-01-01') OVER (
                PARTITION BY [user_id]
                ORDER BY [visit_date]
            )
        ) AS diff
    FROM [UserVisits]
)
SELECT [user_id], MAX(diff) AS biggest_window
FROM T
GROUP BY [user_id]
ORDER BY [user_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS UserVisits (
    user_id INT,
    visit_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'UserVisits')
CREATE TABLE [UserVisits] (
    [user_id] INT,
    [visit_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into UserVisits (user_id, visit_date) values ('1', '2020-11-28');

insert into UserVisits (user_id, visit_date) values ('1', '2020-10-20');

insert into UserVisits (user_id, visit_date) values ('1', '2020-12-3');

insert into UserVisits (user_id, visit_date) values ('2', '2020-10-5');

insert into UserVisits (user_id, visit_date) values ('2', '2020-12-9');

insert into UserVisits (user_id, visit_date) values ('3', '2020-11-11');
```

```testcase:001-sample:sample:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-11-28');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-10-20');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-12-3');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('2', '2020-10-5');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('2', '2020-12-9');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('3', '2020-11-11');
```

```testcase:002-sample:sample:mysql
insert into UserVisits (user_id, visit_date) values ('1', '2020-11-28');

insert into UserVisits (user_id, visit_date) values ('1', '2020-11-28');

insert into UserVisits (user_id, visit_date) values ('1', '2020-10-20');

insert into UserVisits (user_id, visit_date) values ('1', '2020-10-20');

insert into UserVisits (user_id, visit_date) values ('1', '2020-12-3');

insert into UserVisits (user_id, visit_date) values ('1', '2020-12-3');

insert into UserVisits (user_id, visit_date) values ('2', '2020-10-5');

insert into UserVisits (user_id, visit_date) values ('2', '2020-10-5');

insert into UserVisits (user_id, visit_date) values ('2', '2020-12-9');

insert into UserVisits (user_id, visit_date) values ('2', '2020-12-9');

insert into UserVisits (user_id, visit_date) values ('3', '2020-11-11');

insert into UserVisits (user_id, visit_date) values ('3', '2020-11-11');
```

```testcase:002-sample:sample:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-11-28');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-11-28');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-10-20');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-10-20');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-12-3');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-12-3');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('2', '2020-10-5');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('2', '2020-10-5');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('2', '2020-12-9');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('2', '2020-12-9');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('3', '2020-11-11');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('3', '2020-11-11');
```

```testcase:003-sample:sample:mysql
insert into UserVisits (user_id, visit_date) values ('1', '2020-11-28');
```

```testcase:003-sample:sample:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES ('1', '2020-11-28');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-31');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-31');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-01-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-01-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-10-10');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-10-10');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-11-10');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-10-10');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-10-10');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-11-10');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-05-01');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-07-01');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-06-01');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-09-01');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-05-01');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-07-01');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-06-01');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-09-01');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-01');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-01');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-08-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-01');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-01');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-08-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (10, '2020-12-28');

INSERT INTO UserVisits (user_id, visit_date) VALUES (10, '2020-12-29');

INSERT INTO UserVisits (user_id, visit_date) VALUES (10, '2020-12-30');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (10, '2020-12-28');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (10, '2020-12-29');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (10, '2020-12-30');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-01-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-03-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-02-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-08-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-10-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-02-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-05-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-02-19');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-01-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-03-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-02-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-08-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-10-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-02-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-05-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-02-19');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-08-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-11-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-02-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-05-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-08-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-07-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-02-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-10-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-12-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-09-19');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-08-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-11-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-02-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-05-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-08-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-07-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-02-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-10-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-12-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-09-19');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-04-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-11-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-12-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-09-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-04-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-06-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-05-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-12-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-06-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-03-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-09-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-02-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-01-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-08-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-06-26');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-04-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-11-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-12-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-09-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-04-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-06-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-05-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-12-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-06-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-03-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-09-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-02-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-01-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-08-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-06-26');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-01-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-11-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-01-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-08-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-09-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-09-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-01-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-09-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-08-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-05-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-08-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-02-05');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-01-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-11-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-01-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-08-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-09-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-09-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-01-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-09-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-08-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-05-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-08-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-02-05');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-09-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-07-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-12-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-09-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-10-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-04-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-12-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-11-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-06-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-05-19');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-09-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-07-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-12-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-09-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-10-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-04-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-12-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-11-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-06-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-05-19');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-11-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-09-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-03-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-10-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-05-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-05-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-07-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-02-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-12-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-12-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-02-05');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-11-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-09-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-03-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-10-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-05-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-05-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-07-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-02-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-12-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-12-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-02-05');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-04-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-11-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-08-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-06-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-05-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-01-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-08-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-07-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-03-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-11-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-09-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-05-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-04-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-07-26');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-04-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-11-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-08-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-06-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-05-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-01-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-08-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-07-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-03-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-11-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-09-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-05-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-04-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-07-26');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-11-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-01-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-05-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-01-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-02-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-02-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-10-05');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-11-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-01-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-05-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-01-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-02-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-02-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-10-05');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-11-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-09-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-12-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-03-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-08-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-08-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-04-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-10-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-10-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-04-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-26');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-11-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-09-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-12-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-03-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-08-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-08-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-04-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-10-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-10-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-04-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-26');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-02-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-01-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-07-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-10-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-04-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-03-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-10-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-10-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-10-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-08-19');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-02-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-01-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-07-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-10-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-04-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-03-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-10-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-10-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-10-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-08-19');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-02-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-04-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-04-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-04-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-07-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-06-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-05-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-08-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-06-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-05-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-11-12');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-02-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-04-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-04-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-04-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-07-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-06-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-05-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-08-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-06-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-05-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-11-12');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-06-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-07-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-05-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-06-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-11-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-07-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-10-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-09-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-05-05');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-06-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-07-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-05-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-06-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-11-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-07-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-10-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-09-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-05-05');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-08-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-07-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-04-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-01-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-10-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-04-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-12-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-07-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-09-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-03-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-06-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-02-05');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-06-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-06-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-03-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-04-05');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-08-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-07-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-04-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-01-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-10-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-04-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-12-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-07-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-09-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-03-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-06-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-02-05');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-06-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-06-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-03-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-04-05');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-09-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-06-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (4, '2020-10-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-05-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-05-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-12-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (2, '2020-07-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-04-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-07-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (3, '2020-02-12');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-12-19');

INSERT INTO UserVisits (user_id, visit_date) VALUES (1, '2020-03-26');

INSERT INTO UserVisits (user_id, visit_date) VALUES (5, '2020-10-26');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-09-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-06-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (4, '2020-10-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-05-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-05-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-12-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (2, '2020-07-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-04-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-07-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (3, '2020-02-12');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-12-19');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (1, '2020-03-26');

INSERT INTO [UserVisits] ([user_id], [visit_date]) VALUES (5, '2020-10-26');
```
