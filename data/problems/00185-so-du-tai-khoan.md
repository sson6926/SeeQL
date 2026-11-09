---
title: "Số dư tài khoản"
slug: "so-du-tai-khoan"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| account_id | int |
| day | date |
| type | varchar |
| amount | int |

`(account_id, day)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về một giao dịch gồm mã tài khoản `account_id`, ngày giao dịch `day`, loại giao dịch `type` (có giá trị là `'Deposit'` - gửi tiền hoặc `'Withdraw'` - rút tiền) và số tiền `amount`.  
Ban đầu, số dư của mỗi tài khoản là 0. Số dư tài khoản không bao giờ bị âm sau bất kỳ giao dịch nào.

Viết một giải pháp SQL để báo cáo số dư tài khoản (`balance`) của từng người dùng vào cuối mỗi ngày có phát sinh giao dịch.

Trả về bảng kết quả được sắp xếp theo `account_id` **tăng dần**, sau đó theo `day` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| account_id | day | type | amount |
| :--- | :--- | :--- | :--- |
| 1 | 2021-11-07 | Deposit | 2000 |
| 1 | 2021-11-09 | Withdraw | 1000 |
| 1 | 2021-11-11 | Deposit | 3000 |
| 2 | 2021-12-07 | Deposit | 7000 |
| 2 | 2021-12-12 | Withdraw | 7000 |

#### Kết quả đầu ra (Output):

| account_id | day | balance |
| :--- | :--- | :--- |
| 1 | 2021-11-07 | 2000 |
| 1 | 2021-11-09 | 1000 |
| 1 | 2021-11-11 | 4000 |
| 2 | 2021-12-07 | 7000 |
| 2 | 2021-12-12 | 0 |

#### Giải thích:

- Đối với tài khoản 1:
  - Ngày 2021-11-07: Gửi 2000 -> Số dư là 2000.
  - Ngày 2021-11-09: Rút 1000 -> Số dư là 2000 - 1000 = 1000.
  - Ngày 2021-11-11: Gửi 3000 -> Số dư là 1000 + 3000 = 4000.
- Đối với tài khoản 2:
  - Ngày 2021-12-07: Gửi 7000 -> Số dư là 7000.
  - Ngày 2021-12-12: Rút 7000 -> Số dư là 7000 - 7000 = 0.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    account_id,
    day,
    SUM(CASE WHEN type = 'Deposit' THEN amount ELSE -amount END) OVER (
        PARTITION BY account_id
        ORDER BY day ASC
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS balance
FROM Transactions
ORDER BY account_id ASC, day ASC;
```

```sql:solution:mssql
SELECT
    [account_id],
    [day],
    SUM(CASE WHEN [type] = 'Deposit' THEN [amount] ELSE -[amount] END) OVER (
        PARTITION BY [account_id]
        ORDER BY [day] ASC
        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
    ) AS balance
FROM [Transactions]
ORDER BY [account_id] ASC, [day] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Transactions (
    account_id INT,
    day DATE,
    type VARCHAR(20),
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [account_id] INT,
    [day] DATE,
    [type] VARCHAR(20),
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-11-07', 'Deposit', 2000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-11-09', 'Withdraw', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-11-11', 'Deposit', 3000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-12-07', 'Deposit', 7000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-12-12', 'Withdraw', 7000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-11-07', 'Deposit', 2000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-11-09', 'Withdraw', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-11-11', 'Deposit', 3000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-12-07', 'Deposit', 7000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-12-12', 'Withdraw', 7000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 100);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 100);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (5, '2021-01-01', 'Deposit', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (5, '2021-01-02', 'Withdraw', 500);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (5, '2021-01-01', 'Deposit', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (5, '2021-01-02', 'Withdraw', 500);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-02', 'Deposit', 200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-03', 'Deposit', 300);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-02', 'Deposit', 200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-03', 'Deposit', 300);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-02-01', 'Deposit', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-02-02', 'Withdraw', 400);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-02-03', 'Deposit', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-02-04', 'Withdraw', 200);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-02-01', 'Deposit', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-02-02', 'Withdraw', 400);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-02-03', 'Deposit', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-02-04', 'Withdraw', 200);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-01-02', 'Deposit', 600);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-03', 'Withdraw', 200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-01-04', 'Withdraw', 100);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-01-02', 'Deposit', 600);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-03', 'Withdraw', 200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-01-04', 'Withdraw', 100);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-03-10', 'Deposit', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-03-01', 'Deposit', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-03-05', 'Withdraw', 300);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-03-10', 'Deposit', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-03-01', 'Deposit', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-03-05', 'Withdraw', 300);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (10, '2021-01-01', 'Deposit', 10000000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (10, '2021-01-02', 'Withdraw', 5000000);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (10, '2021-01-01', 'Deposit', 10000000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (10, '2021-01-02', 'Withdraw', 5000000);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (99, '2021-01-01', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (11, '2021-01-01', 'Deposit', 200);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (99, '2021-01-01', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (11, '2021-01-01', 'Deposit', 200);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 1);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-02', 'Deposit', 1);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-03', 'Withdraw', 1);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 1);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-02', 'Deposit', 1);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-03', 'Withdraw', 1);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2019-12-31', 'Deposit', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2020-01-01', 'Deposit', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Withdraw', 700);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2019-12-31', 'Deposit', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2020-01-01', 'Deposit', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Withdraw', 700);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (7, '2021-05-01', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (7, '2021-05-02', 'Deposit', 200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (7, '2021-05-03', 'Withdraw', 150);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (7, '2021-05-04', 'Deposit', 50);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (7, '2021-05-05', 'Withdraw', 200);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (7, '2021-05-01', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (7, '2021-05-02', 'Deposit', 200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (7, '2021-05-03', 'Withdraw', 150);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (7, '2021-05-04', 'Deposit', 50);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (7, '2021-05-05', 'Withdraw', 200);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-02', 'Withdraw', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-01-01', 'Deposit', 2000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-01-02', 'Withdraw', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-01-01', 'Deposit', 3000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-01-02', 'Withdraw', 1500);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-02', 'Withdraw', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-01-01', 'Deposit', 2000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-01-02', 'Withdraw', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-01-01', 'Deposit', 3000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-01-02', 'Withdraw', 1500);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (999999, '2021-06-01', 'Deposit', 10000);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (999999, '2021-06-01', 'Deposit', 10000);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-04-01', 'Deposit', 50);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-04-02', 'Deposit', 50);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-04-03', 'Deposit', 50);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-04-04', 'Withdraw', 150);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-04-01', 'Deposit', 50);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-04-02', 'Deposit', 50);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-04-03', 'Deposit', 50);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-04-04', 'Withdraw', 150);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2020-02-28', 'Deposit', 300);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2020-02-29', 'Withdraw', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2020-03-01', 'Deposit', 200);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2020-02-28', 'Deposit', 300);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2020-02-29', 'Withdraw', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2020-03-01', 'Deposit', 200);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (8, '2021-01-01', 'Deposit', 1000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (8, '2021-01-02', 'Withdraw', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (8, '2021-01-03', 'Withdraw', 200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (8, '2021-01-04', 'Withdraw', 300);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (8, '2021-01-05', 'Withdraw', 400);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (8, '2021-01-01', 'Deposit', 1000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (8, '2021-01-02', 'Withdraw', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (8, '2021-01-03', 'Withdraw', 200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (8, '2021-01-04', 'Withdraw', 300);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (8, '2021-01-05', 'Withdraw', 400);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (10, '2021-01-01', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (50, '2021-01-01', 'Deposit', 200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (100, '2021-01-01', 'Deposit', 300);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (10, '2021-01-01', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (50, '2021-01-01', 'Deposit', 200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (100, '2021-01-01', 'Deposit', 300);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-12-30', 'Deposit', 500);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-12-31', 'Withdraw', 250);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-12-30', 'Deposit', 500);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-12-31', 'Withdraw', 250);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-01-01', 'Deposit', 200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-01-01', 'Deposit', 300);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (4, '2021-01-01', 'Deposit', 400);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-01-01', 'Deposit', 200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-01-01', 'Deposit', 300);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (4, '2021-01-01', 'Deposit', 400);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-07-01', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-07-15', 'Deposit', 100);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-07-31', 'Deposit', 100);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-07-01', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-07-15', 'Deposit', 100);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-07-31', 'Deposit', 100);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (4, '2021-08-01', 'Deposit', 999);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (4, '2021-08-02', 'Withdraw', 999);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (4, '2021-08-01', 'Deposit', 999);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (4, '2021-08-02', 'Withdraw', 999);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (6, '2021-01-01', 'Deposit', 60);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (5, '2021-01-01', 'Deposit', 50);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (4, '2021-01-01', 'Deposit', 40);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (3, '2021-01-01', 'Deposit', 30);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (2, '2021-01-01', 'Deposit', 20);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (1, '2021-01-01', 'Deposit', 10);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (6, '2021-01-01', 'Deposit', 60);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (5, '2021-01-01', 'Deposit', 50);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (4, '2021-01-01', 'Deposit', 40);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (3, '2021-01-01', 'Deposit', 30);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (2, '2021-01-01', 'Deposit', 20);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (1, '2021-01-01', 'Deposit', 10);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (account_id, day, type, amount) VALUES (101, '2021-01-10', 'Deposit', 5000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (101, '2021-01-15', 'Withdraw', 1200);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (101, '2021-02-01', 'Deposit', 3000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (101, '2021-02-20', 'Withdraw', 4000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (202, '2021-01-05', 'Deposit', 10000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (202, '2021-01-25', 'Withdraw', 5000);
INSERT INTO Transactions (account_id, day, type, amount) VALUES (202, '2021-02-14', 'Deposit', 2000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (101, '2021-01-10', 'Deposit', 5000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (101, '2021-01-15', 'Withdraw', 1200);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (101, '2021-02-01', 'Deposit', 3000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (101, '2021-02-20', 'Withdraw', 4000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (202, '2021-01-05', 'Deposit', 10000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (202, '2021-01-25', 'Withdraw', 5000);
INSERT INTO [Transactions] ([account_id], [day], [type], [amount]) VALUES (202, '2021-02-14', 'Deposit', 2000);
```
