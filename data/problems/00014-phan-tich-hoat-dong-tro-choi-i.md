---
title: "Phân tích hoạt động trò chơi I"
slug: "phan-tich-hoat-dong-tro-choi-i"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "BASIC"]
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

Viết câu lệnh SQL để tìm ngày đăng nhập đầu tiên (**first_login**) của mỗi người chơi.

Trả về bảng kết quả gồm `player_id` và `first_login` theo **thứ tự bất kỳ**.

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

| player_id | first_login |
| :--- | :--- |
| 1 | 2016-03-01 |
| 2 | 2017-06-25 |
| 3 | 2016-03-02 |

#### Giải thích:

- Người chơi 1 đăng nhập lần đầu vào ngày 2016-03-01.
- Người chơi 2 chỉ có một lần đăng nhập vào ngày 2017-06-25.
- Người chơi 3 đăng nhập lần đầu vào ngày 2016-03-02.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT player_id, MIN(event_date) AS first_login
FROM Activity
GROUP BY player_id;
```

```sql:solution:mssql
SELECT [player_id], MIN([event_date]) AS [first_login]
FROM [Activity]
GROUP BY [player_id];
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
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 10);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 10);
```

```testcase:003-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-02', 2);
```

```testcase:003-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-02', 2);
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2015-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2016-01-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2017-01-01', 3);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2015-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-01-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2017-01-01', 3);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2021-01-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2021-02-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2021-03-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2021-04-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2021-05-01', 5);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2021-01-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2021-02-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2021-03-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2021-04-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2021-05-01', 5);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2022-12-31', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2022-01-01', 5);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2022-12-31', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2022-01-01', 5);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (10, 1, '2019-05-10', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (10, 2, '2019-05-09', 2);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (10, 1, '2019-05-10', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (10, 2, '2019-05-09', 2);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-29', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-03-01', 12);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-29', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-03-01', 12);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (100, 1, '2023-01-01', 0);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (100, 1, '2023-01-01', 0);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-06-22', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-10-23', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-06-15', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-07-09', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-11-21', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-12-22', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-10-22', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-02-08', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-07-19', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-11-15', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-02-19', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-07-11', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-02-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-07-18', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-12-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-12-16', 6);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-06-22', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-10-23', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-06-15', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-07-09', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-11-21', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-12-22', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-10-22', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-02-08', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-07-19', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-11-15', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-02-19', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-07-11', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-02-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-07-18', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-12-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-12-16', 6);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-08-06', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-11-12', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-05-10', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-09-08', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-04-26', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-09-19', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-03-20', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-07-23', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-07-27', 18);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-08-06', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-11-12', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-05-10', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-09-08', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-04-26', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-09-19', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-03-20', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-07-23', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-07-27', 18);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-11-03', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-06-05', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-03-14', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-09-05', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-06-23', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-05-28', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-11-18', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-10-18', 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-11-03', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-06-05', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-03-14', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-09-05', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-06-23', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-05-28', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-11-18', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-10-18', 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-10-05', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-06-27', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-02-02', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-11-07', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-11-01', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-11-10', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-05-15', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-08-14', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-06-20', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-12-28', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-06-17', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-04-15', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-04-05', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-07-28', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-03-27', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-04-25', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-08-16', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-02-13', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-04-19', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-05-16', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-09-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-05-24', 11);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-10-05', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-06-27', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-02-02', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-11-07', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-11-01', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-11-10', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-05-15', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-08-14', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-06-20', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-12-28', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-06-17', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-04-15', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-04-05', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-07-28', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-03-27', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-04-25', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-08-16', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-02-13', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-04-19', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-05-16', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-09-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-05-24', 11);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-07-02', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-06-18', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-09-15', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-11-20', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-07-12', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-03-07', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-09-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-12-11', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-03-20', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-10-11', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-12-27', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-09-27', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-12-19', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-06-11', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-05-26', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-08-09', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-04-24', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-03-17', 20);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-07-02', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-06-18', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-09-15', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-11-20', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-07-12', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-03-07', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-09-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-12-11', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-03-20', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-10-11', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-12-27', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-09-27', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-12-19', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-06-11', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-05-26', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-08-09', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-04-24', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-03-17', 20);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-11-08', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-04-01', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-03-14', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-10-16', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-04-18', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-07-11', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-06-18', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-08-07', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-05-08', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-23', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-06-18', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-10-22', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-06-25', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-05-23', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-11-09', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-09-09', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-02-20', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-22', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-01-04', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-02-22', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-03-14', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-11-07', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-11-02', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-09-24', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-03-02', 12);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-11-08', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-04-01', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-03-14', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-10-16', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-04-18', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-07-11', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-06-18', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-08-07', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-05-08', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-23', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-06-18', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-10-22', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-06-25', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-05-23', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-11-09', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-09-09', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-02-20', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-22', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-01-04', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-02-22', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-03-14', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-11-07', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-11-02', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-09-24', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-03-02', 12);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-01-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-02-11', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-09-16', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-05-07', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-15', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-01-24', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-11-25', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-11-13', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-02-13', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-08-11', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-07-08', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-05-19', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-11-12', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-08-10', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-12-25', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-06-20', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-08-05', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-07-23', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-11-27', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-02-17', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-02-19', 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-01-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-02-11', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-09-16', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-05-07', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-15', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-01-24', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-11-25', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-11-13', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-02-13', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-08-11', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-07-08', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-05-19', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-11-12', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-08-10', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-12-25', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-06-20', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-08-05', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-07-23', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-11-27', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-02-17', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-02-19', 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-04-19', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-06-28', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-11-07', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-09-15', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-09-14', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-09-15', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 4, '2020-05-27', 0);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-04-19', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-06-28', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-11-07', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-09-15', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-09-14', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-09-15', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 4, '2020-05-27', 0);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-01-14', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-01-03', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-07-06', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-07-15', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-11-22', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-02-06', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-03-24', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-05-15', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-07-27', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-06-05', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-01-26', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-04-07', 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-01-14', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-01-03', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-07-06', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-07-15', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-11-22', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-02-06', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-03-24', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-05-15', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-07-27', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-06-05', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-01-26', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-04-07', 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-08-20', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-07-15', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-01-05', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-12-19', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-11-27', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-03-22', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-05-09', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-12-06', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-08-02', 11);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-08-20', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-07-15', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-01-05', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-12-19', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-11-27', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-03-22', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-05-09', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-12-06', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-08-02', 11);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-12-14', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-07-06', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-04-10', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-09-14', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-03-13', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-06-21', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-02-18', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-07-22', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-02-07', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-08-07', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-04-07', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-12-20', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-09-11', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-09-21', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-06-17', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-12-16', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2020-06-14', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-12-05', 0);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-12-14', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-07-06', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-04-10', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-09-14', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-03-13', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-06-21', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-02-18', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-07-22', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-02-07', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-08-07', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-04-07', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-12-20', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-09-11', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-09-21', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-06-17', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-12-16', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2020-06-14', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-12-05', 0);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-10-24', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 2, '2020-04-11', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-04-16', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-08-24', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-03-24', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-18', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-11-02', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-11-02', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 2, '2020-11-08', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-04-17', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-10-21', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-01-01', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-01-01', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-05-01', 16);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-10-24', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 2, '2020-04-11', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-04-16', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-08-24', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-03-24', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-18', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-11-02', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-11-02', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 2, '2020-11-08', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-04-17', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-10-21', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-01-01', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-01-01', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-05-01', 16);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-02-17', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-10-17', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-07-03', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-10-08', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-11-28', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-07-13', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-01-21', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-08-28', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-02-17', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 2, '2020-12-19', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-02-22', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 5, '2020-11-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-04-19', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-05-06', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 5, '2020-07-22', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-12-05', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 3, '2020-01-04', 13);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2020-06-20', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 4, '2020-06-01', 20);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-02-17', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-10-17', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-07-03', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-10-08', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-11-28', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-07-13', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-01-21', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-08-28', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-02-17', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 2, '2020-12-19', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-02-22', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 5, '2020-11-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-04-19', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-05-06', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 5, '2020-07-22', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-12-05', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 3, '2020-01-04', 13);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2020-06-20', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 4, '2020-06-01', 20);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-04-12', 17);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-03-22', 18);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-10-10', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-05-05', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-06-12', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-05-15', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2020-03-03', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 4, '2020-09-18', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-01-03', 11);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2020-10-20', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2020-05-14', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 5, '2020-04-19', 16);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-03-05', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-08-05', 2);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-04-12', 17);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-03-22', 18);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-10-10', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-05-05', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-06-12', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-05-15', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2020-03-03', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 4, '2020-09-18', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-01-03', 11);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2020-10-20', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2020-05-14', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 5, '2020-04-19', 16);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-03-05', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-08-05', 2);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-07-10', 15);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 3, '2020-05-08', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-10-07', 14);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 2, '2020-05-01', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 5, '2020-07-26', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 3, '2020-07-27', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 2, '2020-05-11', 19);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 4, '2020-06-06', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 3, '2020-12-23', 20);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 5, '2020-04-11', 12);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2020-06-04', 18);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-07-10', 15);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 3, '2020-05-08', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-10-07', 14);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2020-05-01', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 5, '2020-07-26', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 3, '2020-07-27', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 2, '2020-05-11', 19);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 4, '2020-06-06', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 3, '2020-12-23', 20);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 5, '2020-04-11', 12);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2020-06-04', 18);
```
