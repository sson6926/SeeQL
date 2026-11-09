---
title: "Các bài viết bị báo cáo II"
slug: "cac-bai-viet-bi-bao-cao-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "SUBQUERY", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Actions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| post_id | int |
| action_date | date |
| action | enum |
| extra | varchar |

Bảng này có thể chứa các dòng trùng lặp.  
Cột `action` là kiểu ENUM gồm các giá trị: `('view', 'like', 'reaction', 'comment', 'report', 'share')`.  
Cột `extra` chứa thông tin bổ sung về hành động, chẳng hạn như lý do báo cáo vi phạm.

Bảng: `Removals`

| Column Name | Type |
| :--- | :--- |
| post_id | int |
| remove_date | date |

`post_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này cho biết bài viết tương ứng đã bị quản trị viên gỡ bỏ (xóa) vào ngày `remove_date`.

Viết truy vấn SQL để tính **tỷ lệ phần trăm trung bình hàng ngày** của các bài viết đã bị xóa sau khi bị báo cáo là `spam`, làm tròn đến **2 chữ số thập phân** (`average_daily_percent`).

Tỷ lệ phần trăm trong ngày được tính bằng số bài viết bị báo cáo là `spam` trong ngày đó và sau này bị xóa chia cho tổng số bài viết duy nhất bị báo cáo là `spam` trong ngày đó (nhân với 100). Sau đó tính trung bình cộng tỷ lệ phần trăm của các ngày có ít nhất một bài viết bị báo cáo là `spam`.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Actions`:

| user_id | post_id | action_date | action | extra |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 2019-07-01 | view | null |
| 1 | 1 | 2019-07-01 | like | null |
| 1 | 1 | 2019-07-01 | share | null |
| 2 | 2 | 2019-07-04 | view | null |
| 2 | 2 | 2019-07-04 | report | spam |
| 3 | 4 | 2019-07-04 | view | null |
| 3 | 4 | 2019-07-04 | report | spam |
| 4 | 3 | 2019-07-02 | view | null |
| 4 | 3 | 2019-07-02 | report | spam |
| 5 | 2 | 2019-07-03 | view | null |
| 5 | 2 | 2019-07-03 | report | racism |
| 5 | 5 | 2019-07-03 | view | null |
| 5 | 5 | 2019-07-03 | report | racism |

Bảng `Removals`:

| post_id | remove_date |
| :--- | :--- |
| 2 | 2019-07-20 |
| 3 | 2019-07-18 |

#### Kết quả đầu ra (Output):

| average_daily_percent |
| :--- |
| 75.00 |

#### Giải thích:

- Vào ngày `2019-07-04`, có 2 bài viết duy nhất bị báo cáo là spam (bài viết 2 và 4). Trong đó chỉ có bài viết 2 bị xóa, do đó tỷ lệ là `1 / 2 = 50.0%`.
- Vào ngày `2019-07-02`, có 1 bài viết bị báo cáo là spam (bài viết 3) và bài viết này đã bị xóa, do đó tỷ lệ là `1 / 1 = 100.0%`.
- Các ngày khác không có bài viết nào bị báo cáo là spam nên không xét vào trung bình.
- Tỷ lệ phần trăm trung bình hàng ngày là `(50.0 + 100.0) / 2 = 75.00%`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH DailySpamStats AS (
    SELECT
        a.action_date,
        COUNT(DISTINCT r.post_id) * 100.0 / COUNT(DISTINCT a.post_id) AS daily_percent
    FROM Actions a
    LEFT JOIN Removals r ON a.post_id = r.post_id
    WHERE a.action = 'report' AND a.extra = 'spam'
    GROUP BY a.action_date
)
SELECT ROUND(AVG(daily_percent), 2) AS average_daily_percent
FROM DailySpamStats;
```

```sql:solution:mssql
WITH DailySpamStats AS (
    SELECT
        a.[action_date],
        COUNT(DISTINCT r.[post_id]) * 100.0 / COUNT(DISTINCT a.[post_id]) AS daily_percent
    FROM [Actions] a
    LEFT JOIN [Removals] r ON a.[post_id] = r.[post_id]
    WHERE a.[action] = 'report' AND a.[extra] = 'spam'
    GROUP BY a.[action_date]
)
SELECT ROUND(AVG(daily_percent), 2) AS [average_daily_percent]
FROM DailySpamStats;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Actions (
    user_id INT,
    post_id INT,
    action_date DATE,
    action ENUM('view', 'like', 'reaction', 'comment', 'report', 'share'),
    extra VARCHAR(10)
);

CREATE TABLE IF NOT EXISTS Removals (
    post_id INT,
    remove_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Actions')
CREATE TABLE [Actions] (
    [user_id] INT,
    [post_id] INT,
    [action_date] DATE,
    [action] VARCHAR(20),
    [extra] VARCHAR(10)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Removals')
CREATE TABLE [Removals] (
    [post_id] INT,
    [remove_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'like', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'share', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '2', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '2', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-03', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-03', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-03', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-03', 'report', 'racism');
insert into Removals (post_id, remove_date) values ('2', '2019-07-20');
insert into Removals (post_id, remove_date) values ('3', '2019-07-18');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-03', 'report', 'racism');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-20');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-18');
```

```testcase:002-sample:sample:mysql
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'like', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'like', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'share', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'share', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '2', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '2', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '2', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '2', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-03', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-03', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-03', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-03', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-03', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-03', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-03', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-03', 'report', 'racism');
insert into Removals (post_id, remove_date) values ('2', '2019-07-20');
insert into Removals (post_id, remove_date) values ('2', '2019-07-20');
insert into Removals (post_id, remove_date) values ('3', '2019-07-18');
insert into Removals (post_id, remove_date) values ('3', '2019-07-18');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-03', 'report', 'racism');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-20');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-20');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-18');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-18');
```

```testcase:003-hidden:hidden:mysql
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 10, '2019-07-02', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (10, '2019-07-03');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 10, '2019-07-02', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (10, '2019-07-03');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 1, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 3, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 5, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 6, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 7, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 9, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 10, '2019-07-02', 'view', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (8, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (10, '2019-07-15');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 1, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 3, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 6, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 7, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 9, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 10, '2019-07-02', 'view', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (8, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (10, '2019-07-15');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 1, '2019-07-03', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 3, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-04', 'report', 'racism');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 1, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-04', 'report', 'racism');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 1, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 2, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 3, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 4, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 6, '2019-07-03', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 7, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 8, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 9, '2019-07-03', 'view', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (7, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (8, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (9, '2019-07-15');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 1, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 2, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 4, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 6, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 7, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 8, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 9, '2019-07-03', 'view', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (7, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (8, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (9, '2019-07-15');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 1, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 2, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 3, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 4, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 5, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 6, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 8, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 9, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 10, '2019-07-01', 'like', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 2, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 3, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 4, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 5, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 6, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 8, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 9, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 10, '2019-07-01', 'like', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 1, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 3, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 4, '2019-07-03', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 1, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 3, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-03', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 3, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 5, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 6, '2019-07-03', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 7, '2019-07-02', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (7, '2019-07-15');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 5, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 6, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 7, '2019-07-02', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (7, '2019-07-15');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 1, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 3, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 4, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 5, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 6, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 8, '2019-07-01', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 9, '2019-07-04', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (7, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (8, '2019-07-15');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 1, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 3, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 6, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 8, '2019-07-01', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 9, '2019-07-04', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (7, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (8, '2019-07-15');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 3, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 4, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 5, '2019-07-03', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 5, '2019-07-03', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 1, '2019-07-01', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 2, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 3, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 4, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 5, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 6, '2019-07-04', 'like', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 1, '2019-07-01', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 2, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 3, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 5, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 6, '2019-07-04', 'like', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 2, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 3, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 4, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 5, '2019-07-04', 'report', 'racism');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 2, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 4, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 5, '2019-07-04', 'report', 'racism');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 1, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 3, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 5, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 6, '2019-07-03', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 7, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 9, '2019-07-04', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (9, '2019-07-15');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 6, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 7, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 9, '2019-07-04', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (9, '2019-07-15');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 3, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 4, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 5, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 6, '2019-07-03', 'view', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 3, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 5, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 6, '2019-07-03', 'view', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 1, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 3, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 5, '2019-07-04', 'like', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 3, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 5, '2019-07-04', 'like', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 2, '2019-07-01', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 3, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-03', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 2, '2019-07-01', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-03', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 1, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 2, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 3, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-04', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 5, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 6, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 7, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 9, '2019-07-04', 'view', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (7, '2019-07-15');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 1, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 2, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 3, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 5, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 6, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 7, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 9, '2019-07-04', 'view', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (7, '2019-07-15');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 3, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-04', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 3, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 3, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 4, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 6, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 7, '2019-07-01', 'report', 'racism');
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 3, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 4, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 6, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 7, '2019-07-01', 'report', 'racism');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 1, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 2, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 3, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 4, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 5, '2019-07-03', 'view', NULL);
INSERT INTO Removals (post_id, remove_date) VALUES (1, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 2, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 3, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (1, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 3, '2019-07-04', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 4, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 5, '2019-07-01', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 6, '2019-07-04', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 7, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 8, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 9, '2019-07-01', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (2, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (3, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (9, '2019-07-15');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 3, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 5, '2019-07-01', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 6, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 7, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 8, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 9, '2019-07-01', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (2, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (3, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (9, '2019-07-15');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-03', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 3, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 4, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 6, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 7, '2019-07-01', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 8, '2019-07-02', 'report', 'spam');
INSERT INTO Removals (post_id, remove_date) VALUES (4, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (5, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (6, '2019-07-15');
INSERT INTO Removals (post_id, remove_date) VALUES (7, '2019-07-15');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-03', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 4, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 6, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 7, '2019-07-01', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 8, '2019-07-02', 'report', 'spam');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (4, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (5, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (6, '2019-07-15');
INSERT INTO [Removals] ([post_id], [remove_date]) VALUES (7, '2019-07-15');
```