---
title: "Phân tích hoạt động trò chơi III"
slug: "phan-tich-hoat-dong-tro-choi-iii"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION"]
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

Viết câu lệnh SQL để báo cáo số màn chơi tích lũy tính đến thời điểm hiện tại (**games_played_so_far**) của từng người chơi theo từng ngày đăng nhập. Nghĩa là đối với mỗi người chơi và mỗi ngày đăng nhập của họ, tính tổng số màn họ đã chơi từ lần đầu tiên cho đến ngày đó.

Trả về bảng kết quả gồm `player_id`, `event_date`, `games_played_so_far` theo **thứ tự bất kỳ**.

---

### Ví dụ 1

#### Dữ liệu đầu vào (Input):

Bảng `Activity`:

| player_id | device_id | event_date | games_played |
| :--- | :--- | :--- | :--- |
| 1 | 2 | 2016-03-01 | 5 |
| 1 | 2 | 2016-05-02 | 6 |
| 1 | 3 | 2017-06-25 | 1 |
| 3 | 1 | 2016-03-02 | 0 |
| 3 | 4 | 2018-07-03 | 5 |

#### Kết quả đầu ra (Output):

| player_id | event_date | games_played_so_far |
| :--- | :--- | :--- |
| 1 | 2016-03-01 | 5 |
| 1 | 2016-05-02 | 11 |
| 1 | 2017-06-25 | 12 |
| 3 | 2016-03-02 | 0 |
| 3 | 2018-07-03 | 5 |

#### Giải thích:

- Đối với người chơi 1: Ngày 2016-03-01 chơi 5 màn (tích lũy = 5). Ngày 2016-05-02 chơi thêm 6 màn (tích lũy = 5 + 6 = 11). Ngày 2017-06-25 chơi thêm 1 màn (tích lũy = 11 + 1 = 12).
- Đối với người chơi 3: Ngày 2016-03-02 chơi 0 màn (tích lũy = 0). Ngày 2018-07-03 chơi 5 màn (tích lũy = 0 + 5 = 5).

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    player_id,
    event_date,
    SUM(games_played) OVER (PARTITION BY player_id ORDER BY event_date) AS games_played_so_far
FROM Activity;
```

```sql:solution:mssql
SELECT
    [player_id],
    [event_date],
    SUM([games_played]) OVER (PARTITION BY [player_id] ORDER BY [event_date]) AS [games_played_so_far]
FROM [Activity];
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
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2017-06-25', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2016-03-02', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2018-07-03', 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-03-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-05-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2017-06-25', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2016-03-02', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2018-07-03', 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-02', 0);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-02', 0);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-03', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-04', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-05', 1);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-03', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-04', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-05', 1);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 100);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-01', 200);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 100);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-01', 200);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-01', 20);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-01', 20);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-12-31', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-01-01', 25);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-12-31', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-01-01', 25);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-28', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-29', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-03-01', 3);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-28', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-29', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-03-01', 3);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (9, 1, '2022-05-01', 50);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (9, 1, '2022-05-01', 50);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-07-09', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-10-20', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-05-13', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-01-13', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-24', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-01-11', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-05-27', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-04-05', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-06-09', 23);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-07-09', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-10-20', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-05-13', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-01-13', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-24', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-01-11', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-05-27', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-04-05', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-06-09', 23);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-04-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-09-28', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-02-10', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-03-25', 27);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-03-07', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-04-02', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-12-07', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-09-13', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-04-12', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-03-28', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-06-06', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-05-01', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-10-25', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-11-08', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-11-14', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-08-05', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-04-09', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-07-13', 27);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-05-07', 14);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-04-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-09-28', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-02-10', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-03-25', 27);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-03-07', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-04-02', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-12-07', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-09-13', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-04-12', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-03-28', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-06-06', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-05-01', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-10-25', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-11-08', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-11-14', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-08-05', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-04-09', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-07-13', 27);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-05-07', 14);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-10-04', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-09-21', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-05-22', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-06-09', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-05-21', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-04-05', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-10-13', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-01', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-05-14', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-10-23', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-12-23', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-11-12', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-11-18', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-08-05', 23);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-11-11', 20);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-10-04', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-09-21', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-05-22', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-06-09', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-05-21', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-04-05', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-10-13', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-01', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-05-14', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-10-23', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-12-23', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-11-12', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-11-18', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-08-05', 23);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-11-11', 20);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-04-24', 27);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-06-12', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-08-28', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-11-19', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-08-07', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-09-10', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-03-07', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-03-11', 27);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-04-24', 27);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-06-12', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-08-28', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-11-19', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-08-07', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-09-10', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-03-07', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-03-11', 27);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-06-21', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-15', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-10-25', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-03-20', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-07-14', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-01-02', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-01-11', 24);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-01-22', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-04-23', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-03-04', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-03-03', 26);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-06-21', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-15', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-10-25', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-03-20', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-07-14', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-01-02', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-01-11', 24);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-01-22', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-04-23', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-03-04', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-03-03', 26);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-08-24', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-07-22', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-06-25', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-01-08', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-04-24', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-02-12', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-07-21', 8);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-08-24', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-07-22', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-06-25', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-01-08', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-04-24', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-02-12', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-07-21', 8);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-10-02', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-23', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-07-04', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-12-05', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-05-14', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-10-20', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-02-17', 23);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-05-04', 25);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-04-20', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-06-23', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-18', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-06-08', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-27', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-03-03', 24);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-12-24', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-08-10', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-27', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-06-26', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-12-04', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-03-22', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-06-15', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-12-03', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-02-13', 12);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-10-02', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-23', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-07-04', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-12-05', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-05-14', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-10-20', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-02-17', 23);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-05-04', 25);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-04-20', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-06-23', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-18', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-06-08', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-27', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-03-03', 24);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-12-24', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-08-10', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-27', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-06-26', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-12-04', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-03-22', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-06-15', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-12-03', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-02-13', 12);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-12-28', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-02-05', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-03-04', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-10-22', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-06-20', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-08-16', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-01-03', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-01-23', 27);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-11-28', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-07-22', 23);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-06-22', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-03-27', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-01-21', 29);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-08-28', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-06-08', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-09-08', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-07-27', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-08-26', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-08-15', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-12-21', 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-12-28', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-02-05', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-03-04', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-10-22', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-06-20', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-08-16', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-01-03', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-01-23', 27);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-11-28', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-07-22', 23);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-06-22', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-03-27', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-01-21', 29);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-08-28', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-06-08', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-09-08', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-07-27', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-08-26', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-08-15', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-12-21', 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-01-18', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-10-20', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-11-22', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-01-27', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-09-25', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-12-22', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-02-04', 24);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-01-11', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-09-17', 11);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-01-18', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-10-20', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-11-22', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-01-27', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-09-25', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-12-22', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-02-04', 24);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-01-11', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-09-17', 11);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-08-05', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-02-09', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-02-28', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-04-23', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-01-21', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-08-15', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-08-01', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-09-14', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-09-25', 29);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-08-05', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-02-09', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-02-28', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-04-23', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-01-21', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-08-15', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-08-01', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-09-14', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-09-25', 29);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-27', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-11-20', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-07-20', 29);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-05-13', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-08-26', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-10-23', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-12-18', 27);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-04-07', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-11-12', 29);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-21', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-12-04', 24);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-27', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-11-20', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-07-20', 29);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-05-13', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-08-26', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-10-23', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-12-18', 27);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-04-07', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-11-12', 29);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-21', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-12-04', 24);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-10-19', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-11-24', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-07-26', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-01-13', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-04-09', 24);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-11-09', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-04-25', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-08-04', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-21', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-09-26', 25);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-12-22', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-07-26', 21);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-24', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-04-21', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-10-18', 23);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-07', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-11-03', 5);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-10-19', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-11-24', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-07-26', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-01-13', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-04-09', 24);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-11-09', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-04-25', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-08-04', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-21', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-09-26', 25);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-12-22', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-07-26', 21);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-24', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-04-21', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-10-18', 23);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-07', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-11-03', 5);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-07-02', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-03-06', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-06-15', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-03-11', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-08-26', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-02-26', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-03-17', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-07-18', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-06-08', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-06-12', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-09-27', 24);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-07-02', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-03-06', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-06-15', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-03-11', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-08-26', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-02-26', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-03-17', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-07-18', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-06-08', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-06-12', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-09-27', 24);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-08-08', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-01-22', 28);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-02-13', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-01-17', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-08-02', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-06-17', 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-08-08', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-01-22', 28);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-02-13', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-01-17', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-08-02', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-06-17', 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-11-03', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-11-14', 26);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-09-27', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-11-27', 30);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-01-15', 22);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-03', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-09-03', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-07-13', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-07-11', 0);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-11-03', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-11-14', 26);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-09-27', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-11-27', 30);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-01-15', 22);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-03', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-09-03', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-07-13', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-07-11', 0);
```
