---
title: "Khách hàng có số giao dịch vào các ngày liên tiếp nhiều nhất"
slug: "khach-hang-co-so-giao-dich-vao-cac-ngay-lien-tiep-nhieu-nhat"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "GROUP BY", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| customer_id | int |
| transaction_date | date |
| amount | int |

`transaction_id` là cột chứa các giá trị duy nhất của bảng này.  
Mỗi dòng chứa thông tin về các giao dịch bao gồm cặp duy nhất `(customer_id, transaction_date)` cùng với mã khách hàng và số tiền giao dịch (`amount`).

Viết một giải pháp SQL để tìm tất cả các `customer_id` có số lượng giao dịch vào các ngày liên tiếp đạt mức **nhiều nhất** (chuỗi ngày liên tiếp có giao dịch dài nhất).

Nếu có nhiều khách hàng cùng đạt chuỗi ngày liên tiếp dài nhất này, hãy trả về tất cả bọn họ.

Trả về bảng kết quả được sắp xếp theo `customer_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| transaction_id | customer_id | transaction_date | amount |
| :--- | :--- | :--- | :--- |
| 1 | 101 | 2023-05-01 | 100 |
| 2 | 101 | 2023-05-02 | 150 |
| 3 | 101 | 2023-05-03 | 200 |
| 4 | 102 | 2023-05-01 | 50 |
| 5 | 102 | 2023-05-03 | 100 |
| 6 | 102 | 2023-05-04 | 200 |
| 7 | 105 | 2023-05-01 | 100 |
| 8 | 105 | 2023-05-02 | 150 |
| 9 | 105 | 2023-05-03 | 200 |

#### Kết quả đầu ra (Output):

| customer_id |
| :--- |
| 101 |
| 105 |

#### Giải thích:

- Khách hàng 101 có chuỗi 3 ngày giao dịch liên tiếp (từ ngày 01 đến 03 tháng 5).
- Khách hàng 102 có tổng cộng 3 giao dịch, nhưng chuỗi liên tiếp dài nhất chỉ là 2 ngày (ngày 03 và 04 tháng 5).
- Khách hàng 105 có chuỗi 3 ngày giao dịch liên tiếp (từ ngày 01 đến 03 tháng 5).
- Số ngày giao dịch liên tiếp nhiều nhất là 3, đạt được bởi cả khách hàng 101 và 105.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH s AS (
    SELECT
        customer_id,
        DATE_SUB(
            transaction_date,
            INTERVAL ROW_NUMBER() OVER (
                PARTITION BY customer_id
                ORDER BY transaction_date ASC
            ) DAY
        ) AS grp
    FROM Transactions
),
t AS (
    SELECT customer_id, grp, COUNT(*) AS cnt
    FROM s
    GROUP BY customer_id, grp
)
SELECT DISTINCT customer_id
FROM t
WHERE cnt = (SELECT MAX(cnt) FROM t)
ORDER BY customer_id ASC;
```

```sql:solution:mssql
WITH s AS (
    SELECT
        [customer_id],
        DATEADD(
            day,
            -ROW_NUMBER() OVER (
                PARTITION BY [customer_id]
                ORDER BY [transaction_date] ASC
            ),
            [transaction_date]
        ) AS grp
    FROM [Transactions]
),
t AS (
    SELECT [customer_id], grp, COUNT(*) AS cnt
    FROM s
    GROUP BY [customer_id], grp
)
SELECT DISTINCT [customer_id]
FROM t
WHERE cnt = (SELECT MAX(cnt) FROM t)
ORDER BY [customer_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Transactions (
    transaction_id INT,
    customer_id INT,
    transaction_date DATE,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Transactions')
CREATE TABLE [Transactions] (
    [transaction_id] INT,
    [customer_id] INT,
    [transaction_date] DATE,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 101, '2023-05-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 101, '2023-05-02', 150);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 101, '2023-05-03', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 102, '2023-05-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 102, '2023-05-03', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 102, '2023-05-04', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 105, '2023-05-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 105, '2023-05-02', 150);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 105, '2023-05-03', 200);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 101, '2023-05-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 101, '2023-05-02', 150);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 101, '2023-05-03', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 102, '2023-05-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 102, '2023-05-03', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 102, '2023-05-04', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 105, '2023-05-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 105, '2023-05-02', 150);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 105, '2023-05-03', 200);
```

```testcase:002-sample:sample:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-01-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-01-02', 60);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 2, '2023-01-01', 70);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-01-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-01-02', 60);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 2, '2023-01-01', 70);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 10, '2023-02-01', 100);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 10, '2023-02-01', 100);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-03-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 2, '2023-03-05', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 3, '2023-03-10', 30);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-03-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 2, '2023-03-05', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 3, '2023-03-10', 30);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-04-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-04-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-04-10', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2023-04-11', 40);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-04-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-04-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-04-10', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2023-04-11', 40);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 5, '2023-05-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 5, '2023-05-02', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 5, '2023-05-03', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 5, '2023-05-04', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 5, '2023-05-05', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 6, '2023-05-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 6, '2023-05-02', 100);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 5, '2023-05-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 5, '2023-05-02', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 5, '2023-05-03', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 5, '2023-05-04', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 5, '2023-05-05', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 6, '2023-05-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 6, '2023-05-02', 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-01-30', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-01-31', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-02-01', 30);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-01-30', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-01-31', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-02-01', 30);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 2, '2024-02-28', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 2, '2024-02-29', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 2, '2024-03-01', 30);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 2, '2024-02-28', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 2, '2024-02-29', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 2, '2024-03-01', 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 3, '2023-12-31', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 3, '2024-01-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 4, '2023-12-31', 50);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 3, '2023-12-31', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 3, '2024-01-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 4, '2023-12-31', 50);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 999999, '2023-06-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 999999, '2023-06-02', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 888888, '2023-06-01', 100);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 999999, '2023-06-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 999999, '2023-06-02', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 888888, '2023-06-01', 100);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-07-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-07-02', 20);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-07-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-07-02', 20);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-08-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-08-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-08-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 2, '2023-08-05', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 2, '2023-08-06', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 2, '2023-08-07', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 3, '2023-08-10', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 3, '2023-08-11', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 3, '2023-08-12', 30);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-08-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-08-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-08-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 2, '2023-08-05', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 2, '2023-08-06', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 2, '2023-08-07', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 3, '2023-08-10', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 3, '2023-08-11', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 3, '2023-08-12', 30);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 10, '2023-09-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 10, '2023-09-02', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 10, '2023-09-03', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 10, '2023-09-04', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 10, '2023-09-05', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 10, '2023-09-06', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 10, '2023-09-07', 100);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 10, '2023-09-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 10, '2023-09-02', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 10, '2023-09-03', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 10, '2023-09-04', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 10, '2023-09-05', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 10, '2023-09-06', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 10, '2023-09-07', 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-10-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-10-03', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-10-05', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2023-10-07', 40);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-10-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-10-03', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-10-05', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2023-10-07', 40);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-11-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-11-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-11-05', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2023-11-06', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 1, '2023-11-09', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 1, '2023-11-10', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 2, '2023-11-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 2, '2023-11-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 2, '2023-11-03', 30);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-11-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-11-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-11-05', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2023-11-06', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 1, '2023-11-09', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 1, '2023-11-10', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 2, '2023-11-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 2, '2023-11-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 2, '2023-11-03', 30);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2020-01-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2020-01-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2024-01-01', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2024-01-02', 40);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2020-01-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2020-01-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2024-01-01', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2024-01-02', 40);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-02-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 2, '2024-02-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 3, '2024-02-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 4, '2024-02-04', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2024-02-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 2, '2024-02-03', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 3, '2024-02-04', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 4, '2024-02-05', 20);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-02-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 2, '2024-02-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 3, '2024-02-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 4, '2024-02-04', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2024-02-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 2, '2024-02-03', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 3, '2024-02-04', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 4, '2024-02-05', 20);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 100, '2024-03-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 100, '2024-03-02', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 100, '2024-03-03', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 100, '2024-03-04', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 100, '2024-03-05', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 100, '2024-03-06', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 100, '2024-03-07', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 100, '2024-03-08', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 100, '2024-03-09', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (10, 100, '2024-03-10', 50);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 100, '2024-03-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 100, '2024-03-02', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 100, '2024-03-03', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 100, '2024-03-04', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 100, '2024-03-05', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 100, '2024-03-06', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 100, '2024-03-07', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 100, '2024-03-08', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 100, '2024-03-09', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (10, 100, '2024-03-10', 50);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-04-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2024-04-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2024-04-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2024-04-04', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 2, '2024-04-01', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 2, '2024-04-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 2, '2024-04-03', 20);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-04-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2024-04-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2024-04-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2024-04-04', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 2, '2024-04-01', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 2, '2024-04-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 2, '2024-04-03', 20);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 30, '2024-05-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 30, '2024-05-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 20, '2024-05-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 20, '2024-05-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 10, '2024-05-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 10, '2024-05-02', 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 30, '2024-05-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 30, '2024-05-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 20, '2024-05-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 20, '2024-05-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 10, '2024-05-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 10, '2024-05-02', 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 7, '2024-06-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 7, '2024-06-02', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 7, '2024-06-03', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 7, '2024-06-04', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 7, '2024-06-05', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 7, '2024-06-06', 100);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 7, '2024-06-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 7, '2024-06-02', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 7, '2024-06-03', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 7, '2024-06-04', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 7, '2024-06-05', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 7, '2024-06-06', 100);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 2, '2024-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 2, '2024-07-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 3, '2024-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 3, '2024-07-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 3, '2024-07-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 4, '2024-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 4, '2024-07-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 4, '2024-07-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (10, 4, '2024-07-04', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (11, 5, '2024-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (12, 5, '2024-07-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (13, 5, '2024-07-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (14, 5, '2024-07-04', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (15, 5, '2024-07-05', 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 2, '2024-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 2, '2024-07-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 3, '2024-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 3, '2024-07-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 3, '2024-07-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 4, '2024-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 4, '2024-07-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 4, '2024-07-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (10, 4, '2024-07-04', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (11, 5, '2024-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (12, 5, '2024-07-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (13, 5, '2024-07-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (14, 5, '2024-07-04', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (15, 5, '2024-07-05', 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-08-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2024-08-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2024-08-04', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2024-08-05', 10);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-08-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2024-08-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2024-08-04', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2024-08-05', 10);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 42, '2024-09-01', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 42, '2024-09-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 42, '2024-09-03', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 42, '2024-09-04', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 42, '2024-09-05', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 42, '2024-09-06', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 42, '2024-09-07', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 42, '2024-09-08', 20);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 42, '2024-09-01', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 42, '2024-09-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 42, '2024-09-03', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 42, '2024-09-04', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 42, '2024-09-05', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 42, '2024-09-06', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 42, '2024-09-07', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 42, '2024-09-08', 20);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-10-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2024-10-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2024-10-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 2, '2024-10-05', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 2, '2024-10-06', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 2, '2024-10-07', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 2, '2024-10-08', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 3, '2024-10-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 3, '2024-10-02', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (10, 3, '2024-10-03', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (11, 3, '2024-10-04', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (12, 4, '2024-10-10', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (13, 5, '2024-10-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (14, 5, '2024-10-02', 10);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-10-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2024-10-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2024-10-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 2, '2024-10-05', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 2, '2024-10-06', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 2, '2024-10-07', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 2, '2024-10-08', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 3, '2024-10-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 3, '2024-10-02', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (10, 3, '2024-10-03', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (11, 3, '2024-10-04', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (12, 4, '2024-10-10', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (13, 5, '2024-10-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (14, 5, '2024-10-02', 10);
```
