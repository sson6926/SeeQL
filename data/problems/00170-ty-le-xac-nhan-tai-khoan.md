---
title: "Tỷ lệ xác nhận tài khoản"
slug: "ty-le-xac-nhan-tai-khoan"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "AGGREGATION", "CASE WHEN"]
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
`action` là kiểu ENUM với hai giá trị hợp lệ: `'confirmed'` (đã xác nhận) hoặc `'timeout'` (hết thời gian chờ).  
Mỗi dòng lưu thông tin về một yêu cầu gửi tin nhắn xác nhận của người dùng và kết quả của yêu cầu đó.

**Tỷ lệ xác nhận** (confirmation rate) của một người dùng được tính bằng:  
`(số lượng yêu cầu có kết quả 'confirmed') / (tổng số lượng yêu cầu xác nhận mà người đó gửi đi)`.  
Nếu một người dùng chưa từng gửi bất kỳ yêu cầu xác nhận nào, tỷ lệ xác nhận của họ là `0.00`.  
Tỷ lệ xác nhận phải được **làm tròn đến 2 chữ số thập phân**.

Viết giải pháp SQL để tìm tỷ lệ xác nhận của **tất cả người dùng** có trong bảng `Signups`.

Trả về bảng kết quả gồm: `user_id`, `confirmation_rate` theo **thứ tự bất kỳ**.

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
| 3 | 2021-07-14 14:00:00 | timeout |
| 7 | 2021-06-12 11:57:29 | confirmed |
| 7 | 2021-06-13 12:58:28 | confirmed |
| 7 | 2021-06-14 13:59:27 | confirmed |
| 2 | 2021-01-22 00:00:00 | confirmed |
| 2 | 2021-02-28 23:59:59 | timeout |

#### Kết quả đầu ra (Output):

| user_id | confirmation_rate |
| :--- | :--- |
| 6 | 0.00 |
| 3 | 0.00 |
| 7 | 1.00 |
| 2 | 0.50 |

#### Giải thích:

- Người dùng 6 không có yêu cầu xác nhận nào -> Tỷ lệ là `0.00`.
- Người dùng 3 có 2 yêu cầu, đều bị `timeout` (0 confirmed) -> 0 / 2 = `0.00`.
- Người dùng 7 có 3 yêu cầu, đều là `confirmed` -> 3 / 3 = `1.00`.
- Người dùng 2 có 2 yêu cầu, 1 `confirmed` và 1 `timeout` -> 1 / 2 = `0.50`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    s.user_id,
    ROUND(IFNULL(AVG(c.action = 'confirmed'), 0), 2) AS confirmation_rate
FROM Signups s
LEFT JOIN Confirmations c ON s.user_id = c.user_id
GROUP BY s.user_id;
```

```sql:solution:mssql
SELECT
    s.[user_id],
    ROUND(
        COALESCE(
            AVG(CASE WHEN c.[action] = 'confirmed' THEN 1.0 ELSE 0.0 END),
            0.0
        ),
        2
    ) AS confirmation_rate
FROM [Signups] s
LEFT JOIN [Confirmations] c ON s.[user_id] = c.[user_id]
GROUP BY s.[user_id];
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
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2021-07-14 14:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-06-12 11:57:29', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-06-13 12:58:28', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2021-06-14 13:59:27', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-01-22 00:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2021-02-28 23:59:59', 'timeout');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-21 10:16:13');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-01-04 13:57:59');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-07-29 23:09:44');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-12-09 10:39:37');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-01-06 03:30:46', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2021-07-14 14:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-06-12 11:57:29', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-06-13 12:58:28', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2021-06-14 13:59:27', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-01-22 00:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2021-02-28 23:59:59', 'timeout');
```

```testcase:002-sample:sample:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 00:00:00', 'confirmed');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 00:00:00', 'confirmed');
```

```testcase:003-sample:sample:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-01-02 00:00:00');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-01-02 00:00:00');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-04 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-05 11:00:00', 'timeout');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-04 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-05 11:00:00', 'timeout');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-05 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-02 11:00:00', 'timeout');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-05 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-02 11:00:00', 'timeout');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-05 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-07-01 10:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-05 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-07-01 10:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-05 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-05 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-02 11:00:00', 'confirmed');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-02 11:00:00', 'confirmed');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-07-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2020-07-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2020-07-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2020-07-04 11:00:00', 'timeout');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-07-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2020-07-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2020-07-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2020-07-04 11:00:00', 'timeout');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-05 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-05 11:00:00', 'confirmed');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-05 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-05 11:00:00', 'confirmed');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-05 11:00:00', 'confirmed');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-05 11:00:00', 'confirmed');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-07-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2020-07-02 11:00:00', 'timeout');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-07-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2020-07-02 11:00:00', 'timeout');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'timeout');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'timeout');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-04 11:00:00', 'confirmed');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-04 11:00:00', 'confirmed');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('6', '2020-06-02 11:00:00', 'timeout');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-05 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('6', '2020-06-02 11:00:00', 'timeout');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-05 11:00:00', 'timeout');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO Signups (user_id, time_stamp) VALUES ('7', '2020-07-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('7', '2020-07-02 11:00:00', 'timeout');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-05 11:00:00', 'timeout');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('4', '2020-04-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('4', '2020-04-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('5', '2020-05-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('5', '2020-05-02 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('6', '2020-06-01 10:00:00');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('7', '2020-07-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('7', '2020-07-02 11:00:00', 'timeout');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Signups (user_id, time_stamp) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('1', '2020-01-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('2', '2020-02-04 11:00:00', 'confirmed');
INSERT INTO Signups (user_id, time_stamp) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO Confirmations (user_id, time_stamp, action) VALUES ('3', '2020-03-04 11:00:00', 'timeout');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('1', '2020-01-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('2', '2020-02-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('2', '2020-02-04 11:00:00', 'confirmed');
INSERT INTO [Signups] ([user_id], [time_stamp]) VALUES ('3', '2020-03-01 10:00:00');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-02 11:00:00', 'timeout');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-03 11:00:00', 'confirmed');
INSERT INTO [Confirmations] ([user_id], [time_stamp], [action]) VALUES ('3', '2020-03-04 11:00:00', 'timeout');
```
