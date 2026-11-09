---
title: "Tìm người dùng hoạt động tích cực"
slug: "tim-nguoi-dung-hoat-dong-tich-cuc"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "SUBQUERY", "DATE FUNCTION"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Users`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| item | varchar |
| created_at | datetime |
| amount | int |

Bảng này có thể chứa các bản ghi trùng lặp.  
Mỗi dòng chứa mã người dùng (`user_id`), tên mặt hàng đã mua (`item`), ngày mua hàng (`created_at`) và số tiền mua hàng (`amount`).

Một người dùng được coi là **hoạt động tích cực** (active user) nếu họ thực hiện lần mua hàng thứ hai trong vòng **7 ngày** kể từ bất kỳ lần mua hàng nào khác của họ (tức là khoảng thời gian giữa hai lần mua hàng bất kỳ nhỏ hơn hoặc bằng 7 ngày: từ 0 đến 7 ngày).

Ví dụ: Nếu ngày kết thúc là ngày 31 tháng 5 năm 2023, thì bất kỳ ngày nào từ ngày 31 tháng 5 năm 2023 đến ngày 7 tháng 6 năm 2023 (bao gồm cả hai ngày này) đều được coi là "trong vòng 7 ngày" kể từ ngày 31 tháng 5 năm 2023.

Viết một giải pháp SQL để tìm danh sách các `user_id` của những người dùng hoạt động tích cực. Mỗi `user_id` chỉ xuất hiện một lần trong kết quả.

Trả về bảng kết quả theo thứ tự bất kỳ (hoặc sắp xếp theo `user_id` tăng dần).

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Users`:

| user_id | item | created_at | amount |
| :--- | :--- | :--- | :--- |
| 5 | Smart Crock Pot | 2021-09-18 | 698882 |
| 6 | Smart Lock | 2021-09-14 | 11487 |
| 6 | Smart Thermostat | 2021-09-10 | 674762 |
| 8 | Smart Light Strip | 2021-09-29 | 630773 |
| 4 | Smart Cat Feeder | 2021-09-02 | 693545 |
| 4 | Smart Bed | 2021-09-13 | 170249 |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 6 |

#### Giải thích:

- Người dùng 5 và 8 chỉ có đúng 1 giao dịch, nên không phải người dùng tích cực.
- Người dùng 6 có 2 giao dịch vào ngày 2021-09-10 và 2021-09-14. Khoảng cách giữa 2 giao dịch là 4 ngày (<= 7 ngày), nên là người dùng tích cực.
- Người dùng 4 có 2 giao dịch vào ngày 2021-09-02 và 2021-09-13. Khoảng cách là 11 ngày (> 7 ngày), nên không phải người dùng tích cực.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT
    user_id
FROM Users
WHERE user_id IN (
    SELECT user_id
    FROM (
        SELECT
            user_id,
            created_at,
            LAG(created_at, 1) OVER (
                PARTITION BY user_id
                ORDER BY created_at ASC
            ) AS prev_created_at
        FROM Users
    ) t
    WHERE DATEDIFF(created_at, prev_created_at) <= 7
)
ORDER BY user_id ASC;
```

```sql:solution:mssql
SELECT DISTINCT
    [user_id]
FROM [Users]
WHERE [user_id] IN (
    SELECT [user_id]
    FROM (
        SELECT
            [user_id],
            [created_at],
            LAG([created_at], 1) OVER (
                PARTITION BY [user_id]
                ORDER BY [created_at] ASC
            ) AS prev_created_at
        FROM [Users]
    ) t
    WHERE DATEDIFF(day, prev_created_at, [created_at]) <= 7
)
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Users (
    user_id INT,
    item VARCHAR(100),
    created_at DATETIME,
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Users')
CREATE TABLE [Users] (
    [user_id] INT,
    [item] VARCHAR(100),
    [created_at] DATETIME,
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'Smart Crock Pot', '2021-09-18', 698882);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (6, 'Smart Lock', '2021-09-14', 11487);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (6, 'Smart Thermostat', '2021-09-10', 674762);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (8, 'Smart Light Strip', '2021-09-29', 630773);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (4, 'Smart Cat Feeder', '2021-09-02', 693545);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (4, 'Smart Bed', '2021-09-13', 170249);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'Smart Crock Pot', '2021-09-18', 698882);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (6, 'Smart Lock', '2021-09-14', 11487);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (6, 'Smart Thermostat', '2021-09-10', 674762);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (8, 'Smart Light Strip', '2021-09-29', 630773);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (4, 'Smart Cat Feeder', '2021-09-02', 693545);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (4, 'Smart Bed', '2021-09-13', 170249);
```

```testcase:002-sample:sample:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'Item A', '2023-05-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'Item B', '2023-05-05', 200);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'Item C', '2023-05-01', 300);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'Item A', '2023-05-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'Item B', '2023-05-05', 200);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'Item C', '2023-05-01', 300);
```

```testcase:003-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (10, 'A', '2023-01-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (10, 'B', '2023-01-08', 200);
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (10, 'A', '2023-01-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (10, 'B', '2023-01-08', 200);
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (10, 'A', '2023-01-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (10, 'B', '2023-01-09', 200);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (10, 'A', '2023-01-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (10, 'B', '2023-01-09', 200);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (20, 'Item 1', '2023-02-10', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (20, 'Item 2', '2023-02-10', 80);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (20, 'Item 1', '2023-02-10', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (20, 'Item 2', '2023-02-10', 80);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (30, 'Dup', '2023-03-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (30, 'Dup', '2023-03-01', 100);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (30, 'Dup', '2023-03-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (30, 'Dup', '2023-03-01', 100);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (40, 'Solo', '2023-04-01', 500);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (40, 'Solo', '2023-04-01', 500);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'A', '2023-01-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'B', '2023-01-15', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'C', '2023-02-01', 200);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'D', '2023-02-20', 200);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'A', '2023-01-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'B', '2023-01-15', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'C', '2023-02-01', 200);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'D', '2023-02-20', 200);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'A', '2023-01-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'B', '2023-01-03', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'C', '2023-01-02', 200);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'D', '2023-01-04', 200);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'A', '2023-01-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'B', '2023-01-03', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'C', '2023-01-02', 200);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'D', '2023-01-04', 200);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'A', '2023-01-30', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'B', '2023-02-03', 200);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'A', '2023-01-30', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'B', '2023-02-03', 200);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (7, 'A', '2024-02-27', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (7, 'B', '2024-03-02', 200);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (7, 'A', '2024-02-27', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (7, 'B', '2024-03-02', 200);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (8, 'A', '2022-12-30', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (8, 'B', '2023-01-04', 200);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (8, 'A', '2022-12-30', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (8, 'B', '2023-01-04', 200);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (9, 'A', '2023-05-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (9, 'B', '2023-05-20', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (9, 'C', '2023-05-25', 100);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (9, 'A', '2023-05-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (9, 'B', '2023-05-20', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (9, 'C', '2023-05-25', 100);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (11, 'A', '2023-06-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (11, 'B', '2023-06-05', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (11, 'C', '2023-06-25', 100);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (11, 'A', '2023-06-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (11, 'B', '2023-06-05', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (11, 'C', '2023-06-25', 100);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 1', '2023-07-01', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 2', '2023-07-02', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 3', '2023-07-03', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 4', '2023-07-04', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 5', '2023-07-05', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 6', '2023-07-06', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 7', '2023-07-07', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 8', '2023-07-08', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 9', '2023-07-09', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (12, 'Item 10', '2023-07-10', 100);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 1', '2023-07-01', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 2', '2023-07-02', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 3', '2023-07-03', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 4', '2023-07-04', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 5', '2023-07-05', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 6', '2023-07-06', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 7', '2023-07-07', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 8', '2023-07-08', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 9', '2023-07-09', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (12, 'Item 10', '2023-07-10', 100);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (15, 'Late', '2023-08-20', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (15, 'Early', '2023-08-15', 100);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (15, 'Late', '2023-08-20', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (15, 'Early', '2023-08-15', 100);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'A', '2023-09-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'B', '2023-09-05', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'C', '2023-09-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'D', '2023-09-20', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (3, 'E', '2023-09-10', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (4, 'F', '2023-09-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (4, 'G', '2023-09-08', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'H', '2023-09-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'I', '2023-09-09', 20);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'A', '2023-09-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'B', '2023-09-05', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'C', '2023-09-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'D', '2023-09-20', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (3, 'E', '2023-09-10', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (4, 'F', '2023-09-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (4, 'G', '2023-09-08', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'H', '2023-09-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'I', '2023-09-09', 20);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (999999, 'Expensive 1', '2023-10-01', 10000000);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (999999, 'Expensive 2', '2023-10-06', 50000000);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (999999, 'Expensive 1', '2023-10-01', 10000000);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (999999, 'Expensive 2', '2023-10-06', 50000000);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (50, 'Item 1', '2023-11-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (50, 'Item 2', '2023-11-02', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (50, 'Item 3', '2023-11-03', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (50, 'Item 4', '2023-11-04', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (50, 'Item 5', '2023-11-05', 10);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (50, 'Item 1', '2023-11-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (50, 'Item 2', '2023-11-02', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (50, 'Item 3', '2023-11-03', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (50, 'Item 4', '2023-11-04', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (50, 'Item 5', '2023-11-05', 10);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (60, 'Morn', '2023-12-01 08:30:00', 100);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (60, 'Eve', '2023-12-08 19:45:00', 200);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (60, 'Morn', '2023-12-01 08:30:00', 100);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (60, 'Eve', '2023-12-08 19:45:00', 200);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (70, 'A', '2024-01-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (70, 'B', '2024-01-02', 10);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (70, 'A', '2024-01-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (70, 'B', '2024-01-02', 10);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (80, 'A', '2024-01-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (80, 'B', '2024-01-07', 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (80, 'A', '2024-01-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (80, 'B', '2024-01-07', 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (90, 'A', '2024-02-01', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (90, 'A', '2024-02-01', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (91, 'B', '2024-02-01', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (91, 'B', '2024-02-20', 50);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (90, 'A', '2024-02-01', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (90, 'A', '2024-02-01', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (91, 'B', '2024-02-01', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (91, 'B', '2024-02-20', 50);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'Item 1', '2024-03-01', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'Item 2', '2024-03-02', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (3, 'Item 3', '2024-03-03', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (4, 'Item 4', '2024-03-04', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'Item 5', '2024-03-05', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (6, 'Item 6', '2024-03-06', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (7, 'Item 7', '2024-03-07', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (8, 'Item 8', '2024-03-08', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (9, 'Item 9', '2024-03-09', 50);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (10, 'Item 10', '2024-03-10', 50);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'Item 1', '2024-03-01', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'Item 2', '2024-03-02', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (3, 'Item 3', '2024-03-03', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (4, 'Item 4', '2024-03-04', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'Item 5', '2024-03-05', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (6, 'Item 6', '2024-03-06', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (7, 'Item 7', '2024-03-07', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (8, 'Item 8', '2024-03-08', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (9, 'Item 9', '2024-03-09', 50);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (10, 'Item 10', '2024-03-10', 50);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'A', '2024-04-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'B', '2024-04-05', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (1, 'C', '2024-04-10', 30);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'A', '2024-04-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (2, 'B', '2024-04-15', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (3, 'A', '2024-04-02', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (3, 'B', '2024-04-04', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (4, 'A', '2024-04-10', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'A', '2024-04-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'B', '2024-04-08', 20);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (5, 'C', '2024-04-20', 30);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (6, 'A', '2024-04-01', 10);
INSERT INTO Users (user_id, item, created_at, amount) VALUES (6, 'B', '2024-04-09', 20);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'A', '2024-04-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'B', '2024-04-05', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (1, 'C', '2024-04-10', 30);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'A', '2024-04-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (2, 'B', '2024-04-15', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (3, 'A', '2024-04-02', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (3, 'B', '2024-04-04', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (4, 'A', '2024-04-10', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'A', '2024-04-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'B', '2024-04-08', 20);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (5, 'C', '2024-04-20', 30);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (6, 'A', '2024-04-01', 10);
INSERT INTO [Users] ([user_id], [item], [created_at], [amount]) VALUES (6, 'B', '2024-04-09', 20);
```
