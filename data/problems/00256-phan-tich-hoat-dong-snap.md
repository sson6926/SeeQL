---
title: "Phân tích hoạt động Snap"
slug: "phan-tich-hoat-dong-snap"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "CASE WHEN"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Activities`

| Column Name | Type |
| :--- | :--- |
| activity_id | int |
| user_id | int |
| activity_type | enum |
| time_spent | decimal |

`activity_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`activity_type` là kiểu ENUM nhận một trong hai giá trị (`send`, `open`).  
Mỗi dòng chứa thông tin về mã hoạt động `activity_id`, mã người dùng `user_id`, loại hoạt động `activity_type` và thời gian tiêu tốn `time_spent` (tính bằng phút).

Bảng: `Age`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| age_bucket | enum |

`user_id` là khóa chính (cột có giá trị duy nhất) của bảng này.  
`age_bucket` là nhóm tuổi của người dùng, nhận một trong các giá trị (`21-25`, `26-30`, `31-35`).

Viết một giải pháp SQL để tính **tỷ lệ phần trăm** tổng thời gian dành cho việc **gửi** (`send`) và **mở** (`open`) snap cho **từng nhóm tuổi** (`age_bucket`).  
Các tỷ lệ phần trăm được làm tròn đến `2` chữ số thập phân (`send_perc` và `open_perc`).

Trả về bảng kết quả gồm các cột `age_bucket`, `send_perc`, `open_perc` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Activities`:

| activity_id | user_id | activity_type | time_spent |
| :--- | :--- | :--- | :--- |
| 7274 | 123 | open | 4.50 |
| 2425 | 123 | send | 3.50 |
| 1413 | 456 | send | 5.67 |
| 2536 | 456 | open | 3.00 |
| 8564 | 456 | send | 8.24 |
| 5235 | 789 | send | 6.24 |
| 4251 | 123 | open | 1.25 |
| 1435 | 789 | open | 5.25 |

Bảng `Age`:

| user_id | age_bucket |
| :--- | :--- |
| 123 | 31-35 |
| 789 | 21-25 |
| 456 | 26-30 |

#### Kết quả đầu ra (Output):

| age_bucket | send_perc | open_perc |
| :--- | :--- | :--- |
| 31-35 | 37.84 | 62.16 |
| 26-30 | 82.26 | 17.74 |
| 21-25 | 54.31 | 45.69 |

#### Giải thích:

- Nhóm `31-35`: Người dùng 123 có thời gian gửi là 3.50, mở là 4.50 + 1.25 = 5.75, tổng cộng 9.25. Tỷ lệ gửi: (3.50 / 9.25) * 100 = 37.84%; mở: 62.16%.
- Nhóm `26-30`: Người dùng 456 có thời gian gửi là 5.67 + 8.24 = 13.91, mở là 3.00, tổng cộng 16.91. Tỷ lệ gửi: (13.91 / 16.91) * 100 = 82.26%; mở: 17.74%.
- Nhóm `21-25`: Người dùng 789 có thời gian gửi là 6.24, mở là 5.25, tổng cộng 11.49. Tỷ lệ gửi: (6.24 / 11.49) * 100 = 54.31%; mở: 45.69%.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    ag.age_bucket,
    ROUND(100.0 * SUM(CASE WHEN ac.activity_type = 'send' THEN ac.time_spent ELSE 0 END) / SUM(ac.time_spent), 2) AS send_perc,
    ROUND(100.0 * SUM(CASE WHEN ac.activity_type = 'open' THEN ac.time_spent ELSE 0 END) / SUM(ac.time_spent), 2) AS open_perc
FROM Activities ac
JOIN Age ag ON ac.user_id = ag.user_id
GROUP BY ag.age_bucket;
```

```sql:solution:mssql
SELECT
    ag.[age_bucket],
    ROUND(100.0 * SUM(CASE WHEN ac.[activity_type] = 'send' THEN ac.[time_spent] ELSE 0 END) / SUM(ac.[time_spent]), 2) AS send_perc,
    ROUND(100.0 * SUM(CASE WHEN ac.[activity_type] = 'open' THEN ac.[time_spent] ELSE 0 END) / SUM(ac.[time_spent]), 2) AS open_perc
FROM [Activities] ac
JOIN [Age] ag ON ac.[user_id] = ag.[user_id]
GROUP BY ag.[age_bucket];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Activities (
    activity_id INT,
    user_id INT,
    activity_type ENUM('send', 'open'),
    time_spent DECIMAL(5, 2)
);

CREATE TABLE IF NOT EXISTS Age (
    user_id INT,
    age_bucket ENUM('21-25', '26-30', '31-35')
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Activities')
CREATE TABLE [Activities] (
    [activity_id] INT,
    [user_id] INT,
    [activity_type] VARCHAR(20),
    [time_spent] DECIMAL(5, 2)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Age')
CREATE TABLE [Age] (
    [user_id] INT,
    [age_bucket] VARCHAR(20)
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (7274, 123, 'open', 4.50);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (2425, 123, 'send', 3.50);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (1413, 456, 'send', 5.67);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (2536, 456, 'open', 3.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (8564, 456, 'send', 8.24);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (5235, 789, 'send', 6.24);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (4251, 123, 'open', 1.25);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (1435, 789, 'open', 5.25);
INSERT INTO Age (user_id, age_bucket) VALUES (123, '31-35');
INSERT INTO Age (user_id, age_bucket) VALUES (789, '21-25');
INSERT INTO Age (user_id, age_bucket) VALUES (456, '26-30');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (7274, 123, 'open', 4.50);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (2425, 123, 'send', 3.50);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (1413, 456, 'send', 5.67);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (2536, 456, 'open', 3.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (8564, 456, 'send', 8.24);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (5235, 789, 'send', 6.24);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (4251, 123, 'open', 1.25);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (1435, 789, 'open', 5.25);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (123, '31-35');
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (789, '21-25');
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (456, '26-30');
```

```testcase:002-sample:sample:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (1, 1, 'send', 10.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (2, 1, 'open', 10.00);
INSERT INTO Age (user_id, age_bucket) VALUES (1, '21-25');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (1, 1, 'send', 10.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (2, 1, 'open', 10.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (1, '21-25');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (1, 1, 'send', 5.00);
INSERT INTO Age (user_id, age_bucket) VALUES (1, '26-30');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (1, 1, 'send', 5.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (1, '26-30');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (1, 2, 'open', 8.00);
INSERT INTO Age (user_id, age_bucket) VALUES (2, '31-35');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (1, 2, 'open', 8.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (2, '31-35');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (61, 6, 'send', 2.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (62, 6, 'open', 4.00);
INSERT INTO Age (user_id, age_bucket) VALUES (6, '21-25');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (61, 6, 'send', 2.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (62, 6, 'open', 4.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (6, '21-25');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (71, 7, 'send', 3.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (72, 7, 'open', 5.00);
INSERT INTO Age (user_id, age_bucket) VALUES (7, '21-25');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (71, 7, 'send', 3.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (72, 7, 'open', 5.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (7, '21-25');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (81, 8, 'send', 4.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (82, 8, 'open', 2.00);
INSERT INTO Age (user_id, age_bucket) VALUES (8, '21-25');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (81, 8, 'send', 4.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (82, 8, 'open', 2.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (8, '21-25');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (91, 9, 'send', 5.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (92, 9, 'open', 3.00);
INSERT INTO Age (user_id, age_bucket) VALUES (9, '21-25');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (91, 9, 'send', 5.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (92, 9, 'open', 3.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (9, '21-25');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (101, 10, 'send', 1.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (102, 10, 'open', 4.00);
INSERT INTO Age (user_id, age_bucket) VALUES (10, '21-25');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (101, 10, 'send', 1.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (102, 10, 'open', 4.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (10, '21-25');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (111, 11, 'send', 2.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (112, 11, 'open', 5.00);
INSERT INTO Age (user_id, age_bucket) VALUES (11, '21-25');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (111, 11, 'send', 2.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (112, 11, 'open', 5.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (11, '21-25');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (121, 12, 'send', 3.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (122, 12, 'open', 2.00);
INSERT INTO Age (user_id, age_bucket) VALUES (12, '21-25');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (121, 12, 'send', 3.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (122, 12, 'open', 2.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (12, '21-25');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (131, 13, 'send', 4.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (132, 13, 'open', 3.00);
INSERT INTO Age (user_id, age_bucket) VALUES (13, '21-25');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (131, 13, 'send', 4.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (132, 13, 'open', 3.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (13, '21-25');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (141, 14, 'send', 5.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (142, 14, 'open', 4.00);
INSERT INTO Age (user_id, age_bucket) VALUES (14, '21-25');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (141, 14, 'send', 5.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (142, 14, 'open', 4.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (14, '21-25');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (151, 15, 'send', 1.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (152, 15, 'open', 5.00);
INSERT INTO Age (user_id, age_bucket) VALUES (15, '21-25');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (151, 15, 'send', 1.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (152, 15, 'open', 5.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (15, '21-25');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (161, 16, 'send', 2.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (162, 16, 'open', 2.00);
INSERT INTO Age (user_id, age_bucket) VALUES (16, '21-25');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (161, 16, 'send', 2.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (162, 16, 'open', 2.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (16, '21-25');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (171, 17, 'send', 3.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (172, 17, 'open', 3.00);
INSERT INTO Age (user_id, age_bucket) VALUES (17, '21-25');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (171, 17, 'send', 3.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (172, 17, 'open', 3.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (17, '21-25');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (181, 18, 'send', 4.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (182, 18, 'open', 4.00);
INSERT INTO Age (user_id, age_bucket) VALUES (18, '21-25');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (181, 18, 'send', 4.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (182, 18, 'open', 4.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (18, '21-25');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (191, 19, 'send', 5.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (192, 19, 'open', 5.00);
INSERT INTO Age (user_id, age_bucket) VALUES (19, '21-25');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (191, 19, 'send', 5.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (192, 19, 'open', 5.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (19, '21-25');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (201, 20, 'send', 1.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (202, 20, 'open', 2.00);
INSERT INTO Age (user_id, age_bucket) VALUES (20, '21-25');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (201, 20, 'send', 1.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (202, 20, 'open', 2.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (20, '21-25');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (211, 21, 'send', 2.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (212, 21, 'open', 3.00);
INSERT INTO Age (user_id, age_bucket) VALUES (21, '21-25');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (211, 21, 'send', 2.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (212, 21, 'open', 3.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (21, '21-25');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (221, 22, 'send', 3.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (222, 22, 'open', 4.00);
INSERT INTO Age (user_id, age_bucket) VALUES (22, '21-25');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (221, 22, 'send', 3.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (222, 22, 'open', 4.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (22, '21-25');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (231, 23, 'send', 4.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (232, 23, 'open', 5.00);
INSERT INTO Age (user_id, age_bucket) VALUES (23, '21-25');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (231, 23, 'send', 4.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (232, 23, 'open', 5.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (23, '21-25');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (241, 24, 'send', 5.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (242, 24, 'open', 2.00);
INSERT INTO Age (user_id, age_bucket) VALUES (24, '21-25');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (241, 24, 'send', 5.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (242, 24, 'open', 2.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (24, '21-25');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (251, 25, 'send', 1.00);
INSERT INTO Activities (activity_id, user_id, activity_type, time_spent) VALUES (252, 25, 'open', 3.00);
INSERT INTO Age (user_id, age_bucket) VALUES (25, '21-25');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (251, 25, 'send', 1.00);
INSERT INTO [Activities] ([activity_id], [user_id], [activity_type], [time_spent]) VALUES (252, 25, 'open', 3.00);
INSERT INTO [Age] ([user_id], [age_bucket]) VALUES (25, '21-25');
```
