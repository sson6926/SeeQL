---
title: "Phân tích hoạt động trò chơi II"
slug: "phan-tich-hoat-dong-tro-choi-ii"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "SUBQUERY", "WINDOW FUNCTION"]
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

Viết câu lệnh SQL để báo cáo thiết bị (`device_id`) mà mỗi người chơi đã sử dụng trong lần đăng nhập đầu tiên của họ.

Trả về bảng kết quả gồm `player_id` và `device_id` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Activity`:

| player_id | device_id | event_date | games_played |
| :--- | :--- | :--- | :--- |
| 1 | 2 | 2016-03-01 | 5 |
| 1 | 2 | 2016-05-02 | 6 |
| 2 | 3 | 2017-06-25 | 1 |
| 3 | 1 | 2016-03-02 | 0 |
| 3 | 4 | 2018-07-03 | 5 |

#### Kết quả đầu ra (Output):

| player_id | device_id |
| :--- | :--- |
| 1 | 2 |
| 2 | 3 |
| 3 | 1 |

#### Giải thích:

- Người chơi 1 đăng nhập lần đầu vào ngày 2016-03-01 bằng thiết bị 2.
- Người chơi 2 đăng nhập lần đầu vào ngày 2017-06-25 bằng thiết bị 3.
- Người chơi 3 đăng nhập lần đầu vào ngày 2016-03-02 bằng thiết bị 1.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH RankedLogins AS (
    SELECT player_id, device_id,
           ROW_NUMBER() OVER (PARTITION BY player_id ORDER BY event_date) AS rn
    FROM Activity
)
SELECT player_id, device_id
FROM RankedLogins
WHERE rn = 1;
```

```sql:solution:mssql
WITH RankedLogins AS (
    SELECT [player_id], [device_id],
           ROW_NUMBER() OVER (PARTITION BY [player_id] ORDER BY [event_date]) AS rn
    FROM [Activity]
)
SELECT [player_id], [device_id]
FROM RankedLogins
WHERE rn = 1;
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
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-05-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2017-06-25', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2016-03-02', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2018-07-03', 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-03-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-05-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2017-06-25', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2016-03-02', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2018-07-03', 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-01-05', 2);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-01-05', 2);
```

```testcase:003-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 10, '2021-01-01', 0);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 10, '2021-01-01', 0);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-01-02', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-01-03', 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-01-02', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-01-03', 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 10, '2021-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 20, '2021-02-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 30, '2021-03-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 40, '2021-04-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 50, '2021-05-01', 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 10, '2021-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 20, '2021-02-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 30, '2021-03-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 40, '2021-04-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 50, '2021-05-01', 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 99, '2019-12-31', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 88, '2020-01-01', 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 99, '2019-12-31', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 88, '2020-01-01', 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (10, 2, '2019-05-10', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (10, 1, '2019-05-09', 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (10, 2, '2019-05-10', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (10, 1, '2019-05-09', 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 7, '2020-02-29', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 8, '2020-03-01', 12);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 7, '2020-02-29', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 8, '2020-03-01', 12);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (100, 3, '2023-01-01', 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (100, 3, '2023-01-01', 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-03-22', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-12-07', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-07-22', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-04-09', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-02-15', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-07-18', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-01-26', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-11-03', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-03-21', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-11-22', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-07-04', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-04-17', 16);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-03-22', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-12-07', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-07-22', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-04-09', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-02-15', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-07-18', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-01-26', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-11-03', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-03-21', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-11-22', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-07-04', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-04-17', 16);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-04-15', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-11-19', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-01-16', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-02-04', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-06-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-06-16', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-06-03', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-28', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-12-08', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-03-11', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-04-26', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-11-22', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-12-20', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-07-13', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-05-25', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-09-06', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-08-04', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-11-11', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-07-19', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-08-20', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-10-03', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-04-10', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-12-05', 16);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-04-15', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-11-19', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-01-16', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-02-04', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-06-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-06-16', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-06-03', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-28', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-12-08', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-03-11', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-04-26', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-11-22', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-12-20', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-07-13', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-05-25', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-09-06', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-08-04', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-11-11', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-07-19', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-08-20', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-10-03', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-04-10', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-12-05', 16);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-03-19', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-08-21', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-03-16', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-06-27', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-06-01', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-07-18', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-11-16', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-03-03', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-05-06', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-09-17', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-05-25', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-01-25', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-07-04', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-01-15', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-08-28', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-19', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-03-20', 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-03-19', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-08-21', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-03-16', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-06-27', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-06-01', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-07-18', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-11-16', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-03-03', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-05-06', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-09-17', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-05-25', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-01-25', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-07-04', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-01-15', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-08-28', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-19', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-03-20', 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-10-12', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-09-06', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-10-09', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-07-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-04-05', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-08-05', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-07-15', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-09-24', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-08-11', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-12-15', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-09-13', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-08-09', 10);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-10-12', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-09-06', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-10-09', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-07-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-04-05', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-08-05', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-07-15', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-09-24', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-08-11', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-12-15', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-09-13', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-08-09', 10);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-10-05', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-11-25', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-11-26', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-03-15', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-04-23', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-05-03', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-02-12', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-07-21', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-11-03', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-08-03', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-09-22', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-12-11', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-08-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-12-26', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-06-10', 4);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-10-05', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-11-25', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-11-26', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-03-15', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-04-23', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-05-03', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-02-12', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-07-21', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-11-03', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-08-03', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-09-22', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-12-11', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-08-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-12-26', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-06-10', 4);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-02-17', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-11-06', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-11-24', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-11-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-03-25', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-06-14', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-05-21', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-10-20', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-11-10', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-09-07', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-04-16', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-08-21', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-01-12', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-10-14', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-08-25', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-02-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-26', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-11-23', 16);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-02-17', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-11-06', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-11-24', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-11-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-03-25', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-06-14', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-05-21', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-10-20', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-11-10', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-09-07', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-04-16', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-08-21', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-01-12', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-10-14', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-08-25', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-02-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-26', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-11-23', 16);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-02-21', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-03-09', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-09-07', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-07-19', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-12-14', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-02-14', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-10-02', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-23', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-08-12', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-03-12', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-01-11', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-02-09', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-08-17', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-10-06', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-02-19', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-01-02', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-08-12', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-18', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-06-08', 13);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-02-21', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-03-09', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-09-07', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-07-19', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-12-14', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-02-14', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-10-02', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-23', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-08-12', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-03-12', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-01-11', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-02-09', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-08-17', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-10-06', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-02-19', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-01-02', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-08-12', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-18', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-06-08', 13);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-10-12', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-03-08', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-02-15', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-02-18', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-04-10', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-04-15', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-04-24', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-14', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-06-21', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-11-13', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-09-08', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-03-23', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-04-28', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-08-24', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-09-05', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-10-19', 1);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-10-12', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-03-08', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-02-15', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-02-18', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-04-10', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-04-15', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-04-24', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-14', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-06-21', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-11-13', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-09-08', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-03-23', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-04-28', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-08-24', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-09-05', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-10-19', 1);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-05-09', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-06-15', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-04-05', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-02-06', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-07-04', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-08-10', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-02-06', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-04-27', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-12-08', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-01-22', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-01-13', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-04-04', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-02-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-04-27', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-10-19', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-07', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-02-28', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-08-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-12-13', 15);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-05-09', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-06-15', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-04-05', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-02-06', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-07-04', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-08-10', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-02-06', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-04-27', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-12-08', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-01-22', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-01-13', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-04-04', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-02-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-04-27', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-10-19', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-07', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-02-28', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-08-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-12-13', 15);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-03-12', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-05-15', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-10-20', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-07-18', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-05-13', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-11-26', 16);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-03-12', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-05-15', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-10-20', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-07-18', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-05-13', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-11-26', 16);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-07-26', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-08-12', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-07-09', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-10-08', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-08-17', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-03-04', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-09-27', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-07-12', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-10-11', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-12-23', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-03-19', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-05-06', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-08', 19);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-07-26', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-08-12', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-07-09', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-10-08', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-08-17', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-03-04', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-09-27', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-07-12', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-10-11', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-12-23', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-03-19', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-05-06', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-08', 19);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-08-01', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-03-11', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-01-05', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-09-28', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-12-22', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-06-10', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-14', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-03-23', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-04-22', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-05-24', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-01', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-01-06', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-04-21', 18);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-08-01', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-03-11', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-01-05', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-09-28', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-12-22', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-06-10', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-14', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-03-23', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-04-22', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-05-24', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-01', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-01-06', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-04-21', 18);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-06-24', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-06-06', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-08-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-03', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-12-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-12-14', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-07-12', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-08-26', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-08-03', 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-06-24', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-06-06', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-08-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-03', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-12-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-12-14', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-07-12', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-08-26', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-08-03', 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-05-04', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-07-06', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-06-20', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-07-21', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-03-02', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-04-14', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-11-10', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-13', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-02-10', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-04-04', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-11-10', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-05-26', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-11-09', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-03-12', 12);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-05-04', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-07-06', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-06-20', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-07-21', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-03-02', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-04-14', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-11-10', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-13', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-02-10', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-04-04', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-11-10', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-05-26', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-11-09', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-03-12', 12);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-01-09', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-04-27', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-03-25', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-09-14', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-01-27', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-09-22', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-08-10', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-09-19', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-03-04', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-04-26', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-07-03', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-10-09', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-07-18', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-05-17', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-10-17', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-03-05', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-02-04', 18);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-01-09', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-04-27', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-03-25', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-09-14', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-01-27', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-09-22', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-08-10', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-09-19', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-03-04', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-04-26', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-07-03', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-10-09', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-07-18', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-05-17', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-10-17', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-03-05', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-02-04', 18);
```
