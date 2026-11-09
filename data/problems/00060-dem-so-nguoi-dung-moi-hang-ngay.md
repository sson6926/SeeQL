---
title: "Đếm số người dùng mới hàng ngày"
slug: "dem-so-nguoi-dung-moi-hang-ngay"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Traffic`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| activity | varchar |
| activity_date | date |

Bảng này có thể chứa các dòng trùng lặp.  
Cột `activity` nhận một trong các giá trị: `'login'`, `'logout'`, `'jobs'`, `'groups'`, `'homepage'`.  
Mỗi dòng trong bảng ghi nhận rằng người dùng (`user_id`) đã thực hiện một hoạt động (`activity`) vào ngày `activity_date`.

Ngày đăng nhập đầu tiên của người dùng được định nghĩa là **ngày sớm nhất** mà người dùng đó thực hiện hành động `'login'`.

Viết giải pháp SQL để đếm số lượng người dùng có ngày đăng nhập đầu tiên nằm trong khoảng **90 ngày** tính đến ngày `2019-06-30` (tức là khoảng cách giữa `login_date` và ngày `2019-06-30` nằm trong khoảng từ 0 đến 90 ngày).

Bảng kết quả trả về gồm:
- `login_date`: Ngày đăng nhập đầu tiên.
- `user_count`: Số lượng người dùng có ngày đăng nhập đầu tiên là ngày đó.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Traffic`:

| user_id | activity | activity_date |
| :--- | :--- | :--- |
| 1 | login | 2019-05-01 |
| 1 | homepage | 2019-05-01 |
| 1 | logout | 2019-05-01 |
| 2 | login | 2019-06-21 |
| 2 | logout | 2019-06-21 |
| 3 | login | 2019-01-01 |
| 3 | jobs | 2019-01-01 |
| 3 | logout | 2019-01-01 |
| 4 | login | 2019-06-21 |
| 4 | groups | 2019-06-21 |
| 4 | logout | 2019-06-21 |
| 5 | login | 2019-03-01 |
| 5 | logout | 2019-03-01 |
| 5 | login | 2019-06-21 |
| 5 | logout | 2019-06-21 |

#### Kết quả đầu ra (Output):

| login_date | user_count |
| :--- | :--- |
| 2019-05-01 | 1 |
| 2019-06-21 | 2 |

#### Giải thích:

- Người dùng 1 có lần đầu đăng nhập vào ngày `2019-05-01` (cách ngày 2019-06-30 là 60 ngày <= 90 ngày) -> được tính.
- Người dùng 2 có lần đầu đăng nhập vào ngày `2019-06-21` (cách 9 ngày <= 90 ngày) -> được tính.
- Người dùng 3 có lần đầu đăng nhập vào ngày `2019-01-01` (cách 180 ngày > 90 ngày) -> bị loại.
- Người dùng 4 có lần đầu đăng nhập vào ngày `2019-06-21` (cách 9 ngày <= 90 ngày) -> được tính.
- Người dùng 5 có lần đầu đăng nhập vào ngày `2019-03-01` (cách 121 ngày > 90 ngày) -> bị loại (mặc dù có đăng nhập lại vào tháng 6 nhưng lần đầu tiên là tháng 3).
- Tổng kết: Ngày `2019-05-01` có 1 người dùng mới; ngày `2019-06-21` có 2 người dùng mới.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH FirstLogin AS (
    SELECT user_id, MIN(activity_date) AS login_date
    FROM Traffic
    WHERE activity = 'login'
    GROUP BY user_id
)
SELECT login_date, COUNT(user_id) AS user_count
FROM FirstLogin
WHERE DATEDIFF('2019-06-30', login_date) BETWEEN 0 AND 90
GROUP BY login_date;
```

```sql:solution:mssql
WITH FirstLogin AS (
    SELECT [user_id], MIN([activity_date]) AS login_date
    FROM [Traffic]
    WHERE [activity] = 'login'
    GROUP BY [user_id]
)
SELECT login_date, COUNT([user_id]) AS user_count
FROM FirstLogin
WHERE DATEDIFF(day, login_date, '2019-06-30') BETWEEN 0 AND 90
GROUP BY login_date;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Traffic (
    user_id INT,
    activity VARCHAR(50),
    activity_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Traffic')
CREATE TABLE [Traffic] (
    [user_id] INT,
    [activity] VARCHAR(50),
    [activity_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-05-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-05-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-05-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'login', '2019-01-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-01-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-01-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-03-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-03-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-06-21');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-05-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-05-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-05-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'login', '2019-01-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-01-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-01-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-03-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-03-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-06-21');
```

```testcase:002-sample:sample:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (10, 'login', '2019-06-01');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (10, 'login', '2019-06-01');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-04-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-04-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-03-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'groups', '2019-04-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-06-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-04-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-04-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-02-10');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-05-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-01-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-03-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-02-10');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'logout', '2019-05-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-02-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-06-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'logout', '2019-05-21');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-03-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'groups', '2019-04-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-06-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-04-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-04-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-02-10');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-05-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-01-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-03-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-02-10');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'logout', '2019-05-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-02-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-06-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'logout', '2019-05-21');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-04-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-01-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-02-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-05-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-05-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-06-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-05-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-04-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-02-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-04-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-04-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-06-25');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-02-12');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-02-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-01-16');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-04-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-01-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-02-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-05-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-05-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-06-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-05-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-04-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-02-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-04-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-04-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-06-25');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-02-12');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-02-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-01-16');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'jobs', '2019-06-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'jobs', '2019-01-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-03-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-03-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-04-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-03-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-01-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-01-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'login', '2019-06-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-05-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'logout', '2019-05-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'homepage', '2019-04-18');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'jobs', '2019-06-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'jobs', '2019-01-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-03-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-03-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-04-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-03-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-01-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-01-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'login', '2019-06-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-05-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'logout', '2019-05-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'homepage', '2019-04-18');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-05-12');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-04-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'groups', '2019-02-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-04-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'groups', '2019-02-23');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-05-12');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-04-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'groups', '2019-02-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-04-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'groups', '2019-02-23');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-01-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-05-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-04-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-05-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-02-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-02-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'groups', '2019-03-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'login', '2019-05-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-05-24');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-05-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'groups', '2019-04-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'logout', '2019-01-25');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-01-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-04-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-05-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-05-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-05-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-05-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-02-26');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-01-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-05-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-04-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-05-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-02-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-02-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'groups', '2019-03-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'login', '2019-05-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-05-24');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-05-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'groups', '2019-04-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'logout', '2019-01-25');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-01-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-04-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-05-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-05-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-05-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-05-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-02-26');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-01-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-03-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-04-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-02-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-01-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-04-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-05-25');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-02-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-02-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-01-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-01-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-01-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-05-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-06-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-05-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-01-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-03-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-02-19');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-01-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-03-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-04-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-02-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-01-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-04-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-05-25');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-02-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-02-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-01-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-01-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-01-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-05-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-06-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-05-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-01-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-03-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-02-19');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'homepage', '2019-05-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'login', '2019-06-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-04-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-02-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-05-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-01-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-03-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'homepage', '2019-05-03');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'homepage', '2019-05-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'login', '2019-06-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-04-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-02-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-05-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-01-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-03-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'homepage', '2019-05-03');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-05-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'groups', '2019-06-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'jobs', '2019-01-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-05-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'jobs', '2019-01-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'logout', '2019-06-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-05-24');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-03-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'homepage', '2019-06-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-06-25');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'login', '2019-05-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'homepage', '2019-02-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-02-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-05-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-03-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'homepage', '2019-02-16');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-05-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'groups', '2019-06-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'jobs', '2019-01-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-05-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'jobs', '2019-01-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'logout', '2019-06-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-05-24');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-03-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'homepage', '2019-06-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-06-25');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'login', '2019-05-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'homepage', '2019-02-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-02-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-05-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-03-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'homepage', '2019-02-16');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-03-24');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'login', '2019-04-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'homepage', '2019-03-10');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-03-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-06-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-06-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (9, 'logout', '2019-06-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-02-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-02-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-03-13');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-03-24');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'login', '2019-04-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'homepage', '2019-03-10');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-03-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-06-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-06-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (9, 'logout', '2019-06-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-02-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-02-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-03-13');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-02-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-03-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-03-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'jobs', '2019-03-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-06-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-05-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-05-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-02-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-05-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-05-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-01-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-02-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'login', '2019-03-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'login', '2019-03-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-04-17');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-02-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-03-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-03-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'jobs', '2019-03-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-06-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-05-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-05-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-02-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-05-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-05-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-01-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-02-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'login', '2019-03-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'login', '2019-03-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-04-17');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-06-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-03-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-02-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-05-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-01-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-03-12');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-04-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-02-13');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-01-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-02-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-05-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-02-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-06-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-02-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-06-10');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-02-13');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-06-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-03-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-02-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-05-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-01-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-03-12');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-04-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-02-13');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-01-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-02-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-05-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-02-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-06-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-02-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-06-10');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-02-13');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-03-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-02-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-03-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-03-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-06-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-01-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-06-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-02-18');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-03-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-02-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-03-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-03-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-06-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-01-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-06-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-02-18');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'groups', '2019-03-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-04-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-05-13');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-04-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-06-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-01-10');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-06-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-03-01');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'jobs', '2019-04-01');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'groups', '2019-03-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-04-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-05-13');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-04-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-06-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-01-10');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-06-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-03-01');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'jobs', '2019-04-01');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-01-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'homepage', '2019-03-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-05-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-05-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'jobs', '2019-04-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'homepage', '2019-05-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'jobs', '2019-03-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (10, 'login', '2019-03-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-04-24');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-04-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'jobs', '2019-06-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'login', '2019-03-10');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'login', '2019-02-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-05-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-05-09');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-01-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'homepage', '2019-03-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-05-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-05-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'jobs', '2019-04-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'homepage', '2019-05-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'jobs', '2019-03-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (10, 'login', '2019-03-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-04-24');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-04-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'jobs', '2019-06-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'login', '2019-03-10');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'login', '2019-02-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-05-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-05-09');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'logout', '2019-04-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-05-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-04-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-05-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-02-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-04-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-04-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-05-23');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'logout', '2019-04-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-05-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-04-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-05-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-02-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-04-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-04-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-05-23');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-02-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-05-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'login', '2019-04-13');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-01-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-04-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'jobs', '2019-02-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-02-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-04-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-02-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-02-25');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-04-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-01-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-05-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-01-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-03-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'jobs', '2019-04-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-04-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-04-15');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-02-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-05-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'login', '2019-04-13');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-01-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-04-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'jobs', '2019-02-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-02-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-04-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-02-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-02-25');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-04-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-01-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-05-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-01-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-03-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'jobs', '2019-04-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-04-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-04-15');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-05-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'login', '2019-02-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-02-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-02-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'logout', '2019-01-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-06-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'groups', '2019-04-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-05-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (8, 'login', '2019-06-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'login', '2019-02-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-06-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-04-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-05-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'homepage', '2019-03-19');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-01-15');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'groups', '2019-04-04');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'groups', '2019-06-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'login', '2019-01-18');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-05-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'login', '2019-02-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-02-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-02-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'logout', '2019-01-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-06-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'groups', '2019-04-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-05-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (8, 'login', '2019-06-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'login', '2019-02-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-06-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-04-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-05-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'homepage', '2019-03-19');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-01-15');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'groups', '2019-04-04');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'groups', '2019-06-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'login', '2019-01-18');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-02-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-06-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-06-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-04-26');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'login', '2019-04-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (7, 'groups', '2019-02-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-01-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-03-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'homepage', '2019-02-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-03-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-05-13');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-02-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-06-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-06-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-04-26');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'login', '2019-04-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (7, 'groups', '2019-02-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-01-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-03-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'homepage', '2019-02-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-03-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-05-13');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-04-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-01-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'logout', '2019-05-03');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-05-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'login', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-04-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-05-20');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-05-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-02-25');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'homepage', '2019-04-05');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-04-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-01-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'logout', '2019-05-03');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-05-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'login', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-04-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-05-20');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-05-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-02-25');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'homepage', '2019-04-05');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'jobs', '2019-01-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-05-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-05-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'jobs', '2019-06-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-03-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-03-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-06-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (6, 'homepage', '2019-02-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-03-08');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'groups', '2019-03-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-02-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'jobs', '2019-03-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'groups', '2019-03-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'logout', '2019-02-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-03-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-05-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'logout', '2019-03-09');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'jobs', '2019-04-13');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'logout', '2019-04-11');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-06-13');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'jobs', '2019-01-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-05-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-05-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'jobs', '2019-06-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-03-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-03-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-06-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (6, 'homepage', '2019-02-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-03-08');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'groups', '2019-03-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-02-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'jobs', '2019-03-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'groups', '2019-03-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'logout', '2019-02-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-03-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-05-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'logout', '2019-03-09');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'jobs', '2019-04-13');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'logout', '2019-04-11');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-06-13');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'homepage', '2019-05-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'login', '2019-03-18');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-05-12');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-05-28');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-06-02');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-06-23');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'jobs', '2019-02-14');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'groups', '2019-06-21');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'jobs', '2019-05-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'login', '2019-04-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (1, 'homepage', '2019-01-17');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (2, 'homepage', '2019-02-22');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'homepage', '2019-04-16');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (4, 'logout', '2019-05-05');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-04-06');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'login', '2019-03-07');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (5, 'jobs', '2019-05-27');
INSERT INTO Traffic (user_id, activity, activity_date) VALUES (3, 'groups', '2019-02-19');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'homepage', '2019-05-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'login', '2019-03-18');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-05-12');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-05-28');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-06-02');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-06-23');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'jobs', '2019-02-14');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'groups', '2019-06-21');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'jobs', '2019-05-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'login', '2019-04-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (1, 'homepage', '2019-01-17');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (2, 'homepage', '2019-02-22');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'homepage', '2019-04-16');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (4, 'logout', '2019-05-05');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-04-06');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'login', '2019-03-07');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (5, 'jobs', '2019-05-27');
INSERT INTO [Traffic] ([user_id], [activity], [activity_date]) VALUES (3, 'groups', '2019-02-19');
```
