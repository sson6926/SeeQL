---
title: "Giao dịch hàng tháng II"
slug: "giao-dich-hang-thang-ii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["UNION", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| id | int |
| country | varchar |
| state | enum |
| amount | int |
| trans_date | date |

`id` là cột có các giá trị duy nhất của bảng này.  
Bảng này chứa thông tin về các giao dịch gửi đến hệ thống.  
Cột `state` là kiểu ENUM gồm các giá trị `["approved", "declined"]`.

Bảng: `Chargebacks`

| Column Name | Type |
| :--- | :--- |
| trans_id | int |
| trans_date | date |

`trans_id` là khóa ngoại tham chiếu đến cột `id` của bảng `Transactions`.  
Mỗi dòng ghi nhận một giao dịch bị bồi hoàn (chargeback) vào ngày `trans_date`. Mỗi giao dịch bị bồi hoàn tương ứng với một giao dịch đã được thực hiện trước đó trong bảng `Transactions` (kể cả giao dịch đó có trạng thái declined).

Viết truy vấn SQL để tìm cho mỗi tháng (`month` theo định dạng `'YYYY-MM'`) và mỗi quốc gia (`country`):
- Số lượng giao dịch thành công (`approved_count`) và tổng số tiền của chúng (`approved_amount`).
- Số lượng giao dịch bị bồi hoàn (`chargeback_count`) và tổng số tiền của chúng (`chargeback_amount`).

**Lưu ý**: Bỏ qua các dòng mà cả 4 chỉ số trên đều bằng 0 (chỉ hiển thị những tháng và quốc gia có ít nhất một giao dịch thành công hoặc một giao dịch bị bồi hoàn).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| id | country | state | amount | trans_date |
| :--- | :--- | :--- | :--- | :--- |
| 101 | US | approved | 1000 | 2019-05-18 |
| 102 | US | declined | 2000 | 2019-05-19 |
| 103 | US | approved | 3000 | 2019-06-10 |
| 104 | US | declined | 4000 | 2019-06-13 |
| 105 | US | approved | 5000 | 2019-06-15 |

Bảng `Chargebacks`:

| trans_id | trans_date |
| :--- | :--- |
| 102 | 2019-05-29 |
| 101 | 2019-06-30 |
| 105 | 2019-09-18 |

#### Kết quả đầu ra (Output):

| month | country | approved_count | approved_amount | chargeback_count | chargeback_amount |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2019-05 | US | 1 | 1000 | 1 | 2000 |
| 2019-06 | US | 2 | 8000 | 1 | 1000 |
| 2019-09 | US | 0 | 0 | 1 | 5000 |

#### Giải thích:

- Tháng 2019-05 tại US: Giao dịch 101 approved (1000); Giao dịch 102 bị chargeback vào ngày 29/05 (số tiền của giao dịch 102 là 2000). Do đó `approved_count = 1`, `approved_amount = 1000`, `chargeback_count = 1`, `chargeback_amount = 2000`.
- Tháng 2019-06 tại US: Giao dịch 103 và 105 approved (tổng 3000 + 5000 = 8000); Giao dịch 101 bị chargeback vào ngày 30/06 (số tiền 1000).
- Tháng 2019-09 tại US: Giao dịch 105 bị chargeback vào ngày 18/09 (số tiền 5000). Không có giao dịch approved nào trong tháng này.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH UnifiedEvents AS (
    SELECT
        DATE_FORMAT(trans_date, '%Y-%m') AS month,
        country,
        amount,
        'approved' AS type
    FROM Transactions
    WHERE state = 'approved'
    UNION ALL
    SELECT
        DATE_FORMAT(c.trans_date, '%Y-%m') AS month,
        t.country,
        t.amount,
        'chargeback' AS type
    FROM Chargebacks c
    JOIN Transactions t ON c.trans_id = t.id
)
SELECT
    month,
    country,
    SUM(CASE WHEN type = 'approved' THEN 1 ELSE 0 END) AS approved_count,
    SUM(CASE WHEN type = 'approved' THEN amount ELSE 0 END) AS approved_amount,
    SUM(CASE WHEN type = 'chargeback' THEN 1 ELSE 0 END) AS chargeback_count,
    SUM(CASE WHEN type = 'chargeback' THEN amount ELSE 0 END) AS chargeback_amount
FROM UnifiedEvents
GROUP BY month, country;
```

```sql:solution:mssql
WITH UnifiedEvents AS (
    SELECT
        FORMAT([trans_date], 'yyyy-MM') AS [month],
        [country],
        [amount],
        'approved' AS [type]
    FROM [Transactions]
    WHERE [state] = 'approved'
    UNION ALL
    SELECT
        FORMAT(c.[trans_date], 'yyyy-MM') AS [month],
        t.[country],
        t.[amount],
        'chargeback' AS [type]
    FROM [Chargebacks] c
    JOIN [Transactions] t ON c.[trans_id] = t.[id]
)
SELECT
    [month],
    [country],
    SUM(CASE WHEN [type] = 'approved' THEN 1 ELSE 0 END) AS [approved_count],
    SUM(CASE WHEN [type] = 'approved' THEN [amount] ELSE 0 END) AS [approved_amount],
    SUM(CASE WHEN [type] = 'chargeback' THEN 1 ELSE 0 END) AS [chargeback_count],
    SUM(CASE WHEN [type] = 'chargeback' THEN [amount] ELSE 0 END) AS [chargeback_amount]
FROM UnifiedEvents
GROUP BY [month], [country];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Transactions (
    id INT,
    country VARCHAR(4),
    state ENUM('approved', 'declined'),
    amount INT,
    trans_date DATE
);

CREATE TABLE IF NOT EXISTS Chargebacks (
    trans_id INT,
    trans_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [id] INT,
    [country] VARCHAR(4),
    [state] VARCHAR(20),
    [amount] INT,
    [trans_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Chargebacks')
CREATE TABLE [Chargebacks] (
    [trans_id] INT,
    [trans_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Transactions (id, country, state, amount, trans_date) values ('101', 'US', 'approved', '1000', '2019-05-18');
insert into Transactions (id, country, state, amount, trans_date) values ('102', 'US', 'declined', '2000', '2019-05-19');
insert into Transactions (id, country, state, amount, trans_date) values ('103', 'US', 'approved', '3000', '2019-06-10');
insert into Transactions (id, country, state, amount, trans_date) values ('104', 'US', 'declined', '4000', '2019-06-13');
insert into Transactions (id, country, state, amount, trans_date) values ('105', 'US', 'approved', '5000', '2019-06-15');
insert into Chargebacks (trans_id, trans_date) values ('102', '2019-05-29');
insert into Chargebacks (trans_id, trans_date) values ('101', '2019-06-30');
insert into Chargebacks (trans_id, trans_date) values ('105', '2019-09-18');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (101, 'US', 'approved', 1000, '2019-05-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (102, 'US', 'declined', 2000, '2019-05-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (103, 'US', 'approved', 3000, '2019-06-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (104, 'US', 'declined', 4000, '2019-06-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (105, 'US', 'approved', 5000, '2019-06-15');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (102, '2019-05-29');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (101, '2019-06-30');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (105, '2019-09-18');
```

```testcase:002-sample:sample:mysql
insert into Transactions (id, country, state, amount, trans_date) values ('101', 'US', 'approved', '1000', '2019-05-18');
insert into Transactions (id, country, state, amount, trans_date) values ('101', 'US', 'approved', '1000', '2019-05-18');
insert into Transactions (id, country, state, amount, trans_date) values ('102', 'US', 'declined', '2000', '2019-05-19');
insert into Transactions (id, country, state, amount, trans_date) values ('102', 'US', 'declined', '2000', '2019-05-19');
insert into Transactions (id, country, state, amount, trans_date) values ('103', 'US', 'approved', '3000', '2019-06-10');
insert into Transactions (id, country, state, amount, trans_date) values ('103', 'US', 'approved', '3000', '2019-06-10');
insert into Transactions (id, country, state, amount, trans_date) values ('104', 'US', 'declined', '4000', '2019-06-13');
insert into Transactions (id, country, state, amount, trans_date) values ('104', 'US', 'declined', '4000', '2019-06-13');
insert into Transactions (id, country, state, amount, trans_date) values ('105', 'US', 'approved', '5000', '2019-06-15');
insert into Transactions (id, country, state, amount, trans_date) values ('105', 'US', 'approved', '5000', '2019-06-15');
insert into Chargebacks (trans_id, trans_date) values ('102', '2019-05-29');
insert into Chargebacks (trans_id, trans_date) values ('102', '2019-05-29');
insert into Chargebacks (trans_id, trans_date) values ('101', '2019-06-30');
insert into Chargebacks (trans_id, trans_date) values ('101', '2019-06-30');
insert into Chargebacks (trans_id, trans_date) values ('105', '2019-09-18');
insert into Chargebacks (trans_id, trans_date) values ('105', '2019-09-18');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (101, 'US', 'approved', 1000, '2019-05-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (101, 'US', 'approved', 1000, '2019-05-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (102, 'US', 'declined', 2000, '2019-05-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (102, 'US', 'declined', 2000, '2019-05-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (103, 'US', 'approved', 3000, '2019-06-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (103, 'US', 'approved', 3000, '2019-06-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (104, 'US', 'declined', 4000, '2019-06-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (104, 'US', 'declined', 4000, '2019-06-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (105, 'US', 'approved', 5000, '2019-06-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (105, 'US', 'approved', 5000, '2019-06-15');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (102, '2019-05-29');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (102, '2019-05-29');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (101, '2019-06-30');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (101, '2019-06-30');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (105, '2019-09-18');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (105, '2019-09-18');
```

```testcase:003-hidden:hidden:mysql
insert into Transactions (id, country, state, amount, trans_date) values ('101', 'US', 'approved', '1000', '2019-05-18');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (101, 'US', 'approved', 1000, '2019-05-18');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'declined', 1000, '2019-05-01');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-05-15');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'declined', 1000, '2019-05-01');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-05-15');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 2309, '2019-07-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'approved', 2394, '2019-07-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 805, '2019-07-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'declined', 3414, '2019-05-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'approved', 2995, '2019-07-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'DE', 'approved', 3175, '2019-06-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'US', 'declined', 3650, '2019-05-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'DE', 'declined', 3303, '2019-05-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'CA', 'declined', 1094, '2019-06-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'DE', 'approved', 2459, '2019-07-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'CA', 'approved', 822, '2019-07-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'US', 'approved', 3079, '2019-05-02');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-09-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-08-26');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-05-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (9, '2019-06-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (12, '2019-09-23');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 2309, '2019-07-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'approved', 2394, '2019-07-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 805, '2019-07-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'declined', 3414, '2019-05-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'approved', 2995, '2019-07-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'DE', 'approved', 3175, '2019-06-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'US', 'declined', 3650, '2019-05-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'DE', 'declined', 3303, '2019-05-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'CA', 'declined', 1094, '2019-06-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'DE', 'approved', 2459, '2019-07-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'CA', 'approved', 822, '2019-07-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'US', 'approved', 3079, '2019-05-02');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-09-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-08-26');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-05-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (9, '2019-06-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (12, '2019-09-23');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'declined', 1800, '2019-07-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'declined', 986, '2019-07-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 3677, '2019-06-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'CA', 'declined', 1059, '2019-06-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'approved', 3224, '2019-05-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'approved', 1604, '2019-06-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 2972, '2019-07-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'CA', 'declined', 1560, '2019-07-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'FR', 'approved', 2312, '2019-07-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'approved', 2311, '2019-05-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'DE', 'approved', 532, '2019-07-19');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-09-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-09-25');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-06-27');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-06-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-08-28');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'declined', 1800, '2019-07-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'declined', 986, '2019-07-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 3677, '2019-06-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'CA', 'declined', 1059, '2019-06-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'approved', 3224, '2019-05-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'approved', 1604, '2019-06-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 2972, '2019-07-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'CA', 'declined', 1560, '2019-07-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'FR', 'approved', 2312, '2019-07-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'approved', 2311, '2019-05-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'DE', 'approved', 532, '2019-07-19');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-09-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-09-25');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-06-27');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-06-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-08-28');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'approved', 544, '2019-06-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'approved', 1154, '2019-06-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 1519, '2019-07-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'declined', 776, '2019-07-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'approved', 732, '2019-07-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'DE', 'approved', 544, '2019-06-18');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-06-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-07-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-07-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-08-26');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'approved', 544, '2019-06-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'approved', 1154, '2019-06-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 1519, '2019-07-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'declined', 776, '2019-07-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'approved', 732, '2019-07-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'DE', 'approved', 544, '2019-06-18');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-06-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-07-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-07-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-08-26');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'declined', 3339, '2019-05-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 3478, '2019-06-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 2986, '2019-05-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'CA', 'approved', 2206, '2019-05-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'approved', 795, '2019-07-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'US', 'approved', 2945, '2019-07-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'approved', 3561, '2019-06-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'FR', 'declined', 2100, '2019-06-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'US', 'declined', 1086, '2019-06-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'DE', 'declined', 2105, '2019-05-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'CA', 'approved', 3563, '2019-07-10');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-09-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-05-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-09-25');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-08-26');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-06-25');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'declined', 3339, '2019-05-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 3478, '2019-06-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 2986, '2019-05-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'CA', 'approved', 2206, '2019-05-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'approved', 795, '2019-07-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'US', 'approved', 2945, '2019-07-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'approved', 3561, '2019-06-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'FR', 'declined', 2100, '2019-06-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'US', 'declined', 1086, '2019-06-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'DE', 'declined', 2105, '2019-05-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'CA', 'approved', 3563, '2019-07-10');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-09-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-05-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-09-25');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-08-26');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-06-25');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'declined', 1241, '2019-05-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'approved', 1096, '2019-06-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 2836, '2019-05-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 1495, '2019-05-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'declined', 3056, '2019-05-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'FR', 'approved', 778, '2019-07-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'US', 'approved', 3267, '2019-06-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'FR', 'approved', 2400, '2019-07-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'DE', 'declined', 1894, '2019-07-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'CA', 'approved', 3061, '2019-06-08');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-08-24');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-05-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-07-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-09-25');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'declined', 1241, '2019-05-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'approved', 1096, '2019-06-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 2836, '2019-05-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 1495, '2019-05-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'declined', 3056, '2019-05-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'FR', 'approved', 778, '2019-07-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'US', 'approved', 3267, '2019-06-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'FR', 'approved', 2400, '2019-07-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'DE', 'declined', 1894, '2019-07-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'CA', 'approved', 3061, '2019-06-08');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-08-24');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-05-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-07-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-09-25');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'declined', 3153, '2019-07-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 3325, '2019-05-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 1599, '2019-07-18');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'declined', 2412, '2019-06-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'declined', 3136, '2019-05-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'FR', 'declined', 2046, '2019-07-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'declined', 1977, '2019-06-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'US', 'approved', 3575, '2019-06-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'DE', 'approved', 3844, '2019-07-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'US', 'declined', 818, '2019-06-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'US', 'approved', 514, '2019-06-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'DE', 'approved', 2176, '2019-07-14');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'declined', 3153, '2019-07-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 3325, '2019-05-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 1599, '2019-07-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'declined', 2412, '2019-06-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'declined', 3136, '2019-05-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'FR', 'declined', 2046, '2019-07-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'declined', 1977, '2019-06-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'US', 'approved', 3575, '2019-06-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'DE', 'approved', 3844, '2019-07-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'US', 'declined', 818, '2019-06-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'US', 'approved', 514, '2019-06-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'DE', 'approved', 2176, '2019-07-14');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'approved', 3825, '2019-05-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'declined', 2911, '2019-06-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'declined', 1096, '2019-05-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'approved', 2069, '2019-06-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'approved', 1069, '2019-05-14');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-06-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-09-25');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'approved', 3825, '2019-05-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'declined', 2911, '2019-06-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'declined', 1096, '2019-05-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'approved', 2069, '2019-06-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'approved', 1069, '2019-05-14');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-06-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-09-25');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 893, '2019-07-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'declined', 3021, '2019-05-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'declined', 3057, '2019-06-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 1055, '2019-05-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'declined', 3912, '2019-07-14');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-09-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-09-24');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-07-27');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 893, '2019-07-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'declined', 3021, '2019-05-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'declined', 3057, '2019-06-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 1055, '2019-05-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'declined', 3912, '2019-07-14');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-09-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-09-24');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-07-27');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 1104, '2019-07-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'approved', 1568, '2019-07-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'declined', 3455, '2019-05-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'approved', 3222, '2019-06-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'approved', 2022, '2019-07-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'FR', 'declined', 1849, '2019-05-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'approved', 3652, '2019-05-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'CA', 'declined', 1429, '2019-07-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'US', 'approved', 3262, '2019-06-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'US', 'approved', 1183, '2019-05-05');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-07-27');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-06-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-05-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-08-25');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 1104, '2019-07-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'approved', 1568, '2019-07-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'declined', 3455, '2019-05-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'approved', 3222, '2019-06-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'approved', 2022, '2019-07-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'FR', 'declined', 1849, '2019-05-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'approved', 3652, '2019-05-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'CA', 'declined', 1429, '2019-07-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'US', 'approved', 3262, '2019-06-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'US', 'approved', 1183, '2019-05-05');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-07-27');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-06-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-05-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-08-25');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 1413, '2019-06-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'CA', 'approved', 1574, '2019-05-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'approved', 2478, '2019-06-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'approved', 1968, '2019-07-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'declined', 3249, '2019-07-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'DE', 'approved', 989, '2019-07-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'approved', 1418, '2019-05-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'CA', 'declined', 2210, '2019-06-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'US', 'approved', 1260, '2019-05-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'DE', 'declined', 549, '2019-05-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'CA', 'declined', 910, '2019-05-08');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-09-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-09-27');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-08-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-09-26');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (7, '2019-09-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-09-24');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (9, '2019-05-24');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 1413, '2019-06-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'CA', 'approved', 1574, '2019-05-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'approved', 2478, '2019-06-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'approved', 1968, '2019-07-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'declined', 3249, '2019-07-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'DE', 'approved', 989, '2019-07-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'approved', 1418, '2019-05-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'CA', 'declined', 2210, '2019-06-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'US', 'approved', 1260, '2019-05-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'DE', 'declined', 549, '2019-05-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'CA', 'declined', 910, '2019-05-08');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-09-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-09-27');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-08-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-09-26');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (7, '2019-09-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-09-24');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (9, '2019-05-24');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'declined', 3790, '2019-05-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 3172, '2019-06-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'declined', 608, '2019-05-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 2601, '2019-07-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'declined', 3723, '2019-07-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 941, '2019-07-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 1980, '2019-06-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'US', 'declined', 1969, '2019-05-03');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-08-27');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (7, '2019-08-28');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'declined', 3790, '2019-05-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 3172, '2019-06-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'declined', 608, '2019-05-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 2601, '2019-07-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'declined', 3723, '2019-07-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 941, '2019-07-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 1980, '2019-06-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'US', 'declined', 1969, '2019-05-03');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-08-27');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (7, '2019-08-28');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 2455, '2019-07-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 3433, '2019-05-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'approved', 2907, '2019-06-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'approved', 3617, '2019-05-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'declined', 3689, '2019-06-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'approved', 751, '2019-07-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'FR', 'approved', 1353, '2019-05-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'DE', 'declined', 2765, '2019-05-01');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-08-24');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-08-26');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (7, '2019-05-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-08-24');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 2455, '2019-07-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 3433, '2019-05-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'approved', 2907, '2019-06-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'approved', 3617, '2019-05-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'declined', 3689, '2019-06-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'approved', 751, '2019-07-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'FR', 'approved', 1353, '2019-05-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'DE', 'declined', 2765, '2019-05-01');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-08-24');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-08-26');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (7, '2019-05-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-08-24');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 2733, '2019-06-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'CA', 'declined', 1706, '2019-07-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'approved', 3918, '2019-05-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 999, '2019-05-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'approved', 3145, '2019-07-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 896, '2019-07-16');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-07-27');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-09-27');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-08-23');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 2733, '2019-06-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'CA', 'declined', 1706, '2019-07-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'approved', 3918, '2019-05-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 999, '2019-05-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'approved', 3145, '2019-07-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 896, '2019-07-16');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-07-27');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-09-27');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-08-23');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'approved', 2097, '2019-05-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'declined', 3028, '2019-06-18');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'approved', 1435, '2019-06-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 1297, '2019-06-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'declined', 3181, '2019-07-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'US', 'declined', 2171, '2019-05-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'US', 'approved', 2401, '2019-05-18');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'FR', 'approved', 3762, '2019-06-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'US', 'approved', 3511, '2019-05-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'CA', 'approved', 3818, '2019-05-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'DE', 'declined', 565, '2019-06-17');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-08-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-08-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-09-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (11, '2019-06-22');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'approved', 2097, '2019-05-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'declined', 3028, '2019-06-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'approved', 1435, '2019-06-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 1297, '2019-06-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'declined', 3181, '2019-07-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'US', 'declined', 2171, '2019-05-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'US', 'approved', 2401, '2019-05-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'FR', 'approved', 3762, '2019-06-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'US', 'approved', 3511, '2019-05-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'CA', 'approved', 3818, '2019-05-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'DE', 'declined', 565, '2019-06-17');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-08-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-08-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-09-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (11, '2019-06-22');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'declined', 3173, '2019-05-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 1903, '2019-05-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'declined', 3346, '2019-06-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'declined', 1629, '2019-06-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'approved', 1597, '2019-06-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'FR', 'declined', 3121, '2019-07-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'US', 'declined', 1588, '2019-05-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'DE', 'declined', 1232, '2019-06-18');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-05-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-09-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-09-26');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'declined', 3173, '2019-05-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 1903, '2019-05-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'declined', 3346, '2019-06-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'declined', 1629, '2019-06-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'approved', 1597, '2019-06-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'FR', 'declined', 3121, '2019-07-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'US', 'declined', 1588, '2019-05-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'DE', 'declined', 1232, '2019-06-18');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-05-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-09-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-09-26');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 1581, '2019-06-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 665, '2019-06-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 2752, '2019-06-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'declined', 3859, '2019-06-18');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'approved', 3010, '2019-06-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'approved', 2381, '2019-05-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 2525, '2019-05-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'FR', 'declined', 2514, '2019-07-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'CA', 'declined', 2412, '2019-07-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'declined', 3506, '2019-05-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'DE', 'approved', 3839, '2019-06-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'DE', 'approved', 1037, '2019-05-12');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-06-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (12, '2019-08-24');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 1581, '2019-06-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 665, '2019-06-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 2752, '2019-06-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'declined', 3859, '2019-06-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'approved', 3010, '2019-06-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'approved', 2381, '2019-05-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 2525, '2019-05-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'FR', 'declined', 2514, '2019-07-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'CA', 'declined', 2412, '2019-07-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'declined', 3506, '2019-05-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'DE', 'approved', 3839, '2019-06-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'DE', 'approved', 1037, '2019-05-12');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-06-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (12, '2019-08-24');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 2292, '2019-06-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'declined', 3375, '2019-06-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'approved', 1847, '2019-07-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'approved', 3497, '2019-06-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'declined', 735, '2019-07-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 3458, '2019-06-17');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-06-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (6, '2019-06-25');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 2292, '2019-06-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'declined', 3375, '2019-06-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'approved', 1847, '2019-07-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'approved', 3497, '2019-06-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'declined', 735, '2019-07-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 3458, '2019-06-17');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-06-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (6, '2019-06-25');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 1402, '2019-05-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'declined', 666, '2019-05-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'declined', 1339, '2019-06-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 1679, '2019-07-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'approved', 2948, '2019-05-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 1847, '2019-06-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 2917, '2019-05-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'FR', 'declined', 2494, '2019-07-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'DE', 'declined', 1956, '2019-06-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'approved', 2799, '2019-05-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'CA', 'declined', 548, '2019-06-01');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-08-28');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-08-26');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (7, '2019-09-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (8, '2019-09-27');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 1402, '2019-05-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'declined', 666, '2019-05-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'declined', 1339, '2019-06-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 1679, '2019-07-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'approved', 2948, '2019-05-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 1847, '2019-06-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 2917, '2019-05-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'FR', 'declined', 2494, '2019-07-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'DE', 'declined', 1956, '2019-06-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'approved', 2799, '2019-05-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'CA', 'declined', 548, '2019-06-01');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-08-28');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-08-26');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (7, '2019-09-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (8, '2019-09-27');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 2820, '2019-06-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'approved', 1236, '2019-05-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'declined', 1325, '2019-06-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'approved', 3488, '2019-07-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'declined', 643, '2019-05-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 2733, '2019-06-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'FR', 'approved', 3955, '2019-05-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'US', 'declined', 2587, '2019-05-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'DE', 'approved', 3114, '2019-07-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'declined', 2048, '2019-06-01');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-08-25');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-08-24');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-06-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-07-23');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (5, '2019-08-23');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 2820, '2019-06-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'approved', 1236, '2019-05-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'declined', 1325, '2019-06-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'approved', 3488, '2019-07-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'declined', 643, '2019-05-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 2733, '2019-06-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'FR', 'approved', 3955, '2019-05-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'US', 'declined', 2587, '2019-05-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'DE', 'approved', 3114, '2019-07-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'declined', 2048, '2019-06-01');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-08-25');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-08-24');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-06-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-07-23');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (5, '2019-08-23');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'approved', 971, '2019-07-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'declined', 896, '2019-05-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'approved', 2279, '2019-07-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'approved', 1642, '2019-05-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'declined', 3264, '2019-05-05');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (1, '2019-07-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (2, '2019-09-22');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (3, '2019-09-21');
INSERT INTO Chargebacks (trans_id, trans_date) VALUES (4, '2019-05-23');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'approved', 971, '2019-07-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'declined', 896, '2019-05-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'approved', 2279, '2019-07-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'approved', 1642, '2019-05-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'declined', 3264, '2019-05-05');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (1, '2019-07-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (2, '2019-09-22');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (3, '2019-09-21');
INSERT INTO [Chargebacks] ([trans_id], [trans_date]) VALUES (4, '2019-05-23');
```