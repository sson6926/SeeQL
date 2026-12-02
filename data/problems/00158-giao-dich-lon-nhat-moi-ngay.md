---
title: "Giao dịch lớn nhất mỗi ngày"
slug: "giao-dich-lon-nhat-moi-ngay"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "RANKING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| day | datetime |
| amount | int |

`transaction_id` là khóa chính của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về một giao dịch gồm thời gian và số tiền giao dịch (`amount`).

Viết giải pháp SQL để báo cáo mã định danh `transaction_id` của các giao dịch có số tiền giao dịch lớn nhất (`maximum amount`) trong từng ngày tương ứng. Nếu trong một ngày có nhiều giao dịch cùng đạt mức số tiền lớn nhất đó, hãy trả về tất cả các giao dịch đó.

Trả về bảng kết quả được sắp xếp theo `transaction_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| transaction_id | day | amount |
| :--- | :--- | :--- |
| 8 | 2021-04-03 15:57:28 | 57 |
| 9 | 2021-04-28 08:47:25 | 21 |
| 1 | 2021-04-29 13:28:30 | 58 |
| 5 | 2021-04-28 16:39:59 | 40 |
| 6 | 2021-04-29 23:28:30 | 58 |

#### Kết quả đầu ra (Output):

| transaction_id |
| :--- |
| 1 |
| 5 |
| 6 |
| 8 |

#### Giải thích:

- Ngày 2021-04-03: Chỉ có giao dịch 8 với số tiền 57 -> được chọn.
- Ngày 2021-04-28: Giao dịch 5 có số tiền 40 lớn hơn giao dịch 9 (21) -> giao dịch 5 được chọn.
- Ngày 2021-04-29: Cả giao dịch 1 và 6 đều có số tiền lớn nhất bằng nhau là 58 -> cả hai đều được chọn.
- Sắp xếp kết quả theo transaction_id tăng dần: 1, 5, 6, 8.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        transaction_id,
        RANK() OVER (
            PARTITION BY CAST(day AS DATE)
            ORDER BY amount DESC
        ) AS rk
    FROM Transactions
)
SELECT transaction_id
FROM T
WHERE rk = 1
ORDER BY transaction_id;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        [transaction_id],
        RANK() OVER (
            PARTITION BY CAST([day] AS DATE)
            ORDER BY [amount] DESC
        ) AS rk
    FROM [Transactions]
)
SELECT [transaction_id]
FROM T
WHERE rk = 1
ORDER BY [transaction_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Transactions (
    transaction_id INT,
    day DATETIME,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [transaction_id] INT,
    [day] DATETIME,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Transactions (transaction_id, day, amount) values ('8', '2021-4-3 15:57:28', '57');

insert into Transactions (transaction_id, day, amount) values ('9', '2021-4-28 08:47:25', '21');

insert into Transactions (transaction_id, day, amount) values ('1', '2021-4-29 13:28:30', '58');

insert into Transactions (transaction_id, day, amount) values ('5', '2021-4-28 16:39:59', '40');

insert into Transactions (transaction_id, day, amount) values ('6', '2021-4-29 23:39:28', '58');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('8', '2021-4-3 15:57:28', '57');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('9', '2021-4-28 08:47:25', '21');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('1', '2021-4-29 13:28:30', '58');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('5', '2021-4-28 16:39:59', '40');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('6', '2021-4-29 23:39:28', '58');
```

```testcase:002-sample:sample:mysql
insert into Transactions (transaction_id, day, amount) values ('8', '2021-4-3 15:57:28', '57');

insert into Transactions (transaction_id, day, amount) values ('8', '2021-4-3 15:57:28', '57');

insert into Transactions (transaction_id, day, amount) values ('9', '2021-4-28 08:47:25', '21');

insert into Transactions (transaction_id, day, amount) values ('9', '2021-4-28 08:47:25', '21');

insert into Transactions (transaction_id, day, amount) values ('1', '2021-4-29 13:28:30', '58');

insert into Transactions (transaction_id, day, amount) values ('1', '2021-4-29 13:28:30', '58');

insert into Transactions (transaction_id, day, amount) values ('5', '2021-4-28 16:39:59', '40');

insert into Transactions (transaction_id, day, amount) values ('5', '2021-4-28 16:39:59', '40');

insert into Transactions (transaction_id, day, amount) values ('6', '2021-4-29 23:39:28', '58');

insert into Transactions (transaction_id, day, amount) values ('6', '2021-4-29 23:39:28', '58');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('8', '2021-4-3 15:57:28', '57');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('8', '2021-4-3 15:57:28', '57');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('9', '2021-4-28 08:47:25', '21');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('9', '2021-4-28 08:47:25', '21');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('1', '2021-4-29 13:28:30', '58');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('1', '2021-4-29 13:28:30', '58');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('5', '2021-4-28 16:39:59', '40');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('5', '2021-4-28 16:39:59', '40');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('6', '2021-4-29 23:39:28', '58');

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('6', '2021-4-29 23:39:28', '58');
```

```testcase:003-sample:sample:mysql
insert into Transactions (transaction_id, day, amount) values ('8', '2021-4-3 15:57:28', '57');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES ('8', '2021-4-3 15:57:28', '57');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-01-01 10:00:00', 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-01-01 10:00:00', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-01-01 10:00:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-01-01 14:00:00', 150);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-01-01 10:00:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-01-01 14:00:00', 150);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-01-01 10:00:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-01-01 15:00:00', 200);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-01-01 10:00:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-01-01 15:00:00', 200);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-01-01 10:00:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-01-02 10:00:00', 30);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-01-01 10:00:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-01-02 10:00:00', 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-05-10 08:00:00', 20);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-05-10 12:00:00', 80);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-05-10 18:00:00', 40);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-05-10 08:00:00', 20);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-05-10 12:00:00', 80);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-05-10 18:00:00', 40);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (50, '2021-06-01 10:00:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (20, '2021-06-01 12:00:00', 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (50, '2021-06-01 10:00:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (20, '2021-06-01 12:00:00', 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-05-01 10:00:00', 10);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-05-01 11:00:00', 20);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-06-01 10:00:00', 15);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-06-01 11:00:00', 25);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-05-01 10:00:00', 10);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-05-01 11:00:00', 20);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-06-01 10:00:00', 15);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-06-01 11:00:00', 25);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-01 09:03:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-03 20:21:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-03 08:04:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-01 16:18:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-01 09:55:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-03 19:52:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-02 08:13:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-02 18:15:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-02 13:34:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-01 09:53:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-03 20:35:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-03 13:33:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (13, '2021-07-02 13:35:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (14, '2021-07-01 12:16:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (15, '2021-07-03 19:43:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (16, '2021-07-03 18:51:00', 150);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-01 09:03:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-03 20:21:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-03 08:04:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-01 16:18:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-01 09:55:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-03 19:52:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-02 08:13:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-02 18:15:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-02 13:34:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-01 09:53:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-03 20:35:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-03 13:33:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (13, '2021-07-02 13:35:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (14, '2021-07-01 12:16:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (15, '2021-07-03 19:43:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (16, '2021-07-03 18:51:00', 150);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-03 08:29:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-01 13:32:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-01 17:05:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-02 08:49:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-01 09:12:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 10:16:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-03 17:25:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-03 08:03:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-01 20:05:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-03 20:00:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-01 09:18:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-03 15:28:00', 100);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-03 08:29:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-01 13:32:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-01 17:05:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-02 08:49:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-01 09:12:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 10:16:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-03 17:25:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-03 08:03:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-01 20:05:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-03 20:00:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-01 09:18:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-03 15:28:00', 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-03 14:24:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-01 15:53:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-02 13:56:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-01 18:14:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-03 13:51:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-03 12:52:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-02 13:03:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-01 19:50:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-03 09:52:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-02 19:44:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-01 10:46:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-01 19:26:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (13, '2021-07-01 20:14:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (14, '2021-07-03 16:10:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (15, '2021-07-03 16:01:00', 50);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-03 14:24:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-01 15:53:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-02 13:56:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-01 18:14:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-03 13:51:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-03 12:52:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-02 13:03:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-01 19:50:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-03 09:52:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-02 19:44:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-01 10:46:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-01 19:26:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (13, '2021-07-01 20:14:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (14, '2021-07-03 16:10:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (15, '2021-07-03 16:01:00', 50);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-01 11:50:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-01 18:37:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-03 09:46:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-02 11:54:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-01 08:50:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-03 18:03:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-02 14:13:00', 150);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-01 11:50:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-01 18:37:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-03 09:46:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-02 11:54:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-01 08:50:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-03 18:03:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-02 14:13:00', 150);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-03 16:03:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-01 12:23:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-02 08:36:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-03 10:43:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-01 19:20:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-02 13:01:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 09:15:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-02 17:29:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-03 09:47:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-03 14:20:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-02 11:34:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-03 19:56:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (13, '2021-07-02 08:35:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (14, '2021-07-01 17:45:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (15, '2021-07-03 19:41:00', 100);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-03 16:03:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-01 12:23:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-02 08:36:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-03 10:43:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-01 19:20:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-02 13:01:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 09:15:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-02 17:29:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-03 09:47:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-03 14:20:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-02 11:34:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-03 19:56:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (13, '2021-07-02 08:35:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (14, '2021-07-01 17:45:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (15, '2021-07-03 19:41:00', 100);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-01 14:17:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-02 12:42:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-01 09:30:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-02 19:45:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-02 18:09:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 11:10:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 13:04:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-03 11:18:00', 100);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-01 14:17:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-02 12:42:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-01 09:30:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-02 19:45:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-02 18:09:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 11:10:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 13:04:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-03 11:18:00', 100);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-03 19:05:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-02 15:13:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-03 08:05:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-01 12:41:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-03 12:11:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 17:50:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 13:45:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-02 19:37:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-03 16:19:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-01 08:56:00', 200);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-03 19:05:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-02 15:13:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-03 08:05:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-01 12:41:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-03 12:11:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 17:50:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 13:45:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-02 19:37:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-03 16:19:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-01 08:56:00', 200);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-02 08:39:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-02 14:26:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-03 13:11:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-02 09:52:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-01 10:09:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-02 20:40:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 13:14:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-02 20:02:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-01 13:25:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-01 16:26:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-02 12:25:00', 100);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-02 08:39:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-02 14:26:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-03 13:11:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-02 09:52:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-01 10:09:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-02 20:40:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 13:14:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-02 20:02:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-01 13:25:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-01 16:26:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-02 12:25:00', 100);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-01 13:22:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-03 14:51:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-03 19:59:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-01 12:02:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-02 08:05:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-03 20:38:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 20:07:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-03 12:44:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-01 19:37:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-01 08:54:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-01 12:32:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-01 12:23:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (13, '2021-07-02 15:36:00', 100);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-01 13:22:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-03 14:51:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-03 19:59:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-01 12:02:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-02 08:05:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-03 20:38:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 20:07:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-03 12:44:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-01 19:37:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-01 08:54:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-01 12:32:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-01 12:23:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (13, '2021-07-02 15:36:00', 100);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-01 09:59:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-03 13:32:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-02 17:10:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-03 19:11:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-03 11:57:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 13:19:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 20:09:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-01 12:46:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-01 12:47:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-01 20:01:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-03 16:38:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-01 10:29:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (13, '2021-07-02 15:34:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (14, '2021-07-01 17:28:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (15, '2021-07-01 17:20:00', 100);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-01 09:59:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-03 13:32:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-02 17:10:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-03 19:11:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-03 11:57:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 13:19:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 20:09:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-01 12:46:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-01 12:47:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-01 20:01:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-03 16:38:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-01 10:29:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (13, '2021-07-02 15:34:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (14, '2021-07-01 17:28:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (15, '2021-07-01 17:20:00', 100);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-02 08:03:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-03 19:31:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-03 08:49:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-03 15:28:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-03 08:07:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 16:09:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-02 17:40:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-02 14:54:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-03 17:21:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-02 20:52:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-01 12:58:00', 100);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-02 08:03:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-03 19:31:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-03 08:49:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-03 15:28:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-03 08:07:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 16:09:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-02 17:40:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-02 14:54:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-03 17:21:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-02 20:52:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-01 12:58:00', 100);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-03 20:29:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-01 11:42:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-02 10:24:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-03 20:35:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-03 19:38:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-03 20:26:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-01 10:30:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-01 17:04:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-02 20:29:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-02 14:52:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-03 15:34:00', 200);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-03 20:29:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-01 11:42:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-02 10:24:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-03 20:35:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-03 19:38:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-03 20:26:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-01 10:30:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-01 17:04:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-02 20:29:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-02 14:52:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-03 15:34:00', 200);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-03 15:26:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-01 09:04:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-01 12:16:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-01 16:44:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-02 12:10:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 10:58:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-02 08:59:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-02 18:17:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-03 14:55:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-03 20:31:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-02 08:15:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-01 08:32:00', 100);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-03 15:26:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-01 09:04:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-01 12:16:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-01 16:44:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-02 12:10:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 10:58:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-02 08:59:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-02 18:17:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-03 14:55:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-03 20:31:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-02 08:15:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-01 08:32:00', 100);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, day, amount) VALUES (1, '2021-07-01 09:33:00', 100);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (2, '2021-07-03 08:33:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (3, '2021-07-01 19:56:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (4, '2021-07-01 11:54:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (5, '2021-07-02 14:52:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (6, '2021-07-01 18:59:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (7, '2021-07-03 19:51:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (8, '2021-07-01 09:18:00', 50);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (9, '2021-07-01 10:22:00', 150);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (10, '2021-07-03 15:44:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (11, '2021-07-01 08:30:00', 200);

INSERT INTO Transactions (transaction_id, day, amount) VALUES (12, '2021-07-01 13:44:00', 50);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (1, '2021-07-01 09:33:00', 100);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (2, '2021-07-03 08:33:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (3, '2021-07-01 19:56:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (4, '2021-07-01 11:54:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (5, '2021-07-02 14:52:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (6, '2021-07-01 18:59:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (7, '2021-07-03 19:51:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (8, '2021-07-01 09:18:00', 50);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (9, '2021-07-01 10:22:00', 150);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (10, '2021-07-03 15:44:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (11, '2021-07-01 08:30:00', 200);

INSERT INTO [Transactions] ([transaction_id], [day], [amount]) VALUES (12, '2021-07-01 13:44:00', 50);
```
