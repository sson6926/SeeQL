---
title: "Nền tảng mua hàng của người dùng"
slug: "nen-tang-mua-hang-cua-nguoi-dung"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "CASE WHEN", "JOIN"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Spending`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| spend_date | date |
| platform | enum |
| amount | int |

`(user_id, spend_date, platform)` là khóa chính (sự kết hợp các cột có giá trị duy nhất) của bảng này.  
Cột `platform` là kiểu ENUM gồm các giá trị `('desktop', 'mobile')`.  
Bảng này lưu lại lịch sử chi tiêu của những người dùng mua sắm từ một trang web thương mại điện tử hỗ trợ cả ứng dụng desktop và ứng dụng di động (mobile).

Viết truy vấn SQL để tìm tổng số tiền chi tiêu (`total_amount`) và tổng số người dùng (`total_users`) cho mỗi ngày (`spend_date`) trên từng loại nền tảng:
- Chỉ dùng desktop (`'desktop'`)
- Chỉ dùng mobile (`'mobile'`)
- Dùng cả hai nền tảng desktop và mobile trong cùng ngày đó (`'both'`)

Lưu ý: Đối với mỗi ngày xuất hiện trong bảng `Spending`, kết quả phải trả về đầy đủ 3 dòng tương ứng với 3 loại nền tảng (`'desktop'`, `'mobile'`, `'both'`). Nếu trong ngày đó không có người dùng nào thuộc một danh mục nền tảng thì `total_amount` bằng `0` và `total_users` bằng `0`.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Spending`:

| user_id | spend_date | platform | amount |
| :--- | :--- | :--- | :--- |
| 1 | 2019-07-01 | mobile | 100 |
| 1 | 2019-07-01 | desktop | 100 |
| 2 | 2019-07-01 | mobile | 100 |
| 2 | 2019-07-02 | mobile | 100 |
| 3 | 2019-07-01 | desktop | 100 |
| 3 | 2019-07-02 | desktop | 100 |

#### Kết quả đầu ra (Output):

| spend_date | platform | total_amount | total_users |
| :--- | :--- | :--- | :--- |
| 2019-07-01 | desktop | 100 | 1 |
| 2019-07-01 | mobile | 100 | 1 |
| 2019-07-01 | both | 200 | 1 |
| 2019-07-02 | desktop | 100 | 1 |
| 2019-07-02 | mobile | 100 | 1 |
| 2019-07-02 | both | 0 | 0 |

#### Giải thích:

- Vào ngày `2019-07-01`: Người dùng 1 chi tiêu trên cả desktop (100) và mobile (100) nên được xếp vào nhóm `'both'` với tổng chi tiêu là 200. Người dùng 2 chỉ mua trên mobile (100). Người dùng 3 chỉ mua trên desktop (100).
- Vào ngày `2019-07-02`: Người dùng 2 chỉ mua trên mobile (100). Người dùng 3 chỉ mua trên desktop (100). Không có ai mua trên cả hai nền tảng, do đó nhóm `'both'` có `total_amount = 0` và `total_users = 0`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH AllDates AS (
    SELECT DISTINCT spend_date FROM Spending
),
AllPlatforms AS (
    SELECT 'desktop' AS platform
    UNION ALL SELECT 'mobile'
    UNION ALL SELECT 'both'
),
DatePlatformCombinations AS (
    SELECT d.spend_date, p.platform
    FROM AllDates d
    CROSS JOIN AllPlatforms p
),
UserDailySpending AS (
    SELECT
        spend_date,
        user_id,
        CASE
            WHEN COUNT(DISTINCT platform) = 2 THEN 'both'
            ELSE MAX(platform)
        END AS platform,
        SUM(amount) AS total_amount
    FROM Spending
    GROUP BY spend_date, user_id
)
SELECT
    dp.spend_date,
    dp.platform,
    COALESCE(SUM(uds.total_amount), 0) AS total_amount,
    COUNT(uds.user_id) AS total_users
FROM DatePlatformCombinations dp
LEFT JOIN UserDailySpending uds
    ON dp.spend_date = uds.spend_date AND dp.platform = uds.platform
GROUP BY dp.spend_date, dp.platform;
```

```sql:solution:mssql
WITH AllDates AS (
    SELECT DISTINCT [spend_date] FROM [Spending]
),
AllPlatforms AS (
    SELECT 'desktop' AS platform
    UNION ALL SELECT 'mobile'
    UNION ALL SELECT 'both'
),
DatePlatformCombinations AS (
    SELECT d.[spend_date], p.platform
    FROM AllDates d
    CROSS JOIN AllPlatforms p
),
UserDailySpending AS (
    SELECT
        [spend_date],
        [user_id],
        CASE
            WHEN COUNT(DISTINCT [platform]) = 2 THEN 'both'
            ELSE MAX([platform])
        END AS platform,
        SUM([amount]) AS total_amount
    FROM [Spending]
    GROUP BY [spend_date], [user_id]
)
SELECT
    dp.[spend_date],
    dp.platform,
    COALESCE(SUM(uds.total_amount), 0) AS total_amount,
    COUNT(uds.[user_id]) AS total_users
FROM DatePlatformCombinations dp
LEFT JOIN UserDailySpending uds
    ON dp.[spend_date] = uds.[spend_date] AND dp.platform = uds.platform
GROUP BY dp.[spend_date], dp.platform;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Spending (
    user_id INT,
    spend_date DATE,
    platform ENUM('desktop', 'mobile'),
    amount INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Spending')
CREATE TABLE [Spending] (
    [user_id] INT,
    [spend_date] DATE,
    [platform] VARCHAR(20),
    [amount] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('2', '2019-07-01', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('2', '2019-07-02', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('3', '2019-07-01', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('3', '2019-07-02', 'desktop', '100');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 100);
```

```testcase:002-sample:sample:mysql
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('2', '2019-07-01', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('2', '2019-07-01', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('2', '2019-07-02', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('2', '2019-07-02', 'mobile', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('3', '2019-07-01', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('3', '2019-07-01', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('3', '2019-07-02', 'desktop', '100');
insert into Spending (user_id, spend_date, platform, amount) values ('3', '2019-07-02', 'desktop', '100');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 100);
```

```testcase:003-hidden:hidden:mysql
insert into Spending (user_id, spend_date, platform, amount) values ('1', '2019-07-01', 'mobile', '100');
```

```testcase:003-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 100);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 150);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 150);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 79);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 230);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 169);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 142);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 265);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 79);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 230);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 169);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 142);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 265);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 184);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 194);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 224);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 121);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 229);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 184);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 194);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 224);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 121);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 229);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 217);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 180);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 82);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'desktop', 220);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'mobile', 75);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'mobile', 247);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 217);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 180);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 82);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'desktop', 220);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'mobile', 75);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'mobile', 247);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 291);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 177);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 288);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 272);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 291);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 177);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 288);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 272);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 264);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 237);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 188);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'desktop', 93);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'mobile', 261);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 175);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 153);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'desktop', 150);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 140);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'desktop', 130);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'mobile', 229);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 264);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 237);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 188);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'desktop', 93);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'mobile', 261);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 175);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 153);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 150);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 140);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'desktop', 130);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'mobile', 229);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 204);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 125);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 166);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'desktop', 198);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 108);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 105);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 198);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'desktop', 281);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 172);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-02', 'desktop', 250);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-02', 'mobile', 243);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 204);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 125);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 166);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'desktop', 198);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 108);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 105);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 198);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 281);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 172);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-02', 'desktop', 250);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-02', 'mobile', 243);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 293);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 242);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 161);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 217);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'desktop', 119);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'mobile', 100);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'mobile', 270);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 293);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 242);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 161);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 217);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'desktop', 119);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'mobile', 100);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'mobile', 270);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 122);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 74);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 292);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 129);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'desktop', 55);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 106);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 127);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 143);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'desktop', 107);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 107);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'mobile', 81);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-03', 'desktop', 111);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-03', 'mobile', 142);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-03', 'mobile', 148);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 122);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 74);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 292);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 129);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'desktop', 55);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 106);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 127);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 143);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 107);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 107);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'mobile', 81);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-03', 'desktop', 111);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-03', 'mobile', 142);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-03', 'mobile', 148);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 139);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 123);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 109);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'desktop', 187);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'desktop', 297);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'mobile', 292);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 139);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 123);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 109);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'desktop', 187);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'desktop', 297);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'mobile', 292);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 203);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 284);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 244);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 238);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 164);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'desktop', 208);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 169);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'mobile', 88);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-03', 'mobile', 138);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-03', 'mobile', 141);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 203);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 284);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 244);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 238);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 164);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 208);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 169);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'mobile', 88);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-03', 'mobile', 138);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-03', 'mobile', 141);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 73);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 138);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 289);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 281);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'mobile', 158);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 76);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 204);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'desktop', 222);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-02', 'mobile', 156);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 73);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 138);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 289);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 281);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'mobile', 158);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 76);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 204);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'desktop', 222);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-02', 'mobile', 156);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 213);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 283);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 233);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'mobile', 214);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-01', 'mobile', 89);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 243);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 117);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 229);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'desktop', 133);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 216);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'desktop', 135);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'mobile', 245);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-02', 'desktop', 183);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (5, '2019-07-02', 'mobile', 206);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 213);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 283);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 233);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'mobile', 214);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-01', 'mobile', 89);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 243);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 117);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 229);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 133);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 216);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'desktop', 135);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'mobile', 245);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-02', 'desktop', 183);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (5, '2019-07-02', 'mobile', 206);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 140);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 245);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 215);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 183);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 281);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'desktop', 109);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'mobile', 162);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'desktop', 103);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'mobile', 108);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-03', 'desktop', 149);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-03', 'desktop', 243);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-03', 'desktop', 122);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 140);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 245);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 215);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 183);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 281);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'desktop', 109);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'mobile', 162);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'desktop', 103);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'mobile', 108);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-03', 'desktop', 149);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-03', 'desktop', 243);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-03', 'desktop', 122);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 256);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 165);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 256);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 165);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 145);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 142);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 221);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 264);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 281);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 122);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'mobile', 265);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 145);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 142);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 221);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 264);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 281);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 122);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'mobile', 265);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 294);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 78);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'mobile', 66);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 71);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'desktop', 166);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 156);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'desktop', 237);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'mobile', 94);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 294);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 78);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'mobile', 66);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 71);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'desktop', 166);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 156);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'desktop', 237);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'mobile', 94);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 60);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'mobile', 227);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'desktop', 177);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'desktop', 133);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-03', 'mobile', 214);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-03', 'mobile', 163);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 60);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'mobile', 227);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'desktop', 177);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'desktop', 133);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-03', 'mobile', 214);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-03', 'mobile', 163);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 69);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 230);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 229);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 245);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-02', 'desktop', 196);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 69);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 230);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 229);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 245);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-02', 'desktop', 196);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 235);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 155);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'mobile', 208);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'desktop', 293);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-01', 'mobile', 230);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-02', 'mobile', 92);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-02', 'mobile', 200);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'desktop', 254);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-02', 'mobile', 197);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-03', 'desktop', 185);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (4, '2019-07-03', 'desktop', 141);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 235);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 155);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'mobile', 208);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'desktop', 293);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-01', 'mobile', 230);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-02', 'mobile', 92);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-02', 'mobile', 200);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'desktop', 254);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-02', 'mobile', 197);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-03', 'desktop', 185);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (4, '2019-07-03', 'desktop', 141);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'desktop', 87);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (1, '2019-07-01', 'mobile', 269);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (2, '2019-07-01', 'desktop', 145);
INSERT INTO Spending (user_id, spend_date, platform, amount) VALUES (3, '2019-07-01', 'desktop', 278);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'desktop', 87);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (1, '2019-07-01', 'mobile', 269);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (2, '2019-07-01', 'desktop', 145);
INSERT INTO [Spending] ([user_id], [spend_date], [platform], [amount]) VALUES (3, '2019-07-01', 'desktop', 278);
```