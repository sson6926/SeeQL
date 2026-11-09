---
title: "Cuộc gọi đầu tiên và cuối cùng trong cùng một ngày"
slug: "cuoc-goi-dau-tien-va-cuoi-cung-trong-cung-mot-ngay"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "UNION", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Calls`

| Column Name | Type |
| :--- | :--- |
| caller_id | int |
| recipient_id | int |
| call_time | datetime |

Bảng này không có khóa chính, có thể chứa các dòng trùng lặp.  
Mỗi dòng chứa thông tin về `caller_id` (người gọi), `recipient_id` (người nhận cuộc gọi), và `call_time` (thời điểm diễn ra cuộc gọi). Luôn có `caller_id != recipient_id`.  
Một cuộc gọi liên quan đến cả hai người dùng (`caller_id` và `recipient_id`).

Viết giải pháp SQL để tìm tất cả người dùng (`user_id`) mà trong **ít nhất một ngày cụ thể**, người họ liên lạc trong **cuộc gọi đầu tiên** và **cuộc gọi cuối cùng** trong ngày đó là **cùng một người**.

Lưu ý:
- Một cuộc gọi được tính cho cả hai người tham gia (người gọi hoặc người nhận).
- Nếu một người chỉ tham gia đúng 1 cuộc gọi duy nhất trong một ngày, cuộc gọi đó vừa là cuộc gọi đầu tiên vừa là cuộc gọi cuối cùng trong ngày của họ (do đó người liên lạc là như nhau).

Trả về bảng kết quả gồm: `user_id` (không trùng lặp) theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Calls`:

| caller_id | recipient_id | call_time |
| :--- | :--- | :--- |
| 8 | 4 | 2021-08-24 17:46:07 |
| 4 | 8 | 2021-08-24 19:57:13 |
| 5 | 1 | 2021-08-11 05:28:44 |
| 8 | 3 | 2021-08-17 04:04:15 |
| 11 | 3 | 2021-08-17 13:07:00 |
| 8 | 11 | 2021-08-17 22:22:22 |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 1 |
| 4 |
| 5 |
| 8 |

#### Giải thích:

- Vào ngày `2021-08-24`:
  - Người dùng 8 gọi cho 4 lúc 17:46:07 (cuộc gọi đầu tiên) và nhận cuộc gọi từ 4 lúc 19:57:13 (cuộc gọi cuối cùng). Cả hai lần đều liên lạc với 4 -> Người dùng 8 thỏa mãn.
  - Tương tự, người dùng 4 cũng có cuộc gọi đầu tiên và cuối cùng trong ngày với người dùng 8 -> Người dùng 4 thỏa mãn.
- Vào ngày `2021-08-11`:
  - Người dùng 5 và 1 chỉ có đúng 1 cuộc gọi duy nhất giữa họ lúc 05:28:44. Cuộc gọi này là cả đầu tiên lẫn cuối cùng trong ngày -> Người dùng 1 và 5 thỏa mãn.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH AllCalls AS (
    SELECT caller_id AS user_id, recipient_id AS other_id, call_time, DATE(call_time) AS call_date FROM Calls
    UNION ALL
    SELECT recipient_id AS user_id, caller_id AS other_id, call_time, DATE(call_time) AS call_date FROM Calls
),
RankedCalls AS (
    SELECT
        user_id,
        other_id,
        call_date,
        ROW_NUMBER() OVER (PARTITION BY user_id, call_date ORDER BY call_time ASC) AS rn_asc,
        ROW_NUMBER() OVER (PARTITION BY user_id, call_date ORDER BY call_time DESC) AS rn_desc
    FROM AllCalls
)
SELECT DISTINCT r1.user_id
FROM RankedCalls r1
INNER JOIN RankedCalls r2
    ON r1.user_id = r2.user_id
    AND r1.call_date = r2.call_date
    AND r1.rn_asc = 1
    AND r2.rn_desc = 1
    AND r1.other_id = r2.other_id;
```

```sql:solution:mssql
WITH AllCalls AS (
    SELECT [caller_id] AS user_id, [recipient_id] AS other_id, [call_time], CAST([call_time] AS DATE) AS call_date FROM [Calls]
    UNION ALL
    SELECT [recipient_id] AS user_id, [caller_id] AS other_id, [call_time], CAST([call_time] AS DATE) AS call_date FROM [Calls]
),
RankedCalls AS (
    SELECT
        user_id,
        other_id,
        call_date,
        ROW_NUMBER() OVER (PARTITION BY user_id, call_date ORDER BY [call_time] ASC) AS rn_asc,
        ROW_NUMBER() OVER (PARTITION BY user_id, call_date ORDER BY [call_time] DESC) AS rn_desc
    FROM AllCalls
)
SELECT DISTINCT r1.user_id
FROM RankedCalls r1
INNER JOIN RankedCalls r2
    ON r1.user_id = r2.user_id
    AND r1.call_date = r2.call_date
    AND r1.rn_asc = 1
    AND r2.rn_desc = 1
    AND r1.other_id = r2.other_id;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Calls (
    caller_id INT,
    recipient_id INT,
    call_time DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Calls')
CREATE TABLE [Calls] (
    [caller_id] INT,
    [recipient_id] INT,
    [call_time] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('8', '4', '2021-08-24 17:46:07');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '8', '2021-08-24 19:57:13');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '1', '2021-08-11 05:28:44');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('8', '3', '2021-08-17 04:04:15');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('11', '3', '2021-08-17 13:07:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('8', '11', '2021-08-17 22:22:22');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('8', '4', '2021-08-24 17:46:07');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '8', '2021-08-24 19:57:13');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '1', '2021-08-11 05:28:44');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('8', '3', '2021-08-17 04:04:15');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('11', '3', '2021-08-17 13:07:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('8', '11', '2021-08-17 22:22:22');
```

```testcase:002-sample:sample:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-01-01 10:00:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-01-01 12:00:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-01-01 15:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-01-01 10:00:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-01-01 12:00:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-01-01 15:00:00');
```

```testcase:003-sample:sample:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-01-01 10:00:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-01-01 15:00:00');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-01-01 10:00:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-01-01 15:00:00');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-02 08:46:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-01 12:38:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-02 16:52:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-01 12:48:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-02 16:49:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '2', '2021-09-01 15:35:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-02 17:13:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-01 17:22:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-02 08:46:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-01 12:38:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-02 16:52:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-01 12:48:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-02 16:49:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '2', '2021-09-01 15:35:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-02 17:13:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-01 17:22:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-02 16:36:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-01 11:02:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '3', '2021-09-02 19:33:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-02 16:36:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-01 11:02:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '3', '2021-09-02 19:33:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-02 13:35:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-01 13:50:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-02 12:01:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '3', '2021-09-01 11:36:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-02 13:35:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-01 13:50:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-02 12:01:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '3', '2021-09-01 11:36:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '4', '2021-09-02 11:02:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-09-01 17:37:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-02 12:07:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-01 16:02:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-02 18:33:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '4', '2021-09-02 11:02:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-09-01 17:37:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-02 12:07:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-01 16:02:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-02 18:33:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-09-02 18:16:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '5', '2021-09-01 17:35:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-02 16:45:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-01 09:36:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-02 14:39:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '1', '2021-09-01 19:16:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-09-02 18:16:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '5', '2021-09-01 17:35:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-02 16:45:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-01 09:36:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-02 14:39:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '1', '2021-09-01 19:16:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '2', '2021-09-02 20:19:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '4', '2021-09-01 12:10:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '3', '2021-09-02 17:59:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-01 20:57:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-02 12:59:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '5', '2021-09-01 09:43:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '5', '2021-09-02 17:56:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '2', '2021-09-02 20:19:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '4', '2021-09-01 12:10:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '3', '2021-09-02 17:59:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-01 20:57:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-02 12:59:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '5', '2021-09-01 09:43:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '5', '2021-09-02 17:56:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-02 12:14:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-01 10:16:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '5', '2021-09-02 13:45:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-01 17:27:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-02 14:54:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-01 15:48:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-02 19:53:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '3', '2021-09-01 12:21:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-02 12:14:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-01 10:16:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '5', '2021-09-02 13:45:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-01 17:27:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-02 14:54:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-01 15:48:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-02 19:53:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '3', '2021-09-01 12:21:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '3', '2021-09-02 20:18:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-01 19:12:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '1', '2021-09-02 08:38:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '3', '2021-09-02 20:18:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-01 19:12:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '1', '2021-09-02 08:38:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-02 19:14:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '4', '2021-09-01 16:24:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-02 09:18:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-01 19:24:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-02 19:14:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '4', '2021-09-01 16:24:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-02 09:18:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-01 19:24:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-02 18:24:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-09-01 14:08:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '3', '2021-09-02 20:24:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '3', '2021-09-01 20:50:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-02 18:18:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-02 18:24:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-09-01 14:08:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '3', '2021-09-02 20:24:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '3', '2021-09-01 20:50:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-02 18:18:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '4', '2021-09-02 11:45:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '3', '2021-09-01 16:13:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '1', '2021-09-02 16:09:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '1', '2021-09-01 17:03:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-02 14:48:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '5', '2021-09-01 09:53:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '4', '2021-09-02 11:45:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '3', '2021-09-01 16:13:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '1', '2021-09-02 16:09:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '1', '2021-09-01 17:03:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-02 14:48:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '5', '2021-09-01 09:53:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '4', '2021-09-02 20:58:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-01 09:54:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '1', '2021-09-02 13:53:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '2', '2021-09-01 11:34:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-02 18:58:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '4', '2021-09-01 12:25:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '3', '2021-09-02 19:55:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '4', '2021-09-02 20:58:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-01 09:54:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '1', '2021-09-02 13:53:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '2', '2021-09-01 11:34:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-02 18:58:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '4', '2021-09-01 12:25:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '3', '2021-09-02 19:55:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-02 19:11:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-01 11:50:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '5', '2021-09-02 18:33:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-01 16:17:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '2', '2021-09-02 08:58:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-01 10:38:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '5', '2021-09-02 18:31:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '3', '2021-09-01 17:57:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-02 19:11:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-01 11:50:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '5', '2021-09-02 18:33:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-01 16:17:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '2', '2021-09-02 08:58:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-01 10:38:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '5', '2021-09-02 18:31:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '3', '2021-09-01 17:57:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-02 16:51:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '2', '2021-09-01 17:20:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-02 14:04:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-02 16:51:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '2', '2021-09-01 17:20:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-02 14:04:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '4', '2021-09-02 10:58:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-01 11:05:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '4', '2021-09-02 10:34:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '1', '2021-09-01 16:30:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '4', '2021-09-02 10:58:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-01 11:05:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '4', '2021-09-02 10:34:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '1', '2021-09-01 16:30:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '3', '2021-09-02 08:03:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-01 19:05:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-02 09:08:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '5', '2021-09-01 10:36:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '4', '2021-09-02 13:53:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '3', '2021-09-02 08:03:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-01 19:05:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-02 09:08:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '5', '2021-09-01 10:36:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '4', '2021-09-02 13:53:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-02 12:43:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '2', '2021-09-01 12:47:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-02 14:29:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-01 17:40:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-02 17:35:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '1', '2021-09-01 14:38:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-02 12:43:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '2', '2021-09-01 12:47:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-02 14:29:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-01 17:40:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-02 17:35:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '1', '2021-09-01 14:38:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '4', '2021-09-02 15:36:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '2', '2021-09-01 11:19:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '2', '2021-09-02 09:30:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '5', '2021-09-01 08:59:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '5', '2021-09-02 14:33:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '4', '2021-09-01 09:25:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-02 09:57:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '4', '2021-09-02 15:36:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '2', '2021-09-01 11:19:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '2', '2021-09-02 09:30:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '5', '2021-09-01 08:59:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '5', '2021-09-02 14:33:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '4', '2021-09-01 09:25:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-02 09:57:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '2', '2021-09-02 12:52:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-01 14:37:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-02 20:21:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-01 14:59:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-02 08:35:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('1', '3', '2021-09-01 10:09:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-02 12:33:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('2', '4', '2021-09-01 14:32:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '2', '2021-09-02 12:52:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-01 14:37:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-02 20:21:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-01 14:59:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-02 08:35:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('1', '3', '2021-09-01 10:09:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-02 12:33:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('2', '4', '2021-09-01 14:32:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '5', '2021-09-02 16:22:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '3', '2021-09-01 13:27:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-02 19:52:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '5', '2021-09-02 16:22:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '3', '2021-09-01 13:27:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-02 19:52:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-02 20:35:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('3', '5', '2021-09-01 10:30:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('4', '1', '2021-09-02 15:14:00');
INSERT INTO Calls (caller_id, recipient_id, call_time) VALUES ('5', '4', '2021-09-01 17:53:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-02 20:35:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('3', '5', '2021-09-01 10:30:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('4', '1', '2021-09-02 15:14:00');
INSERT INTO [Calls] ([caller_id], [recipient_id], [call_time]) VALUES ('5', '4', '2021-09-01 17:53:00');
```
