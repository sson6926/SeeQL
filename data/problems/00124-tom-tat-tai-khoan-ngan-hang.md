---
title: "Tóm tắt tài khoản ngân hàng"
slug: "tom-tat-tai-khoan-ngan-hang"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "GROUP BY", "CASE WHEN", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| user_name | varchar |
| credit | int |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng trong bảng này chứa thông tin về hạn mức tín dụng / số dư ban đầu của từng người dùng.

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| trans_id | int |
| paid_by | int |
| paid_to | int |
| amount | int |
| transacted_on | date |

`trans_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về một giao dịch chuyển tiền: người trả (`paid_by`), người nhận (`paid_to`), số tiền giao dịch (`amount`), và ngày giao dịch (`transacted_on`).

Ứng dụng ngân hàng cho phép người dùng giao dịch chuyển tiền cho nhau. Sau mỗi giao dịch:
- Người trả (`paid_by`) bị trừ đi số tiền `amount`.
- Người nhận (`paid_to`) được cộng thêm số tiền `amount`.

Người dùng không được phép có số dư tín dụng âm. Nếu số dư tín dụng cuối cùng của người dùng nhỏ hơn 0, người đó bị coi là vi phạm hạn mức tín dụng (`credit_limit_breached = 'Yes'`), ngược lại là `'No'`.

Viết giải pháp SQL để báo cáo:
- `user_id`: Mã định danh người dùng.
- `user_name`: Tên người dùng.
- `credit`: Số dư tín dụng cuối cùng sau khi thực hiện tất cả các giao dịch.
- `credit_limit_breached`: Kiểm tra xem người dùng có bị vượt hạn mức tín dụng không (`'Yes'` hoặc `'No'`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | user_name | credit |
| :--- | :--- | :--- |
| 1 | Winston | 10000 |
| 2 | Jonathan | 200 |
| 3 | Moustafa | 10000 |

Bảng `Transactions`:

| trans_id | paid_by | paid_to | amount | transacted_on |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | 3 | 400 | 2020-08-01 |
| 2 | 3 | 2 | 500 | 2020-08-02 |
| 3 | 2 | 1 | 200 | 2020-08-03 |

#### Kết quả đầu ra (Output):

| user_id | user_name | credit | credit_limit_breached |
| :--- | :--- | :--- | :--- |
| 1 | Winston | 9800 | No |
| 2 | Jonathan | 500 | No |
| 3 | Moustafa | 9900 | No |

#### Giải thích:

- Winston: Ban đầu có 10000, trả 400 trong giao dịch 1, nhận 200 trong giao dịch 3 -> Số dư cuối: 10000 - 400 + 200 = 9800 (>= 0 -> No).
- Jonathan: Ban đầu có 200, nhận 500 trong giao dịch 2, trả 200 trong giao dịch 3 -> Số dư cuối: 200 + 500 - 200 = 500 (>= 0 -> No).
- Moustafa: Ban đầu có 10000, nhận 400 trong giao dịch 1, trả 500 trong giao dịch 2 -> Số dư cuối: 10000 + 400 - 500 = 9900 (>= 0 -> No).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH NetChanges AS (
    SELECT user_id, SUM(amount) AS change_amount
    FROM (
        SELECT paid_by AS user_id, -amount AS amount FROM Transactions
        UNION ALL
        SELECT paid_to AS user_id, amount AS amount FROM Transactions
    ) t
    GROUP BY user_id
)
SELECT
    u.user_id,
    u.user_name,
    u.credit + IFNULL(nc.change_amount, 0) AS credit,
    CASE
        WHEN u.credit + IFNULL(nc.change_amount, 0) < 0 THEN 'Yes'
        ELSE 'No'
    END AS credit_limit_breached
FROM Users u
LEFT JOIN NetChanges nc ON u.user_id = nc.user_id;
```

```sql:solution:mssql
WITH NetChanges AS (
    SELECT [user_id], SUM([amount]) AS change_amount
    FROM (
        SELECT [paid_by] AS [user_id], -[amount] AS [amount] FROM [Transactions]
        UNION ALL
        SELECT [paid_to] AS [user_id], [amount] AS [amount] FROM [Transactions]
    ) t
    GROUP BY [user_id]
)
SELECT
    u.[user_id],
    u.[user_name],
    u.[credit] + ISNULL(nc.[change_amount], 0) AS credit,
    CASE
        WHEN u.[credit] + ISNULL(nc.[change_amount], 0) < 0 THEN 'Yes'
        ELSE 'No'
    END AS credit_limit_breached
FROM [Users] u
LEFT JOIN NetChanges nc ON u.[user_id] = nc.[user_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    user_name VARCHAR(50),
    credit INT
);

CREATE TABLE IF NOT EXISTS Transactions (
    trans_id INT,
    paid_by INT,
    paid_to INT,
    amount INT,
    transacted_on DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [user_name] VARCHAR(50),
    [credit] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [trans_id] INT,
    [paid_by] INT,
    [paid_to] INT,
    [amount] INT,
    [transacted_on] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Users (user_id, user_name, credit) values ('1', 'Moustafa', '100');

insert into Users (user_id, user_name, credit) values ('2', 'Jonathan', '200');

insert into Users (user_id, user_name, credit) values ('3', 'Winston', '10000');

insert into Users (user_id, user_name, credit) values ('4', 'Luis', '800');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('1', '1', '3', '400', '2020-08-01');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('2', '3', '2', '500', '2020-08-02');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('3', '2', '1', '200', '2020-08-03');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('1', 'Moustafa', '100');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('2', 'Jonathan', '200');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('3', 'Winston', '10000');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('4', 'Luis', '800');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('1', '1', '3', '400', '2020-08-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('2', '3', '2', '500', '2020-08-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('3', '2', '1', '200', '2020-08-03');
```

```testcase:002-sample:sample:mysql
insert into Users (user_id, user_name, credit) values ('1', 'Moustafa', '100');

insert into Users (user_id, user_name, credit) values ('1', 'Moustafa', '100');

insert into Users (user_id, user_name, credit) values ('2', 'Jonathan', '200');

insert into Users (user_id, user_name, credit) values ('2', 'Jonathan', '200');

insert into Users (user_id, user_name, credit) values ('3', 'Winston', '10000');

insert into Users (user_id, user_name, credit) values ('3', 'Winston', '10000');

insert into Users (user_id, user_name, credit) values ('4', 'Luis', '800');

insert into Users (user_id, user_name, credit) values ('4', 'Luis', '800');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('1', '1', '3', '400', '2020-08-01');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('1', '1', '3', '400', '2020-08-01');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('2', '3', '2', '500', '2020-08-02');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('2', '3', '2', '500', '2020-08-02');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('3', '2', '1', '200', '2020-08-03');

insert into Transactions (trans_id, paid_by, paid_to, amount, transacted_on) values ('3', '2', '1', '200', '2020-08-03');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('1', 'Moustafa', '100');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('1', 'Moustafa', '100');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('2', 'Jonathan', '200');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('2', 'Jonathan', '200');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('3', 'Winston', '10000');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('3', 'Winston', '10000');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('4', 'Luis', '800');

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('4', 'Luis', '800');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('1', '1', '3', '400', '2020-08-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('1', '1', '3', '400', '2020-08-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('2', '3', '2', '500', '2020-08-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('2', '3', '2', '500', '2020-08-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('3', '2', '1', '200', '2020-08-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES ('3', '2', '1', '200', '2020-08-03');
```

```testcase:003-sample:sample:mysql
insert into Users (user_id, user_name, credit) values ('1', 'Moustafa', '100');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES ('1', 'Moustafa', '100');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'Alice', 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'Alice', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'Alice', 100), (2, 'Bob', 50);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 1, 2, 40, '2020-01-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'Alice', 100), (2, 'Bob', 50);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 1, 2, 40, '2020-01-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'Alice', 100), (2, 'Bob', 50);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 1, 2, 100, '2020-01-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'Alice', 100), (2, 'Bob', 50);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 1, 2, 100, '2020-01-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'Alice', 100), (2, 'Bob', 50);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 1, 2, 150, '2020-01-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'Alice', 100), (2, 'Bob', 50);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 1, 2, 150, '2020-01-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'Alice', 100), (2, 'Bob', 100);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 1, 2, 30, '2020-01-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 2, 1, 30, '2020-01-02');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'Alice', 100), (2, 'Bob', 100);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 1, 2, 30, '2020-01-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 2, 1, 30, '2020-01-02');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Users (user_id, user_name, credit) VALUES (4, 'User4', 400);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 4, 50, '2020-02-02');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (4, 'User4', 400);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 4, 50, '2020-02-02');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 1, 2, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 2, 1, 75, '2020-02-03');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 1, 2, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 2, 1, 75, '2020-02-03');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 1, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 1, 2, 75, '2020-02-03');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (4, 2, 3, 100, '2020-02-04');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 1, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 1, 2, 75, '2020-02-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (4, 2, 3, 100, '2020-02-04');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Users (user_id, user_name, credit) VALUES (4, 'User4', 400);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 4, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 4, 1, 75, '2020-02-03');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (4, 1, 2, 100, '2020-02-04');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (5, 2, 3, 125, '2020-02-05');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (4, 'User4', 400);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 4, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 4, 1, 75, '2020-02-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (4, 1, 2, 100, '2020-02-04');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (5, 2, 3, 125, '2020-02-05');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 1, 25, '2020-02-01');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 1, 25, '2020-02-01');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 1, 50, '2020-02-02');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 1, 50, '2020-02-02');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Users (user_id, user_name, credit) VALUES (4, 'User4', 400);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 4, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 4, 1, 75, '2020-02-03');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (4, 'User4', 400);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 4, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 4, 1, 75, '2020-02-03');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 1, 2, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 2, 1, 75, '2020-02-03');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (4, 1, 2, 100, '2020-02-04');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 1, 2, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 2, 1, 75, '2020-02-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (4, 1, 2, 100, '2020-02-04');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 1, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 1, 2, 75, '2020-02-03');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (4, 2, 3, 100, '2020-02-04');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (5, 3, 1, 125, '2020-02-05');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 1, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 1, 2, 75, '2020-02-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (4, 2, 3, 100, '2020-02-04');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (5, 3, 1, 125, '2020-02-05');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Users (user_id, user_name, credit) VALUES (4, 'User4', 400);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (4, 'User4', 400);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 1, 2, 50, '2020-02-02');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 1, 2, 50, '2020-02-02');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 1, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 1, 2, 75, '2020-02-03');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 1, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 1, 2, 75, '2020-02-03');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Users (user_id, user_name, credit) VALUES (4, 'User4', 400);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 3, 4, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 4, 1, 75, '2020-02-03');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (4, 1, 2, 100, '2020-02-04');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (4, 'User4', 400);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 3, 4, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 4, 1, 75, '2020-02-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (4, 1, 2, 100, '2020-02-04');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (2, 1, 2, 50, '2020-02-02');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (3, 2, 1, 75, '2020-02-03');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (4, 1, 2, 100, '2020-02-04');

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (5, 2, 1, 125, '2020-02-05');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 1, 25, '2020-02-01');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (2, 1, 2, 50, '2020-02-02');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (3, 2, 1, 75, '2020-02-03');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (4, 1, 2, 100, '2020-02-04');

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (5, 2, 1, 125, '2020-02-05');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, user_name, credit) VALUES (1, 'User1', 100);

INSERT INTO Users (user_id, user_name, credit) VALUES (2, 'User2', 200);

INSERT INTO Users (user_id, user_name, credit) VALUES (3, 'User3', 300);

INSERT INTO Transactions (trans_id, paid_by, paid_to, amount, transacted_on) VALUES (1, 2, 3, 25, '2020-02-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (1, 'User1', 100);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (2, 'User2', 200);

INSERT INTO [Users] ([user_id], [user_name], [credit]) VALUES (3, 'User3', 300);

INSERT INTO [Transactions] ([trans_id], [paid_by], [paid_to], [amount], [transacted_on]) VALUES (1, 2, 3, 25, '2020-02-01');
```

