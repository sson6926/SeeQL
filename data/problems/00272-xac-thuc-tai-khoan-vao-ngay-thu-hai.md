---
title: "Xác thực tài khoản vào ngày thứ hai"
slug: "xac-thuc-tai-khoan-vao-ngay-thu-hai"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `emails`

| Column Name | Type |
| :--- | :--- |
| email_id | int |
| user_id | int |
| signup_date | datetime |

`email_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã định danh email `email_id`, mã người dùng `user_id` và thời điểm đăng ký tài khoản `signup_date`.

Bảng: `texts`

| Column Name | Type |
| :--- | :--- |
| text_id | int |
| email_id | int |
| signup_action | enum |
| action_date | datetime |

`text_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
`email_id` là khóa ngoại tham chiếu đến bảng `emails`.  
Cột `signup_action` là kiểu ENUM gồm các giá trị: `'Verified'` (đã xác thực) và `'Not Verified'` (chưa xác thực).  
`action_date` là thời điểm thực hiện thao tác tương ứng.

Viết một giải pháp SQL để tìm mã người dùng `user_id` của những người đã xác thực tài khoản email của họ **vào ngày thứ hai sau ngày đăng ký** (tức là khoảng cách giữa `action_date` và `signup_date` đúng bằng `1` ngày).

Trả về bảng kết quả gồm cột `user_id`, sắp xếp theo `user_id` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `emails`:

| email_id | user_id | signup_date |
| :--- | :--- | :--- |
| 125 | 7771 | 2022-06-14 09:30:00 |
| 236 | 6950 | 2022-06-16 15:30:00 |
| 433 | 1052 | 2022-07-09 10:15:00 |

Bảng `texts`:

| text_id | email_id | signup_action | action_date |
| :--- | :--- | :--- | :--- |
| 1 | 125 | Verified | 2022-06-15 08:30:00 |
| 2 | 236 | Not Verified | 2022-06-17 10:00:00 |
| 3 | 433 | Verified | 2022-07-11 12:00:00 |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 7771 |

#### Giải thích:

- Người dùng 7771: Đăng ký ngày 14/06/2022 và xác thực (`Verified`) vào ngày 15/06/2022 (cách đúng 1 ngày) -> Thỏa mãn điều kiện.
- Người dùng 6950: Thực hiện thao tác vào ngày 17/06/2022 (cách 1 ngày sau 16/06) nhưng hành động là `Not Verified` -> Không thỏa mãn.
- Người dùng 1052: Đăng ký ngày 09/07/2022 và xác thực ngày 11/07/2022 (cách 2 ngày) -> Không thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT e.user_id
FROM emails e
JOIN texts t
    ON e.email_id = t.email_id
    AND DATEDIFF(t.action_date, e.signup_date) = 1
    AND t.signup_action = 'Verified'
ORDER BY e.user_id ASC;
```

```sql:solution:mssql
SELECT e.[user_id]
FROM [emails] e
JOIN [texts] t
    ON e.[email_id] = t.[email_id]
    AND DATEDIFF(day, e.[signup_date], t.[action_date]) = 1
    AND t.[signup_action] = 'Verified'
ORDER BY e.[user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS emails (
    email_id INT,
    user_id INT,
    signup_date DATETIME
);

CREATE TABLE IF NOT EXISTS texts (
    text_id INT,
    email_id INT,
    signup_action ENUM('Verified', 'Not Verified'),
    action_date DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'emails')
CREATE TABLE [emails] (
    [email_id] INT,
    [user_id] INT,
    [signup_date] DATETIME
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'texts')
CREATE TABLE [texts] (
    [text_id] INT,
    [email_id] INT,
    [signup_action] VARCHAR(20),
    [action_date] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (125, 7771, '2022-06-14 09:30:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (236, 6950, '2022-06-16 15:30:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (433, 1052, '2022-07-09 10:15:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 125, 'Verified', '2022-06-15 08:30:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 236, 'Not Verified', '2022-06-17 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (3, 433, 'Verified', '2022-07-11 12:00:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (125, 7771, '2022-06-14 09:30:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (236, 6950, '2022-06-16 15:30:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (433, 1052, '2022-07-09 10:15:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 125, 'Verified', '2022-06-15 08:30:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 236, 'Not Verified', '2022-06-17 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (3, 433, 'Verified', '2022-07-11 12:00:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 100, '2023-01-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-01-02 15:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 100, '2023-01-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-01-02 15:00:00');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1, '2023-01-01 10:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1, '2023-01-01 10:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Not Verified', '2023-01-02 10:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Not Verified', '2023-01-02 10:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-01-01 18:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-01-01 18:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-01-03 10:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1, '2023-01-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-01-03 10:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1, '2023-01-31 23:59:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-02-01 00:01:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1, '2023-01-31 23:59:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-02-01 00:01:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1, '2023-12-31 20:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2024-01-01 08:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1, '2023-12-31 20:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2024-01-01 08:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 10, '2023-05-10 08:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (2, 20, '2023-05-10 08:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-05-11 09:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 2, 'Verified', '2023-05-11 09:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 10, '2023-05-10 08:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (2, 20, '2023-05-10 08:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-05-11 09:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 2, 'Verified', '2023-05-11 09:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 30, '2023-05-10 08:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Not Verified', '2023-05-11 08:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 1, 'Verified', '2023-05-11 12:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 30, '2023-05-10 08:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Not Verified', '2023-05-11 08:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 1, 'Verified', '2023-05-11 12:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 101, '2023-06-01 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (2, 102, '2023-06-01 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (3, 103, '2023-06-01 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (4, 104, '2023-06-01 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (5, 105, '2023-06-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-06-02 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 2, 'Not Verified', '2023-06-02 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (3, 3, 'Verified', '2023-06-02 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (4, 4, 'Not Verified', '2023-06-02 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (5, 5, 'Verified', '2023-06-02 10:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 101, '2023-06-01 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (2, 102, '2023-06-01 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (3, 103, '2023-06-01 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (4, 104, '2023-06-01 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (5, 105, '2023-06-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-06-02 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 2, 'Not Verified', '2023-06-02 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (3, 3, 'Verified', '2023-06-02 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (4, 4, 'Not Verified', '2023-06-02 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (5, 5, 'Verified', '2023-06-02 10:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 50, '2023-02-28 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-03-01 10:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 50, '2023-02-28 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-03-01 10:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 51, '2024-02-28 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2024-02-29 10:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 51, '2024-02-28 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2024-02-29 10:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 501, '2023-08-01 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (2, 502, '2023-08-02 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (3, 503, '2023-08-03 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (4, 504, '2023-08-04 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (5, 505, '2023-08-05 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (6, 506, '2023-08-06 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (7, 507, '2023-08-07 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (8, 508, '2023-08-08 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (9, 509, '2023-08-09 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-08-02 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 2, 'Verified', '2023-08-03 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (3, 3, 'Verified', '2023-08-04 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (4, 4, 'Verified', '2023-08-05 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (5, 5, 'Verified', '2023-08-06 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (6, 6, 'Verified', '2023-08-07 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (7, 7, 'Verified', '2023-08-08 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (8, 8, 'Verified', '2023-08-09 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (9, 9, 'Verified', '2023-08-10 10:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 501, '2023-08-01 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (2, 502, '2023-08-02 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (3, 503, '2023-08-03 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (4, 504, '2023-08-04 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (5, 505, '2023-08-05 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (6, 506, '2023-08-06 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (7, 507, '2023-08-07 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (8, 508, '2023-08-08 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (9, 509, '2023-08-09 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-08-02 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 2, 'Verified', '2023-08-03 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (3, 3, 'Verified', '2023-08-04 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (4, 4, 'Verified', '2023-08-05 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (5, 5, 'Verified', '2023-08-06 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (6, 6, 'Verified', '2023-08-07 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (7, 7, 'Verified', '2023-08-08 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (8, 8, 'Verified', '2023-08-09 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (9, 9, 'Verified', '2023-08-10 10:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 60, '2023-09-01 12:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-08-31 12:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 60, '2023-09-01 12:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-08-31 12:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 70, '2023-10-01 01:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-10-02 23:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 70, '2023-10-01 01:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-10-02 23:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 80, '2023-10-01 23:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-10-02 01:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 80, '2023-10-01 23:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-10-02 01:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 90, '2023-11-01 12:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (2, 91, '2023-11-01 12:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-11-05 12:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 2, 'Verified', '2023-11-02 12:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 90, '2023-11-01 12:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (2, 91, '2023-11-01 12:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-11-05 12:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 2, 'Verified', '2023-11-02 12:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 1001, '2023-04-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-04-02 10:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 1001, '2023-04-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-04-02 10:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 2001, '2023-04-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Not Verified', '2023-04-02 10:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 2001, '2023-04-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Not Verified', '2023-04-02 10:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 3001, '2023-04-01 10:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (2, 3002, '2023-04-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-04-02 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 2, 'Verified', '2023-04-03 10:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 3001, '2023-04-01 10:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (2, 3002, '2023-04-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-04-02 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 2, 'Verified', '2023-04-03 10:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 4001, '2023-04-01 10:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 999, 'Verified', '2023-04-02 10:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 4001, '2023-04-01 10:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 999, 'Verified', '2023-04-02 10:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (1, 5001, '2023-07-01 08:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (2, 5002, '2023-07-02 08:00:00');
INSERT INTO emails (email_id, user_id, signup_date) VALUES (3, 5003, '2023-07-03 08:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (1, 1, 'Verified', '2023-07-02 08:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (2, 2, 'Verified', '2023-07-03 08:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (3, 3, 'Verified', '2023-07-04 08:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (1, 5001, '2023-07-01 08:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (2, 5002, '2023-07-02 08:00:00');
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (3, 5003, '2023-07-03 08:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (1, 1, 'Verified', '2023-07-02 08:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (2, 2, 'Verified', '2023-07-03 08:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (3, 3, 'Verified', '2023-07-04 08:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO emails (email_id, user_id, signup_date) VALUES (99, 9999, '2023-12-15 12:00:00');
INSERT INTO texts (text_id, email_id, signup_action, action_date) VALUES (99, 99, 'Verified', '2023-12-16 12:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [emails] ([email_id], [user_id], [signup_date]) VALUES (99, 9999, '2023-12-15 12:00:00');
INSERT INTO [texts] ([text_id], [email_id], [signup_action], [action_date]) VALUES (99, 99, 'Verified', '2023-12-16 12:00:00');
```
