---
title: "Người dùng tích cực yêu cầu gửi tin nhắn xác nhận"
slug: "nguoi-dung-tich-cuc-yeu-cau-gui-tin-nhan-xac-nhan"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Signups`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| time_stamp | datetime |

`user_id` là cột có giá trị duy nhất (unique) của bảng này.  
Mỗi dòng lưu thông tin về thời điểm đăng ký tài khoản của người dùng `user_id`.

Bảng: `Confirmations`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| time_stamp | datetime |
| action | ENUM('confirmed','timeout') |

`(user_id, time_stamp)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này.  
`action` là một giá trị ENUM bao gồm `'confirmed'` hoặc `'timeout'`.  
Mỗi dòng lưu thông tin về thời điểm người dùng gửi yêu cầu tin nhắn xác nhận và trạng thái kết quả.

Viết giải pháp SQL để tìm `user_id` của những người dùng đã gửi **hai tin nhắn xác nhận cách nhau trong vòng 24 giờ** (tức là độ chênh lệch thời gian giữa hai yêu cầu nhỏ hơn hoặc bằng 24 giờ hay 86400 giây và lớn hơn 0 giây).

Trả về bảng kết quả gồm: `user_id` (không trùng lặp) theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Signups`:

| user_id | time_stamp |
| :--- | :--- |
| 3 | 2020-03-21 10:16:13 |
| 7 | 2020-01-04 13:57:59 |
| 2 | 2020-07-29 23:09:44 |
| 6 | 2020-12-09 10:39:37 |

Bảng `Confirmations`:

| user_id | time_stamp | action |
| :--- | :--- | :--- |
| 3 | 2021-01-06 03:30:46 | timeout |
| 3 | 2021-01-06 05:10:46 | timeout |
| 7 | 2021-06-12 11:57:29 | confirmed |
| 7 | 2021-06-13 12:58:28 | confirmed |
| 2 | 2021-01-22 00:00:00 | confirmed |
| 2 | 2021-01-23 00:00:00 | confirmed |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 2 |
| 3 |

#### Giải thích:

- Người dùng 3 gửi yêu cầu lúc `2021-01-06 03:30:46` và `2021-01-06 05:10:46`. Khoảng cách là 1 giờ 40 phút (nhỏ hơn 24 giờ) -> Thỏa mãn.
- Người dùng 7 gửi yêu cầu lúc `2021-06-12 11:57:29` và `2021-06-13 12:58:28`. Khoảng cách là 25 giờ 59 giây (lớn hơn 24 giờ) -> Không thỏa mãn.
- Người dùng 2 gửi yêu cầu lúc `2021-01-22 00:00:00` và `2021-01-23 00:00:00`. Khoảng cách đúng bằng 24 giờ (86400 giây) -> Thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT c1.user_id
FROM Confirmations c1
INNER JOIN Confirmations c2
    ON c1.user_id = c2.user_id
    AND c1.time_stamp < c2.time_stamp
    AND TIMESTAMPDIFF(SECOND, c1.time_stamp, c2.time_stamp) <= 86400;
```

```sql:solution:mssql
SELECT DISTINCT c1.[user_id]
FROM [Confirmations] c1
INNER JOIN [Confirmations] c2
    ON c1.[user_id] = c2.[user_id]
    AND c1.[time_stamp] < c2.[time_stamp]
    AND DATEDIFF(SECOND, c1.[time_stamp], c2.[time_stamp]) <= 86400;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Signups (
    user_id INT,
    time_stamp DATETIME
);

CREATE TABLE IF NOT EXISTS Confirmations (
    user_id INT,
    time_stamp DATETIME,
    action ENUM('confirmed', 'timeout')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Signups')
CREATE TABLE [Signups] (
    [user_id] INT,
    [time_stamp] DATETIME
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Confirmations')
CREATE TABLE [Confirmations] (
    [user_id] INT,
    [time_stamp] DATETIME,
    [action] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-21 10:16:13');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-01-04 13:57:59');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-07-29 23:09:44');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-12-09 10:39:37');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-06 03:30:46', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-06 05:10:46', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-06-12 11:57:29', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-06-13 12:58:28', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-22 00:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-23 00:00:00', 'confirmed');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-21 10:16:13');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-01-04 13:57:59');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-07-29 23:09:44');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-12-09 10:39:37');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-06 03:30:46', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-06 05:10:46', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-06-12 11:57:29', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-06-13 12:58:28', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-22 00:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-23 00:00:00', 'confirmed');
```

```testcase:002-sample:sample:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 00:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 00:00:00', 'confirmed');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 00:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 00:00:00', 'confirmed');
```

```testcase:003-sample:sample:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 00:00:00', 'confirmed');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 00:00:00', 'confirmed');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-03 12:00:00', 'confirmed');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-03 12:00:00', 'confirmed');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-03 12:00:00', 'confirmed');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-03 12:00:00', 'confirmed');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 20:00:00', 'confirmed');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 20:00:00', 'confirmed');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-06 00:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-06 00:00:00', 'confirmed');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-06 00:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-06 00:00:00', 'confirmed');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-06 00:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-06 00:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 16:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 16:00:00', 'timeout');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 16:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 16:00:00', 'timeout');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-02 06:00:00', 'timeout');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-02 06:00:00', 'timeout');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-01 10:00:00', 'confirmed');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-01 10:00:00', 'confirmed');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-06 00:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-06 00:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 16:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'confirmed');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 16:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'confirmed');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-06 00:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-06 00:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-03 12:00:00', 'confirmed');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-03 12:00:00', 'confirmed');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-06 00:00:00', 'timeout');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-06 00:00:00', 'timeout');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 16:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 20:00:00', 'timeout');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 16:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 16:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 20:00:00', 'timeout');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-06 00:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-06 00:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-06 00:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-03 12:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-02 06:00:00', 'confirmed');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 16:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 10:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2021-01-01 20:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-01-01 10:00:00', 'timeout');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 16:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 10:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-01 20:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 10:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2021-01-01 20:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-01-01 10:00:00', 'timeout');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-03 12:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-01-04 18:00:00', 'confirmed');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2021-01-04 18:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-02 06:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-02 06:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-03 12:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-04 18:00:00', 'confirmed');
```
