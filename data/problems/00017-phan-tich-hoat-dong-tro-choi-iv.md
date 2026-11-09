---
title: "Phân tích hoạt động trò chơi IV"
slug: "phan-tich-hoat-dong-tro-choi-iv"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "DATE TIME", "SUBQUERY"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Activity`

| Column Name | Type |
| :--- | :--- |
| player_id | int |
| device_id | int |
| event_date | date |
| games_played | int |

`(player_id, event_date)` là khóa chính (cặp cột có giá trị duy nhất) của bảng này.  
Bảng này ghi lại hoạt động của người chơi trong một số trò chơi. Mỗi dòng ghi nhận một người chơi đã đăng nhập vào thiết bị nào và đã chơi bao nhiêu màn vào ngày đó trước khi đăng xuất.

Viết câu lệnh SQL để tính tỷ lệ người chơi đăng nhập lại vào ngày ngay sau ngày đăng nhập đầu tiên của họ, làm tròn đến **hai chữ số thập phân**.

Nói cách khác, bạn cần đếm số lượng người chơi đăng nhập ít nhất hai ngày liên tiếp kể từ ngày đầu tiên họ đăng nhập, rồi chia cho tổng số lượng người chơi khác biệt trong bảng.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Activity`:

| player_id | device_id | event_date | games_played |
| :--- | :--- | :--- | :--- |
| 1 | 2 | 2016-03-01 | 5 |
| 1 | 2 | 2016-03-02 | 6 |
| 2 | 3 | 2017-06-25 | 1 |
| 3 | 1 | 2016-03-02 | 0 |
| 3 | 4 | 2018-07-03 | 5 |

#### Kết quả đầu ra (Output):

| fraction |
| :--- |
| 0.33 |

#### Giải thích:

- Người chơi 1 đăng nhập lần đầu vào ngày 2016-03-01 và đăng nhập lại vào ngày 2016-03-02 (ngay hôm sau) -> Thỏa mãn.
- Người chơi 2 đăng nhập lần đầu vào ngày 2017-06-25 và không đăng nhập vào 2017-06-26 -> Không thỏa mãn.
- Người chơi 3 đăng nhập lần đầu vào 2016-03-02 nhưng lần tiếp theo là 2018-07-03 -> Không thỏa mãn.
- Chỉ có 1 trong tổng số 3 người chơi thỏa mãn điều kiện, vậy tỷ lệ là 1/3 = 0.33.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH FirstLogins AS (
    SELECT player_id, MIN(event_date) AS first_login
    FROM Activity
    GROUP BY player_id
)
SELECT
    ROUND(COUNT(a.player_id) / COUNT(f.player_id), 2) AS fraction
FROM FirstLogins f
LEFT JOIN Activity a ON f.player_id = a.player_id AND DATEDIFF(a.event_date, f.first_login) = 1;
```

```sql:solution:mssql
WITH FirstLogins AS (
    SELECT [player_id], MIN([event_date]) AS [first_login]
    FROM [Activity]
    GROUP BY [player_id]
)
SELECT
    CAST(ROUND(1.0 * COUNT(a.[player_id]) / COUNT(f.[player_id]), 2) AS DECIMAL(3, 2)) AS [fraction]
FROM FirstLogins f
LEFT JOIN [Activity] a ON f.[player_id] = a.[player_id] AND DATEDIFF(day, f.[first_login], a.[event_date]) = 1;
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Activity (player_id INT, device_id INT, event_date DATE, games_played INT);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Activity')
CREATE TABLE [Activity] (
    [player_id] INT,
    [device_id] INT,
    [event_date] DATE,
    [games_played] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-03-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2017-06-25', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2016-03-02', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2018-07-03', 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-03-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-03-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2017-06-25', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2016-03-02', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2018-07-03', 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-02', 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-02', 10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-03', 10);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-03', 10);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-02', 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-02', 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-31', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-01', 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-31', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-01', 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-28', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-29', 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-28', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-29', 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-10', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-11', 1);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-10', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-11', 1);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-12-31', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-01-01', 1);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-12-31', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-01-01', 1);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-02-18', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-02', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-03', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-09', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-02-10', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-02-11', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-09-08', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-09-10', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-09-11', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-01-18', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-01-19', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-01-27', 9);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-02-18', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-02', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-03', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-09', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-02-10', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-02-11', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-09-08', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-09-10', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-09-11', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-01-18', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-01-19', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-01-27', 9);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-02-10', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-06-07', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-03-06', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-03-07', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-03-11', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-01-18', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-01-22', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-02-07', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-02-08', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-04-04', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-06-16', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-06-17', 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-02-10', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-06-07', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-03-06', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-03-07', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-03-11', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-01-18', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-01-22', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-02-07', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-02-08', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-04-04', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-06-16', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-06-17', 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-10-19', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-03-01', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-03-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-07-09', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-07-10', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-08-15', 6);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-10-19', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-03-01', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-03-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-07-09', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-07-10', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-08-15', 6);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-03-20', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-03-18', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-03-19', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-01-17', 1);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-03-20', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-03-18', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-03-19', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-01-17', 1);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-04-02', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-04-03', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-03-12', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-03-13', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-05-05', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-05-13', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-01-08', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-03-15', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-03-16', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-16', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-17', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-23', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-04-02', 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-04-02', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-04-03', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-03-12', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-03-13', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-05-05', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-05-13', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-01-08', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-03-15', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-03-16', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-16', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-17', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-23', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-04-02', 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-15', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-16', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-22', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-18', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-19', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-02-17', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-02-18', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-06-12', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-01-17', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-01-18', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-01-24', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-06', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-07', 2);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-15', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-16', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-22', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-18', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-19', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-02-17', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-02-18', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-06-12', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-01-17', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-01-18', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-01-24', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-06', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-07', 2);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-06-04', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-06', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-07', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-11', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-09-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-09-03', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-09-07', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-07-20', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-05-03', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-05-04', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-08', 7);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-06-04', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-06', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-07', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-11', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-09-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-09-03', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-09-07', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-07-20', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-05-03', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-05-04', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-08', 7);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-10-17', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-10-18', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-19', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-20', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-22', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-09-17', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-03-16', 10);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-10-17', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-10-18', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-19', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-20', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-22', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-09-17', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-03-16', 10);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-09-04', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-09-05', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-09-01', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-01-17', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-01-18', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-07-12', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-10-04', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-10-05', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-02-10', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-04-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-04-04', 7);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-09-04', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-09-05', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-09-01', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-01-17', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-01-18', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-07-12', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-10-04', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-10-05', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-02-10', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-04-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-04-04', 7);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-04-11', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-04-12', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-10-09', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-06-20', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-04-14', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-06-18', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-06-19', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-07-05', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-03-04', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2021-09-20', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2021-09-21', 1);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-04-11', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-04-12', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-10-09', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-06-20', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-04-14', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-06-18', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-06-19', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-07-05', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-03-04', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2021-09-20', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2021-09-21', 1);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-20', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-21', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-24', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-01-13', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-10-02', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-04-17', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-04-18', 10);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-20', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-21', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-24', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-01-13', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-10-02', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-04-17', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-04-18', 10);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-04-20', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-01-06', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-06-13', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-02-03', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-02-04', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-06-12', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-06-13', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-07-19', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-07-20', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-09-03', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-09-04', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2021-05-18', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2021-05-19', 8);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-04-20', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-01-06', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-06-13', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-02-03', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-02-04', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-06-12', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-06-13', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-07-19', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-07-20', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-09-03', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-09-04', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2021-05-18', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2021-05-19', 8);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-08-08', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-08-19', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-08-20', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-08-25', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-06-14', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-06-21', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-05-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-02-18', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-02-19', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-02-25', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-04-16', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-04-17', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-04-08', 4);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-08-08', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-08-19', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-08-20', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-08-25', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-06-14', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-06-21', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-05-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-02-18', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-02-19', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-02-25', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-04-16', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-04-17', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-04-08', 4);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-03-04', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-08-20', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-01-16', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-10-09', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-10-10', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-10-15', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-03-02', 9);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-03-04', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-08-20', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-01-16', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-10-09', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-10-10', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-10-15', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-03-02', 9);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-01-17', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-01-18', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-02-17', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-02-18', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-02-23', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-10-04', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-10-05', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-10-11', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-05-16', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-05-17', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-04-14', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-04-15', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-04-19', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2021-03-19', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-04-18', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2021-04-23', 8);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-01-17', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-01-18', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-02-17', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-02-18', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-02-23', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-10-04', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-10-05', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-10-11', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-05-16', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-05-17', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-04-14', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-04-15', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-04-19', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2021-03-19', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-04-18', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2021-04-23', 8);
```
