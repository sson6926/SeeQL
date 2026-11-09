---
title: "Danh sách người dùng đủ điều kiện nhận giảm giá"
slug: "danh-sach-nguoi-dung-du-dieu-kien-nhan-giam-gia"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["FILTERING", "ORDER BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Purchases`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| time_stamp | datetime |
| amount | int |

`(user_id, time_stamp)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về thời điểm mua hàng `time_stamp` và số tiền thanh toán `amount` của người dùng `user_id`.

Một người dùng được coi là **đủ điều kiện nhận giảm giá** nếu họ có ít nhất một giao dịch mua hàng thỏa mãn đồng thời hai điều kiện sau:
1. Thời điểm mua hàng nằm trong khoảng thời gian đóng `[startDate, endDate]` (tức là `time_stamp >= startDate` và `time_stamp <= endDate`).
2. Số tiền thanh toán tối thiểu đạt mức `minAmount` (tức là `amount >= minAmount`).

Viết một giải pháp SQL để báo cáo danh sách mã định danh `user_id` duy nhất (không trùng lặp) của tất cả người dùng đủ điều kiện nhận giảm giá.  
Các tham số lọc `@startDate`, `@endDate` và `@minAmount` được cung cấp trong môi trường thực thi.

Trả về bảng kết quả được sắp xếp theo `user_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Purchases`:

| user_id | time_stamp | amount |
| :--- | :--- | :--- |
| 1 | 2022-04-20 09:03:00 | 4416 |
| 2 | 2022-03-19 19:24:02 | 678 |
| 3 | 2022-03-18 12:03:09 | 4523 |
| 3 | 2022-03-30 09:43:42 | 626 |

Tham số lọc:  
`startDate = '2022-03-08 00:00:00'`, `endDate = '2022-03-20 23:59:59'`, `minAmount = 1000`

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 3 |

#### Giải thích:

- Người dùng 1 có số tiền mua 4416 >= 1000 nhưng ngày 2022-04-20 nằm ngoài khoảng thời gian quy định -> Không đạt.
- Người dùng 2 có giao dịch trong khoảng thời gian nhưng số tiền 678 < 1000 -> Không đạt.
- Người dùng 3 có giao dịch ngày 2022-03-18 với số tiền 4523 thỏa mãn cả hai điều kiện -> Đạt.
Danh sách người dùng đủ điều kiện là `[3]`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT user_id
FROM Purchases
WHERE time_stamp >= @startDate AND time_stamp <= @endDate AND amount >= @minAmount
ORDER BY user_id ASC;
```

```sql:solution:mssql
SELECT DISTINCT [user_id]
FROM [Purchases]
WHERE [time_stamp] >= @startDate AND [time_stamp] <= @endDate AND [amount] >= @minAmount
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Purchases (
    user_id INT,
    time_stamp DATETIME,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Purchases')
CREATE TABLE [Purchases] (
    [user_id] INT,
    [time_stamp] DATETIME,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
SET @startDate = '2022-03-08 00:00:00', @endDate = '2022-03-20 23:59:59', @minAmount = 1000;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-04-20 09:03:00', 4416);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-03-19 19:24:02', 678);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (3, '2022-03-18 12:03:09', 4523);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (3, '2022-03-30 09:43:42', 626);
```

```testcase:001-sample:sample:mssql
DECLARE @startDate DATETIME = '2022-03-08 00:00:00';
DECLARE @endDate DATETIME = '2022-03-20 23:59:59';
DECLARE @minAmount INT = 1000;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-04-20 09:03:00', 4416);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-03-19 19:24:02', 678);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (3, '2022-03-18 12:03:09', 4523);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (3, '2022-03-30 09:43:42', 626);
```

```testcase:002-sample:sample:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-10 23:59:59', @minAmount = 500;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-05 12:00:00', 500);
```

```testcase:002-sample:sample:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-10 23:59:59';
DECLARE @minAmount INT = 500;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-05 12:00:00', 500);
```

```testcase:003-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 100;
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 100;
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 200;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-15 10:00:00', 200);
```

```testcase:004-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 200;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-15 10:00:00', 200);
```

```testcase:005-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 200;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-15 10:00:00', 199);
```

```testcase:005-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 200;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-15 10:00:00', 199);
```

```testcase:006-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-01 00:00:00', 100);
```

```testcase:006-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-01 00:00:00', 100);
```

```testcase:007-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-31 23:59:59', 100);
```

```testcase:007-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-31 23:59:59', 100);
```

```testcase:008-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2021-12-31 23:59:59', 500);
```

```testcase:008-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2021-12-31 23:59:59', 500);
```

```testcase:009-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-02-01 00:00:00', 500);
```

```testcase:009-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-02-01 00:00:00', 500);
```

```testcase:010-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (10, '2022-01-05 10:00:00', 500);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (10, '2022-01-10 10:00:00', 600);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (10, '2022-01-15 10:00:00', 700);
```

```testcase:010-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (10, '2022-01-05 10:00:00', 500);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (10, '2022-01-10 10:00:00', 600);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (10, '2022-01-15 10:00:00', 700);
```

```testcase:011-hidden:hidden:mysql
SET @startDate = '2022-05-01 00:00:00', @endDate = '2022-05-31 23:59:59', @minAmount = 50;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (3, '2022-05-10 08:00:00', 100);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-05-15 08:00:00', 200);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-05-20 08:00:00', 300);
```

```testcase:011-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-05-01 00:00:00';
DECLARE @endDate DATETIME = '2022-05-31 23:59:59';
DECLARE @minAmount INT = 50;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (3, '2022-05-10 08:00:00', 100);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-05-15 08:00:00', 200);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-05-20 08:00:00', 300);
```

```testcase:012-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-12-31 23:59:59', @minAmount = 1000;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (999999, '2022-06-15 12:00:00', 1500);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (888888, '2022-07-15 12:00:00', 1800);
```

```testcase:012-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-12-31 23:59:59';
DECLARE @minAmount INT = 1000;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (999999, '2022-06-15 12:00:00', 1500);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (888888, '2022-07-15 12:00:00', 1800);
```

```testcase:013-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 0;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-15 12:00:00', 0);
```

```testcase:013-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 0;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-15 12:00:00', 0);
```

```testcase:014-hidden:hidden:mysql
SET @startDate = '2022-03-01 00:00:00', @endDate = '2022-03-15 23:59:59', @minAmount = 250;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-03-05 10:00:00', 250);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-03-05 10:00:00', 249);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (3, '2022-03-20 10:00:00', 500);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (4, '2022-03-10 10:00:00', 300);
```

```testcase:014-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-03-01 00:00:00';
DECLARE @endDate DATETIME = '2022-03-15 23:59:59';
DECLARE @minAmount INT = 250;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-03-05 10:00:00', 250);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-03-05 10:00:00', 249);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (3, '2022-03-20 10:00:00', 500);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (4, '2022-03-10 10:00:00', 300);
```

```testcase:015-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-12-31 23:59:59', @minAmount = 1000000;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-05-01 12:00:00', 5000000);
```

```testcase:015-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-12-31 23:59:59';
DECLARE @minAmount INT = 1000000;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-05-01 12:00:00', 5000000);
```

```testcase:016-hidden:hidden:mysql
SET @startDate = '2022-06-01 00:00:00', @endDate = '2022-06-30 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-05-30 12:00:00', 200);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-06-05 12:00:00', 200);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-05-30 12:00:00', 200);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-07-01 12:00:00', 200);
```

```testcase:016-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-06-01 00:00:00';
DECLARE @endDate DATETIME = '2022-06-30 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-05-30 12:00:00', 200);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-06-05 12:00:00', 200);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-05-30 12:00:00', 200);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-07-01 12:00:00', 200);
```

```testcase:017-hidden:hidden:mysql
SET @startDate = '2022-08-15 00:00:00', @endDate = '2022-08-15 23:59:59', @minAmount = 50;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-08-15 14:30:00', 60);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-08-16 00:00:01', 60);
```

```testcase:017-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-08-15 00:00:00';
DECLARE @endDate DATETIME = '2022-08-15 23:59:59';
DECLARE @minAmount INT = 50;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-08-15 14:30:00', 60);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-08-16 00:00:01', 60);
```

```testcase:018-hidden:hidden:mysql
SET @startDate = '2020-02-28 00:00:00', @endDate = '2020-03-01 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2020-02-29 12:00:00', 100);
```

```testcase:018-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2020-02-28 00:00:00';
DECLARE @endDate DATETIME = '2020-03-01 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2020-02-29 12:00:00', 100);
```

```testcase:019-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-12-31 23:59:59', @minAmount = 9999999;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-05-01 12:00:00', 1000);
```

```testcase:019-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-12-31 23:59:59';
DECLARE @minAmount INT = 9999999;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-05-01 12:00:00', 1000);
```

```testcase:020-hidden:hidden:mysql
SET @startDate = '2022-04-01 00:00:00', @endDate = '2022-04-30 23:59:59', @minAmount = 300;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (5, '2022-04-10 10:00:00', 300);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-04-10 10:00:00', 299);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-04-15 10:00:00', 350);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (4, '2022-03-31 23:59:59', 400);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (3, '2022-05-01 00:00:01', 500);
```

```testcase:020-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-04-01 00:00:00';
DECLARE @endDate DATETIME = '2022-04-30 23:59:59';
DECLARE @minAmount INT = 300;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (5, '2022-04-10 10:00:00', 300);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-04-10 10:00:00', 299);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-04-15 10:00:00', 350);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (4, '2022-03-31 23:59:59', 400);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (3, '2022-05-01 00:00:01', 500);
```

```testcase:021-hidden:hidden:mysql
SET @startDate = '2022-01-10 00:00:00', @endDate = '2022-01-20 23:59:59', @minAmount = 500;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-05 10:00:00', 600);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-12 10:00:00', 300);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-15 10:00:00', 500);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-22 10:00:00', 700);
```

```testcase:021-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-10 00:00:00';
DECLARE @endDate DATETIME = '2022-01-20 23:59:59';
DECLARE @minAmount INT = 500;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-05 10:00:00', 600);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-12 10:00:00', 300);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-15 10:00:00', 500);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-22 10:00:00', 700);
```

```testcase:022-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-01-31 23:59:59', @minAmount = 1000;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-15 12:00:00', 999);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-01-15 12:00:00', 1000);
```

```testcase:022-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-01-31 23:59:59';
DECLARE @minAmount INT = 1000;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-15 12:00:00', 999);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-01-15 12:00:00', 1000);
```

```testcase:023-hidden:hidden:mysql
SET @startDate = '2022-01-01 00:00:00', @endDate = '2022-12-31 23:59:59', @minAmount = 10;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-01-01 00:00:00', 10);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-12-31 23:59:59', 10);
```

```testcase:023-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-01-01 00:00:00';
DECLARE @endDate DATETIME = '2022-12-31 23:59:59';
DECLARE @minAmount INT = 10;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-01-01 00:00:00', 10);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-12-31 23:59:59', 10);
```

```testcase:024-hidden:hidden:mysql
SET @startDate = '2022-07-01 00:00:00', @endDate = '2022-07-31 23:59:59', @minAmount = 100;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (1, '2022-07-15 12:00:00', 150);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (2, '2022-07-15 12:00:00', 150);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (3, '2022-07-15 12:00:00', 150);
```

```testcase:024-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-07-01 00:00:00';
DECLARE @endDate DATETIME = '2022-07-31 23:59:59';
DECLARE @minAmount INT = 100;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (1, '2022-07-15 12:00:00', 150);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (2, '2022-07-15 12:00:00', 150);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (3, '2022-07-15 12:00:00', 150);
```

```testcase:025-hidden:hidden:mysql
SET @startDate = '2022-09-01 00:00:00', @endDate = '2022-09-30 23:59:59', @minAmount = 200;
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (101, '2022-09-02 11:20:00', 150);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (101, '2022-09-18 16:45:00', 220);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (102, '2022-09-05 09:10:00', 190);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (103, '2022-08-31 23:50:00', 500);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (104, '2022-09-22 14:00:00', 450);
INSERT INTO Purchases (user_id, time_stamp, amount) VALUES (105, '2022-10-01 08:00:00', 300);
```

```testcase:025-hidden:hidden:mssql
DECLARE @startDate DATETIME = '2022-09-01 00:00:00';
DECLARE @endDate DATETIME = '2022-09-30 23:59:59';
DECLARE @minAmount INT = 200;
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (101, '2022-09-02 11:20:00', 150);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (101, '2022-09-18 16:45:00', 220);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (102, '2022-09-05 09:10:00', 190);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (103, '2022-08-31 23:50:00', 500);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (104, '2022-09-22 14:00:00', 450);
INSERT INTO [Purchases] ([user_id], [time_stamp], [amount]) VALUES (105, '2022-10-01 08:00:00', 300);
```
