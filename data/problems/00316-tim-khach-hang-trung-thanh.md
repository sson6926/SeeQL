---
title: "Tìm khách hàng trung thành"
slug: "tim-khach-hang-trung-thanh"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "HAVING", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `customer_transactions`

| Column Name | Type |
| :--- | :--- |
| transaction_id | int |
| customer_id | int |
| transaction_date | date |
| amount | decimal |
| transaction_type | varchar |

`transaction_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
`transaction_type` có thể là `'purchase'` (mua hàng) hoặc `'refund'` (hoàn tiền).

Viết một giải pháp SQL để tìm các **khách hàng trung thành (loyal customers)** thỏa mãn ĐỒNG THỜI tất cả các tiêu chí sau:
- Có **ít nhất 3 giao dịch mua hàng** (`purchase`).
- Đã hoạt động trong khoảng thời gian **ít nhất 30 ngày** (tính từ ngày giao dịch đầu tiên đến ngày giao dịch gần nhất: `DATEDIFF >= 30`).
- **Tỷ lệ hoàn tiền (refund rate)** nhỏ hơn `20%` (tỷ lệ số lượt hoàn tiền chia cho tổng số giao dịch cả mua và hoàn tiền).

Trả về bảng kết quả gồm cột `customer_id` được sắp xếp theo thứ tự **tăng dần**.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT customer_id
FROM customer_transactions
GROUP BY customer_id
HAVING SUM(CASE WHEN transaction_type = 'purchase' THEN 1 ELSE 0 END) >= 3
   AND DATEDIFF(MAX(transaction_date), MIN(transaction_date)) >= 30
   AND (SUM(CASE WHEN transaction_type = 'refund' THEN 1 ELSE 0 END) / COUNT(*)) < 0.20
ORDER BY customer_id ASC;
```

```sql:solution:mssql
SELECT customer_id
FROM customer_transactions
GROUP BY customer_id
HAVING SUM(CASE WHEN transaction_type = 'purchase' THEN 1 ELSE 0 END) >= 3
   AND DATEDIFF(day, MIN(transaction_date), MAX(transaction_date)) >= 30
   AND (CAST(SUM(CASE WHEN transaction_type = 'refund' THEN 1.0 ELSE 0 END) AS FLOAT) / COUNT(*)) < 0.20
ORDER BY customer_id ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS customer_transactions (
    transaction_id INT,
    customer_id INT,
    transaction_date DATE,
    amount DECIMAL(10, 2),
    transaction_type VARCHAR(20)
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'customer_transactions')
CREATE TABLE [customer_transactions] (
    [transaction_id] INT,
    [customer_id] INT,
    [transaction_date] DATE,
    [amount] DECIMAL(10, 2),
    [transaction_type] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (1, 101, '2024-01-05', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (2, 101, '2024-01-15', 200.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (3, 101, '2024-02-10', 180.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (4, 102, '2024-01-01', 50.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (5, 102, '2024-01-02', 30.00, 'refund');
```

```testcase:001-sample:sample:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (1, 101, '2024-01-05', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (2, 101, '2024-01-15', 200.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (3, 101, '2024-02-10', 180.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (4, 102, '2024-01-01', 50.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (5, 102, '2024-01-02', 30.00, 'refund');
```

```testcase:002-sample:sample:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (10, 201, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (11, 201, '2024-01-10', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (12, 201, '2024-02-05', 200.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (13, 201, '2024-02-20', 50.00, 'purchase');
```

```testcase:002-sample:sample:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (10, 201, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (11, 201, '2024-01-10', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (12, 201, '2024-02-05', 200.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (13, 201, '2024-02-20', 50.00, 'purchase');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (41, 40, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (42, 40, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (43, 40, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (44, 40, '2024-02-20', 80.00, 'refund');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (41, 40, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (42, 40, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (43, 40, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (44, 40, '2024-02-20', 80.00, 'refund');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (51, 50, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (52, 50, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (53, 50, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (54, 50, '2024-02-20', 80.00, 'purchase');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (51, 50, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (52, 50, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (53, 50, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (54, 50, '2024-02-20', 80.00, 'purchase');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (61, 60, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (62, 60, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (63, 60, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (64, 60, '2024-02-20', 80.00, 'purchase');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (61, 60, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (62, 60, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (63, 60, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (64, 60, '2024-02-20', 80.00, 'purchase');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (71, 70, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (72, 70, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (73, 70, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (74, 70, '2024-02-20', 80.00, 'purchase');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (71, 70, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (72, 70, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (73, 70, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (74, 70, '2024-02-20', 80.00, 'purchase');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (81, 80, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (82, 80, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (83, 80, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (84, 80, '2024-02-20', 80.00, 'refund');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (81, 80, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (82, 80, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (83, 80, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (84, 80, '2024-02-20', 80.00, 'refund');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (91, 90, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (92, 90, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (93, 90, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (94, 90, '2024-02-20', 80.00, 'purchase');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (91, 90, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (92, 90, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (93, 90, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (94, 90, '2024-02-20', 80.00, 'purchase');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (101, 100, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (102, 100, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (103, 100, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (104, 100, '2024-02-20', 80.00, 'purchase');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (101, 100, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (102, 100, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (103, 100, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (104, 100, '2024-02-20', 80.00, 'purchase');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (111, 110, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (112, 110, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (113, 110, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (114, 110, '2024-02-20', 80.00, 'purchase');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (111, 110, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (112, 110, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (113, 110, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (114, 110, '2024-02-20', 80.00, 'purchase');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (121, 120, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (122, 120, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (123, 120, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (124, 120, '2024-02-20', 80.00, 'refund');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (121, 120, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (122, 120, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (123, 120, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (124, 120, '2024-02-20', 80.00, 'refund');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (131, 130, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (132, 130, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (133, 130, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (134, 130, '2024-02-20', 80.00, 'purchase');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (131, 130, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (132, 130, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (133, 130, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (134, 130, '2024-02-20', 80.00, 'purchase');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (141, 140, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (142, 140, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (143, 140, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (144, 140, '2024-02-20', 80.00, 'purchase');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (141, 140, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (142, 140, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (143, 140, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (144, 140, '2024-02-20', 80.00, 'purchase');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (151, 150, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (152, 150, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (153, 150, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (154, 150, '2024-02-20', 80.00, 'purchase');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (151, 150, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (152, 150, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (153, 150, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (154, 150, '2024-02-20', 80.00, 'purchase');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (161, 160, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (162, 160, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (163, 160, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (164, 160, '2024-02-20', 80.00, 'refund');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (161, 160, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (162, 160, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (163, 160, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (164, 160, '2024-02-20', 80.00, 'refund');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (171, 170, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (172, 170, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (173, 170, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (174, 170, '2024-02-20', 80.00, 'purchase');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (171, 170, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (172, 170, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (173, 170, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (174, 170, '2024-02-20', 80.00, 'purchase');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (181, 180, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (182, 180, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (183, 180, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (184, 180, '2024-02-20', 80.00, 'purchase');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (181, 180, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (182, 180, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (183, 180, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (184, 180, '2024-02-20', 80.00, 'purchase');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (191, 190, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (192, 190, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (193, 190, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (194, 190, '2024-02-20', 80.00, 'purchase');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (191, 190, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (192, 190, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (193, 190, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (194, 190, '2024-02-20', 80.00, 'purchase');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (201, 200, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (202, 200, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (203, 200, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (204, 200, '2024-02-20', 80.00, 'refund');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (201, 200, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (202, 200, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (203, 200, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (204, 200, '2024-02-20', 80.00, 'refund');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (211, 210, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (212, 210, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (213, 210, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (214, 210, '2024-02-20', 80.00, 'purchase');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (211, 210, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (212, 210, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (213, 210, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (214, 210, '2024-02-20', 80.00, 'purchase');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (221, 220, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (222, 220, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (223, 220, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (224, 220, '2024-02-20', 80.00, 'purchase');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (221, 220, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (222, 220, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (223, 220, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (224, 220, '2024-02-20', 80.00, 'purchase');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (231, 230, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (232, 230, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (233, 230, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (234, 230, '2024-02-20', 80.00, 'purchase');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (231, 230, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (232, 230, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (233, 230, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (234, 230, '2024-02-20', 80.00, 'purchase');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (241, 240, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (242, 240, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (243, 240, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (244, 240, '2024-02-20', 80.00, 'refund');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (241, 240, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (242, 240, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (243, 240, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (244, 240, '2024-02-20', 80.00, 'refund');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (251, 250, '2024-01-01', 100.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (252, 250, '2024-01-15', 120.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (253, 250, '2024-02-15', 150.00, 'purchase');
INSERT INTO customer_transactions (transaction_id, customer_id, transaction_date, amount, transaction_type) VALUES (254, 250, '2024-02-20', 80.00, 'purchase');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (251, 250, '2024-01-01', 100.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (252, 250, '2024-01-15', 120.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (253, 250, '2024-02-15', 150.00, 'purchase');
INSERT INTO [customer_transactions] ([transaction_id], [customer_id], [transaction_date], [amount], [transaction_type]) VALUES (254, 250, '2024-02-20', 80.00, 'purchase');
```
