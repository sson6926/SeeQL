---
title: "Tóm tắt tài khoản ngân hàng II"
slug: "tom-tat-tai-khoan-ngan-hang-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "HAVING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| account | int |
| name | varchar |

`account` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin số tài khoản của từng khách hàng trong ngân hàng. Không có hai khách hàng nào có cùng tên.

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| trans_id | int |
| account | int |
| amount | int |
| transacted_on | date |

`trans_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về một giao dịch chuyển vào hoặc rút ra của một tài khoản (`amount` dương đại diện cho tiền gửi, `amount` âm đại diện cho tiền rút).

Viết giải pháp SQL để báo cáo tên (`name`) và số dư hiện tại (`balance`) của những người dùng có số dư tài khoản **lớn hơn 10000**. Số dư tài khoản được tính bằng tổng số tiền (`amount`) của tất cả các giao dịch tương ứng với tài khoản đó.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| account | name |
| :--- | :--- |
| 900001 | Alice |
| 900002 | Bob |
| 900003 | Charlie |

Bảng `Transactions`:

| trans_id | account | amount | transacted_on |
| :--- | :--- | :--- | :--- |
| 1 | 900001 | 7000 | 2020-08-01 |
| 2 | 900001 | 7000 | 2020-09-01 |
| 3 | 900001 | -3000 | 2020-09-02 |
| 4 | 900002 | 1000 | 2020-09-12 |
| 5 | 900003 | 6000 | 2020-08-07 |
| 6 | 900003 | 6000 | 2020-09-07 |
| 7 | 900003 | -4000 | 2020-09-11 |

#### Kết quả đầu ra (Output):

| name | balance |
| :--- | :--- |
| Alice | 11000 |

#### Giải thích:

- Số dư của Alice: $7000 + 7000 - 3000 = 11000 > 10000$ -> Được chọn.
- Số dư của Bob: $1000 \le 10000$ -> Bị loại.
- Số dư của Charlie: $6000 + 6000 - 4000 = 8000 \le 10000$ -> Bị loại.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    u.name,
    SUM(t.amount) AS balance
FROM Users u
JOIN Transactions t ON u.account = t.account
GROUP BY u.account, u.name
HAVING SUM(t.amount) > 10000;
```

```sql:solution:mssql
SELECT
    u.[name],
    SUM(t.[amount]) AS balance
FROM [Users] u
JOIN [Transactions] t ON u.[account] = t.[account]
GROUP BY u.[account], u.[name]
HAVING SUM(t.[amount]) > 10000;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    account INT,
    name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS Transactions (
    trans_id INT,
    account INT,
    amount INT,
    transacted_on DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [account] INT,
    [name] VARCHAR(50)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [trans_id] INT,
    [account] INT,
    [amount] INT,
    [transacted_on] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Users (account, name) values ('900001', 'Alice');

insert into Users (account, name) values ('900002', 'Bob');

insert into Users (account, name) values ('900003', 'Charlie');

insert into Transactions (trans_id, account, amount, transacted_on) values ('1', '900001', '7000', '2020-08-01');

insert into Transactions (trans_id, account, amount, transacted_on) values ('2', '900001', '7000', '2020-09-01');

insert into Transactions (trans_id, account, amount, transacted_on) values ('3', '900001', '-3000', '2020-09-02');

insert into Transactions (trans_id, account, amount, transacted_on) values ('4', '900002', '1000', '2020-09-12');

insert into Transactions (trans_id, account, amount, transacted_on) values ('5', '900003', '6000', '2020-08-07');

insert into Transactions (trans_id, account, amount, transacted_on) values ('6', '900003', '6000', '2020-09-07');

insert into Transactions (trans_id, account, amount, transacted_on) values ('7', '900003', '-4000', '2020-09-11');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([account], [name]) VALUES ('900001', 'Alice');

INSERT INTO [Users] ([account], [name]) VALUES ('900002', 'Bob');

INSERT INTO [Users] ([account], [name]) VALUES ('900003', 'Charlie');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('1', '900001', '7000', '2020-08-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('2', '900001', '7000', '2020-09-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('3', '900001', '-3000', '2020-09-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('4', '900002', '1000', '2020-09-12');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('5', '900003', '6000', '2020-08-07');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('6', '900003', '6000', '2020-09-07');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('7', '900003', '-4000', '2020-09-11');
```

```testcase:002-sample:sample:mysql
insert into Users (account, name) values ('900001', 'Alice');

insert into Users (account, name) values ('900001', 'Alice');

insert into Users (account, name) values ('900002', 'Bob');

insert into Users (account, name) values ('900002', 'Bob');

insert into Users (account, name) values ('900003', 'Charlie');

insert into Users (account, name) values ('900003', 'Charlie');

insert into Transactions (trans_id, account, amount, transacted_on) values ('1', '900001', '7000', '2020-08-01');

insert into Transactions (trans_id, account, amount, transacted_on) values ('1', '900001', '7000', '2020-08-01');

insert into Transactions (trans_id, account, amount, transacted_on) values ('2', '900001', '7000', '2020-09-01');

insert into Transactions (trans_id, account, amount, transacted_on) values ('2', '900001', '7000', '2020-09-01');

insert into Transactions (trans_id, account, amount, transacted_on) values ('3', '900001', '-3000', '2020-09-02');

insert into Transactions (trans_id, account, amount, transacted_on) values ('3', '900001', '-3000', '2020-09-02');

insert into Transactions (trans_id, account, amount, transacted_on) values ('4', '900002', '1000', '2020-09-12');

insert into Transactions (trans_id, account, amount, transacted_on) values ('4', '900002', '1000', '2020-09-12');

insert into Transactions (trans_id, account, amount, transacted_on) values ('5', '900003', '6000', '2020-08-07');

insert into Transactions (trans_id, account, amount, transacted_on) values ('5', '900003', '6000', '2020-08-07');

insert into Transactions (trans_id, account, amount, transacted_on) values ('6', '900003', '6000', '2020-09-07');

insert into Transactions (trans_id, account, amount, transacted_on) values ('6', '900003', '6000', '2020-09-07');

insert into Transactions (trans_id, account, amount, transacted_on) values ('7', '900003', '-4000', '2020-09-11');

insert into Transactions (trans_id, account, amount, transacted_on) values ('7', '900003', '-4000', '2020-09-11');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([account], [name]) VALUES ('900001', 'Alice');

INSERT INTO [Users] ([account], [name]) VALUES ('900001', 'Alice');

INSERT INTO [Users] ([account], [name]) VALUES ('900002', 'Bob');

INSERT INTO [Users] ([account], [name]) VALUES ('900002', 'Bob');

INSERT INTO [Users] ([account], [name]) VALUES ('900003', 'Charlie');

INSERT INTO [Users] ([account], [name]) VALUES ('900003', 'Charlie');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('1', '900001', '7000', '2020-08-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('1', '900001', '7000', '2020-08-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('2', '900001', '7000', '2020-09-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('2', '900001', '7000', '2020-09-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('3', '900001', '-3000', '2020-09-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('3', '900001', '-3000', '2020-09-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('4', '900002', '1000', '2020-09-12');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('4', '900002', '1000', '2020-09-12');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('5', '900003', '6000', '2020-08-07');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('5', '900003', '6000', '2020-08-07');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('6', '900003', '6000', '2020-09-07');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('6', '900003', '6000', '2020-09-07');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('7', '900003', '-4000', '2020-09-11');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES ('7', '900003', '-4000', '2020-09-11');
```

```testcase:003-sample:sample:mysql
insert into Users (account, name) values ('900001', 'Alice');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Users] ([account], [name]) VALUES ('900001', 'Alice');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 10000, '2020-01-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 10000, '2020-01-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 10001, '2020-01-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 10001, '2020-01-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 6000, '2020-01-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 101, 5000, '2020-01-02');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 6000, '2020-01-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 101, 5000, '2020-01-02');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 12000, '2020-01-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 101, -3000, '2020-01-02');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 12000, '2020-01-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 101, -3000, '2020-01-02');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 15000, '2020-01-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 20000, '2020-01-02');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 15000, '2020-01-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 20000, '2020-01-02');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (6, 102, 18000, '2020-03-06');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (6, 102, 18000, '2020-03-06');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (6, 102, 18000, '2020-03-06');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (7, 101, 21000, '2020-03-07');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (6, 102, 18000, '2020-03-06');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (7, 101, 21000, '2020-03-07');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (6, 102, 18000, '2020-03-06');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (6, 102, 18000, '2020-03-06');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (6, 102, 18000, '2020-03-06');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (7, 101, 21000, '2020-03-07');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (6, 102, 18000, '2020-03-06');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (7, 101, 21000, '2020-03-07');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (6, 102, 18000, '2020-03-06');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (6, 102, 18000, '2020-03-06');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (6, 102, 18000, '2020-03-06');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (7, 101, 21000, '2020-03-07');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (4, 102, 12000, '2020-03-04');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (5, 101, 15000, '2020-03-05');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (6, 102, 18000, '2020-03-06');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (7, 101, 21000, '2020-03-07');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (account, name) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO Transactions (trans_id, account, amount, transacted_on) VALUES (3, 101, 9000, '2020-03-03');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([account], [name]) VALUES (101, 'Alice'), (102, 'Bob');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (1, 101, 3000, '2020-03-01');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (2, 102, 6000, '2020-03-02');

INSERT INTO [Transactions] ([trans_id], [account], [amount], [transacted_on]) VALUES (3, 101, 9000, '2020-03-03');
```

