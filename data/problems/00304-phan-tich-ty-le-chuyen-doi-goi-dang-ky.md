---
title: "Phân tích tỷ lệ chuyển đổi gói đăng ký"
slug: "phan-tich-ty-le-chuyen-doi-goi-dang-ky"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["AGGREGATION", "CONDITIONAL STATEMENT", "GROUP BY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `UserActivity`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| activity_date | date |
| activity_type | varchar |
| activity_duration | int |

Bảng này có thể chứa các dòng trùng lặp.  
Mỗi dòng của bảng này chứa thông tin về hoạt động của người dùng, bao gồm mã người dùng `user_id`, ngày thực hiện hoạt động `activity_date`, loại hoạt động `activity_type` (ví dụ: `'free_trial'`, `'paid_subscription'`, `'login'`, v.v.) và thời lượng hoạt động tính theo phút `activity_duration`.

Viết một giải pháp SQL để phân tích hoạt động đăng ký của từng người dùng và tính toán:
- `trial_count`: Tổng số lần người dùng tham gia dùng thử (`activity_type = 'free_trial'`).
- `paid_count`: Tổng số lần người dùng đăng ký trả phí (`activity_type = 'paid_subscription'`).

Bao gồm tất cả người dùng xuất hiện trong bảng `UserActivity`. Nếu một người dùng không có hoạt động dùng thử hoặc đăng ký trả phí, số lượng tương ứng sẽ là `0`.

Trả về bảng kết quả gồm các cột `user_id`, `trial_count`, `paid_count` được sắp xếp theo `user_id` tăng dần.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `UserActivity`:

| user_id | activity_date | activity_type | activity_duration |
| :--- | :--- | :--- | :--- |
| 1 | 2023-01-01 | free_trial | 30 |
| 1 | 2023-01-15 | paid_subscription | 45 |
| 1 | 2023-02-01 | paid_subscription | 60 |
| 2 | 2023-01-10 | free_trial | 15 |
| 2 | 2023-01-20 | login | 10 |
| 3 | 2023-01-05 | login | 25 |
| 3 | 2023-01-12 | paid_subscription | 50 |

#### Kết quả đầu ra (Output):

| user_id | trial_count | paid_count |
| :--- | :--- | :--- |
| 1 | 1 | 2 |
| 2 | 1 | 0 |
| 3 | 0 | 1 |

#### Giải thích:

- Người dùng 1: Có 1 lần dùng thử (`free_trial`) và 2 lần đăng ký trả phí (`paid_subscription`).
- Người dùng 2: Có 1 lần dùng thử và 0 lần đăng ký trả phí. Hoạt động `login` không tính vào gói đăng ký.
- Người dùng 3: Có 0 lần dùng thử và 1 lần đăng ký trả phí.
- Kết quả được sắp xếp theo `user_id` tăng dần.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    user_id,
    COUNT(CASE WHEN activity_type = 'free_trial' THEN 1 END) AS trial_count,
    COUNT(CASE WHEN activity_type = 'paid_subscription' THEN 1 END) AS paid_count
FROM UserActivity
GROUP BY user_id
ORDER BY user_id ASC;
```

```sql:solution:mssql
SELECT
    [user_id],
    COUNT(CASE WHEN [activity_type] = 'free_trial' THEN 1 END) AS [trial_count],
    COUNT(CASE WHEN [activity_type] = 'paid_subscription' THEN 1 END) AS [paid_count]
FROM [UserActivity]
GROUP BY [user_id]
ORDER BY [user_id] ASC;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS UserActivity (
    user_id INT,
    activity_date DATE,
    activity_type VARCHAR(20),
    activity_duration INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'UserActivity')
CREATE TABLE [UserActivity] (
    [user_id] INT,
    [activity_date] DATE,
    [activity_type] VARCHAR(20),
    [activity_duration] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 30);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-15', 'paid_subscription', 45);
INSERT INTO UserActivity (user_id, activity_date, activity_duration, activity_type) VALUES (1, '2023-02-01', 60, 'paid_subscription');
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-10', 'free_trial', 15);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-20', 'login', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-05', 'login', 25);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-12', 'paid_subscription', 50);
```

```testcase:001-sample:sample:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 30);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-15', 'paid_subscription', 45);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_duration], [activity_type]) VALUES (1, '2023-02-01', 60, 'paid_subscription');
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-10', 'free_trial', 15);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-20', 'login', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-05', 'login', 25);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-12', 'paid_subscription', 50);
```

```testcase:002-sample:sample:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (10, '2023-05-01', 'free_trial', 20);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (20, '2023-05-02', 'paid_subscription', 40);
```

```testcase:002-sample:sample:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (10, '2023-05-01', 'free_trial', 20);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (20, '2023-05-02', 'paid_subscription', 40);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'logout', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-02', 'view_page', 10);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'logout', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-02', 'view_page', 10);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (99, '2023-03-01', 'free_trial', 60);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (99, '2023-03-01', 'free_trial', 60);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (77, '2023-04-01', 'paid_subscription', 120);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (77, '2023-04-01', 'paid_subscription', 120);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-02-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-03-01', 'free_trial', 10);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-02-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-03-01', 'free_trial', 10);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (5, '2023-01-01', 'paid_subscription', 30);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (5, '2023-02-01', 'paid_subscription', 30);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (5, '2023-03-01', 'paid_subscription', 30);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (5, '2023-01-01', 'paid_subscription', 30);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (5, '2023-02-01', 'paid_subscription', 30);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (5, '2023-03-01', 'paid_subscription', 30);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (30, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (20, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (10, '2023-01-01', 'paid_subscription', 10);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (30, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (20, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (10, '2023-01-01', 'paid_subscription', 10);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 15);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'paid_subscription', 45);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 15);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'paid_subscription', 45);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 15);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 15);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 15);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 15);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'paid_subscription', 0);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'free_trial', 0);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'paid_subscription', 0);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'free_trial', 0);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'cancellation', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-02', 'renew', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'downgrade', 15);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'cancellation', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-02', 'renew', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'downgrade', 15);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1000000, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1000001, '2023-01-01', 'paid_subscription', 20);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1000000, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1000001, '2023-01-01', 'paid_subscription', 20);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-02', 'login', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-03', 'login', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-04', 'paid_subscription', 30);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-05', 'paid_subscription', 30);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-02', 'login', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-03', 'login', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-04', 'paid_subscription', 30);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-05', 'paid_subscription', 30);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'browse', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'search', 20);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-01', 'click', 30);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'browse', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'search', 20);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-01', 'click', 30);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'free_trial', 20);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-01', 'free_trial', 30);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'free_trial', 20);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-01', 'free_trial', 30);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'paid_subscription', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'paid_subscription', 20);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-01', 'paid_subscription', 30);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'paid_subscription', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'paid_subscription', 20);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-01', 'paid_subscription', 30);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'paid_subscription', 20);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'paid_subscription', 20);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2021-12-31', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2022-01-01', 'paid_subscription', 20);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'paid_subscription', 30);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2021-12-31', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2022-01-01', 'paid_subscription', 20);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'paid_subscription', 30);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', -5);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', -5);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (10, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (11, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (12, '2023-01-01', 'paid_subscription', 10);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (10, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (11, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (12, '2023-01-01', 'paid_subscription', 10);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-02', 'free_trial', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-03', 'free_trial', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-04', 'free_trial', 5);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-05', 'free_trial', 5);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-02', 'free_trial', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-03', 'free_trial', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-04', 'free_trial', 5);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-05', 'free_trial', 5);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'paid_subscription', 9999);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-01', 'free_trial', 1);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'paid_subscription', 9999);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-01', 'free_trial', 1);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (1, '2023-01-02', 'paid_subscription', 20);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (2, '2023-01-03', 'login', 15);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-04', 'free_trial', 30);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (3, '2023-01-05', 'free_trial', 30);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (4, '2023-01-06', 'paid_subscription', 40);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (4, '2023-01-07', 'paid_subscription', 50);
INSERT INTO UserActivity (user_id, activity_date, activity_type, activity_duration) VALUES (4, '2023-01-08', 'paid_subscription', 60);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-01', 'free_trial', 10);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (1, '2023-01-02', 'paid_subscription', 20);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (2, '2023-01-03', 'login', 15);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-04', 'free_trial', 30);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (3, '2023-01-05', 'free_trial', 30);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (4, '2023-01-06', 'paid_subscription', 40);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (4, '2023-01-07', 'paid_subscription', 50);
INSERT INTO [UserActivity] ([user_id], [activity_date], [activity_type], [activity_duration]) VALUES (4, '2023-01-08', 'paid_subscription', 60);
```
