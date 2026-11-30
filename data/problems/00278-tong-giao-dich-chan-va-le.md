---
title: "Tổng giao dịch chẵn và lẻ"
slug: "tong-giao-dich-chan-va-le"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["CASE WHEN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| amount | int |
| transaction_date | date |

`transaction_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng chứa mã giao dịch `transaction_id`, số tiền giao dịch `amount` và ngày thực hiện giao dịch `transaction_date`.

Viết một giải pháp SQL để tính **tổng số tiền của các giao dịch lẻ** (`odd_sum`) và **tổng số tiền của các giao dịch chẵn** (`even_sum`) cho **mỗi ngày**.  
Nếu trong một ngày không có giao dịch lẻ hoặc chẵn nào, hãy gán tổng tương ứng là `0`.

Trả về bảng kết quả gồm các cột `transaction_date`, `odd_sum`, `even_sum`, sắp xếp theo `transaction_date` theo thứ tự **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `transactions`:

| transaction_id | amount | transaction_date |
| :--- | :--- | :--- |
| 1 | 150 | 2024-07-01 |
| 2 | 200 | 2024-07-01 |
| 3 | 75 | 2024-07-01 |
| 4 | 300 | 2024-07-02 |
| 5 | 50 | 2024-07-02 |
| 6 | 120 | 2024-07-03 |

#### Kết quả đầu ra (Output):

| transaction_date | odd_sum | even_sum |
| :--- | :--- | :--- |
| 2024-07-01 | 75 | 350 |
| 2024-07-02 | 0 | 350 |
| 2024-07-03 | 0 | 120 |

#### Giải thích:

- Ngày 2024-07-01:
  - Giao dịch lẻ: 75 -> `odd_sum = 75`.
  - Giao dịch chẵn: 150 + 200 = 350 -> `even_sum = 350`.
- Ngày 2024-07-02:
  - Không có giao dịch lẻ -> `odd_sum = 0`.
  - Giao dịch chẵn: 300 + 50 = 350 -> `even_sum = 350`.
- Ngày 2024-07-03:
  - Giao dịch chẵn: 120 -> `even_sum = 120`, `odd_sum = 0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    transaction_date,
    SUM(IF(amount % 2 != 0, amount, 0)) AS odd_sum,
    SUM(IF(amount % 2 = 0, amount, 0)) AS even_sum
FROM transactions
GROUP BY transaction_date
ORDER BY transaction_date ASC;
```

```sql:solution:mssql
SELECT
    [transaction_date],
    SUM(CASE WHEN [amount] % 2 != 0 THEN [amount] ELSE 0 END) AS odd_sum,
    SUM(CASE WHEN [amount] % 2 = 0 THEN [amount] ELSE 0 END) AS even_sum
FROM [transactions]
GROUP BY [transaction_date]
ORDER BY [transaction_date] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS transactions (
    transaction_id INT,
    amount INT,
    transaction_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'transactions')
CREATE TABLE [transactions] (
    [transaction_id] INT,
    [amount] INT,
    [transaction_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 150, '2024-07-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 200, '2024-07-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 75, '2024-07-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 300, '2024-07-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 50, '2024-07-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (6, 120, '2024-07-03');
```

```testcase:001-sample:sample:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 150, '2024-07-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 200, '2024-07-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 75, '2024-07-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 300, '2024-07-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 50, '2024-07-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (6, 120, '2024-07-03');
```

```testcase:002-sample:sample:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 11, '2024-01-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 22, '2024-01-01');
```

```testcase:002-sample:sample:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 11, '2024-01-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 22, '2024-01-01');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 100, '2024-01-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 100, '2024-01-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 101, '2024-01-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 101, '2024-01-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 0, '2024-01-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 0, '2024-01-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 1, '2024-01-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 3, '2024-01-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 5, '2024-01-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 1, '2024-01-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 3, '2024-01-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 5, '2024-01-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 2, '2024-01-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 4, '2024-01-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 6, '2024-01-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 2, '2024-01-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 4, '2024-01-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 6, '2024-01-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 10, '2024-01-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 10, '2024-01-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 10, '2024-01-03');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 10, '2024-01-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 10, '2024-01-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 10, '2024-01-03');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 1, '2024-02-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 2, '2024-02-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 3, '2024-02-03');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 4, '2024-02-04');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 5, '2024-02-05');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (6, 6, '2024-02-06');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (7, 7, '2024-02-07');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (8, 8, '2024-02-08');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (9, 9, '2024-02-09');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 1, '2024-02-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 2, '2024-02-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 3, '2024-02-03');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 4, '2024-02-04');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 5, '2024-02-05');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (6, 6, '2024-02-06');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (7, 7, '2024-02-07');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (8, 8, '2024-02-08');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (9, 9, '2024-02-09');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 10, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 20, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 30, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 40, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 50, '2024-03-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 10, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 20, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 30, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 40, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 50, '2024-03-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 3, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 5, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 7, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 9, '2024-03-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 11, '2024-03-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 3, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 5, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 7, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 9, '2024-03-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 11, '2024-03-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 1000000, '2024-04-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 1000001, '2024-04-01');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 1000000, '2024-04-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 1000001, '2024-04-01');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 15, '2024-05-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 25, '2024-05-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 10, '2024-05-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 20, '2024-05-01');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 15, '2024-05-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 25, '2024-05-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 10, '2024-05-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 20, '2024-05-01');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 1, '2024-12-31');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 2, '2025-01-01');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 1, '2024-12-31');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 2, '2025-01-01');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 6, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 5, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 6, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 5, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 6, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (6, 5, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (7, 6, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (8, 5, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (9, 6, '2024-06-15');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (10, 5, '2024-06-15');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 6, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 5, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 6, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 5, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 6, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (6, 5, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (7, 6, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (8, 5, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (9, 6, '2024-06-15');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (10, 5, '2024-06-15');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 7, '2024-08-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 14, '2024-08-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 21, '2024-08-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 28, '2024-08-02');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 7, '2024-08-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 14, '2024-08-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 21, '2024-08-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 28, '2024-08-02');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 101, '2024-09-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 102, '2024-09-03');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 103, '2024-09-04');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 104, '2024-09-05');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 105, '2024-09-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (6, 106, '2024-09-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (7, 107, '2024-09-03');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (8, 108, '2024-09-04');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (9, 109, '2024-09-05');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (10, 110, '2024-09-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (11, 111, '2024-09-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (12, 112, '2024-09-03');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (13, 113, '2024-09-04');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (14, 114, '2024-09-05');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (15, 115, '2024-09-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 101, '2024-09-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 102, '2024-09-03');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 103, '2024-09-04');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 104, '2024-09-05');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 105, '2024-09-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (6, 106, '2024-09-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (7, 107, '2024-09-03');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (8, 108, '2024-09-04');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (9, 109, '2024-09-05');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (10, 110, '2024-09-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (11, 111, '2024-09-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (12, 112, '2024-09-03');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (13, 113, '2024-09-04');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (14, 114, '2024-09-05');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (15, 115, '2024-09-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 999, '2024-10-10');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 999, '2024-10-10');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 1000, '2024-10-10');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 1000, '2024-10-10');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 3, '2024-11-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 4, '2024-11-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 0, '2024-11-01');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 3, '2024-11-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 4, '2024-11-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 0, '2024-11-01');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 2, '2024-01-10');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 2, '2024-01-10');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 2, '2024-01-10');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 2, '2024-01-10');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 1, '2024-01-10');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 1, '2024-01-10');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 1, '2024-01-10');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 1, '2024-01-10');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (1, 3, '2024-07-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (2, 6, '2024-07-03');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (3, 9, '2024-07-04');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (4, 12, '2024-07-01');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (5, 15, '2024-07-02');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (6, 18, '2024-07-03');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (7, 21, '2024-07-04');
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (8, 24, '2024-07-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (1, 3, '2024-07-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (2, 6, '2024-07-03');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (3, 9, '2024-07-04');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (4, 12, '2024-07-01');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (5, 15, '2024-07-02');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (6, 18, '2024-07-03');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (7, 21, '2024-07-04');
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (8, 24, '2024-07-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO transactions (transaction_id, amount, transaction_date) VALUES (999, 888, '2024-12-25');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [transactions] ([transaction_id], [amount], [transaction_date]) VALUES (999, 888, '2024-12-25');
```
