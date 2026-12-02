---
title: "Các giao dịch liên tiếp có số tiền tăng dần"
slug: "cac-giao-dich-lien-tiep-co-so-tien-tang-dan"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "JOIN", "GROUP BY"]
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

`transaction_id` là khóa chính của bảng này.  
Mỗi dòng chứa thông tin về các giao dịch bao gồm cặp duy nhất `(customer_id, transaction_date)` cùng với mã khách hàng và số tiền giao dịch (`amount`).

Viết một câu truy vấn SQL để tìm những khách hàng đã thực hiện các giao dịch liên tiếp với số tiền (`amount`) tăng dần trong **ít nhất 3 ngày liên tiếp**.

Bao gồm các cột:
- `customer_id`: Mã khách hàng.
- `consecutive_start`: Ngày bắt đầu của chuỗi giao dịch liên tiếp tăng dần.
- `consecutive_end`: Ngày kết thúc của chuỗi giao dịch liên tiếp tăng dần.

Một khách hàng có thể có nhiều chuỗi giao dịch liên tiếp tăng dần thỏa mãn điều kiện.

Trả về bảng kết quả được sắp xếp theo `customer_id` theo thứ tự tăng dần, sau đó theo `consecutive_start` theo **thứ tự tăng dần**.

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
| 10 | 105 | 2023-05-04 | 300 |
| 11 | 105 | 2023-05-12 | 250 |
| 12 | 105 | 2023-05-13 | 260 |
| 13 | 105 | 2023-05-14 | 270 |

#### Kết quả đầu ra (Output):

| customer_id | consecutive_start | consecutive_end |
| :--- | :--- | :--- |
| 101 | 2023-05-01 | 2023-05-03 |
| 105 | 2023-05-01 | 2023-05-04 |
| 105 | 2023-05-12 | 2023-05-14 |

#### Giải thích:

- Khách hàng 101 có các giao dịch liên tiếp tăng dần từ 2023-05-01 đến 2023-05-03 (3 ngày liên tiếp, 100 < 150 < 200).
- Khách hàng 102 không có 3 ngày liên tiếp nào thỏa mãn (ngày 2023-05-01 nhảy sang 2023-05-03).
- Khách hàng 105 có hai chuỗi thỏa mãn: từ 2023-05-01 đến 2023-05-04 (4 ngày liên tiếp) và từ 2023-05-12 đến 2023-05-14 (3 ngày liên tiếp).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT
        t1.customer_id,
        t1.transaction_date,
        SUM(
            CASE
                WHEN t2.customer_id IS NULL THEN 1
                ELSE 0
            END
        ) OVER (ORDER BY t1.customer_id, t1.transaction_date) AS grp
    FROM Transactions t1
    LEFT JOIN Transactions t2
        ON t1.customer_id = t2.customer_id
        AND t1.amount > t2.amount
        AND DATEDIFF(t1.transaction_date, t2.transaction_date) = 1
)
SELECT
    customer_id,
    MIN(transaction_date) AS consecutive_start,
    MAX(transaction_date) AS consecutive_end
FROM T
GROUP BY customer_id, grp
HAVING COUNT(*) >= 3
ORDER BY customer_id ASC, consecutive_start ASC;
```

```sql:solution:mssql
WITH T AS (
    SELECT
        t1.[customer_id],
        t1.[transaction_date],
        SUM(
            CASE
                WHEN t2.[customer_id] IS NULL THEN 1
                ELSE 0
            END
        ) OVER (ORDER BY t1.[customer_id], t1.[transaction_date]) AS grp
    FROM [Transactions] t1
    LEFT JOIN [Transactions] t2
        ON t1.[customer_id] = t2.[customer_id]
        AND t1.[amount] > t2.[amount]
        AND DATEDIFF(day, t2.[transaction_date], t1.[transaction_date]) = 1
)
SELECT
    [customer_id],
    MIN([transaction_date]) AS consecutive_start,
    MAX([transaction_date]) AS consecutive_end
FROM T
GROUP BY [customer_id], grp
HAVING COUNT(*) >= 3
ORDER BY [customer_id] ASC, consecutive_start ASC;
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
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (10, 105, '2023-05-04', 300);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (11, 105, '2023-05-12', 250);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (12, 105, '2023-05-13', 260);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (13, 105, '2023-05-14', 270);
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
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (10, 105, '2023-05-04', 300);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (11, 105, '2023-05-12', 250);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (12, 105, '2023-05-13', 260);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (13, 105, '2023-05-14', 270);
```

```testcase:002-sample:sample:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-01-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-01-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-01-03', 30);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-01-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-01-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-01-03', 30);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-02-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-02-02', 20);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-02-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-02-02', 20);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-03-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-03-02', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-03-03', 150);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-03-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-03-02', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-03-03', 150);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-03-01', 300);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-03-02', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-03-03', 100);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-03-01', 300);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-03-02', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-03-03', 100);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 2, '2023-04-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 2, '2023-04-02', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 2, '2023-04-03', 300);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 2, '2023-04-04', 400);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 2, '2023-04-05', 500);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 2, '2023-04-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 2, '2023-04-02', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 2, '2023-04-03', 300);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 2, '2023-04-04', 400);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 2, '2023-04-05', 500);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 3, '2023-05-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 3, '2023-05-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 3, '2023-05-04', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 3, '2023-05-05', 40);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 3, '2023-05-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 3, '2023-05-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 3, '2023-05-04', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 3, '2023-05-05', 40);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 10, '2023-06-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 10, '2023-06-02', 60);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 10, '2023-06-03', 70);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 20, '2023-06-05', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 20, '2023-06-06', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 20, '2023-06-07', 30);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 10, '2023-06-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 10, '2023-06-02', 60);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 10, '2023-06-03', 70);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 20, '2023-06-05', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 20, '2023-06-06', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 20, '2023-06-07', 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 5, '2023-01-30', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 5, '2023-01-31', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 5, '2023-02-01', 300);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 5, '2023-01-30', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 5, '2023-01-31', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 5, '2023-02-01', 300);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 6, '2024-02-28', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 6, '2024-02-29', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 6, '2024-03-01', 30);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 6, '2024-02-28', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 6, '2024-02-29', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 6, '2024-03-01', 30);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 7, '2023-12-30', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 7, '2023-12-31', 60);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 7, '2024-01-01', 70);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 7, '2023-12-30', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 7, '2023-12-31', 60);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 7, '2024-01-01', 70);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 8, '2023-07-01', 1001);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 8, '2023-07-02', 1002);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 8, '2023-07-03', 1003);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 8, '2023-07-01', 1001);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 8, '2023-07-02', 1002);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 8, '2023-07-03', 1003);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 9, '2023-08-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 9, '2023-08-02', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 9, '2023-08-03', 150);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 9, '2023-08-04', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 9, '2023-08-05', 300);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 9, '2023-08-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 9, '2023-08-02', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 9, '2023-08-03', 150);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 9, '2023-08-04', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 9, '2023-08-05', 300);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 15, '2023-09-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 15, '2023-09-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 15, '2023-09-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 15, '2023-09-10', 40);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 15, '2023-09-11', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 15, '2023-09-12', 60);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 15, '2023-09-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 15, '2023-09-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 15, '2023-09-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 15, '2023-09-10', 40);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 15, '2023-09-11', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 15, '2023-09-12', 60);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 10, '2023-10-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 20, '2023-10-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 30, '2023-10-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 40, '2023-10-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 50, '2023-10-01', 100);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 10, '2023-10-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 20, '2023-10-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 30, '2023-10-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 40, '2023-10-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 50, '2023-10-01', 100);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2023-10-03', 300);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2023-10-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2023-10-02', 200);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2023-10-03', 300);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2023-10-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2023-10-02', 200);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 50, '2023-11-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 50, '2023-11-02', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 50, '2023-11-03', 150);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 50, '2023-11-04', 200);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 50, '2023-11-05', 250);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 50, '2023-11-06', 300);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 50, '2023-11-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 50, '2023-11-02', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 50, '2023-11-03', 150);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 50, '2023-11-04', 200);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 50, '2023-11-05', 250);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 50, '2023-11-06', 300);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 999999, '2023-12-01', 1000000);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 999999, '2023-12-02', 2000000);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 999999, '2023-12-03', 3000000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 999999, '2023-12-01', 1000000);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 999999, '2023-12-02', 2000000);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 999999, '2023-12-03', 3000000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 25, '2024-01-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 25, '2024-01-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 25, '2024-01-03', 15);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 25, '2024-01-04', 25);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 25, '2024-01-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 25, '2024-01-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 25, '2024-01-03', 15);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 25, '2024-01-04', 25);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-02-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 2, '2024-02-01', 100);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2024-02-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 2, '2024-02-02', 90);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 1, '2024-02-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 2, '2024-02-03', 80);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-02-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 2, '2024-02-01', 100);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2024-02-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 2, '2024-02-02', 90);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 1, '2024-02-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 2, '2024-02-03', 80);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 33, '2024-03-01', 1);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 33, '2024-03-02', 10000);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 33, '2024-03-03', 10000000);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 33, '2024-03-01', 1);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 33, '2024-03-02', 10000);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 33, '2024-03-03', 10000000);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-04-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2024-04-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 2, '2024-04-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 2, '2024-04-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 2, '2024-04-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 3, '2024-04-01', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 3, '2024-04-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 3, '2024-04-03', 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-04-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2024-04-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 2, '2024-04-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 2, '2024-04-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 2, '2024-04-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 3, '2024-04-01', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 3, '2024-04-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 3, '2024-04-03', 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 77, '2024-05-01', 15);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 77, '2024-05-02', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 77, '2024-05-03', 45);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 77, '2024-05-04', 60);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 77, '2024-05-05', 75);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 77, '2024-05-06', 90);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 77, '2024-05-07', 105);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 77, '2024-05-01', 15);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 77, '2024-05-02', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 77, '2024-05-03', 45);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 77, '2024-05-04', 60);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 77, '2024-05-05', 75);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 77, '2024-05-06', 90);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 77, '2024-05-07', 105);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 88, '2024-06-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 88, '2024-06-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 88, '2024-06-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 88, '2024-06-05', 40);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 88, '2024-06-06', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 88, '2024-06-07', 60);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 88, '2024-06-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 88, '2024-06-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 88, '2024-06-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 88, '2024-06-05', 40);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 88, '2024-06-06', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 88, '2024-06-07', 60);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (1, 1, '2024-07-01', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (2, 1, '2024-07-02', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (3, 1, '2024-07-03', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (4, 1, '2024-07-04', 40);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (5, 2, '2024-07-01', 50);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (6, 2, '2024-07-02', 60);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (7, 2, '2024-07-04', 70);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (8, 3, '2024-07-10', 10);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (9, 3, '2024-07-11', 20);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (10, 3, '2024-07-12', 30);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (11, 4, '2024-07-15', 5);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (12, 4, '2024-07-16', 15);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (13, 4, '2024-07-17', 25);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (14, 4, '2024-07-18', 35);
INSERT INTO Transactions (transaction_id, customer_id, transaction_date, amount) VALUES (15, 4, '2024-07-19', 45);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (1, 1, '2024-07-01', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (2, 1, '2024-07-02', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (3, 1, '2024-07-03', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (4, 1, '2024-07-04', 40);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (5, 2, '2024-07-01', 50);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (6, 2, '2024-07-02', 60);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (7, 2, '2024-07-04', 70);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (8, 3, '2024-07-10', 10);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (9, 3, '2024-07-11', 20);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (10, 3, '2024-07-12', 30);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (11, 4, '2024-07-15', 5);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (12, 4, '2024-07-16', 15);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (13, 4, '2024-07-17', 25);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (14, 4, '2024-07-18', 35);
INSERT INTO [Transactions] ([transaction_id], [customer_id], [transaction_date], [amount]) VALUES (15, 4, '2024-07-19', 45);
```
