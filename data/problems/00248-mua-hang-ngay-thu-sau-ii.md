---
title: "Mua hàng ngày thứ Sáu II"
slug: "mua-hang-ngay-thu-sau-ii"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["RECURSIVE CTE", "LEFT JOIN", "GROUP BY"]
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

Viết một giải pháp SQL để tính **tổng số tiền chi tiêu** của người dùng vào **tất cả các ngày thứ Sáu** trong **tháng 11 năm 2023**.  
Nếu một ngày thứ Sáu không có bất kỳ giao dịch nào phát sinh, tổng số tiền chi tiêu cho ngày đó phải được hiển thị là `0`.

Tháng 11 năm 2023 có đúng 4 ngày thứ Sáu:
- Tuần 1: `2023-11-03`
- Tuần 2: `2023-11-10`
- Tuần 3: `2023-11-17`
- Tuần 4: `2023-11-24`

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
| 2 | 2023-11-10 | 0 |
| 3 | 2023-11-17 | 0 |
| 4 | 2023-11-24 | 21692 |

#### Giải thích:

- Tuần 1: Giao dịch ngày thứ Sáu `2023-11-03` có tổng số tiền là `5117`.
- Tuần 2: Thứ Sáu ngày `2023-11-10` không có giao dịch, hiển thị `0`.
- Tuần 3: Thứ Sáu ngày `2023-11-17` không có giao dịch, hiển thị `0`.
- Tuần 4: Thứ Sáu ngày `2023-11-24` có hai giao dịch với tổng số tiền `9692 + 12000 = 21692`.
Bảng kết quả được sắp xếp theo `week_of_month` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Fridays AS (
    SELECT 1 AS week_of_month, CAST('2023-11-03' AS DATE) AS purchase_date
    UNION ALL SELECT 2, CAST('2023-11-10' AS DATE)
    UNION ALL SELECT 3, CAST('2023-11-17' AS DATE)
    UNION ALL SELECT 4, CAST('2023-11-24' AS DATE)
)
SELECT
    f.week_of_month,
    f.purchase_date,
    COALESCE(SUM(p.amount_spend), 0) AS total_amount
FROM Fridays f
LEFT JOIN Purchases p ON f.purchase_date = p.purchase_date
GROUP BY f.week_of_month, f.purchase_date
ORDER BY f.week_of_month ASC;
```

```sql:solution:mssql
WITH Fridays AS (
    SELECT 1 AS week_of_month, CAST('2023-11-03' AS DATE) AS purchase_date
    UNION ALL SELECT 2, CAST('2023-11-10' AS DATE)
    UNION ALL SELECT 3, CAST('2023-11-17' AS DATE)
    UNION ALL SELECT 4, CAST('2023-11-24' AS DATE)
)
SELECT
    f.week_of_month,
    f.purchase_date,
    COALESCE(SUM(p.[amount_spend]), 0) AS total_amount
FROM Fridays f
LEFT JOIN [Purchases] p ON f.purchase_date = p.[purchase_date]
GROUP BY f.week_of_month, f.purchase_date
ORDER BY f.week_of_month ASC;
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
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-10', 500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-17', 750);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-10', 500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-17', 750);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-02', 100);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-02', 100);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-10', 200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (3, '2023-11-17', 300);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (4, '2023-11-24', 400);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-10', 200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (3, '2023-11-17', 300);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (4, '2023-11-24', 400);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (6, '2023-11-03', 300);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (56, '2023-11-24', 720);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (6, '2023-11-03', 300);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (56, '2023-11-24', 720);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (7, '2023-11-03', 350);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (57, '2023-11-24', 840);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (7, '2023-11-03', 350);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (57, '2023-11-24', 840);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-03', 400);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (58, '2023-11-24', 960);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-03', 400);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (58, '2023-11-24', 960);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (9, '2023-11-03', 450);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (59, '2023-11-24', 1080);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (9, '2023-11-03', 450);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (59, '2023-11-24', 1080);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-03', 500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (60, '2023-11-24', 1200);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-03', 500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (60, '2023-11-24', 1200);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (11, '2023-11-03', 550);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (61, '2023-11-24', 1320);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (11, '2023-11-03', 550);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (61, '2023-11-24', 1320);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (12, '2023-11-03', 600);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (62, '2023-11-24', 1440);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (12, '2023-11-03', 600);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (62, '2023-11-24', 1440);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (13, '2023-11-03', 650);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (63, '2023-11-24', 1560);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (13, '2023-11-03', 650);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (63, '2023-11-24', 1560);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (14, '2023-11-03', 700);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (64, '2023-11-24', 1680);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (14, '2023-11-03', 700);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (64, '2023-11-24', 1680);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (15, '2023-11-03', 750);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (65, '2023-11-24', 1800);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (15, '2023-11-03', 750);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (65, '2023-11-24', 1800);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (16, '2023-11-03', 800);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (66, '2023-11-24', 1920);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (16, '2023-11-03', 800);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (66, '2023-11-24', 1920);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (17, '2023-11-03', 850);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (67, '2023-11-24', 2040);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (17, '2023-11-03', 850);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (67, '2023-11-24', 2040);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (18, '2023-11-03', 900);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (68, '2023-11-24', 2160);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (18, '2023-11-03', 900);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (68, '2023-11-24', 2160);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (19, '2023-11-03', 950);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (69, '2023-11-24', 2280);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (19, '2023-11-03', 950);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (69, '2023-11-24', 2280);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (20, '2023-11-03', 1000);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (70, '2023-11-24', 2400);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (20, '2023-11-03', 1000);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (70, '2023-11-24', 2400);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (21, '2023-11-03', 1050);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (71, '2023-11-24', 2520);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (21, '2023-11-03', 1050);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (71, '2023-11-24', 2520);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (22, '2023-11-03', 1100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (72, '2023-11-24', 2640);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (22, '2023-11-03', 1100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (72, '2023-11-24', 2640);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (23, '2023-11-03', 1150);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (73, '2023-11-24', 2760);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (23, '2023-11-03', 1150);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (73, '2023-11-24', 2760);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (24, '2023-11-03', 1200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (74, '2023-11-24', 2880);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (24, '2023-11-03', 1200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (74, '2023-11-24', 2880);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (25, '2023-11-03', 1250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (75, '2023-11-24', 3000);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (25, '2023-11-03', 1250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (75, '2023-11-24', 3000);
```
