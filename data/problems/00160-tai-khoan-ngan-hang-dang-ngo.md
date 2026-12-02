---
title: "Tài khoản ngân hàng đáng ngờ"
slug: "tai-khoan-ngan-hang-dang-ngo"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Accounts`

| Column Name | Type |
| :--- | :--- |
| account_id | int |
| max_income | int |

`account_id` là khóa chính của bảng này.  
Mỗi dòng chứa thông tin về giới hạn thu nhập hàng tháng tối đa cho phép (`max_income`) của một tài khoản ngân hàng.

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| account_id | int |
| type | enum |
| amount | int |
| day | datetime |

`transaction_id` là khóa chính của bảng này.  
Mỗi dòng chứa thông tin về một giao dịch ngân hàng.  
`type` có kiểu ENUM ('Creditor', 'Debtor'), trong đó 'Creditor' có nghĩa là tiền gửi vào tài khoản (thu nhập), còn 'Debtor' có nghĩa là tiền rút ra khỏi tài khoản.  
`amount` là số tiền được giao dịch.

Một tài khoản ngân hàng được coi là **đáng ngờ** (`suspicious`) nếu **tổng thu nhập** (tổng số tiền từ các giao dịch kiểu `'Creditor'`) vượt quá `max_income` của tài khoản đó trong **ít nhất hai tháng liên tiếp**.

Viết giải pháp SQL để báo cáo mã `account_id` của tất cả các tài khoản ngân hàng đáng ngờ.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Accounts`:

| account_id | max_income |
| :--- | :--- |
| 3 | 21000 |
| 4 | 10400 |

Bảng `Transactions`:

| transaction_id | account_id | type | amount | day |
| :--- | :--- | :--- | :--- | :--- |
| 2 | 3 | Creditor | 107100 | 2021-06-02 11:38:14 |
| 4 | 4 | Creditor | 10400 | 2021-06-20 12:39:18 |
| 11 | 4 | Debtor | 58800 | 2021-07-23 12:41:55 |
| 1 | 4 | Creditor | 49300 | 2021-05-03 16:11:04 |
| 15 | 3 | Debtor | 75500 | 2021-05-23 14:40:20 |
| 10 | 3 | Creditor | 102100 | 2021-06-15 10:37:16 |
| 14 | 4 | Creditor | 56300 | 2021-07-21 12:12:25 |
| 19 | 4 | Debtor | 101100 | 2021-05-09 15:21:49 |
| 8 | 3 | Creditor | 64900 | 2021-07-26 15:09:56 |
| 7 | 3 | Creditor | 90900 | 2021-06-14 11:23:07 |

#### Kết quả đầu ra (Output):

| account_id |
| :--- |
| 3 |

#### Giải thích:

- Tài khoản 3:
  - Tháng 06/2021: Thu nhập là 107100 + 102100 + 90900 = 300100 > 21000.
  - Tháng 07/2021: Thu nhập là 64900 > 21000.
  - Thu nhập vượt `max_income` trong 2 tháng liên tiếp (tháng 6 và tháng 7) -> được đưa vào kết quả.
- Tài khoản 4:
  - Tháng 05/2021: Thu nhập 49300 > 10400.
  - Tháng 06/2021: Thu nhập 10400 không vượt quá 10400.
  - Tháng 07/2021: Thu nhập 56300 > 10400.
  - Mặc dù vượt quá trong tháng 5 và tháng 7 nhưng không phải là 2 tháng liên tiếp -> không bị đưa vào kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Exceeded AS (
    SELECT
        t.account_id,
        YEAR(t.day) * 12 + MONTH(t.day) AS m_idx
    FROM Transactions t
    JOIN Accounts a ON t.account_id = a.account_id
    WHERE t.type = 'Creditor'
    GROUP BY t.account_id, YEAR(t.day), MONTH(t.day), a.max_income
    HAVING SUM(t.amount) > a.max_income
)
SELECT DISTINCT e1.account_id
FROM Exceeded e1
JOIN Exceeded e2 ON e1.account_id = e2.account_id AND e1.m_idx + 1 = e2.m_idx
ORDER BY e1.account_id;
```

```sql:solution:mssql
WITH Exceeded AS (
    SELECT
        t.[account_id],
        YEAR(t.[day]) * 12 + MONTH(t.[day]) AS m_idx
    FROM [Transactions] t
    JOIN [Accounts] a ON t.[account_id] = a.[account_id]
    WHERE t.[type] = 'Creditor'
    GROUP BY t.[account_id], YEAR(t.[day]), MONTH(t.[day]), a.[max_income]
    HAVING SUM(t.[amount]) > a.[max_income]
)
SELECT DISTINCT e1.[account_id]
FROM Exceeded e1
JOIN Exceeded e2 ON e1.[account_id] = e2.[account_id] AND e1.m_idx + 1 = e2.m_idx
ORDER BY e1.[account_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Accounts (
    account_id INT,
    max_income INT
);

CREATE TABLE IF NOT EXISTS Transactions (
    transaction_id INT,
    account_id INT,
    type ENUM('Creditor', 'Debtor'),
    amount INT,
    day DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Accounts')
CREATE TABLE [Accounts] (
    [account_id] INT,
    [max_income] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [transaction_id] INT,
    [account_id] INT,
    [type] VARCHAR(10),
    [amount] INT,
    [day] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Accounts (account_id, max_income) values ('3', '21000');

insert into Accounts (account_id, max_income) values ('4', '10400');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('2', '3', 'Creditor', '107100', '2021-06-02 11:38:14');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('4', '4', 'Creditor', '10400', '2021-06-20 12:39:18');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('11', '4', 'Debtor', '58800', '2021-07-23 12:41:55');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('1', '4', 'Creditor', '49300', '2021-05-03 16:11:04');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('15', '3', 'Debtor', '75500', '2021-05-23 14:40:20');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('10', '3', 'Creditor', '102100', '2021-06-15 10:37:16');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('14', '4', 'Creditor', '56300', '2021-07-21 12:12:25');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('19', '4', 'Debtor', '101100', '2021-05-09 15:21:49');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('8', '3', 'Creditor', '64900', '2021-07-26 15:09:56');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('7', '3', 'Creditor', '90900', '2021-06-14 11:23:07');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('3', '21000');

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('4', '10400');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('2', '3', 'Creditor', '107100', '2021-06-02 11:38:14');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('4', '4', 'Creditor', '10400', '2021-06-20 12:39:18');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('11', '4', 'Debtor', '58800', '2021-07-23 12:41:55');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('1', '4', 'Creditor', '49300', '2021-05-03 16:11:04');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('15', '3', 'Debtor', '75500', '2021-05-23 14:40:20');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('10', '3', 'Creditor', '102100', '2021-06-15 10:37:16');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('14', '4', 'Creditor', '56300', '2021-07-21 12:12:25');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('19', '4', 'Debtor', '101100', '2021-05-09 15:21:49');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('8', '3', 'Creditor', '64900', '2021-07-26 15:09:56');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('7', '3', 'Creditor', '90900', '2021-06-14 11:23:07');
```

```testcase:002-sample:sample:mysql
insert into Accounts (account_id, max_income) values ('3', '21000');

insert into Accounts (account_id, max_income) values ('3', '21000');

insert into Accounts (account_id, max_income) values ('4', '10400');

insert into Accounts (account_id, max_income) values ('4', '10400');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('2', '3', 'Creditor', '107100', '2021-06-02 11:38:14');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('2', '3', 'Creditor', '107100', '2021-06-02 11:38:14');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('4', '4', 'Creditor', '10400', '2021-06-20 12:39:18');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('4', '4', 'Creditor', '10400', '2021-06-20 12:39:18');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('11', '4', 'Debtor', '58800', '2021-07-23 12:41:55');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('11', '4', 'Debtor', '58800', '2021-07-23 12:41:55');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('1', '4', 'Creditor', '49300', '2021-05-03 16:11:04');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('1', '4', 'Creditor', '49300', '2021-05-03 16:11:04');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('15', '3', 'Debtor', '75500', '2021-05-23 14:40:20');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('15', '3', 'Debtor', '75500', '2021-05-23 14:40:20');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('10', '3', 'Creditor', '102100', '2021-06-15 10:37:16');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('10', '3', 'Creditor', '102100', '2021-06-15 10:37:16');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('14', '4', 'Creditor', '56300', '2021-07-21 12:12:25');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('14', '4', 'Creditor', '56300', '2021-07-21 12:12:25');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('19', '4', 'Debtor', '101100', '2021-05-09 15:21:49');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('19', '4', 'Debtor', '101100', '2021-05-09 15:21:49');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('8', '3', 'Creditor', '64900', '2021-07-26 15:09:56');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('8', '3', 'Creditor', '64900', '2021-07-26 15:09:56');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('7', '3', 'Creditor', '90900', '2021-06-14 11:23:07');

insert into Transactions (transaction_id, account_id, type, amount, day) values ('7', '3', 'Creditor', '90900', '2021-06-14 11:23:07');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('3', '21000');

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('3', '21000');

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('4', '10400');

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('4', '10400');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('2', '3', 'Creditor', '107100', '2021-06-02 11:38:14');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('2', '3', 'Creditor', '107100', '2021-06-02 11:38:14');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('4', '4', 'Creditor', '10400', '2021-06-20 12:39:18');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('4', '4', 'Creditor', '10400', '2021-06-20 12:39:18');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('11', '4', 'Debtor', '58800', '2021-07-23 12:41:55');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('11', '4', 'Debtor', '58800', '2021-07-23 12:41:55');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('1', '4', 'Creditor', '49300', '2021-05-03 16:11:04');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('1', '4', 'Creditor', '49300', '2021-05-03 16:11:04');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('15', '3', 'Debtor', '75500', '2021-05-23 14:40:20');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('15', '3', 'Debtor', '75500', '2021-05-23 14:40:20');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('10', '3', 'Creditor', '102100', '2021-06-15 10:37:16');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('10', '3', 'Creditor', '102100', '2021-06-15 10:37:16');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('14', '4', 'Creditor', '56300', '2021-07-21 12:12:25');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('14', '4', 'Creditor', '56300', '2021-07-21 12:12:25');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('19', '4', 'Debtor', '101100', '2021-05-09 15:21:49');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('19', '4', 'Debtor', '101100', '2021-05-09 15:21:49');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('8', '3', 'Creditor', '64900', '2021-07-26 15:09:56');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('8', '3', 'Creditor', '64900', '2021-07-26 15:09:56');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('7', '3', 'Creditor', '90900', '2021-06-14 11:23:07');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES ('7', '3', 'Creditor', '90900', '2021-06-14 11:23:07');
```

```testcase:003-sample:sample:mysql
insert into Accounts (account_id, max_income) values ('3', '21000');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES ('3', '21000');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 1000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 1000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 1000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Creditor', 1200, '2021-02-15 10:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 1000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Creditor', 1200, '2021-02-15 10:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 1000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Creditor', 500, '2021-02-15 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Creditor', 1500, '2021-03-10 10:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 1000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Creditor', 500, '2021-02-15 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Creditor', 1500, '2021-03-10 10:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 1000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Debtor', 2000, '2021-02-15 10:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 1000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Creditor', 1500, '2021-01-10 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Debtor', 2000, '2021-02-15 10:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 1000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Creditor', 600, '2021-01-10 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Creditor', 600, '2021-01-20 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Creditor', 1100, '2021-02-10 10:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 1000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Creditor', 600, '2021-01-10 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Creditor', 600, '2021-01-20 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Creditor', 1100, '2021-02-10 10:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Creditor', 6000, '2020-12-25 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Creditor', 7000, '2021-01-05 10:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Creditor', 6000, '2020-12-25 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Creditor', 7000, '2021-01-05 10:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (3, 1000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 3, 'Creditor', 1000, '2021-01-10 10:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 3, 'Creditor', 1000, '2021-02-10 10:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (3, 1000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 3, 'Creditor', 1000, '2021-01-10 10:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 3, 'Creditor', 1000, '2021-02-10 10:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 10000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Creditor', 5315, '2021-05-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Creditor', 4017, '2021-06-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Creditor', 3208, '2021-03-08 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Debtor', 3936, '2021-05-15 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Debtor', 2996, '2021-04-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Creditor', 4235, '2021-03-07 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Creditor', 3869, '2021-06-10 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Debtor', 5292, '2021-05-12 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 1, 'Creditor', 5302, '2021-04-24 12:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 10000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Creditor', 5315, '2021-05-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Creditor', 4017, '2021-06-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Creditor', 3208, '2021-03-08 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Debtor', 3936, '2021-05-15 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Debtor', 2996, '2021-04-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Creditor', 4235, '2021-03-07 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Creditor', 3869, '2021-06-10 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Debtor', 5292, '2021-05-12 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 1, 'Creditor', 5302, '2021-04-24 12:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 10000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Creditor', 4826, '2021-05-20 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Creditor', 3640, '2021-03-24 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Debtor', 1602, '2021-03-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Creditor', 1996, '2021-04-22 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Creditor', 5985, '2021-03-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 1, 'Debtor', 690, '2021-04-17 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Creditor', 2008, '2021-06-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Creditor', 3005, '2021-06-13 12:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 10000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Creditor', 4826, '2021-05-20 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Creditor', 3640, '2021-03-24 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Debtor', 1602, '2021-03-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Creditor', 1996, '2021-04-22 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Creditor', 5985, '2021-03-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 1, 'Debtor', 690, '2021-04-17 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Creditor', 2008, '2021-06-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Creditor', 3005, '2021-06-13 12:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 5000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Debtor', 4434, '2021-03-21 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Creditor', 4370, '2021-06-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Debtor', 2536, '2021-03-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 2, 'Creditor', 4958, '2021-05-08 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Creditor', 3942, '2021-04-03 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Creditor', 5139, '2021-05-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Creditor', 4512, '2021-04-16 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Debtor', 2100, '2021-06-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 1, 'Creditor', 4488, '2021-06-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 1, 'Creditor', 4071, '2021-06-24 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 2, 'Creditor', 2523, '2021-05-14 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 1, 'Debtor', 1405, '2021-04-22 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 1, 'Creditor', 1698, '2021-03-12 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (14, 2, 'Debtor', 2469, '2021-05-22 12:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 5000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Debtor', 4434, '2021-03-21 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Creditor', 4370, '2021-06-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Debtor', 2536, '2021-03-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 2, 'Creditor', 4958, '2021-05-08 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Creditor', 3942, '2021-04-03 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Creditor', 5139, '2021-05-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Creditor', 4512, '2021-04-16 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Debtor', 2100, '2021-06-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 1, 'Creditor', 4488, '2021-06-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 1, 'Creditor', 4071, '2021-06-24 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 2, 'Creditor', 2523, '2021-05-14 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 1, 'Debtor', 1405, '2021-04-22 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 1, 'Creditor', 1698, '2021-03-12 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (14, 2, 'Debtor', 2469, '2021-05-22 12:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 2000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 2000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Debtor', 2168, '2021-06-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Debtor', 1828, '2021-06-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Creditor', 2374, '2021-06-10 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Debtor', 4940, '2021-05-14 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 1, 'Creditor', 2623, '2021-05-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 1, 'Creditor', 2953, '2021-03-21 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Creditor', 4168, '2021-05-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Creditor', 2085, '2021-05-17 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 1, 'Creditor', 3130, '2021-04-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 2, 'Creditor', 3501, '2021-03-26 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 1, 'Creditor', 4379, '2021-05-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 2, 'Debtor', 2627, '2021-03-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 1, 'Creditor', 5991, '2021-04-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (14, 2, 'Debtor', 3193, '2021-04-15 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (15, 1, 'Debtor', 1787, '2021-05-03 12:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 2000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 2000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Debtor', 2168, '2021-06-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Debtor', 1828, '2021-06-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Creditor', 2374, '2021-06-10 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Debtor', 4940, '2021-05-14 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 1, 'Creditor', 2623, '2021-05-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 1, 'Creditor', 2953, '2021-03-21 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Creditor', 4168, '2021-05-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Creditor', 2085, '2021-05-17 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 1, 'Creditor', 3130, '2021-04-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 2, 'Creditor', 3501, '2021-03-26 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 1, 'Creditor', 4379, '2021-05-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 2, 'Debtor', 2627, '2021-03-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 1, 'Creditor', 5991, '2021-04-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (14, 2, 'Debtor', 3193, '2021-04-15 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (15, 1, 'Debtor', 1787, '2021-05-03 12:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 10000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Creditor', 1829, '2021-04-16 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Debtor', 4330, '2021-06-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Creditor', 2237, '2021-04-21 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Debtor', 4297, '2021-05-15 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Creditor', 2855, '2021-04-12 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Debtor', 2130, '2021-04-11 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Debtor', 3868, '2021-03-07 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Creditor', 2029, '2021-05-14 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 1, 'Creditor', 5074, '2021-05-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 1, 'Creditor', 1563, '2021-06-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 2, 'Debtor', 5267, '2021-04-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 1, 'Creditor', 1903, '2021-03-19 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 2, 'Creditor', 4366, '2021-04-07 12:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 10000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Creditor', 1829, '2021-04-16 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Debtor', 4330, '2021-06-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Creditor', 2237, '2021-04-21 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Debtor', 4297, '2021-05-15 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Creditor', 2855, '2021-04-12 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Debtor', 2130, '2021-04-11 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Debtor', 3868, '2021-03-07 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Creditor', 2029, '2021-05-14 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 1, 'Creditor', 5074, '2021-05-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 1, 'Creditor', 1563, '2021-06-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 2, 'Debtor', 5267, '2021-04-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 1, 'Creditor', 1903, '2021-03-19 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 2, 'Creditor', 4366, '2021-04-07 12:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 2000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 2000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Creditor', 3989, '2021-06-07 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Debtor', 2298, '2021-05-10 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Debtor', 3620, '2021-04-03 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 2, 'Creditor', 660, '2021-03-21 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Debtor', 5703, '2021-03-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 1, 'Debtor', 1636, '2021-03-12 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Creditor', 4012, '2021-04-15 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Debtor', 2394, '2021-03-07 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 2, 'Creditor', 2802, '2021-05-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 1, 'Creditor', 2234, '2021-04-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 1, 'Debtor', 5077, '2021-05-13 12:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 2000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 2000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Creditor', 3989, '2021-06-07 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Debtor', 2298, '2021-05-10 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Debtor', 3620, '2021-04-03 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 2, 'Creditor', 660, '2021-03-21 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Debtor', 5703, '2021-03-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 1, 'Debtor', 1636, '2021-03-12 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Creditor', 4012, '2021-04-15 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Debtor', 2394, '2021-03-07 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 2, 'Creditor', 2802, '2021-05-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 1, 'Creditor', 2234, '2021-04-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 1, 'Debtor', 5077, '2021-05-13 12:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 10000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 2000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Debtor', 4397, '2021-04-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Debtor', 3444, '2021-04-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Creditor', 5671, '2021-03-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Creditor', 1865, '2021-05-11 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 1, 'Creditor', 5625, '2021-03-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 1, 'Debtor', 2474, '2021-05-13 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Debtor', 3816, '2021-04-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Creditor', 684, '2021-05-19 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 1, 'Debtor', 1465, '2021-05-12 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 2, 'Creditor', 3597, '2021-05-20 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 1, 'Debtor', 2070, '2021-05-16 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 1, 'Creditor', 3607, '2021-05-28 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 1, 'Debtor', 3590, '2021-05-28 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (14, 2, 'Debtor', 3497, '2021-04-13 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (15, 1, 'Debtor', 1296, '2021-06-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (16, 1, 'Debtor', 4278, '2021-05-18 12:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 10000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 2000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Debtor', 4397, '2021-04-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Debtor', 3444, '2021-04-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Creditor', 5671, '2021-03-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Creditor', 1865, '2021-05-11 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 1, 'Creditor', 5625, '2021-03-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 1, 'Debtor', 2474, '2021-05-13 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Debtor', 3816, '2021-04-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Creditor', 684, '2021-05-19 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 1, 'Debtor', 1465, '2021-05-12 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 2, 'Creditor', 3597, '2021-05-20 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 1, 'Debtor', 2070, '2021-05-16 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 1, 'Creditor', 3607, '2021-05-28 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 1, 'Debtor', 3590, '2021-05-28 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (14, 2, 'Debtor', 3497, '2021-04-13 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (15, 1, 'Debtor', 1296, '2021-06-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (16, 1, 'Debtor', 4278, '2021-05-18 12:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 2000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 2000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Creditor', 4732, '2021-05-26 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Debtor', 2966, '2021-04-20 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Creditor', 1355, '2021-06-28 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Creditor', 5876, '2021-05-19 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Debtor', 4322, '2021-03-14 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Debtor', 888, '2021-03-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Creditor', 3781, '2021-03-20 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Debtor', 3126, '2021-04-18 12:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 2000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 2000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Creditor', 4732, '2021-05-26 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Debtor', 2966, '2021-04-20 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Creditor', 1355, '2021-06-28 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Creditor', 5876, '2021-05-19 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Debtor', 4322, '2021-03-14 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Debtor', 888, '2021-03-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Creditor', 3781, '2021-03-20 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Debtor', 3126, '2021-04-18 12:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 10000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 10000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Debtor', 2485, '2021-03-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Debtor', 5769, '2021-06-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Creditor', 5827, '2021-05-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Creditor', 4912, '2021-04-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 1, 'Creditor', 3141, '2021-05-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 1, 'Debtor', 2602, '2021-03-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Creditor', 1535, '2021-03-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Creditor', 5175, '2021-03-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 2, 'Creditor', 2409, '2021-05-17 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 2, 'Creditor', 4196, '2021-03-03 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 2, 'Debtor', 1029, '2021-05-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 2, 'Debtor', 5447, '2021-03-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 1, 'Debtor', 1715, '2021-03-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (14, 2, 'Creditor', 2438, '2021-04-04 12:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 10000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 10000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Debtor', 2485, '2021-03-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Debtor', 5769, '2021-06-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Creditor', 5827, '2021-05-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Creditor', 4912, '2021-04-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 1, 'Creditor', 3141, '2021-05-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 1, 'Debtor', 2602, '2021-03-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Creditor', 1535, '2021-03-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Creditor', 5175, '2021-03-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 2, 'Creditor', 2409, '2021-05-17 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 2, 'Creditor', 4196, '2021-03-03 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 2, 'Debtor', 1029, '2021-05-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 2, 'Debtor', 5447, '2021-03-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 1, 'Debtor', 1715, '2021-03-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (14, 2, 'Creditor', 2438, '2021-04-04 12:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 2000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 10000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Debtor', 2070, '2021-04-23 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Creditor', 1852, '2021-05-21 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Debtor', 1214, '2021-04-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 2, 'Debtor', 3398, '2021-03-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Debtor', 2677, '2021-04-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Debtor', 1998, '2021-03-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Debtor', 1533, '2021-03-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Creditor', 1149, '2021-06-11 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 1, 'Debtor', 611, '2021-04-25 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 2, 'Creditor', 3252, '2021-04-09 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 1, 'Creditor', 2508, '2021-04-13 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 2, 'Creditor', 4797, '2021-04-26 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 2, 'Debtor', 5652, '2021-04-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (14, 2, 'Debtor', 4433, '2021-03-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (15, 2, 'Creditor', 825, '2021-03-18 12:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 2000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 10000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Debtor', 2070, '2021-04-23 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Creditor', 1852, '2021-05-21 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Debtor', 1214, '2021-04-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 2, 'Debtor', 3398, '2021-03-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Debtor', 2677, '2021-04-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Debtor', 1998, '2021-03-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Debtor', 1533, '2021-03-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Creditor', 1149, '2021-06-11 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 1, 'Debtor', 611, '2021-04-25 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 2, 'Creditor', 3252, '2021-04-09 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 1, 'Creditor', 2508, '2021-04-13 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 2, 'Creditor', 4797, '2021-04-26 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 2, 'Debtor', 5652, '2021-04-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (14, 2, 'Debtor', 4433, '2021-03-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (15, 2, 'Creditor', 825, '2021-03-18 12:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 2000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 2000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Creditor', 706, '2021-04-11 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Creditor', 3440, '2021-03-13 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Debtor', 1631, '2021-03-09 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Creditor', 2781, '2021-04-15 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Creditor', 1643, '2021-04-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 1, 'Debtor', 1555, '2021-03-14 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Debtor', 1883, '2021-05-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Debtor', 1003, '2021-06-24 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 2, 'Creditor', 1765, '2021-04-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 1, 'Debtor', 5797, '2021-03-22 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 1, 'Creditor', 1044, '2021-04-03 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 1, 'Debtor', 1840, '2021-06-01 12:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 2000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 2000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Creditor', 706, '2021-04-11 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Creditor', 3440, '2021-03-13 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Debtor', 1631, '2021-03-09 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Creditor', 2781, '2021-04-15 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Creditor', 1643, '2021-04-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 1, 'Debtor', 1555, '2021-03-14 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Debtor', 1883, '2021-05-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Debtor', 1003, '2021-06-24 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 2, 'Creditor', 1765, '2021-04-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 1, 'Debtor', 5797, '2021-03-22 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 1, 'Creditor', 1044, '2021-04-03 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 1, 'Debtor', 1840, '2021-06-01 12:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 10000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Debtor', 3664, '2021-04-08 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Creditor', 3724, '2021-03-15 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Creditor', 5495, '2021-03-11 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 2, 'Debtor', 4746, '2021-04-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 1, 'Creditor', 3518, '2021-06-14 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Debtor', 2983, '2021-05-27 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 1, 'Debtor', 2406, '2021-04-24 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Debtor', 2511, '2021-04-04 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 2, 'Creditor', 3709, '2021-03-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 1, 'Debtor', 5629, '2021-04-20 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 1, 'Debtor', 1644, '2021-05-16 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 1, 'Debtor', 2492, '2021-04-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 2, 'Creditor', 3076, '2021-03-02 12:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 10000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Debtor', 3664, '2021-04-08 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Creditor', 3724, '2021-03-15 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Creditor', 5495, '2021-03-11 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 2, 'Debtor', 4746, '2021-04-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 1, 'Creditor', 3518, '2021-06-14 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Debtor', 2983, '2021-05-27 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 1, 'Debtor', 2406, '2021-04-24 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Debtor', 2511, '2021-04-04 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 2, 'Creditor', 3709, '2021-03-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 1, 'Debtor', 5629, '2021-04-20 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 1, 'Debtor', 1644, '2021-05-16 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 1, 'Debtor', 2492, '2021-04-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 2, 'Creditor', 3076, '2021-03-02 12:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 2000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 5000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 2, 'Debtor', 1016, '2021-06-13 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 1, 'Debtor', 2676, '2021-03-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 2, 'Debtor', 1044, '2021-06-24 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Creditor', 1537, '2021-06-18 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 1, 'Debtor', 4860, '2021-04-03 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Debtor', 3705, '2021-05-01 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Creditor', 5541, '2021-05-17 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 1, 'Creditor', 5515, '2021-05-16 12:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 2000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 5000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 2, 'Debtor', 1016, '2021-06-13 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 1, 'Debtor', 2676, '2021-03-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 2, 'Debtor', 1044, '2021-06-24 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Creditor', 1537, '2021-06-18 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 1, 'Debtor', 4860, '2021-04-03 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Debtor', 3705, '2021-05-01 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Creditor', 5541, '2021-05-17 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 1, 'Creditor', 5515, '2021-05-16 12:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Accounts (account_id, max_income) VALUES (1, 5000);

INSERT INTO Accounts (account_id, max_income) VALUES (2, 10000);

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (1, 1, 'Debtor', 1546, '2021-06-13 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (2, 2, 'Creditor', 672, '2021-04-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (3, 1, 'Creditor', 2861, '2021-03-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (4, 1, 'Debtor', 4248, '2021-03-20 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (5, 2, 'Creditor', 1123, '2021-06-19 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (6, 2, 'Debtor', 5625, '2021-06-28 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (7, 2, 'Debtor', 4059, '2021-03-18 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (8, 2, 'Debtor', 1568, '2021-04-02 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (9, 2, 'Debtor', 4862, '2021-06-26 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (10, 2, 'Debtor', 1649, '2021-05-05 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (11, 2, 'Debtor', 4456, '2021-03-21 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (12, 2, 'Debtor', 4461, '2021-05-12 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (13, 1, 'Debtor', 2321, '2021-03-03 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (14, 1, 'Creditor', 5547, '2021-06-06 12:00:00');

INSERT INTO Transactions (transaction_id, account_id, type, amount, day) VALUES (15, 1, 'Creditor', 864, '2021-06-07 12:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (1, 5000);

INSERT INTO [Accounts] ([account_id], [max_income]) VALUES (2, 10000);

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (1, 1, 'Debtor', 1546, '2021-06-13 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (2, 2, 'Creditor', 672, '2021-04-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (3, 1, 'Creditor', 2861, '2021-03-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (4, 1, 'Debtor', 4248, '2021-03-20 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (5, 2, 'Creditor', 1123, '2021-06-19 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (6, 2, 'Debtor', 5625, '2021-06-28 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (7, 2, 'Debtor', 4059, '2021-03-18 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (8, 2, 'Debtor', 1568, '2021-04-02 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (9, 2, 'Debtor', 4862, '2021-06-26 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (10, 2, 'Debtor', 1649, '2021-05-05 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (11, 2, 'Debtor', 4456, '2021-03-21 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (12, 2, 'Debtor', 4461, '2021-05-12 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (13, 1, 'Debtor', 2321, '2021-03-03 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (14, 1, 'Creditor', 5547, '2021-06-06 12:00:00');

INSERT INTO [Transactions] ([transaction_id], [account_id], [type], [amount], [day]) VALUES (15, 1, 'Creditor', 864, '2021-06-07 12:00:00');
```
