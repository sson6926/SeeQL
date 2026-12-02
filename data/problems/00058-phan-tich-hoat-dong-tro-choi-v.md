---
title: "Phân tích hoạt động trò chơi V"
slug: "phan-tich-hoat-dong-tro-choi-v"
difficulty: "HARD"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["WINDOW FUNCTION", "AGGREGATION", "ROUND"]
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
Mỗi dòng ghi nhận một ngày mà người chơi (`player_id`) đăng nhập từ thiết bị (`device_id`) và chơi một số lượng ván trò chơi (`games_played`) trước khi đăng xuất.

Ngày cài đặt (`install_dt`) của một người chơi được định nghĩa là **ngày đầu tiên** người chơi đó đăng nhập vào hệ thống trò chơi.

**Tỷ lệ duy trì ngày đầu** (`day1_retention`) của một ngày cài đặt được tính bằng: số lượng người chơi đã cài đặt vào ngày đó và có đăng nhập lại vào ngày ngay sau ngày cài đặt (ngày `install_dt + 1`) chia cho tổng số người chơi cài đặt vào ngày đó, sau đó làm tròn đến **2 chữ số thập phân**.

Viết giải pháp SQL để báo cáo ngày cài đặt (`install_dt`), số lượng người chơi cài đặt (`installs`), và tỷ lệ duy trì ngày đầu (`day1_retention`) cho từng ngày có người chơi mới cài đặt.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

Định dạng kết quả trả về như trong ví dụ dưới đây.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Activity`:

| player_id | device_id | event_date | games_played |
| :--- | :--- | :--- | :--- |
| 1 | 2 | 2016-03-01 | 5 |
| 1 | 2 | 2016-03-02 | 6 |
| 2 | 3 | 2016-06-25 | 1 |
| 3 | 1 | 2016-03-01 | 0 |
| 3 | 4 | 2016-07-03 | 5 |

#### Kết quả đầu ra (Output):

| install_dt | installs | day1_retention |
| :--- | :--- | :--- |
| 2016-03-01 | 2 | 0.50 |
| 2016-06-25 | 1 | 0.00 |

#### Giải thích:

- Vào ngày `2016-03-01`, có 2 người chơi cài đặt là người chơi 1 và 3. Người chơi 1 có đăng nhập lại vào ngày ngay sau đó (`2016-03-02`), còn người chơi 3 thì không (chỉ đăng nhập lại vào tháng 7). Tỷ lệ duy trì ngày đầu là `1 / 2 = 0.50`.
- Vào ngày `2016-06-25`, có 1 người chơi cài đặt là người chơi 2. Người chơi này không đăng nhập vào ngày hôm sau. Tỷ lệ duy trì là `0 / 1 = 0.00`.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH FirstLogin AS (
    SELECT player_id, MIN(event_date) AS install_dt
    FROM Activity
    GROUP BY player_id
)
SELECT
    f.install_dt,
    COUNT(f.player_id) AS installs,
    ROUND(COUNT(a.player_id) * 1.0 / COUNT(f.player_id), 2) AS day1_retention
FROM FirstLogin f
LEFT JOIN Activity a ON f.player_id = a.player_id AND DATEDIFF(a.event_date, f.install_dt) = 1
GROUP BY f.install_dt;
```

```sql:solution:mssql
WITH FirstLogin AS (
    SELECT [player_id], MIN([event_date]) AS install_dt
    FROM [Activity]
    GROUP BY [player_id]
)
SELECT
    f.[install_dt],
    COUNT(f.[player_id]) AS installs,
    ROUND(COUNT(a.[player_id]) * 1.0 / COUNT(f.[player_id]), 2) AS day1_retention
FROM FirstLogin f
LEFT JOIN [Activity] a ON f.[player_id] = a.[player_id] AND DATEDIFF(day, f.[install_dt], a.[event_date]) = 1
GROUP BY f.[install_dt];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Activity (
    player_id INT,
    device_id INT,
    event_date DATE,
    games_played INT
);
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
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 3, '2016-06-25', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2016-03-01', 0);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 4, '2016-07-03', 5);
```

```testcase:001-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-03-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 2, '2016-03-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 3, '2016-06-25', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2016-03-01', 0);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 4, '2016-07-03', 5);
```

```testcase:002-sample:sample:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2020-01-02', 3);
```

```testcase:002-sample:sample:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2020-01-02', 3);
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (10, 1, '2020-05-10', 1);
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (10, 1, '2020-05-10', 1);
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-03', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-15', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-04', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-05-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-05-02', 5);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-03', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-15', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-04', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-05-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-05-02', 5);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-05', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-03', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-15', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-16', 3);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-05', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-03', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-15', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-16', 3);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-04', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-01', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-05', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-03', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-01', 6);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-04', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-01', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-05', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-03', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-01', 6);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-16', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-01', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-02', 4);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-16', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-01', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-02', 4);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-01', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-03', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-18', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-16', 6);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-01', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-03', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-18', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-16', 6);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-03', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-04', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-05', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-15', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-18', 3);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-03', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-04', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-05', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-15', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-18', 3);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-04', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-05', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-02', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-16', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-06-15', 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-04', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-05', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-02', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-16', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-06-15', 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-18', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-02', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-03', 4);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-18', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-02', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-03', 4);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-03', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-15', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-16', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-03', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-05', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-18', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2018-05-01', 2);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-03', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-15', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-16', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-03', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-05', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-18', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2018-05-01', 2);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-03', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-03', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-03', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-06-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-06-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-05-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-05-04', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-06-15', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2018-06-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2018-06-02', 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-03', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-03', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-03', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-06-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-06-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-05-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-05-04', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-06-15', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2018-06-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2018-06-02', 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-18', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-02', 8);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-18', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-02', 8);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-04', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-02', 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-04', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-02', 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-16', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-15', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-16', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-04', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 7);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-16', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-15', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-16', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-04', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 7);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-05', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 9);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-05', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 9);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-18', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-01', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 2);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-18', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-01', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 2);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-01', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-15', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-16', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-03', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-04', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-06-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-06-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2018-06-15', 10);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-01', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-15', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-16', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-03', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-04', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-06-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-06-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2018-06-15', 10);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-16', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-15', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-16', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-15', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-16', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-02', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-05', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-06-15', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-06-16', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (8, 1, '2018-05-05', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (9, 1, '2018-05-02', 7);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-16', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-15', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-16', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-15', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-16', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-02', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-05', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-06-15', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-06-16', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (8, 1, '2018-05-05', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (9, 1, '2018-05-02', 7);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-02', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-05-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-16', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-04', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-01', 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-02', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-05-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-16', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-04', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-01', 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-06-15', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-06-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-15', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-16', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-06-01', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-16', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-01', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-02', 1);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-06-15', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-06-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-15', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-16', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-06-01', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-16', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-01', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-02', 1);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-01', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-02', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-02', 6);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-05-04', 10);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-01', 2);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-15', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-16', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-01', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-04', 5);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-01', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-02', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-02', 6);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-05-04', 10);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-01', 2);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-15', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-16', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-01', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-04', 5);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (1, 1, '2018-05-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-02', 3);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (2, 1, '2018-05-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (3, 1, '2018-06-04', 1);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-01', 9);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (4, 1, '2018-06-04', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-02', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (5, 1, '2018-05-03', 7);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-01', 4);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (6, 1, '2018-06-02', 5);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-01', 8);
INSERT INTO Activity (player_id, device_id, event_date, games_played) VALUES (7, 1, '2018-05-02', 7);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (1, 1, '2018-05-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-02', 3);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (2, 1, '2018-05-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (3, 1, '2018-06-04', 1);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-01', 9);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (4, 1, '2018-06-04', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-02', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (5, 1, '2018-05-03', 7);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-01', 4);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (6, 1, '2018-06-02', 5);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-01', 8);
INSERT INTO [Activity] ([player_id], [device_id], [event_date], [games_played]) VALUES (7, 1, '2018-05-02', 7);
```
