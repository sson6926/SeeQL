---
title: "Tìm giao dịch thứ ba"
slug: "tim-giao-dich-thu-ba"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| spend | decimal |
| transaction_date | datetime |

`(user_id, transaction_date)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng chứa thông tin về mã người dùng `user_id`, số tiền chi tiêu `spend` và thời điểm giao dịch `transaction_date`.

Viết một giải pháp SQL để tìm **giao dịch thứ ba** (nếu người dùng có ít nhất 3 giao dịch) của mỗi người dùng, thỏa mãn điều kiện số tiền chi tiêu ở **hai giao dịch trước đó** đều **thấp hơn** số tiền chi tiêu ở **giao dịch thứ ba**.

Trả về bảng kết quả gồm các cột `user_id`, `third_transaction_spend` và `third_transaction_date`, được sắp xếp theo `user_id` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| user_id | spend | transaction_date |
| :--- | :--- | :--- |
| 1 | 65.56 | 2023-11-18 13:49:42 |
| 1 | 96.00 | 2023-11-30 02:47:26 |
| 1 | 7.44 | 2023-11-02 12:15:23 |
| 1 | 49.78 | 2023-11-12 00:13:46 |
| 2 | 40.89 | 2023-11-21 04:39:15 |
| 2 | 100.44 | 2023-11-20 07:39:34 |
| 3 | 37.33 | 2023-11-03 06:22:02 |
| 3 | 13.89 | 2023-11-11 16:00:14 |
| 3 | 7.00 | 2023-11-29 22:32:36 |

#### Kết quả đầu ra (Output):

| user_id | third_transaction_spend | third_transaction_date |
| :--- | :--- | :--- |
| 1 | 65.56 | 2023-11-18 13:49:42 |

#### Giải thích:

- Đối với người dùng `1`:
  - Giao dịch 1: ngày `2023-11-02 12:15:23` với số tiền `7.44`.
  - Giao dịch 2: ngày `2023-11-12 00:13:46` với số tiền `49.78`.
  - Giao dịch 3: ngày `2023-11-18 13:49:42` với số tiền `65.56`.
  - Giao dịch thứ ba có số tiền 65.56 lớn hơn cả 7.44 và 49.78 của hai giao dịch trước, nên thỏa mãn điều kiện.
- Đối với người dùng `2`: Chỉ có 2 giao dịch nên không có giao dịch thứ ba.
- Đối với người dùng `3`: Có 3 giao dịch với số tiền theo thứ tự thời gian là `37.33`, `13.89`, `7.00`. Giao dịch thứ ba (7.00) nhỏ hơn hai giao dịch trước nên không thỏa mãn.
Bảng kết quả được sắp xếp theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedTransactions AS (
    SELECT
        user_id,
        spend,
        transaction_date,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY transaction_date ASC) AS rn,
        LAG(spend, 1) OVER (PARTITION BY user_id ORDER BY transaction_date ASC) AS prev1_spend,
        LAG(spend, 2) OVER (PARTITION BY user_id ORDER BY transaction_date ASC) AS prev2_spend
    FROM Transactions
)
SELECT
    user_id,
    spend AS third_transaction_spend,
    transaction_date AS third_transaction_date
FROM RankedTransactions
WHERE rn = 3 AND spend > prev1_spend AND spend > prev2_spend
ORDER BY user_id ASC;
```

```sql:solution:mssql
WITH RankedTransactions AS (
    SELECT
        [user_id],
        [spend],
        [transaction_date],
        ROW_NUMBER() OVER (PARTITION BY [user_id] ORDER BY [transaction_date] ASC) AS rn,
        LAG([spend], 1) OVER (PARTITION BY [user_id] ORDER BY [transaction_date] ASC) AS prev1_spend,
        LAG([spend], 2) OVER (PARTITION BY [user_id] ORDER BY [transaction_date] ASC) AS prev2_spend
    FROM [Transactions]
)
SELECT
    [user_id],
    [spend] AS [third_transaction_spend],
    [transaction_date] AS [third_transaction_date]
FROM RankedTransactions
WHERE rn = 3 AND [spend] > prev1_spend AND [spend] > prev2_spend
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Transactions (
    user_id INT,
    spend DECIMAL(5, 2),
    transaction_date DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [user_id] INT,
    [spend] DECIMAL(5, 2),
    [transaction_date] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 65.56, '2023-11-18 13:49:42');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 96.00, '2023-11-30 02:47:26');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 7.44, '2023-11-02 12:15:23');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 49.78, '2023-11-12 00:13:46');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (2, 40.89, '2023-11-21 04:39:15');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (2, 100.44, '2023-11-20 07:39:34');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (3, 37.33, '2023-11-03 06:22:02');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (3, 13.89, '2023-11-11 16:00:14');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (3, 7.00, '2023-11-29 22:32:36');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 65.56, '2023-11-18 13:49:42');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 96.00, '2023-11-30 02:47:26');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 7.44, '2023-11-02 12:15:23');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 49.78, '2023-11-12 00:13:46');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (2, 40.89, '2023-11-21 04:39:15');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (2, 100.44, '2023-11-20 07:39:34');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (3, 37.33, '2023-11-03 06:22:02');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (3, 13.89, '2023-11-11 16:00:14');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (3, 7.00, '2023-11-29 22:32:36');
```

```testcase:002-sample:sample:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (10, 10.00, '2023-01-01 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (10, 20.00, '2023-01-02 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (10, 30.00, '2023-01-03 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (20, 50.00, '2023-01-01 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (20, 40.00, '2023-01-02 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (20, 45.00, '2023-01-03 10:00:00');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (10, 10.00, '2023-01-01 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (10, 20.00, '2023-01-02 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (10, 30.00, '2023-01-03 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (20, 50.00, '2023-01-01 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (20, 40.00, '2023-01-02 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (20, 45.00, '2023-01-03 10:00:00');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 10.00, '2023-01-01 08:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 20.00, '2023-01-02 08:00:00');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 10.00, '2023-01-01 08:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 20.00, '2023-01-02 08:00:00');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 10.00, '2023-01-01 08:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 20.00, '2023-01-02 08:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (1, 20.00, '2023-01-03 08:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 10.00, '2023-01-01 08:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 20.00, '2023-01-02 08:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (1, 20.00, '2023-01-03 08:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (5, 5.50, '2023-02-01 12:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (5, 12.00, '2023-02-02 12:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (5, 99.99, '2023-02-03 12:00:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (5, 5.50, '2023-02-01 12:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (5, 12.00, '2023-02-02 12:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (5, 99.99, '2023-02-03 12:00:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (8, 50.00, '2023-03-01 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (8, 20.00, '2023-03-02 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (8, 30.00, '2023-03-03 10:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (8, 100.00, '2023-03-04 10:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (8, 50.00, '2023-03-01 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (8, 20.00, '2023-03-02 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (8, 30.00, '2023-03-03 10:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (8, 100.00, '2023-03-04 10:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (16, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (16, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (16, 88.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (17, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (17, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (17, 23.00, '2023-04-03 09:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (16, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (16, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (16, 88.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (17, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (17, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (17, 23.00, '2023-04-03 09:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (18, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (18, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (18, 89.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (19, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (19, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (19, 24.00, '2023-04-03 09:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (18, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (18, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (18, 89.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (19, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (19, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (19, 24.00, '2023-04-03 09:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (20, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (20, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (20, 90.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (21, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (21, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (21, 25.00, '2023-04-03 09:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (20, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (20, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (20, 90.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (21, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (21, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (21, 25.00, '2023-04-03 09:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (22, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (22, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (22, 91.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (23, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (23, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (23, 26.00, '2023-04-03 09:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (22, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (22, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (22, 91.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (23, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (23, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (23, 26.00, '2023-04-03 09:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (24, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (24, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (24, 92.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (25, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (25, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (25, 27.00, '2023-04-03 09:00:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (24, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (24, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (24, 92.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (25, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (25, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (25, 27.00, '2023-04-03 09:00:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (26, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (26, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (26, 93.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (27, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (27, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (27, 28.00, '2023-04-03 09:00:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (26, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (26, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (26, 93.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (27, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (27, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (27, 28.00, '2023-04-03 09:00:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (28, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (28, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (28, 94.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (29, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (29, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (29, 29.00, '2023-04-03 09:00:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (28, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (28, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (28, 94.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (29, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (29, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (29, 29.00, '2023-04-03 09:00:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (30, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (30, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (30, 95.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (31, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (31, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (31, 30.00, '2023-04-03 09:00:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (30, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (30, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (30, 95.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (31, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (31, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (31, 30.00, '2023-04-03 09:00:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (32, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (32, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (32, 96.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (33, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (33, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (33, 31.00, '2023-04-03 09:00:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (32, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (32, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (32, 96.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (33, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (33, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (33, 31.00, '2023-04-03 09:00:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (34, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (34, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (34, 97.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (35, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (35, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (35, 32.00, '2023-04-03 09:00:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (34, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (34, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (34, 97.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (35, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (35, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (35, 32.00, '2023-04-03 09:00:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (36, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (36, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (36, 98.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (37, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (37, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (37, 33.00, '2023-04-03 09:00:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (36, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (36, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (36, 98.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (37, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (37, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (37, 33.00, '2023-04-03 09:00:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (38, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (38, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (38, 99.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (39, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (39, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (39, 34.00, '2023-04-03 09:00:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (38, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (38, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (38, 99.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (39, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (39, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (39, 34.00, '2023-04-03 09:00:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (40, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (40, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (40, 100.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (41, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (41, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (41, 35.00, '2023-04-03 09:00:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (40, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (40, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (40, 100.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (41, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (41, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (41, 35.00, '2023-04-03 09:00:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (42, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (42, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (42, 101.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (43, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (43, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (43, 36.00, '2023-04-03 09:00:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (42, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (42, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (42, 101.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (43, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (43, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (43, 36.00, '2023-04-03 09:00:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (44, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (44, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (44, 102.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (45, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (45, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (45, 37.00, '2023-04-03 09:00:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (44, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (44, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (44, 102.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (45, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (45, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (45, 37.00, '2023-04-03 09:00:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (46, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (46, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (46, 103.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (47, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (47, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (47, 38.00, '2023-04-03 09:00:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (46, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (46, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (46, 103.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (47, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (47, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (47, 38.00, '2023-04-03 09:00:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (48, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (48, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (48, 104.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (49, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (49, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (49, 39.00, '2023-04-03 09:00:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (48, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (48, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (48, 104.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (49, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (49, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (49, 39.00, '2023-04-03 09:00:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (50, 10.50, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (50, 20.50, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (50, 105.00, '2023-04-03 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (51, 30.00, '2023-04-01 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (51, 25.00, '2023-04-02 09:00:00');
INSERT INTO Transactions (user_id, spend, transaction_date) VALUES (51, 40.00, '2023-04-03 09:00:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (50, 10.50, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (50, 20.50, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (50, 105.00, '2023-04-03 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (51, 30.00, '2023-04-01 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (51, 25.00, '2023-04-02 09:00:00');
INSERT INTO [Transactions] ([user_id], [spend], [transaction_date]) VALUES (51, 40.00, '2023-04-03 09:00:00');
```
