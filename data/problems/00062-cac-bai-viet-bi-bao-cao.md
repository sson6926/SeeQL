---
title: "Các bài viết bị báo cáo"
slug: "cac-bai-viet-bi-bao-cao"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "FILTERING"]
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
Cột `action` là kiểu ENUM bao gồm các giá trị: `('view', 'like', 'reaction', 'comment', 'report', 'share')`.  
Cột `extra` chứa thông tin tùy chọn về hành động, chẳng hạn như lý do báo cáo vi phạm hoặc loại cảm xúc.

Giả sử hôm nay là ngày `2019-07-05`. Viết truy vấn SQL để báo cáo số lượng bài viết riêng biệt (`post_id`) bị báo cáo vào ngày hôm qua (`2019-07-04`) theo từng lý do báo cáo (`report_reason`).

Chỉ hiển thị các lý do báo cáo có số lượng bài viết bị báo cáo lớn hơn 0.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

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
| 2 | 4 | 2019-07-04 | view | null |
| 2 | 4 | 2019-07-04 | report | spam |
| 3 | 4 | 2019-07-04 | view | null |
| 3 | 4 | 2019-07-04 | report | spam |
| 4 | 3 | 2019-07-02 | view | null |
| 4 | 3 | 2019-07-02 | report | spam |
| 5 | 2 | 2019-07-04 | view | null |
| 5 | 2 | 2019-07-04 | report | racism |
| 5 | 5 | 2019-07-04 | view | null |
| 5 | 5 | 2019-07-04 | report | racism |

#### Kết quả đầu ra (Output):

| report_reason | report_count |
| :--- | :--- |
| spam | 1 |
| racism | 2 |

#### Giải thích:

- Vào ngày `2019-07-04`, bài viết 4 bị báo cáo là `spam` bởi cả người dùng 2 và người dùng 3 (tính là 1 bài viết duy nhất bị báo cáo).
- Bài viết 2 và bài viết 5 đều bị báo cáo là `racism` vào ngày `2019-07-04` (tổng cộng có 2 bài viết duy nhất).
- Bài viết 3 bị báo cáo vào ngày `2019-07-02` nên không được tính vào ngày `2019-07-04`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    extra AS report_reason,
    COUNT(DISTINCT post_id) AS report_count
FROM Actions
WHERE action_date = '2019-07-04'
  AND action = 'report'
GROUP BY extra;
```

```sql:solution:mssql
SELECT
    [extra] AS report_reason,
    COUNT(DISTINCT [post_id]) AS report_count
FROM [Actions]
WHERE [action_date] = '2019-07-04'
  AND [action] = 'report'
GROUP BY [extra];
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
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'like', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'share', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-04', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-04', 'report', 'racism');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'report', 'racism');
```

```testcase:002-sample:sample:mysql
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'like', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'like', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'share', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('1', '1', '2019-07-01', 'share', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('2', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('3', '4', '2019-07-04', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('4', '3', '2019-07-02', 'report', 'spam');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-04', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '2', '2019-07-04', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-04', 'view', NULL);
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-04', 'report', 'racism');
insert into Actions (user_id, post_id, action_date, action, extra) values ('5', '5', '2019-07-04', 'report', 'racism');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-04', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'report', 'racism');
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
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 100, '2019-07-04', 'report', 'spam');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 100, '2019-07-04', 'report', 'spam');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 7, '2019-07-01', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 7, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 5, '2019-07-03', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 8, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 3, '2019-07-05', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-05', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 5, '2019-07-02', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 4, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-05', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 2, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 2, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 7, '2019-07-02', 'report', 'violence');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-05', 'report', 'racism');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 7, '2019-07-01', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 7, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 5, '2019-07-03', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 8, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 3, '2019-07-05', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-05', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-02', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 4, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-05', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 2, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 7, '2019-07-02', 'report', 'violence');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-05', 'report', 'racism');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-03', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 6, '2019-07-02', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 8, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 2, '2019-07-01', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 8, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 3, '2019-07-01', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 3, '2019-07-02', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 5, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 2, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-03', 'report', 'racism');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-03', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 6, '2019-07-02', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 8, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 2, '2019-07-01', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 8, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 3, '2019-07-01', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 3, '2019-07-02', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 2, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-03', 'report', 'racism');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 5, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 2, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 5, '2019-07-05', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 6, '2019-07-05', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 8, '2019-07-01', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 5, '2019-07-05', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-03', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-01', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 7, '2019-07-01', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-02', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 1, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 5, '2019-07-02', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 8, '2019-07-05', 'like', NULL);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 5, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 2, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 5, '2019-07-05', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 6, '2019-07-05', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 8, '2019-07-01', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 5, '2019-07-05', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-03', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 7, '2019-07-01', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-02', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 1, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 5, '2019-07-02', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 8, '2019-07-05', 'like', NULL);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 7, '2019-07-05', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 6, '2019-07-02', 'report', 'violence');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-05', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 4, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 8, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 7, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 7, '2019-07-02', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 7, '2019-07-04', 'comment', NULL);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 7, '2019-07-05', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 6, '2019-07-02', 'report', 'violence');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-05', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 4, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 8, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 7, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 7, '2019-07-02', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 7, '2019-07-04', 'comment', NULL);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 3, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 3, '2019-07-04', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 5, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-04', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 3, '2019-07-01', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 8, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 6, '2019-07-04', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 1, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 3, '2019-07-02', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 6, '2019-07-01', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 6, '2019-07-04', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 1, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 6, '2019-07-02', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 8, '2019-07-01', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 3, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 4, '2019-07-02', 'view', NULL);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 3, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 3, '2019-07-04', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 5, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 3, '2019-07-01', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 8, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 6, '2019-07-04', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 1, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 3, '2019-07-02', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 6, '2019-07-01', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 6, '2019-07-04', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 1, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 6, '2019-07-02', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 8, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 3, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 4, '2019-07-02', 'view', NULL);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-04', 'report', 'violence');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 6, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 4, '2019-07-05', 'share', NULL);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-04', 'report', 'violence');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 6, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 4, '2019-07-05', 'share', NULL);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-02', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 6, '2019-07-05', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 7, '2019-07-05', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 3, '2019-07-02', 'report', 'misleading');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-02', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 6, '2019-07-05', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 7, '2019-07-05', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 3, '2019-07-02', 'report', 'misleading');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 8, '2019-07-02', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 7, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 4, '2019-07-03', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 4, '2019-07-01', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 8, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 2, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 5, '2019-07-01', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-03', 'view', NULL);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 8, '2019-07-02', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 7, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-03', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 4, '2019-07-01', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 8, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 2, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 5, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-03', 'view', NULL);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 5, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 2, '2019-07-03', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-05', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 1, '2019-07-01', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 6, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 6, '2019-07-05', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 7, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 8, '2019-07-01', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 6, '2019-07-04', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 8, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 1, '2019-07-04', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 6, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 2, '2019-07-01', 'view', NULL);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 2, '2019-07-03', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-05', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 1, '2019-07-01', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 6, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 6, '2019-07-05', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 7, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 8, '2019-07-01', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 6, '2019-07-04', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 8, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 1, '2019-07-04', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 6, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 2, '2019-07-01', 'view', NULL);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 4, '2019-07-03', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 2, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 8, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 1, '2019-07-01', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 8, '2019-07-05', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 7, '2019-07-01', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 5, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 7, '2019-07-05', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 4, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-02', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 8, '2019-07-02', 'share', NULL);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 4, '2019-07-03', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 2, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 8, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 1, '2019-07-01', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 8, '2019-07-05', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 7, '2019-07-01', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 5, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 7, '2019-07-05', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 4, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-02', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 8, '2019-07-02', 'share', NULL);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 4, '2019-07-05', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 4, '2019-07-01', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 5, '2019-07-04', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 5, '2019-07-01', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 4, '2019-07-05', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 6, '2019-07-05', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 6, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 8, '2019-07-02', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-02', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-03', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 3, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 5, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 6, '2019-07-03', 'report', 'violence');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 7, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 1, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 6, '2019-07-01', 'share', NULL);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 4, '2019-07-05', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 4, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 5, '2019-07-04', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-01', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-05', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 6, '2019-07-05', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 6, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 8, '2019-07-02', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-02', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-03', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 3, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 5, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 6, '2019-07-03', 'report', 'violence');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 7, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 1, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 6, '2019-07-01', 'share', NULL);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 3, '2019-07-05', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 8, '2019-07-04', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 2, '2019-07-01', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 4, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 5, '2019-07-04', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-05', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 1, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 6, '2019-07-05', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-04', 'comment', NULL);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 3, '2019-07-05', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 8, '2019-07-04', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 2, '2019-07-01', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 4, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 5, '2019-07-04', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-05', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 1, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 6, '2019-07-05', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-04', 'comment', NULL);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 7, '2019-07-05', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 2, '2019-07-01', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 3, '2019-07-05', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 8, '2019-07-02', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 6, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 3, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 5, '2019-07-03', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 1, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 3, '2019-07-02', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 4, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 5, '2019-07-05', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-03', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 1, '2019-07-01', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 5, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-01', 'report', 'harassment');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 7, '2019-07-03', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 7, '2019-07-04', 'comment', NULL);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 7, '2019-07-05', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 2, '2019-07-01', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 3, '2019-07-05', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 8, '2019-07-02', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 6, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 3, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 5, '2019-07-03', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 1, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 3, '2019-07-02', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 4, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 5, '2019-07-05', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-03', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 1, '2019-07-01', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 5, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-01', 'report', 'harassment');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 7, '2019-07-03', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 7, '2019-07-04', 'comment', NULL);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 4, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 8, '2019-07-02', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-01', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 5, '2019-07-02', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 6, '2019-07-01', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-05', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 8, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 7, '2019-07-01', 'comment', NULL);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 4, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 8, '2019-07-02', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 5, '2019-07-02', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 6, '2019-07-01', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-05', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 8, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 7, '2019-07-01', 'comment', NULL);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 4, '2019-07-05', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 2, '2019-07-01', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 2, '2019-07-03', 'reaction', 'sad');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-03', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 8, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 3, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 3, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 1, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 7, '2019-07-03', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 4, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 7, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 7, '2019-07-01', 'comment', NULL);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 4, '2019-07-05', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 2, '2019-07-01', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 2, '2019-07-03', 'reaction', 'sad');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-03', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 8, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 3, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 3, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 1, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 7, '2019-07-03', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 4, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 7, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 7, '2019-07-01', 'comment', NULL);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 8, '2019-07-04', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 1, '2019-07-05', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 5, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 4, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 7, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 2, '2019-07-05', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 2, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 3, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 5, '2019-07-01', 'report', 'misleading');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 8, '2019-07-04', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 1, '2019-07-05', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 5, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 4, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 7, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 2, '2019-07-05', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 2, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-01', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 3, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 5, '2019-07-01', 'report', 'misleading');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 6, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 8, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 1, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 3, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 1, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 3, '2019-07-02', 'report', 'misleading');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 3, '2019-07-05', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 1, '2019-07-02', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 2, '2019-07-04', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 7, '2019-07-01', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 1, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 4, '2019-07-03', 'report', 'spam');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 6, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 8, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 1, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 3, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 1, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 3, '2019-07-02', 'report', 'misleading');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 3, '2019-07-05', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 1, '2019-07-02', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 2, '2019-07-04', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 7, '2019-07-01', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 1, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 4, '2019-07-03', 'report', 'spam');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 8, '2019-07-04', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 7, '2019-07-03', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 7, '2019-07-04', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-02', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (2, 1, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 3, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 3, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 6, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 7, '2019-07-01', 'view', NULL);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 8, '2019-07-04', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 7, '2019-07-03', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 7, '2019-07-04', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-02', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (2, 1, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 3, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 3, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 6, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 7, '2019-07-01', 'view', NULL);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 3, '2019-07-05', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 8, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 6, '2019-07-01', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 2, '2019-07-04', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 6, '2019-07-05', 'report', 'racism');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 1, '2019-07-03', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 2, '2019-07-04', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 4, '2019-07-02', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (10, 1, '2019-07-02', 'view', NULL);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 3, '2019-07-05', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 8, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 6, '2019-07-01', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 2, '2019-07-04', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 6, '2019-07-05', 'report', 'racism');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 1, '2019-07-03', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 2, '2019-07-04', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 4, '2019-07-02', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (10, 1, '2019-07-02', 'view', NULL);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 7, '2019-07-04', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 2, '2019-07-05', 'like', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 8, '2019-07-02', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (9, 6, '2019-07-02', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 4, '2019-07-01', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (4, 1, '2019-07-02', 'share', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (1, 3, '2019-07-02', 'comment', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (6, 4, '2019-07-03', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (7, 7, '2019-07-05', 'report', 'spam');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 6, '2019-07-03', 'reaction', 'laugh');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (8, 5, '2019-07-03', 'view', NULL);
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (5, 4, '2019-07-05', 'reaction', 'heart');
INSERT INTO Actions (user_id, post_id, action_date, action, extra) VALUES (3, 5, '2019-07-04', 'view', NULL);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 7, '2019-07-04', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 2, '2019-07-05', 'like', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 8, '2019-07-02', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (9, 6, '2019-07-02', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 4, '2019-07-01', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (4, 1, '2019-07-02', 'share', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (1, 3, '2019-07-02', 'comment', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (6, 4, '2019-07-03', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (7, 7, '2019-07-05', 'report', 'spam');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 6, '2019-07-03', 'reaction', 'laugh');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (8, 5, '2019-07-03', 'view', NULL);
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (5, 4, '2019-07-05', 'reaction', 'heart');
INSERT INTO [Actions] ([user_id], [post_id], [action_date], [action], [extra]) VALUES (3, 5, '2019-07-04', 'view', NULL);
```