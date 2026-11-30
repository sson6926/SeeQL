---
title: "Hoạt động người dùng trong 30 ngày qua I"
slug: "hoat-dong-nguoi-dung-trong-30-ngay-qua-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Activity`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| session_id | int |
| activity_date | date |
| activity_type | enum |

Bảng này có thể chứa các dòng trùng lặp.  
Cột `activity_type` là kiểu ENUM gồm các giá trị: `('open_session', 'end_session', 'scroll_down', 'send_message')`.  
Bảng này ghi nhận nhật ký hoạt động của người dùng trên một trang mạng xã hội. Mỗi phiên hoạt động (`session_id`) chỉ thuộc về đúng một người dùng.

Viết truy vấn SQL để tìm số lượng người dùng hoạt động hàng ngày (`active_users`) trong khoảng thời gian `30` ngày kết thúc vào ngày `2019-07-27` (tức là từ ngày `2019-06-28` đến ngày `2019-07-27`, bao gồm cả hai ngày này). Một người dùng được coi là hoạt động trong một ngày nếu họ thực hiện ít nhất một hành động trong ngày đó.

Không cần hiển thị những ngày có `0` người dùng hoạt động.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Activity`:

| user_id | session_id | activity_date | activity_type |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2019-07-20 | open_session |
| 1 | 1 | 2019-07-20 | scroll_down |
| 1 | 1 | 2019-07-20 | end_session |
| 2 | 4 | 2019-07-20 | open_session |
| 2 | 4 | 2019-07-21 | send_message |
| 2 | 4 | 2019-07-21 | end_session |
| 3 | 2 | 2019-07-21 | open_session |
| 3 | 2 | 2019-07-21 | send_message |
| 3 | 2 | 2019-07-21 | end_session |
| 4 | 3 | 2019-06-25 | open_session |
| 4 | 3 | 2019-06-25 | end_session |

#### Kết quả đầu ra (Output):

| day | active_users |
| :--- | :--- |
| 2019-07-20 | 2 |
| 2019-07-21 | 2 |

#### Giải thích:

- Vào ngày `2019-07-20`: Người dùng 1 và người dùng 2 đều có hoạt động (2 người dùng).
- Vào ngày `2019-07-21`: Người dùng 2 và người dùng 3 đều có hoạt động (2 người dùng).
- Vào ngày `2019-06-25`: Người dùng 4 có hoạt động nhưng ngày này nằm ngoài khoảng 30 ngày kết thúc vào `2019-07-27` (khoảng xét là từ `2019-06-28` đến `2019-07-27`).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    activity_date AS day,
    COUNT(DISTINCT user_id) AS active_users
FROM Activity
WHERE activity_date >= '2019-06-28' AND activity_date <= '2019-07-27'
GROUP BY activity_date;
```

```sql:solution:mssql
SELECT
    [activity_date] AS [day],
    COUNT(DISTINCT [user_id]) AS [active_users]
FROM [Activity]
WHERE [activity_date] >= '2019-06-28' AND [activity_date] <= '2019-07-27'
GROUP BY [activity_date];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Activity (
    user_id INT,
    session_id INT,
    activity_date DATE,
    activity_type ENUM('open_session', 'end_session', 'scroll_down', 'send_message')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Activity')
CREATE TABLE [Activity] (
    [user_id] INT,
    [session_id] INT,
    [activity_date] DATE,
    [activity_type] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'scroll_down');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-20', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-21', 'send_message');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'send_message');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('4', '3', '2019-06-25', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('4', '3', '2019-06-25', 'end_session');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-21', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-25', 'end_session');
```

```testcase:002-sample:sample:mysql
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'scroll_down');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'scroll_down');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-20', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-20', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-21', 'send_message');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-21', 'send_message');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('2', '4', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'send_message');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'send_message');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '2', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('4', '3', '2019-06-25', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('4', '3', '2019-06-25', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('4', '3', '2019-06-25', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('4', '3', '2019-06-25', 'end_session');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-21', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-21', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-25', 'end_session');
```

```testcase:003-hidden:hidden:mysql
insert into Activity (user_id, session_id, activity_date, activity_type) values ('1', '1', '2019-07-20', 'open_session');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'open_session');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 1, '2019-06-20', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-07-28', 'open_session');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-06-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-07-28', 'open_session');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 8, '2019-07-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 6, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 3, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 6, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 7, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 6, '2019-06-25', 'open_session');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 8, '2019-07-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 6, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 3, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 6, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 7, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 6, '2019-06-25', 'open_session');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 4, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 9, '2019-07-10', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 7, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 1, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 6, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 6, '2019-07-20', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 6, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 10, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 8, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 6, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 8, '2019-06-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 8, '2019-06-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 8, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 5, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 6, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 1, '2019-06-27', 'open_session');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 4, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 9, '2019-07-10', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 7, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 1, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 6, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 6, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 6, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 10, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 8, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 6, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 8, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 8, '2019-06-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 8, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 5, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 6, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 1, '2019-06-27', 'open_session');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 4, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 4, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 8, '2019-07-20', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 9, '2019-06-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 9, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 9, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 7, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 1, '2019-07-20', 'scroll_down');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 4, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 4, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 8, '2019-07-20', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 9, '2019-06-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 9, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 9, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 7, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 1, '2019-07-20', 'scroll_down');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 2, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 6, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 1, '2019-06-27', 'send_message');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 2, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 6, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 1, '2019-06-27', 'send_message');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 5, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 5, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 10, '2019-06-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 9, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 8, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 7, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 2, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 1, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 8, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 10, '2019-06-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 6, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 2, '2019-07-10', 'end_session');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 5, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 5, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 10, '2019-06-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 9, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 8, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 7, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 1, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 8, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 10, '2019-06-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 6, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 2, '2019-07-10', 'end_session');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 4, '2019-07-26', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 6, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 9, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 8, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-06-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 9, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-07-10', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-07-10', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 7, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 8, '2019-06-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 8, '2019-07-01', 'open_session');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 4, '2019-07-26', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 6, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 9, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 8, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-06-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 9, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-07-10', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-07-10', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 7, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 8, '2019-06-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 8, '2019-07-01', 'open_session');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 1, '2019-07-20', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 10, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 5, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 9, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 7, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 6, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 9, '2019-06-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 8, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 4, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 3, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-07-27', 'scroll_down');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 10, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 9, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 7, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 6, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 9, '2019-06-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 8, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 4, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 3, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-07-27', 'scroll_down');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 8, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 9, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 9, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 7, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 3, '2019-06-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 7, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 2, '2019-06-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 3, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 6, '2019-06-28', 'open_session');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 8, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 9, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 9, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 7, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 3, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 7, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 2, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 3, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 6, '2019-06-28', 'open_session');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 10, '2019-07-10', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 7, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 2, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-07-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 4, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 2, '2019-06-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 8, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 2, '2019-07-10', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 3, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 2, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 5, '2019-07-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 3, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 4, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-10', 'scroll_down');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 10, '2019-07-10', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 7, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 2, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-07-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 4, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 2, '2019-06-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 8, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 2, '2019-07-10', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 3, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 2, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 5, '2019-07-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 3, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 4, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-10', 'scroll_down');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 2, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 7, '2019-07-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 2, '2019-07-20', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 6, '2019-07-10', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 3, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 5, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 8, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 9, '2019-07-20', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 2, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 3, '2019-07-20', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 7, '2019-07-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-06-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 1, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 3, '2019-06-25', 'open_session');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 2, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 7, '2019-07-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 2, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 6, '2019-07-10', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 3, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 8, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 9, '2019-07-20', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 2, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 3, '2019-07-20', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 7, '2019-07-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-06-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 1, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 3, '2019-06-25', 'open_session');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 1, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 10, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 5, '2019-07-26', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 10, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 5, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 10, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 4, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 2, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 6, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-06-25', 'end_session');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 1, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 10, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-26', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 10, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 10, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 2, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 6, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-06-25', 'end_session');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 1, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 3, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 5, '2019-07-26', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 3, '2019-07-28', 'open_session');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 1, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 3, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 5, '2019-07-26', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 3, '2019-07-28', 'open_session');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 6, '2019-07-01', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 10, '2019-06-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 2, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 5, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 9, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 9, '2019-06-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 3, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 1, '2019-06-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 9, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-07-27', 'scroll_down');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 6, '2019-07-01', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 10, '2019-06-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 2, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 9, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 9, '2019-06-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 3, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 1, '2019-06-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 9, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-07-27', 'scroll_down');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 3, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 7, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 9, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 1, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 5, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 8, '2019-07-01', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 4, '2019-07-20', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 9, '2019-06-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 1, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 2, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 4, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 3, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 7, '2019-07-20', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 7, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 3, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 6, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 3, '2019-07-27', 'scroll_down');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 3, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 7, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 9, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 1, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 5, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 8, '2019-07-01', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 4, '2019-07-20', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 9, '2019-06-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 1, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 2, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 4, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 3, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 7, '2019-07-20', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 7, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 3, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 6, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 3, '2019-07-27', 'scroll_down');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 5, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 6, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 3, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 3, '2019-07-20', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 9, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 10, '2019-07-26', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 2, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 2, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 3, '2019-07-27', 'end_session');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 5, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 6, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 3, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 3, '2019-07-20', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 9, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 10, '2019-07-26', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 2, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 2, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 3, '2019-07-27', 'end_session');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 3, '2019-07-26', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 5, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 7, '2019-07-01', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 4, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 4, '2019-07-10', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 8, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 8, '2019-07-10', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 5, '2019-07-10', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 10, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 5, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 2, '2019-06-25', 'end_session');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 3, '2019-07-26', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 5, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 7, '2019-07-01', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 4, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 4, '2019-07-10', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 8, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 8, '2019-07-10', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 5, '2019-07-10', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 10, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 5, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-06-25', 'end_session');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 9, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 6, '2019-07-26', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 7, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 10, '2019-07-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 8, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 5, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 2, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 1, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 7, '2019-07-20', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 3, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 10, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 9, '2019-07-26', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 2, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 4, '2019-06-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 1, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-07-26', 'send_message');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 9, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 6, '2019-07-26', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 7, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 10, '2019-07-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 8, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 5, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 2, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 1, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 7, '2019-07-20', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 3, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 10, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 9, '2019-07-26', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 4, '2019-06-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 1, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-07-26', 'send_message');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 8, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 5, '2019-07-26', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 8, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 3, '2019-07-26', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-07-20', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 8, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 4, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 9, '2019-06-27', 'send_message');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 8, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 5, '2019-07-26', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 8, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 3, '2019-07-26', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-07-20', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 8, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 4, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 9, '2019-06-27', 'send_message');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 1, '2019-06-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 8, '2019-06-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 2, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 1, '2019-06-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 5, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 6, '2019-06-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 1, '2019-07-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 7, '2019-07-20', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 4, '2019-07-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 3, '2019-07-10', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 7, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 3, '2019-06-28', 'scroll_down');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 1, '2019-06-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 8, '2019-06-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 2, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 1, '2019-06-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 5, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 6, '2019-06-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 1, '2019-07-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 7, '2019-07-20', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 4, '2019-07-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 3, '2019-07-10', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 7, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 3, '2019-06-28', 'scroll_down');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 1, '2019-07-20', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 1, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-07-10', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 5, '2019-07-10', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 6, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 5, '2019-07-26', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 9, '2019-07-26', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 9, '2019-07-26', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 1, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 7, '2019-07-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 9, '2019-06-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 7, '2019-06-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 4, '2019-06-25', 'scroll_down');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 1, '2019-07-20', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-07-10', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 5, '2019-07-10', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 6, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 5, '2019-07-26', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 9, '2019-07-26', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 9, '2019-07-26', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 7, '2019-07-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 9, '2019-06-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 7, '2019-06-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 4, '2019-06-25', 'scroll_down');
```