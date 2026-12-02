---
title: "Giao dịch hàng tháng I"
slug: "giao-dich-hang-thang-i"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "CASE WHEN", "DATE TIME"]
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

`id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
Bảng này chứa thông tin về các giao dịch gửi đến hệ thống.  
Cột `state` là kiểu ENUM gồm các giá trị `["approved", "declined"]`.

Viết truy vấn SQL để tìm cho mỗi tháng (`month` theo định dạng `'YYYY-MM'`) và mỗi quốc gia (`country`):
- Tổng số lượng giao dịch (`trans_count`).
- Số lượng giao dịch thành công (`approved_count`).
- Tổng số tiền giao dịch (`trans_total_amount`).
- Tổng số tiền của các giao dịch thành công (`approved_total_amount`).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Transactions`:

| id | country | state | amount | trans_date |
| :--- | :--- | :--- | :--- | :--- |
| 121 | US | approved | 1000 | 2018-12-18 |
| 122 | US | declined | 2000 | 2018-12-19 |
| 123 | US | approved | 2000 | 2019-01-01 |
| 124 | DE | approved | 2000 | 2019-01-07 |

#### Kết quả đầu ra (Output):

| month | country | trans_count | approved_count | trans_total_amount | approved_total_amount |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2018-12 | US | 2 | 1 | 3000 | 1000 |
| 2019-01 | US | 1 | 1 | 2000 | 2000 |
| 2019-01 | DE | 1 | 1 | 2000 | 2000 |

#### Giải thích:

- Tháng 2018-12 tại US: Có 2 giao dịch với tổng tiền 3000. Trong đó có 1 giao dịch approved với số tiền 1000.
- Tháng 2019-01 tại US: Có 1 giao dịch approved với số tiền 2000.
- Tháng 2019-01 tại DE: Có 1 giao dịch approved với số tiền 2000.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    DATE_FORMAT(trans_date, '%Y-%m') AS month,
    country,
    COUNT(*) AS trans_count,
    SUM(CASE WHEN state = 'approved' THEN 1 ELSE 0 END) AS approved_count,
    SUM(amount) AS trans_total_amount,
    SUM(CASE WHEN state = 'approved' THEN amount ELSE 0 END) AS approved_total_amount
FROM Transactions
GROUP BY DATE_FORMAT(trans_date, '%Y-%m'), country;
```

```sql:solution:mssql
SELECT
    FORMAT([trans_date], 'yyyy-MM') AS [month],
    [country],
    COUNT(*) AS [trans_count],
    SUM(CASE WHEN [state] = 'approved' THEN 1 ELSE 0 END) AS [approved_count],
    SUM([amount]) AS [trans_total_amount],
    SUM(CASE WHEN [state] = 'approved' THEN [amount] ELSE 0 END) AS [approved_total_amount]
FROM [Transactions]
GROUP BY FORMAT([trans_date], 'yyyy-MM'), [country];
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
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Transactions (id, country, state, amount, trans_date) values ('121', 'US', 'approved', '1000', '2018-12-18');
insert into Transactions (id, country, state, amount, trans_date) values ('122', 'US', 'declined', '2000', '2018-12-19');
insert into Transactions (id, country, state, amount, trans_date) values ('123', 'US', 'approved', '2000', '2019-01-01');
insert into Transactions (id, country, state, amount, trans_date) values ('124', 'DE', 'approved', '2000', '2019-01-07');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (121, 'US', 'approved', 1000, '2018-12-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (122, 'US', 'declined', 2000, '2018-12-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (123, 'US', 'approved', 2000, '2019-01-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (124, 'DE', 'approved', 2000, '2019-01-07');
```

```testcase:002-sample:sample:mysql
insert into Transactions (id, country, state, amount, trans_date) values ('121', 'US', 'approved', '1000', '2018-12-18');
insert into Transactions (id, country, state, amount, trans_date) values ('121', 'US', 'approved', '1000', '2018-12-18');
insert into Transactions (id, country, state, amount, trans_date) values ('122', 'US', 'declined', '2000', '2018-12-19');
insert into Transactions (id, country, state, amount, trans_date) values ('122', 'US', 'declined', '2000', '2018-12-19');
insert into Transactions (id, country, state, amount, trans_date) values ('123', 'US', 'approved', '2000', '2019-01-01');
insert into Transactions (id, country, state, amount, trans_date) values ('123', 'US', 'approved', '2000', '2019-01-01');
insert into Transactions (id, country, state, amount, trans_date) values ('124', 'DE', 'approved', '2000', '2019-01-07');
insert into Transactions (id, country, state, amount, trans_date) values ('124', 'DE', 'approved', '2000', '2019-01-07');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (121, 'US', 'approved', 1000, '2018-12-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (121, 'US', 'approved', 1000, '2018-12-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (122, 'US', 'declined', 2000, '2018-12-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (122, 'US', 'declined', 2000, '2018-12-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (123, 'US', 'approved', 2000, '2019-01-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (123, 'US', 'approved', 2000, '2019-01-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (124, 'DE', 'approved', 2000, '2019-01-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (124, 'DE', 'approved', 2000, '2019-01-07');
```

```testcase:003-hidden:hidden:mysql
insert into Transactions (id, country, state, amount, trans_date) values ('121', 'US', 'approved', '1000', '2018-12-18');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (121, 'US', 'approved', 1000, '2018-12-18');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'declined', 500, '2019-01-15');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'declined', 500, '2019-01-15');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 2089, '2019-03-18');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'VN', 'approved', 2146, '2019-03-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'approved', 744, '2019-02-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'CA', 'approved', 3169, '2019-03-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'declined', 3802, '2019-03-25');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'VN', 'declined', 2062, '2019-01-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'FR', 'declined', 3447, '2019-02-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'US', 'declined', 409, '2019-02-22');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'FR', 'declined', 3654, '2019-03-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'CA', 'approved', 2052, '2019-03-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'VN', 'declined', 2769, '2019-02-03');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 2089, '2019-03-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'VN', 'approved', 2146, '2019-03-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'approved', 744, '2019-02-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'CA', 'approved', 3169, '2019-03-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'declined', 3802, '2019-03-25');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'VN', 'declined', 2062, '2019-01-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'FR', 'declined', 3447, '2019-02-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'US', 'declined', 409, '2019-02-22');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'FR', 'declined', 3654, '2019-03-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'CA', 'approved', 2052, '2019-03-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'VN', 'declined', 2769, '2019-02-03');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'approved', 1481, '2019-01-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 4136, '2019-03-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'declined', 1251, '2019-03-25');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'VN', 'declined', 1445, '2019-03-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'approved', 3733, '2019-02-10');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'approved', 1481, '2019-01-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 4136, '2019-03-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'declined', 1251, '2019-03-25');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'VN', 'declined', 1445, '2019-03-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'approved', 3733, '2019-02-10');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 3247, '2019-03-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 2226, '2019-02-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'declined', 1755, '2019-03-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'VN', 'approved', 1382, '2019-02-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'VN', 'declined', 4005, '2019-03-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'VN', 'approved', 151, '2019-01-18');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 3247, '2019-03-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 2226, '2019-02-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'declined', 1755, '2019-03-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'VN', 'approved', 1382, '2019-02-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'VN', 'declined', 4005, '2019-03-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'VN', 'approved', 151, '2019-01-18');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 910, '2019-01-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'approved', 4220, '2019-01-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'approved', 1176, '2019-02-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'approved', 1108, '2019-02-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'declined', 3715, '2019-02-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 1978, '2019-03-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'VN', 'declined', 840, '2019-03-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'CA', 'declined', 3584, '2019-02-18');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 910, '2019-01-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'approved', 4220, '2019-01-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'approved', 1176, '2019-02-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'approved', 1108, '2019-02-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'declined', 3715, '2019-02-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 1978, '2019-03-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'VN', 'declined', 840, '2019-03-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'CA', 'declined', 3584, '2019-02-18');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'declined', 4359, '2019-01-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'approved', 3812, '2019-03-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'declined', 4720, '2019-03-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'declined', 3051, '2019-01-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'approved', 140, '2019-01-25');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'US', 'approved', 3153, '2019-02-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'VN', 'declined', 1251, '2019-03-21');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'VN', 'approved', 2951, '2019-02-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'CA', 'declined', 1326, '2019-01-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'declined', 4070, '2019-03-25');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'DE', 'approved', 2318, '2019-01-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'US', 'declined', 195, '2019-03-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (13, 'DE', 'approved', 833, '2019-03-26');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (14, 'US', 'declined', 2458, '2019-03-25');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'declined', 4359, '2019-01-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'approved', 3812, '2019-03-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'declined', 4720, '2019-03-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'declined', 3051, '2019-01-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'approved', 140, '2019-01-25');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'US', 'approved', 3153, '2019-02-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'VN', 'declined', 1251, '2019-03-21');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'VN', 'approved', 2951, '2019-02-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'CA', 'declined', 1326, '2019-01-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'declined', 4070, '2019-03-25');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'DE', 'approved', 2318, '2019-01-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'US', 'declined', 195, '2019-03-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (13, 'DE', 'approved', 833, '2019-03-26');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (14, 'US', 'declined', 2458, '2019-03-25');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 4606, '2019-03-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'CA', 'approved', 298, '2019-02-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'VN', 'declined', 336, '2019-03-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'approved', 1878, '2019-01-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'approved', 3038, '2019-02-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'VN', 'approved', 2295, '2019-01-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 3867, '2019-02-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'CA', 'declined', 4760, '2019-02-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'FR', 'approved', 3172, '2019-02-18');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'VN', 'approved', 894, '2019-02-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'CA', 'declined', 4636, '2019-01-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'DE', 'approved', 2577, '2019-02-22');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (13, 'FR', 'declined', 328, '2019-01-20');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 4606, '2019-03-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'CA', 'approved', 298, '2019-02-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'VN', 'declined', 336, '2019-03-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'approved', 1878, '2019-01-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'approved', 3038, '2019-02-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'VN', 'approved', 2295, '2019-01-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 3867, '2019-02-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'CA', 'declined', 4760, '2019-02-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'FR', 'approved', 3172, '2019-02-18');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'VN', 'approved', 894, '2019-02-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'CA', 'declined', 4636, '2019-01-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'DE', 'approved', 2577, '2019-02-22');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (13, 'FR', 'declined', 328, '2019-01-20');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 3790, '2019-01-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 2238, '2019-02-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'VN', 'declined', 4504, '2019-03-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'CA', 'approved', 853, '2019-02-06');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'VN', 'declined', 2396, '2019-02-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 433, '2019-03-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'approved', 2735, '2019-02-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'DE', 'approved', 3727, '2019-03-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'US', 'approved', 4858, '2019-02-21');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'VN', 'declined', 135, '2019-02-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'CA', 'approved', 1107, '2019-02-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'VN', 'approved', 2779, '2019-02-13');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 3790, '2019-01-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 2238, '2019-02-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'VN', 'declined', 4504, '2019-03-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'CA', 'approved', 853, '2019-02-06');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'VN', 'declined', 2396, '2019-02-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 433, '2019-03-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'approved', 2735, '2019-02-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'DE', 'approved', 3727, '2019-03-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'US', 'approved', 4858, '2019-02-21');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'VN', 'declined', 135, '2019-02-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'CA', 'approved', 1107, '2019-02-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'VN', 'approved', 2779, '2019-02-13');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'declined', 321, '2019-02-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'approved', 2520, '2019-02-27');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'declined', 270, '2019-03-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'declined', 220, '2019-01-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'declined', 2127, '2019-03-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 3851, '2019-02-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 1109, '2019-03-22');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'FR', 'declined', 2717, '2019-02-19');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'declined', 321, '2019-02-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'approved', 2520, '2019-02-27');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'declined', 270, '2019-03-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'declined', 220, '2019-01-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'declined', 2127, '2019-03-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 3851, '2019-02-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 1109, '2019-03-22');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'FR', 'declined', 2717, '2019-02-19');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'VN', 'declined', 1911, '2019-02-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'CA', 'declined', 4903, '2019-03-09');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 1328, '2019-02-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'approved', 3149, '2019-01-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'VN', 'approved', 1099, '2019-03-24');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'VN', 'declined', 1911, '2019-02-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'CA', 'declined', 4903, '2019-03-09');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 1328, '2019-02-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'approved', 3149, '2019-01-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'VN', 'approved', 1099, '2019-03-24');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'declined', 1245, '2019-01-27');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 3103, '2019-01-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 3482, '2019-01-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'CA', 'declined', 4170, '2019-01-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'declined', 1896, '2019-03-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'DE', 'approved', 4788, '2019-02-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'approved', 3608, '2019-01-26');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'declined', 1245, '2019-01-27');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 3103, '2019-01-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 3482, '2019-01-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'CA', 'declined', 4170, '2019-01-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'declined', 1896, '2019-03-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'DE', 'approved', 4788, '2019-02-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'approved', 3608, '2019-01-26');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'declined', 1287, '2019-03-26');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'CA', 'approved', 4986, '2019-01-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'VN', 'approved', 2796, '2019-02-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'approved', 2415, '2019-01-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'approved', 1936, '2019-02-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'FR', 'declined', 1776, '2019-03-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 3170, '2019-03-14');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'declined', 1287, '2019-03-26');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'CA', 'approved', 4986, '2019-01-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'VN', 'approved', 2796, '2019-02-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'approved', 2415, '2019-01-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'approved', 1936, '2019-02-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'FR', 'declined', 1776, '2019-03-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 3170, '2019-03-14');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'US', 'approved', 4681, '2019-03-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'approved', 1219, '2019-02-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'VN', 'approved', 3060, '2019-03-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'approved', 463, '2019-01-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'approved', 1486, '2019-03-25');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'US', 'approved', 4681, '2019-03-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'approved', 1219, '2019-02-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'VN', 'approved', 3060, '2019-03-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'approved', 463, '2019-01-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'approved', 1486, '2019-03-25');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'approved', 269, '2019-01-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'declined', 2689, '2019-03-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 3809, '2019-03-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 895, '2019-01-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'declined', 3615, '2019-03-27');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'declined', 151, '2019-03-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'declined', 1610, '2019-02-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'DE', 'declined', 2412, '2019-02-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'US', 'approved', 3832, '2019-01-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'VN', 'declined', 4831, '2019-01-28');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'approved', 269, '2019-01-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'declined', 2689, '2019-03-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 3809, '2019-03-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 895, '2019-01-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'declined', 3615, '2019-03-27');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'declined', 151, '2019-03-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'declined', 1610, '2019-02-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'DE', 'declined', 2412, '2019-02-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'US', 'approved', 3832, '2019-01-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'VN', 'declined', 4831, '2019-01-28');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'approved', 4687, '2019-02-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'approved', 3457, '2019-03-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'declined', 4385, '2019-01-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'CA', 'declined', 4515, '2019-02-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'declined', 2391, '2019-01-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'VN', 'approved', 3845, '2019-02-25');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'CA', 'approved', 3107, '2019-03-27');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'US', 'approved', 676, '2019-03-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'CA', 'approved', 1697, '2019-03-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'approved', 681, '2019-03-14');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'approved', 4687, '2019-02-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'approved', 3457, '2019-03-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'declined', 4385, '2019-01-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'CA', 'declined', 4515, '2019-02-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'declined', 2391, '2019-01-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'VN', 'approved', 3845, '2019-02-25');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'CA', 'approved', 3107, '2019-03-27');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'US', 'approved', 676, '2019-03-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'CA', 'approved', 1697, '2019-03-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'approved', 681, '2019-03-14');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'FR', 'approved', 2630, '2019-01-28');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'declined', 3709, '2019-03-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'CA', 'declined', 1067, '2019-02-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'declined', 3529, '2019-02-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'VN', 'approved', 2427, '2019-03-22');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'CA', 'approved', 2564, '2019-02-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 3136, '2019-02-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'DE', 'declined', 4540, '2019-03-20');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'FR', 'approved', 2630, '2019-01-28');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'declined', 3709, '2019-03-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'CA', 'declined', 1067, '2019-02-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'declined', 3529, '2019-02-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'VN', 'approved', 2427, '2019-03-22');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'CA', 'approved', 2564, '2019-02-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 3136, '2019-02-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'DE', 'declined', 4540, '2019-03-20');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'DE', 'declined', 3296, '2019-02-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'DE', 'declined', 1870, '2019-02-07');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'DE', 'approved', 4198, '2019-03-25');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'FR', 'declined', 4797, '2019-02-02');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'CA', 'approved', 618, '2019-01-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'US', 'declined', 792, '2019-02-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'DE', 'declined', 975, '2019-01-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'VN', 'declined', 3322, '2019-01-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'DE', 'approved', 817, '2019-03-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'declined', 2810, '2019-02-04');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'DE', 'declined', 2552, '2019-03-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'DE', 'approved', 3240, '2019-02-27');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'DE', 'declined', 3296, '2019-02-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'DE', 'declined', 1870, '2019-02-07');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'DE', 'approved', 4198, '2019-03-25');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'FR', 'declined', 4797, '2019-02-02');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'CA', 'approved', 618, '2019-01-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'US', 'declined', 792, '2019-02-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'DE', 'declined', 975, '2019-01-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'VN', 'declined', 3322, '2019-01-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'DE', 'approved', 817, '2019-03-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'declined', 2810, '2019-02-04');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'DE', 'declined', 2552, '2019-03-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'DE', 'approved', 3240, '2019-02-27');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'approved', 1141, '2019-02-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'US', 'approved', 1178, '2019-01-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 4142, '2019-03-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'VN', 'approved', 1642, '2019-02-11');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'US', 'approved', 2341, '2019-01-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'FR', 'approved', 3331, '2019-03-11');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'approved', 1141, '2019-02-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'US', 'approved', 1178, '2019-01-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 4142, '2019-03-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'VN', 'approved', 1642, '2019-02-11');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'US', 'approved', 2341, '2019-01-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'FR', 'approved', 3331, '2019-03-11');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'VN', 'approved', 1146, '2019-03-08');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'approved', 822, '2019-02-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 244, '2019-01-27');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'US', 'approved', 2438, '2019-03-19');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'FR', 'declined', 4087, '2019-03-20');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'VN', 'declined', 3405, '2019-02-28');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'VN', 'approved', 1146, '2019-03-08');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'approved', 822, '2019-02-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 244, '2019-01-27');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'US', 'approved', 2438, '2019-03-19');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'FR', 'declined', 4087, '2019-03-20');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'VN', 'declined', 3405, '2019-02-28');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'approved', 980, '2019-03-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'VN', 'declined', 3273, '2019-02-21');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'FR', 'approved', 402, '2019-02-03');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'VN', 'declined', 4584, '2019-02-12');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'declined', 4694, '2019-02-17');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'US', 'declined', 958, '2019-01-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'US', 'declined', 1075, '2019-02-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'CA', 'approved', 4824, '2019-02-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'VN', 'approved', 782, '2019-03-28');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'US', 'declined', 1326, '2019-03-26');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'FR', 'declined', 1384, '2019-01-21');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'DE', 'approved', 4133, '2019-02-08');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'approved', 980, '2019-03-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'VN', 'declined', 3273, '2019-02-21');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'FR', 'approved', 402, '2019-02-03');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'VN', 'declined', 4584, '2019-02-12');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'declined', 4694, '2019-02-17');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'US', 'declined', 958, '2019-01-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'US', 'declined', 1075, '2019-02-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'CA', 'approved', 4824, '2019-02-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'VN', 'approved', 782, '2019-03-28');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'US', 'declined', 1326, '2019-03-26');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'FR', 'declined', 1384, '2019-01-21');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'DE', 'approved', 4133, '2019-02-08');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (1, 'CA', 'declined', 4629, '2019-01-15');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (2, 'FR', 'declined', 3864, '2019-02-01');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (3, 'US', 'approved', 669, '2019-03-14');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (4, 'DE', 'declined', 2169, '2019-03-23');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (5, 'DE', 'approved', 368, '2019-02-10');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (6, 'DE', 'declined', 3107, '2019-03-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (7, 'US', 'approved', 1005, '2019-01-27');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (8, 'US', 'approved', 429, '2019-01-24');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (9, 'VN', 'declined', 372, '2019-02-22');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (10, 'FR', 'approved', 1606, '2019-02-13');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (11, 'DE', 'approved', 1349, '2019-01-05');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (12, 'FR', 'approved', 3248, '2019-02-16');
INSERT INTO Transactions (id, country, state, amount, trans_date) VALUES (13, 'CA', 'approved', 115, '2019-01-20');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (1, 'CA', 'declined', 4629, '2019-01-15');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (2, 'FR', 'declined', 3864, '2019-02-01');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (3, 'US', 'approved', 669, '2019-03-14');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (4, 'DE', 'declined', 2169, '2019-03-23');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (5, 'DE', 'approved', 368, '2019-02-10');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (6, 'DE', 'declined', 3107, '2019-03-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (7, 'US', 'approved', 1005, '2019-01-27');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (8, 'US', 'approved', 429, '2019-01-24');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (9, 'VN', 'declined', 372, '2019-02-22');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (10, 'FR', 'approved', 1606, '2019-02-13');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (11, 'DE', 'approved', 1349, '2019-01-05');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (12, 'FR', 'approved', 3248, '2019-02-16');
INSERT INTO [Transactions] ([id], [country], [state], [amount], [trans_date]) VALUES (13, 'CA', 'approved', 115, '2019-01-20');
```