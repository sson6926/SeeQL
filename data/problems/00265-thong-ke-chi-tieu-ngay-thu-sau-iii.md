---
title: "Thống kê chi tiêu ngày thứ Sáu III"
slug: "thong-ke-chi-tieu-ngay-thu-sau-iii"
difficulty: "MEDIUM"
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

`(user_id, purchase_date, amount_spend)` là khóa chính (cụm cột có giá trị duy nhất) của bảng này.  
Mỗi dòng chứa thông tin về mã người dùng `user_id`, ngày mua hàng `purchase_date` và số tiền chi tiêu `amount_spend`.

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| membership | enum |

`user_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Cột `membership` là kiểu ENUM gồm các giá trị: `'Standard'`, `'Premium'`, `'VIP'`.  
Mỗi dòng thể hiện loại thành viên của người dùng tương ứng.

Viết một giải pháp SQL để tính **tổng số tiền chi tiêu** của người dùng thuộc hai hạng thành viên **'Premium'** và **'VIP'** trong **mỗi ngày thứ Sáu của tháng 11 năm 2023** (`2023-11`).  
Nếu trong một ngày thứ Sáu không có lượt mua hàng nào từ hạng thành viên tương ứng, hãy ghi nhận tổng tiền là `0`.

Quy tắc:
- `week_of_month`: Số thứ tự của ngày thứ Sáu trong tháng (1 cho thứ Sáu đầu tiên, 2 cho thứ Sáu thứ hai, v.v.).
- Bảng kết quả phải bao gồm tất cả các ngày thứ Sáu trong tháng 11 năm 2023 kết hợp với cả hai hạng thành viên `'Premium'` và `'VIP'`.

Trả về bảng kết quả gồm các cột `week_of_month`, `membership`, `total_amount`, sắp xếp theo `week_of_month` **tăng dần**, sau đó theo `membership` **tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Purchases`:

| user_id | purchase_date | amount_spend |
| :--- | :--- | :--- |
| 11 | 2023-11-03 | 1126 |
| 15 | 2023-11-10 | 7473 |
| 17 | 2023-11-17 | 2414 |
| 12 | 2023-11-24 | 9692 |
| 8 | 2023-11-24 | 5117 |
| 1 | 2023-11-24 | 5241 |
| 10 | 2023-11-22 | 2471 |

Bảng `Users`:

| user_id | membership |
| :--- | :--- |
| 11 | Premium |
| 15 | VIP |
| 17 | Standard |
| 12 | VIP |
| 8 | VIP |
| 1 | VIP |
| 10 | Standard |

#### Kết quả đầu ra (Output):

| week_of_month | membership | total_amount |
| :--- | :--- | :--- |
| 1 | Premium | 1126 |
| 1 | VIP | 0 |
| 2 | Premium | 0 |
| 2 | VIP | 7473 |
| 3 | Premium | 0 |
| 3 | VIP | 0 |
| 4 | Premium | 0 |
| 4 | VIP | 20050 |

#### Giải thích:

- Tháng 11 năm 2023 có 4 ngày thứ Sáu: 03/11 (tuần 1), 10/11 (tuần 2), 17/11 (tuần 3), 24/11 (tuần 4).
- Tuần 1 (2023-11-03): User 11 (Premium) chi 1126. Không có thành viên VIP nào mua hàng -> VIP: 0.
- Tuần 2 (2023-11-10): User 15 (VIP) chi 7473. Không có thành viên Premium -> Premium: 0.
- Tuần 3 (2023-11-17): User 17 (Standard) mua hàng nhưng chỉ xét Premium và VIP -> Premium: 0, VIP: 0.
- Tuần 4 (2023-11-24): Các User 12, 8, 1 (đều là VIP) chi tiêu lần lượt 9692 + 5117 + 5241 = 20050. Premium: 0.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RECURSIVE dates AS (
    SELECT '2023-11-01' AS dt
    UNION ALL
    SELECT DATE_ADD(dt, INTERVAL 1 DAY) FROM dates WHERE dt < '2023-11-30'
),
fridays AS (
    SELECT dt, ROW_NUMBER() OVER (ORDER BY dt) AS week_of_month
    FROM dates
    WHERE DAYOFWEEK(dt) = 6
),
memberships AS (
    SELECT 'Premium' AS membership UNION ALL SELECT 'VIP'
),
combos AS (
    SELECT f.week_of_month, m.membership, f.dt
    FROM fridays f CROSS JOIN memberships m
)
SELECT
    c.week_of_month,
    c.membership,
    IFNULL(SUM(p.amount_spend), 0) AS total_amount
FROM combos c
LEFT JOIN Users u ON u.membership = c.membership
LEFT JOIN Purchases p ON p.user_id = u.user_id AND p.purchase_date = c.dt
GROUP BY c.week_of_month, c.membership
ORDER BY c.week_of_month, c.membership;
```

```sql:solution:mssql
WITH dates AS (
    SELECT CAST('2023-11-01' AS DATE) AS dt
    UNION ALL
    SELECT DATEADD(day, 1, dt) FROM dates WHERE dt < '2023-11-30'
),
fridays AS (
    SELECT dt, ROW_NUMBER() OVER (ORDER BY dt) AS week_of_month
    FROM dates
    WHERE DATENAME(weekday, dt) = 'Friday'
),
memberships AS (
    SELECT 'Premium' AS membership UNION ALL SELECT 'VIP'
),
combos AS (
    SELECT f.week_of_month, m.membership, f.dt
    FROM fridays f CROSS JOIN memberships m
)
SELECT
    c.week_of_month,
    c.membership,
    ISNULL(SUM(p.amount_spend), 0) AS total_amount
FROM combos c
LEFT JOIN [Users] u ON u.membership = c.membership
LEFT JOIN [Purchases] p ON p.user_id = u.user_id AND p.purchase_date = c.dt
GROUP BY c.week_of_month, c.membership
ORDER BY c.week_of_month, c.membership
OPTION (MAXRECURSION 100);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Purchases (
    user_id INT,
    purchase_date DATE,
    amount_spend INT
);

CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    membership ENUM('Standard', 'Premium', 'VIP')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Purchases')
CREATE TABLE [Purchases] (
    [user_id] INT,
    [purchase_date] DATE,
    [amount_spend] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [membership] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (11, '2023-11-03', 1126);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (15, '2023-11-10', 7473);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (17, '2023-11-17', 2414);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (12, '2023-11-24', 9692);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-24', 5117);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-24', 5241);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-22', 2471);
INSERT INTO Users (user_id, membership) VALUES (11, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (15, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (17, 'Standard');
INSERT INTO Users (user_id, membership) VALUES (12, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (8, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (10, 'Standard');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (11, '2023-11-03', 1126);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (15, '2023-11-10', 7473);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (17, '2023-11-17', 2414);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (12, '2023-11-24', 9692);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-24', 5117);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-24', 5241);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-22', 2471);
INSERT INTO [Users] ([user_id], [membership]) VALUES (11, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (15, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (17, 'Standard');
INSERT INTO [Users] ([user_id], [membership]) VALUES (12, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (8, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (10, 'Standard');
```

```testcase:002-sample:sample:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-03', 700);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (2, 'VIP');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-03', 700);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'VIP');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (2, 'VIP');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'VIP');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 100);
INSERT INTO Users (user_id, membership) VALUES (1, 'Standard');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 100);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Standard');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-10-27', 100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-12-01', 200);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-10-27', 100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-12-01', 200);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-02', 100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-04', 100);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-02', 100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-04', 100);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 1000);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 1000);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-10', 2000);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-10', 2000);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-17', 3000);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-17', 3000);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-24', 4000);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-24', 4000);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 200);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 200);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-03', 600);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (2, 'Premium');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-03', 600);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'Premium');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-10', 500);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-10', 600);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (2, 'VIP');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-10', 500);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-10', 600);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'VIP');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-10', 200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (3, '2023-11-17', 300);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (4, '2023-11-24', 400);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (2, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (3, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (4, 'VIP');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-10', 200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (3, '2023-11-17', 300);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (4, '2023-11-24', 400);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (3, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (4, 'VIP');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 100000);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 100000);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 0);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 0);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 100);
INSERT INTO Users (user_id, membership) VALUES (2, 'Premium');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 100);
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'Premium');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (3, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (4, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (5, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (6, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (7, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (8, '2023-11-24', 50);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (9, '2023-11-24', 50);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (2, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (3, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (4, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (5, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (6, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (7, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (8, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (9, 'VIP');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (3, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (4, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (5, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (6, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (7, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (8, '2023-11-24', 50);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (9, '2023-11-24', 50);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (3, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (4, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (5, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (6, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (7, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (8, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (9, 'VIP');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-17', 500);
INSERT INTO Users (user_id, membership) VALUES (1, 'Standard');
INSERT INTO Users (user_id, membership) VALUES (2, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (3, 'VIP');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-17', 500);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Standard');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (3, 'VIP');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-10', 300);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-17', 400);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-24', 500);
INSERT INTO Users (user_id, membership) VALUES (1, 'Premium');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-10', 300);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-17', 400);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-24', 500);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'Premium');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-03', 250);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-10', 350);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-17', 450);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-24', 550);
INSERT INTO Users (user_id, membership) VALUES (2, 'VIP');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-03', 250);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-10', 350);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-17', 450);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-24', 550);
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'VIP');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-03', 10);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-10', 20);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (3, '2023-11-17', 30);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (4, '2023-11-24', 40);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (2, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (3, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (4, 'Premium');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-03', 10);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-10', 20);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (3, '2023-11-17', 30);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (4, '2023-11-24', 40);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (3, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (4, 'Premium');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (1, '2023-11-01', 100);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (2, '2023-11-15', 200);
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (3, '2023-11-30', 300);
INSERT INTO Users (user_id, membership) VALUES (1, 'VIP');
INSERT INTO Users (user_id, membership) VALUES (2, 'Premium');
INSERT INTO Users (user_id, membership) VALUES (3, 'VIP');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (1, '2023-11-01', 100);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (2, '2023-11-15', 200);
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (3, '2023-11-30', 300);
INSERT INTO [Users] ([user_id], [membership]) VALUES (1, 'VIP');
INSERT INTO [Users] ([user_id], [membership]) VALUES (2, 'Premium');
INSERT INTO [Users] ([user_id], [membership]) VALUES (3, 'VIP');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Purchases (user_id, purchase_date, amount_spend) VALUES (10, '2023-11-24', 999);
INSERT INTO Users (user_id, membership) VALUES (10, 'VIP');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Purchases] ([user_id], [purchase_date], [amount_spend]) VALUES (10, '2023-11-24', 999);
INSERT INTO [Users] ([user_id], [membership]) VALUES (10, 'VIP');
```
