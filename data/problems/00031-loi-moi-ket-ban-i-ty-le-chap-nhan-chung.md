---
title: "Lời mời kết bạn I: Tỷ lệ chấp nhận chung"
slug: "loi-moi-ket-ban-i-ty-le-chap-nhan-chung"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "BASIC"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `FriendRequest`

| Column Name | Type |
| :--- | :--- |
| sender_id | int |
| send_to_id | int |
| request_date | date |

Bảng này có thể chứa các bản ghi trùng lặp.  
Mỗi dòng trong bảng này chứa mã của người gửi lời mời kết bạn, mã của người nhận lời mời và ngày gửi lời mời.

Bảng: `RequestAccepted`

| Column Name | Type |
| :--- | :--- |
| requester_id | int |
| accepter_id | int |
| accept_date | date |

Bảng này có thể chứa các bản ghi trùng lặp.  
Mỗi dòng trong bảng này chứa mã của người gửi lời mời kết bạn, mã của người chấp nhận lời mời và ngày lời mời được chấp nhận.

Viết truy vấn SQL để tính **tỷ lệ chấp nhận chung** (`accept_rate`) của các lời mời kết bạn.

Tỷ lệ chấp nhận chung được tính bằng **tổng số cặp lời mời kết bạn duy nhất đã được chấp nhận** chia cho **tổng số cặp lời mời kết bạn duy nhất đã được gửi**.  
Làm tròn kết quả đến **hai chữ số thập phân**. Nếu không có lời mời nào được gửi, trả về `0.00`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `FriendRequest`:

| sender_id | send_to_id | request_date |
| :--- | :--- | :--- |
| 1 | 2 | 2016-06-01 |
| 1 | 3 | 2016-06-01 |
| 1 | 4 | 2016-06-01 |
| 2 | 3 | 2016-06-02 |
| 3 | 4 | 2016-06-09 |

Bảng `RequestAccepted`:

| requester_id | accepter_id | accept_date |
| :--- | :--- | :--- |
| 1 | 2 | 2016-06-03 |
| 1 | 3 | 2016-06-08 |
| 2 | 3 | 2016-06-08 |
| 3 | 4 | 2016-06-09 |
| 3 | 4 | 2016-06-10 |

#### Kết quả đầu ra (Output):

| accept_rate |
| :--- |
| 0.80 |

#### Giải thích:

- Có 5 cặp lời mời kết bạn duy nhất được gửi: (1, 2), (1, 3), (1, 4), (2, 3), (3, 4).
- Có 4 cặp lời mời kết bạn duy nhất được chấp nhận: (1, 2), (1, 3), (2, 3), (3, 4) (cặp (3, 4) xuất hiện 2 lần nhưng chỉ tính là 1).
- Tỷ lệ chấp nhận là 4 / 5 = 0.80.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT ROUND(
    IFNULL(
        (SELECT COUNT(*) FROM (SELECT DISTINCT requester_id, accepter_id FROM RequestAccepted) a) /
        NULLIF((SELECT COUNT(*) FROM (SELECT DISTINCT sender_id, send_to_id FROM FriendRequest) b), 0),
        0
    ), 2
) AS accept_rate;
```

```sql:solution:mssql
SELECT CAST(ROUND(
    ISNULL(
        (SELECT COUNT(*) FROM (SELECT DISTINCT [requester_id], [accepter_id] FROM [RequestAccepted]) a) * 1.0 /
        NULLIF((SELECT COUNT(*) FROM (SELECT DISTINCT [sender_id], [send_to_id] FROM [FriendRequest]) b), 0),
        0
    ), 2) AS NUMERIC(10, 2)) AS [accept_rate];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS FriendRequest (
    sender_id INT,
    send_to_id INT,
    request_date DATE
);

CREATE TABLE IF NOT EXISTS RequestAccepted (
    requester_id INT,
    accepter_id INT,
    accept_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'FriendRequest')
CREATE TABLE [FriendRequest] (
    [sender_id] INT,
    [send_to_id] INT,
    [request_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'RequestAccepted')
CREATE TABLE [RequestAccepted] (
    [requester_id] INT,
    [accepter_id] INT,
    [accept_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-09');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 3, '2016-06-08');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-08');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-09');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-10');
```

```testcase:001-sample:sample:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-09');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 3, '2016-06-08');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-08');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-09');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-10');
```

```testcase:002-sample:sample:mysql

```

```testcase:002-sample:sample:mssql

```

```testcase:003-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
```

```testcase:004-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-02');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-02');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (4, 5, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (1, 2, '2016-06-03');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (4, 5, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (1, 2, '2016-06-03');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (3, 4, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (4, 5, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (5, 1, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-01');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (1, 2, '2016-06-02');
INSERT INTO FriendRequest (sender_id, send_to_id, request_date) VALUES (2, 3, '2016-06-01');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (3, 4, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (5, 1, '2016-06-03');
INSERT INTO RequestAccepted (requester_id, accepter_id, accept_date) VALUES (2, 3, '2016-06-03');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (3, 4, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (4, 5, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (5, 1, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-01');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (1, 2, '2016-06-02');
INSERT INTO [FriendRequest] ([sender_id], [send_to_id], [request_date]) VALUES (2, 3, '2016-06-01');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (3, 4, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (5, 1, '2016-06-03');
INSERT INTO [RequestAccepted] ([requester_id], [accepter_id], [accept_date]) VALUES (2, 3, '2016-06-03');
```
