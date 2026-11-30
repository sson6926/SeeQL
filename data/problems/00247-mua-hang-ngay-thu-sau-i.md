---
title: "Mua hàng ngày thứ Sáu I"
slug: "mua-hang-ngay-thu-sau-i"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["DATE TIME", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Purchases`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| purchase_date | date |
| amount_spend | int |

`(user_id, purchase_date, amount_spend)` là khóa chính (tổ hợp cột có giá trị duy nhất) của bảng này.  
Cột `purchase_date` nằm trong phạm vi từ ngày 01 tháng 11 năm 2023 đến ngày 30 tháng 11 năm 2023.  
Mỗi dòng chứa thông tin về mã người dùng `user_id`, ngày mua hàng `purchase_date` và số tiền đã chi tiêu `amount_spend`.

Viết một giải pháp SQL để tính **tổng số tiền chi tiêu** của tất cả người dùng vào **mỗi ngày thứ Sáu** của các tuần trong **tháng 11 năm 2023**.  
Chỉ đưa vào bảng kết quả những tuần có **ít nhất một** giao dịch phát sinh vào ngày thứ Sáu.

Tuần trong tháng (`week_of_month`) được tính theo công thức: ngày 1 đến ngày 7 thuộc tuần 1, ngày 8 đến ngày 14 thuộc tuần 2, ngày 15 đến ngày 21 thuộc tuần 3, ngày 22 đến ngày 28 thuộc tuần 4.  
Các ngày thứ Sáu trong tháng 11 năm 2023 gồm: `2023-11-03` (tuần 1), `2023-11-10` (tuần 2), `2023-11-17` (tuần 3), và `2023-11-24` (tuần 4).

Trả về bảng kết quả gồm các cột `week_of_month`, `purchase_date`, `total_amount` được sắp xếp theo `week_of_month` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Purchases`:

| user_id | purchase_date | amount_spend |
| :--- | :--- | :--- |
| 11 | 2023-11-07 | 1126 |
| 15 | 2023-11-30 | 7473 |
| 17 | 2023-11-14 | 2414 |
| 12 | 2023-11-24 | 9692 |
| 8 | 2023-11-03 | 5117 |
| 1 | 2023-11-16 | 5241 |
| 10 | 2023-11-12 | 8266 |
| 13 | 2023-11-24 | 12000 |

#### Kết quả đầu ra (Output):

| week_of_month | purchase_date | total_amount |
| :--- | :--- | :--- |
| 1 | 2023-11-03 | 5117 |
| 4 | 2023-11-24 | 21692 |

#### Giải thích:

- Tuần 1: Có giao dịch vào thứ Sáu ngày `2023-11-03` với số tiền `5117`.
- Tuần 2: Không có giao dịch vào thứ Sáu ngày `2023-11-10`.
- Tuần 3: Không có giao dịch vào thứ Sáu ngày `2023-11-17`.
- Tuần 4: Có hai giao dịch vào thứ Sáu ngày `2023-11-24` với số tiền `9692` và `12000`, tổng cộng là `21692`.
Bảng kết quả được sắp xếp theo `week_of_month` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    CEIL(DAYOFMONTH(purchase_date) / 7) AS week_of_month,
    purchase_date,
    SUM(amount_spend) AS total_amount
FROM Purchases
WHERE purchase_date IN ('2023-11-03', '2023-11-10', '2023-11-17', '2023-11-24')
GROUP BY purchase_date
ORDER BY week_of_month ASC;
```

```sql:solution:mssql
SELECT
    (DAY([purchase_date]) - 1) / 7 + 1 AS week_of_month,
    [purchase_date],
    SUM([amount_spend]) AS total_amount
FROM [Purchases]
WHERE [purchase_date] IN ('2023-11-03', '2023-11-10', '2023-11-17', '2023-11-24')
GROUP BY [purchase_date]
ORDER BY week_of_month ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Purchases (
    user_id INT,
    purchase_date DATE,
    amount_spend INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Purchases')
CREATE TABLE [Purchases] (
    [user_id] INT,
    [purchase_date] DATE,
    [amount_spend] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (11, '2023-11-07', 1126);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (15, '2023-11-30', 7473);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (17, '2023-11-14', 2414);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (12, '2023-11-24', 9692);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-03', 5117);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-16', 5241);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-12', 8266);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (13, '2023-11-24', 12000);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (11, '2023-11-07', 1126);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (15, '2023-11-30', 7473);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (17, '2023-11-14', 2414);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (12, '2023-11-24', 9692);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-03', 5117);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-16', 5241);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-12', 8266);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (13, '2023-11-24', 12000);
```

```testcase:002-sample:sample:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-10', 1000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-17', 2000);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-10', 1000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-17', 2000);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-01', 500);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-01', 500);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 300);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 300);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (6, '2023-11-03', 600);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (7, '2023-11-10', 1500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-15', 999);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (6, '2023-11-03', 600);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (7, '2023-11-10', 1500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-15', 999);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (7, '2023-11-03', 700);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-10', 1750);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (9, '2023-11-15', 999);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (7, '2023-11-03', 700);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-10', 1750);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (9, '2023-11-15', 999);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-03', 800);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (9, '2023-11-10', 2000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-15', 999);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-03', 800);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (9, '2023-11-10', 2000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-15', 999);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (9, '2023-11-03', 900);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-10', 2250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (11, '2023-11-15', 999);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (9, '2023-11-03', 900);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-10', 2250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (11, '2023-11-15', 999);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-03', 1000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (11, '2023-11-10', 2500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (12, '2023-11-15', 999);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-03', 1000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (11, '2023-11-10', 2500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (12, '2023-11-15', 999);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (11, '2023-11-03', 1100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (12, '2023-11-10', 2750);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (13, '2023-11-15', 999);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (11, '2023-11-03', 1100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (12, '2023-11-10', 2750);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (13, '2023-11-15', 999);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (12, '2023-11-03', 1200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (13, '2023-11-10', 3000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (14, '2023-11-15', 999);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (12, '2023-11-03', 1200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (13, '2023-11-10', 3000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (14, '2023-11-15', 999);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (13, '2023-11-03', 1300);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (14, '2023-11-10', 3250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (15, '2023-11-15', 999);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (13, '2023-11-03', 1300);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (14, '2023-11-10', 3250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (15, '2023-11-15', 999);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (14, '2023-11-03', 1400);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (15, '2023-11-10', 3500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (16, '2023-11-15', 999);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (14, '2023-11-03', 1400);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (15, '2023-11-10', 3500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (16, '2023-11-15', 999);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (15, '2023-11-03', 1500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (16, '2023-11-10', 3750);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (17, '2023-11-15', 999);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (15, '2023-11-03', 1500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (16, '2023-11-10', 3750);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (17, '2023-11-15', 999);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (16, '2023-11-03', 1600);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (17, '2023-11-10', 4000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (18, '2023-11-15', 999);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (16, '2023-11-03', 1600);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (17, '2023-11-10', 4000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (18, '2023-11-15', 999);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (17, '2023-11-03', 1700);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (18, '2023-11-10', 4250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (19, '2023-11-15', 999);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (17, '2023-11-03', 1700);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (18, '2023-11-10', 4250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (19, '2023-11-15', 999);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (18, '2023-11-03', 1800);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (19, '2023-11-10', 4500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (20, '2023-11-15', 999);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (18, '2023-11-03', 1800);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (19, '2023-11-10', 4500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (20, '2023-11-15', 999);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (19, '2023-11-03', 1900);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (20, '2023-11-10', 4750);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (21, '2023-11-15', 999);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (19, '2023-11-03', 1900);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (20, '2023-11-10', 4750);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (21, '2023-11-15', 999);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (20, '2023-11-03', 2000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (21, '2023-11-10', 5000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (22, '2023-11-15', 999);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (20, '2023-11-03', 2000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (21, '2023-11-10', 5000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (22, '2023-11-15', 999);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (21, '2023-11-03', 2100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (22, '2023-11-10', 5250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (23, '2023-11-15', 999);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (21, '2023-11-03', 2100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (22, '2023-11-10', 5250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (23, '2023-11-15', 999);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (22, '2023-11-03', 2200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (23, '2023-11-10', 5500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (24, '2023-11-15', 999);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (22, '2023-11-03', 2200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (23, '2023-11-10', 5500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (24, '2023-11-15', 999);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (23, '2023-11-03', 2300);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (24, '2023-11-10', 5750);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (25, '2023-11-15', 999);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (23, '2023-11-03', 2300);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (24, '2023-11-10', 5750);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (25, '2023-11-15', 999);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (24, '2023-11-03', 2400);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (25, '2023-11-10', 6000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (26, '2023-11-15', 999);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (24, '2023-11-03', 2400);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (25, '2023-11-10', 6000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (26, '2023-11-15', 999);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (25, '2023-11-03', 2500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (26, '2023-11-10', 6250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (27, '2023-11-15', 999);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (25, '2023-11-03', 2500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (26, '2023-11-10', 6250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (27, '2023-11-15', 999);
```
