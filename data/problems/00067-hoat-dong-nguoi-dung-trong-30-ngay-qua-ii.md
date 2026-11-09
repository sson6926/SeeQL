---
title: "Hoạt động người dùng trong 30 ngày qua II"
slug: "hoat-dong-nguoi-dung-trong-30-ngay-qua-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "DATE TIME"]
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
Bảng này ghi nhận hoạt động người dùng trên một trang web. Mỗi phiên hoạt động (`session_id`) chỉ thuộc về đúng một người dùng.

Viết truy vấn SQL để tìm **số phiên hoạt động trung bình trên mỗi người dùng** (`average_sessions_per_user`) trong khoảng thời gian `30` ngày kết thúc vào ngày `2019-07-27` (tức là từ ngày `2019-06-28` đến ngày `2019-07-27`, bao gồm cả hai ngày này).

Làm tròn kết quả đến **2 chữ số thập phân**. Các phiên hoạt động cần đếm là các phiên có ít nhất một hành động trong khoảng thời gian trên. Nếu không có người dùng nào hoạt động trong khoảng thời gian này, trả về `0.00`.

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
| 3 | 5 | 2019-07-21 | open_session |
| 3 | 5 | 2019-07-21 | scroll_down |
| 3 | 5 | 2019-07-21 | end_session |
| 4 | 3 | 2019-06-25 | open_session |
| 4 | 3 | 2019-06-25 | end_session |

#### Kết quả đầu ra (Output):

| average_sessions_per_user |
| :--- |
| 1.33 |

#### Giải thích:

- Người dùng 1 và 2 mỗi người có 1 phiên hoạt động trong 30 ngày qua.
- Người dùng 3 có 2 phiên hoạt động (phiên 2 và phiên 5).
- Người dùng 4 có phiên hoạt động vào ngày `2019-06-25`, nằm ngoài khoảng 30 ngày qua nên không được tính.
- Tổng số phiên của các người dùng hợp lệ là `1 + 1 + 2 = 4`, tổng số người dùng hợp lệ là `3`.
- Số phiên trung bình là `4 / 3 = 1.33`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    IFNULL(ROUND(COUNT(DISTINCT session_id) / COUNT(DISTINCT user_id), 2), 0.00) AS average_sessions_per_user
FROM Activity
WHERE activity_date >= '2019-06-28' AND activity_date <= '2019-07-27';
```

```sql:solution:mssql
SELECT
    ISNULL(ROUND(COUNT(DISTINCT [session_id]) * 1.0 / NULLIF(COUNT(DISTINCT [user_id]), 0), 2), 0.00) AS [average_sessions_per_user]
FROM [Activity]
WHERE [activity_date] >= '2019-06-28' AND [activity_date] <= '2019-07-27';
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
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'scroll_down');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'end_session');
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
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'end_session');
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
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'open_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'scroll_down');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'scroll_down');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'end_session');
insert into Activity (user_id, session_id, activity_date, activity_type) values ('3', '5', '2019-07-21', 'end_session');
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
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 5, '2019-07-21', 'end_session');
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
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 1, '2019-05-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 2, '2019-08-01', 'open_session');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 1, '2019-05-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 2, '2019-08-01', 'open_session');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 179, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 131, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 172, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 161, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 184, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 196, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 105, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 174, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 149, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 116, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 129, '2019-06-28', 'end_session');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 179, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 131, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 172, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 161, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 184, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 196, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 105, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 174, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 149, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 116, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 129, '2019-06-28', 'end_session');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 141, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 190, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 170, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 191, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 200, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 165, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 184, '2019-07-01', 'end_session');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 141, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 190, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 170, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 191, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 200, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 165, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 184, '2019-07-01', 'end_session');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 105, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 140, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 192, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 102, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 119, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 155, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 167, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 155, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 121, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 153, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 102, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 199, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 136, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 150, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 120, '2019-07-01', 'send_message');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 105, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 140, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 192, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 102, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 119, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 155, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 167, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 155, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 121, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 153, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 102, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 199, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 136, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 150, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 120, '2019-07-01', 'send_message');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 111, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 107, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 141, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 123, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 161, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 149, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 120, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 112, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 193, '2019-07-30', 'open_session');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 111, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 107, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 141, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 123, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 161, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 149, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 120, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 112, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 193, '2019-07-30', 'open_session');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 190, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 171, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 120, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 150, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 111, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 143, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 196, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 151, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 172, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 193, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 119, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 132, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 197, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 134, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 171, '2019-07-27', 'open_session');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 190, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 171, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 120, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 150, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 111, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 143, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 196, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 151, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 172, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 193, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 119, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 132, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 197, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 134, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 171, '2019-07-27', 'open_session');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 199, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 142, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 183, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 163, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 136, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 117, '2019-07-27', 'scroll_down');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 199, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 142, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 183, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 163, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 136, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 117, '2019-07-27', 'scroll_down');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 152, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 192, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 114, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 195, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 198, '2019-06-28', 'end_session');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 152, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 192, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 114, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 195, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 198, '2019-06-28', 'end_session');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 145, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 197, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 191, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 192, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 174, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 200, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 178, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 185, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 109, '2019-06-28', 'scroll_down');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 145, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 197, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 191, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 192, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 174, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 200, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 178, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 185, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 109, '2019-06-28', 'scroll_down');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 178, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 195, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 113, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 131, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 179, '2019-07-15', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 146, '2019-07-30', 'open_session');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 178, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 195, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 113, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 131, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 179, '2019-07-15', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 146, '2019-07-30', 'open_session');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 117, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 146, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 110, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 130, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 166, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 154, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 180, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 184, '2019-06-28', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 119, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 103, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 198, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 127, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 171, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 172, '2019-07-30', 'scroll_down');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 117, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 146, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 110, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 130, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 166, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 154, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 180, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 184, '2019-06-28', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 119, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 103, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 198, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 127, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 171, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 172, '2019-07-30', 'scroll_down');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 134, '2019-07-15', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 125, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 129, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 155, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 171, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 168, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 118, '2019-07-15', 'open_session');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 134, '2019-07-15', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 125, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 129, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 155, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 171, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 168, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 118, '2019-07-15', 'open_session');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 114, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 186, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 167, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 101, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 135, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 197, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 174, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 159, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 131, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 121, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 122, '2019-07-25', 'send_message');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 114, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 186, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 167, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 101, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 135, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 197, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 174, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 159, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 131, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 121, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 122, '2019-07-25', 'send_message');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 157, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 109, '2019-07-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 149, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 108, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 157, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 198, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 200, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 172, '2019-07-30', 'send_message');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 157, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 109, '2019-07-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 149, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 108, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 157, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 198, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 200, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 172, '2019-07-30', 'send_message');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 152, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 155, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 195, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 131, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 111, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 165, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 123, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 163, '2019-07-15', 'scroll_down');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 152, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 155, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 195, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 131, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 111, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 165, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 123, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 163, '2019-07-15', 'scroll_down');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 176, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 185, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 132, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 184, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 143, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 194, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 145, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 160, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 163, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 153, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 197, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 153, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 195, '2019-07-15', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 129, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 104, '2019-07-25', 'scroll_down');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 176, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 185, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 132, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 184, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 143, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 194, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 145, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 160, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 163, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 153, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 197, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 153, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 195, '2019-07-15', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 129, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 104, '2019-07-25', 'scroll_down');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 140, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 152, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 193, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 136, '2019-07-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 118, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 106, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 150, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 164, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 107, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 136, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 194, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 138, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 108, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 139, '2019-07-15', 'send_message');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 140, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 152, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 193, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 136, '2019-07-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 118, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 106, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 150, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 164, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 107, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 136, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 194, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 138, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 108, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 139, '2019-07-15', 'send_message');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 154, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 150, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 150, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 140, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 199, '2019-07-15', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 171, '2019-07-15', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 198, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 175, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 169, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 180, '2019-07-27', 'send_message');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 154, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 150, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 150, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 140, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 199, '2019-07-15', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 171, '2019-07-15', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 198, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 175, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 169, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 180, '2019-07-27', 'send_message');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 141, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 199, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 106, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 142, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 156, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 111, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 194, '2019-07-30', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 147, '2019-07-01', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 198, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 114, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 104, '2019-07-25', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 174, '2019-06-28', 'end_session');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 141, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 199, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 106, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 142, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 156, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 111, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 194, '2019-07-30', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 147, '2019-07-01', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 198, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 114, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 104, '2019-07-25', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 174, '2019-06-28', 'end_session');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 138, '2019-07-25', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 119, '2019-07-25', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 137, '2019-06-28', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 107, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 107, '2019-06-28', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 110, '2019-07-27', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 129, '2019-07-27', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 132, '2019-07-15', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 156, '2019-07-30', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 145, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 187, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (5, 168, '2019-07-01', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 179, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 109, '2019-07-01', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (6, 125, '2019-06-28', 'send_message');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 138, '2019-07-25', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 119, '2019-07-25', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 137, '2019-06-28', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 107, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 107, '2019-06-28', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 110, '2019-07-27', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 129, '2019-07-27', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 132, '2019-07-15', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 156, '2019-07-30', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 145, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 187, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (5, 168, '2019-07-01', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 179, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 109, '2019-07-01', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (6, 125, '2019-06-28', 'send_message');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 195, '2019-06-28', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 139, '2019-07-30', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (1, 139, '2019-07-30', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 182, '2019-07-25', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (2, 128, '2019-07-27', 'scroll_down');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (3, 152, '2019-07-01', 'open_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 156, '2019-07-27', 'send_message');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 134, '2019-07-15', 'end_session');
INSERT INTO Activity (user_id, session_id, activity_date, activity_type) VALUES (4, 145, '2019-07-01', 'open_session');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 195, '2019-06-28', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 139, '2019-07-30', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (1, 139, '2019-07-30', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 182, '2019-07-25', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (2, 128, '2019-07-27', 'scroll_down');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (3, 152, '2019-07-01', 'open_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 156, '2019-07-27', 'send_message');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 134, '2019-07-15', 'end_session');
INSERT INTO [Activity] ([user_id], [session_id], [activity_date], [activity_type]) VALUES (4, 145, '2019-07-01', 'open_session');
```