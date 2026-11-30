---
title: "Người dùng có hai lần mua hàng trong vòng bảy ngày"
slug: "nguoi-dung-co-hai-lan-mua-hang-trong-vong-bay-ngay"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Purchases`

| Column Name | Type |
| :--- | :--- |
| purchase_id | int |
| user_id | int |
| purchase_date | date |

`purchase_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã giao dịch `purchase_id`, mã người dùng `user_id` và ngày mua hàng `purchase_date`.  
Một người dùng có thể thực hiện nhiều giao dịch mua hàng trong cùng một ngày.

Viết một giải pháp SQL để báo cáo mã định danh `user_id` của những người dùng có **ít nhất hai giao dịch mua hàng khác nhau** diễn ra cách nhau **tối đa 7 ngày** (tức là ngày của giao dịch mua hàng lần hai trừ ngày của giao dịch mua hàng lần một nằm trong khoảng từ `0` đến `7` ngày).

Trả về danh sách `user_id` duy nhất (không trùng lặp), được sắp xếp theo `user_id` theo **thứ tự tăng dần**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Purchases`:

| purchase_id | user_id | purchase_date |
| :--- | :--- | :--- |
| 4 | 2 | 2022-03-13 |
| 1 | 5 | 2022-02-11 |
| 3 | 7 | 2022-06-19 |
| 6 | 2 | 2022-03-20 |
| 5 | 7 | 2022-06-19 |
| 2 | 2 | 2022-06-08 |

#### Kết quả đầu ra (Output):

| user_id |
| :--- |
| 2 |
| 7 |

#### Giải thích:

- Người dùng 2 có 2 giao dịch (mã 4 và mã 6) diễn ra vào ngày 2022-03-13 và 2022-03-20. Khoảng cách là 20 - 13 = 7 ngày (thỏa mãn <= 7 ngày) -> Được chọn.
- Người dùng 5 chỉ có 1 giao dịch duy nhất -> Không được chọn.
- Người dùng 7 có 2 giao dịch khác nhau (mã 3 và 5) cùng diễn ra vào ngày 2022-06-19. Khoảng cách là 0 ngày (<= 7 ngày) -> Được chọn.
Kết quả được sắp xếp theo `user_id` tăng dần: 2, 7.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH Ranked AS (
    SELECT
        user_id,
        purchase_date,
        LAG(purchase_date, 1) OVER (
            PARTITION BY user_id
            ORDER BY purchase_date ASC, purchase_id ASC
        ) AS prev_date
    FROM Purchases
)
SELECT DISTINCT user_id
FROM Ranked
WHERE prev_date IS NOT NULL AND DATEDIFF(purchase_date, prev_date) <= 7
ORDER BY user_id ASC;
```

```sql:solution:mssql
WITH Ranked AS (
    SELECT
        [user_id],
        [purchase_date],
        LAG([purchase_date], 1) OVER (
            PARTITION BY [user_id]
            ORDER BY [purchase_date] ASC, [purchase_id] ASC
        ) AS prev_date
    FROM [Purchases]
)
SELECT DISTINCT [user_id]
FROM Ranked
WHERE prev_date IS NOT NULL AND DATEDIFF(day, prev_date, [purchase_date]) <= 7
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Purchases (
    purchase_id INT,
    user_id INT,
    purchase_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Purchases')
CREATE TABLE [Purchases] (
    [purchase_id] INT,
    [user_id] INT,
    [purchase_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 2, '2022-03-13');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 5, '2022-02-11');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 7, '2022-06-19');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (6, 2, '2022-03-20');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (5, 7, '2022-06-19');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 2, '2022-06-08');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 2, '2022-03-13');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 5, '2022-02-11');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 7, '2022-06-19');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (6, 2, '2022-03-20');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (5, 7, '2022-06-19');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 2, '2022-06-08');
```

```testcase:002-sample:sample:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-08');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-08');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-09');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-09');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-08');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-08');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-05-10');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-05-10');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-05-10');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-05-10');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (10, 3, '2022-04-20');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (5, 3, '2022-04-15');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (10, 3, '2022-04-20');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (5, 3, '2022-04-15');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-11');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 1, '2022-01-14');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-11');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 1, '2022-01-14');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-02');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 1, '2022-01-03');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 1, '2022-01-04');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-02');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 1, '2022-01-03');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 1, '2022-01-04');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 999999, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 999999, '2022-01-05');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 999999, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 999999, '2022-01-05');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 50, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 50, '2022-01-02');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 10, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 10, '2022-01-02');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 50, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 50, '2022-01-02');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 10, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 10, '2022-01-02');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-30');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-02-05');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-30');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-02-05');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2021-12-28');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-03');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2021-12-28');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-03');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2020-02-27');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2020-03-02');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2020-02-27');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2020-03-02');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-15');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 2, '2022-02-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 2, '2022-02-05');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (5, 3, '2022-03-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (6, 4, '2022-04-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (7, 4, '2022-04-07');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (8, 5, '2022-05-01');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-15');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 2, '2022-02-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 2, '2022-02-05');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (5, 3, '2022-03-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (6, 4, '2022-04-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (7, 4, '2022-04-07');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (8, 5, '2022-05-01');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-07-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-07-02');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-07-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-07-02');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-07-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-07-07');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-07-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-07-07');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-01-11');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 1, '2022-01-21');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 1, '2022-01-31');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-01-11');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 1, '2022-01-21');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 1, '2022-01-31');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 5, '2022-08-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 5, '2022-08-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 5, '2022-08-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 5, '2022-08-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 5, '2022-08-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 5, '2022-08-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2020-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2025-01-01');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2020-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2025-01-01');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 40, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 40, '2022-01-02');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 30, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 30, '2022-01-02');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (5, 20, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (6, 20, '2022-01-02');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (7, 10, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (8, 10, '2022-01-02');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 40, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 40, '2022-01-02');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 30, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 30, '2022-01-02');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (5, 20, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (6, 20, '2022-01-02');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (7, 10, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (8, 10, '2022-01-02');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, 1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, 1, '2022-02-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (3, 1, '2022-03-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (4, 1, '2022-04-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (5, 1, '2022-04-05');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (6, 1, '2022-05-01');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, 1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, 1, '2022-02-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (3, 1, '2022-03-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (4, 1, '2022-04-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (5, 1, '2022-04-05');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (6, 1, '2022-05-01');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (1, -1, '2022-01-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (2, -1, '2022-01-05');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (1, -1, '2022-01-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (2, -1, '2022-01-05');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (101, 1, '2022-09-01');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (102, 1, '2022-09-20');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (103, 2, '2022-09-05');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (104, 2, '2022-09-11');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (105, 3, '2022-09-10');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (106, 3, '2022-09-18');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (107, 4, '2022-09-15');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (108, 4, '2022-09-15');
INSERT INTO Purchases (purchase_id, user_id, purchase_date) VALUES (109, 5, '2022-09-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (101, 1, '2022-09-01');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (102, 1, '2022-09-20');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (103, 2, '2022-09-05');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (104, 2, '2022-09-11');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (105, 3, '2022-09-10');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (106, 3, '2022-09-18');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (107, 4, '2022-09-15');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (108, 4, '2022-09-15');
INSERT INTO [Purchases] ([purchase_id], [user_id], [purchase_date]) VALUES (109, 5, '2022-09-01');
```
