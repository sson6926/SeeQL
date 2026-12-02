---
title: "Lần đăng nhập gần nhất trong năm 2020"
slug: "lan-dang-nhap-gan-nhat-trong-nam-2020"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["GROUP BY", "AGGREGATION", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Logins`

| Column Name | Type |
| :--- | :--- |
| user_id | int |
| time_stamp | datetime |

`(user_id, time_stamp)` là khóa chính (kết hợp các cột có giá trị duy nhất) của bảng này.  
Mỗi dòng lưu thông tin về thời điểm đăng nhập của người dùng `user_id`.

Viết giải pháp SQL để tìm thời điểm đăng nhập gần đây nhất (`last_stamp`) trong năm **2020** của mỗi người dùng.  
Những người dùng không có lần đăng nhập nào trong năm 2020 sẽ **không được đưa vào** kết quả.

Trả về bảng kết quả gồm: `user_id`, `last_stamp` theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Logins`:

| user_id | time_stamp |
| :--- | :--- |
| 6 | 2020-06-30 15:06:07 |
| 6 | 2021-04-21 14:06:06 |
| 6 | 2019-03-07 00:18:15 |
| 8 | 2020-02-01 05:10:53 |
| 8 | 2020-12-30 00:46:11 |
| 2 | 2020-01-16 02:49:50 |
| 2 | 2019-08-25 07:59:08 |
| 14 | 2019-07-14 09:00:00 |

#### Kết quả đầu ra (Output):

| user_id | last_stamp |
| :--- | :--- |
| 6 | 2020-06-30 15:06:07 |
| 8 | 2020-12-30 00:46:11 |
| 2 | 2020-01-16 02:49:50 |

#### Giải thích:

- Người dùng `6` có lần đăng nhập vào năm 2020 tại thời điểm `2020-06-30 15:06:07` (lần đăng nhập năm 2021 không được tính).
- Người dùng `8` đăng nhập hai lần trong năm 2020, lần muộn nhất là `2020-12-30 00:46:11`.
- Người dùng `2` đăng nhập một lần trong năm 2020 vào lúc `2020-01-16 02:49:50`.
- Người dùng `14` chỉ đăng nhập vào năm 2019, không có lần nào trong năm 2020 nên không xuất hiện trong bảng kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT
    user_id,
    MAX(time_stamp) AS last_stamp
FROM Logins
WHERE time_stamp >= '2020-01-01 00:00:00' AND time_stamp < '2021-01-01 00:00:00'
GROUP BY user_id;
```

```sql:solution:mssql
SELECT
    [user_id],
    MAX([time_stamp]) AS last_stamp
FROM [Logins]
WHERE [time_stamp] >= '2020-01-01 00:00:00' AND [time_stamp] < '2021-01-01 00:00:00'
GROUP BY [user_id];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Logins (
    user_id INT,
    time_stamp DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Logins')
CREATE TABLE [Logins] (
    [user_id] INT,
    [time_stamp] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2020-06-30 15:06:07');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2021-04-21 14:06:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-03-07 00:18:15');
INSERT INTO Logins (user_id, time_stamp) VALUES ('8', '2020-02-01 05:10:53');
INSERT INTO Logins (user_id, time_stamp) VALUES ('8', '2020-12-30 00:46:11');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-01-16 02:49:50');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-08-25 07:59:08');
INSERT INTO Logins (user_id, time_stamp) VALUES ('14', '2019-07-14 09:00:00');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2020-06-30 15:06:07');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2021-04-21 14:06:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-03-07 00:18:15');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('8', '2020-02-01 05:10:53');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('8', '2020-12-30 00:46:11');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-01-16 02:49:50');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-08-25 07:59:08');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('14', '2019-07-14 09:00:00');
```

```testcase:002-sample:sample:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-01-01 00:00:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-12-31 23:59:59');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-01-01 00:00:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-12-31 23:59:59');
```

```testcase:003-sample:sample:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-12-31 23:59:59');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-01-01 00:00:00');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-12-31 23:59:59');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-01-01 00:00:00');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-12-14 02:31:14');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-11-11 18:30:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-04-03 21:26:51');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-12-14 02:31:14');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-11-11 18:30:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-04-03 21:26:51');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-01-22 13:33:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-02-16 21:45:56');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-05-20 04:33:17');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-03-10 17:38:48');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-02-13 04:09:44');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-06-04 20:35:46');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-03-10 06:33:12');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-12-15 19:34:11');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-03-20 06:17:06');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-01-22 13:33:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-02-16 21:45:56');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-05-20 04:33:17');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-03-10 17:38:48');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-02-13 04:09:44');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-06-04 20:35:46');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-03-10 06:33:12');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-12-15 19:34:11');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-03-20 06:17:06');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-03-24 22:59:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-07-05 10:03:19');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-02-13 13:37:38');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-02-10 02:18:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-09-26 23:38:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-08-21 19:02:17');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-03-12 09:49:48');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-03-24 22:59:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-07-05 10:03:19');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-02-13 13:37:38');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-02-10 02:18:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-09-26 23:38:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-08-21 19:02:17');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-03-12 09:49:48');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-12-06 00:51:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-02-08 13:52:42');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-02-27 16:56:47');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-04-05 14:05:43');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-06-03 12:59:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-11-04 17:05:39');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-04-08 20:58:53');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-10-22 13:53:05');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2021-06-06 01:44:28');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-09-19 21:27:23');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-12-06 00:51:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-02-08 13:52:42');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-02-27 16:56:47');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-04-05 14:05:43');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-06-03 12:59:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-11-04 17:05:39');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-04-08 20:58:53');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-10-22 13:53:05');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2021-06-06 01:44:28');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-09-19 21:27:23');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-01-16 03:05:57');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-07-13 23:38:46');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-03-08 15:14:49');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-07-13 12:38:08');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-09-08 17:42:48');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-06-09 07:31:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-11-05 01:31:17');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-09-27 12:48:25');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-08-15 22:38:52');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-06-01 10:36:41');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2020-07-25 15:22:13');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-01-08 14:56:07');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2020-12-12 00:14:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-03-09 09:40:28');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-01-16 03:05:57');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-07-13 23:38:46');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-03-08 15:14:49');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-07-13 12:38:08');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-09-08 17:42:48');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-06-09 07:31:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-11-05 01:31:17');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-09-27 12:48:25');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-08-15 22:38:52');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-06-01 10:36:41');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2020-07-25 15:22:13');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-01-08 14:56:07');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2020-12-12 00:14:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-03-09 09:40:28');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-11-27 21:03:09');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-07-27 23:40:42');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-02-01 06:15:34');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-02-13 06:25:27');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-07-22 06:32:22');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-08-13 01:00:21');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-11-27 21:03:09');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-07-27 23:40:42');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-02-01 06:15:34');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-02-13 06:25:27');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-07-22 06:32:22');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-08-13 01:00:21');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-07-25 14:49:31');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-08-18 04:14:56');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-10-13 06:59:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-09-25 23:07:21');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-09-22 04:19:44');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-04-12 03:11:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-01-13 20:20:46');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2021-06-28 13:09:46');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-05-15 15:42:43');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-02-09 19:38:42');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-02-14 14:50:35');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-07-25 14:49:31');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-08-18 04:14:56');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-10-13 06:59:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-09-25 23:07:21');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-09-22 04:19:44');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-04-12 03:11:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-01-13 20:20:46');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2021-06-28 13:09:46');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-05-15 15:42:43');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-02-09 19:38:42');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-02-14 14:50:35');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-10-12 16:35:13');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-12-27 05:55:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-02-06 12:41:48');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-08-08 07:43:14');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-09-28 19:30:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-12-24 18:59:32');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-01-09 14:50:35');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-11-18 03:49:50');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-11-08 10:41:04');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-05-19 23:56:28');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-01-03 15:04:56');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-07-12 01:43:45');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-03-15 15:14:02');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-10-12 16:35:13');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-12-27 05:55:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-02-06 12:41:48');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-08-08 07:43:14');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-09-28 19:30:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-12-24 18:59:32');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-01-09 14:50:35');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-11-18 03:49:50');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-11-08 10:41:04');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-05-19 23:56:28');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-01-03 15:04:56');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-07-12 01:43:45');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-03-15 15:14:02');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-12-24 13:37:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-11-06 20:34:32');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-02-20 18:33:23');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-11-04 22:48:08');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-05-24 09:32:55');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-10-06 00:19:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-11-13 22:44:27');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-10-08 20:25:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-06-25 05:00:28');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-02-08 22:39:23');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2019-01-14 21:03:27');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2021-02-03 19:45:37');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-06-13 22:26:34');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2019-06-19 02:05:55');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-12-24 13:37:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-11-06 20:34:32');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-02-20 18:33:23');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-11-04 22:48:08');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-05-24 09:32:55');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-10-06 00:19:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-11-13 22:44:27');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-10-08 20:25:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-06-25 05:00:28');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-02-08 22:39:23');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2019-01-14 21:03:27');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2021-02-03 19:45:37');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-06-13 22:26:34');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2019-06-19 02:05:55');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-05-08 10:34:45');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-08-01 17:00:11');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-01-12 00:01:57');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-08-08 20:15:10');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-02-08 02:22:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-04-28 19:32:05');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2021-12-04 20:17:21');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-05-06 21:41:13');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-08-27 19:40:22');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-02-14 12:05:14');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-01-28 04:10:25');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2019-05-23 11:10:04');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2020-10-25 14:44:59');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2021-08-24 22:21:57');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2020-11-27 17:20:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-08-11 00:46:49');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-05-08 10:34:45');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-08-01 17:00:11');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-01-12 00:01:57');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-08-08 20:15:10');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-02-08 02:22:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-04-28 19:32:05');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2021-12-04 20:17:21');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-05-06 21:41:13');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-08-27 19:40:22');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-02-14 12:05:14');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-01-28 04:10:25');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2019-05-23 11:10:04');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2020-10-25 14:44:59');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2021-08-24 22:21:57');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2020-11-27 17:20:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-08-11 00:46:49');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-07-14 20:11:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-12-09 19:49:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-06-10 00:51:44');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-11-19 01:23:13');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-01-11 15:52:07');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-12-03 23:09:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-12-03 16:04:53');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-07-14 20:11:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-12-09 19:49:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-06-10 00:51:44');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-11-19 01:23:13');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-01-11 15:52:07');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-12-03 23:09:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-12-03 16:04:53');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-11-10 06:03:29');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-07-03 11:00:56');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-09-06 13:20:11');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-06-15 22:30:05');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-02-03 10:10:44');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-12-06 22:06:49');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-12-17 00:25:09');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-11-10 06:03:29');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-07-03 11:00:56');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-09-06 13:20:11');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-06-15 22:30:05');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-02-03 10:10:44');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-12-06 22:06:49');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-12-17 00:25:09');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-11-05 13:54:17');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-06-09 12:33:41');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-10-18 01:31:43');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2021-08-15 07:28:16');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-04-05 18:36:08');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-12-20 15:50:10');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-05-02 22:57:16');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-10-14 07:06:49');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-11-05 13:54:17');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-06-09 12:33:41');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-10-18 01:31:43');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2021-08-15 07:28:16');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-04-05 18:36:08');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-12-20 15:50:10');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-05-02 22:57:16');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-10-14 07:06:49');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-01-20 14:19:41');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-10-18 08:32:18');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-08-24 18:30:50');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-09-21 06:12:53');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-07-19 19:20:17');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-11-10 04:15:59');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-09-08 04:31:12');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-10-15 13:02:02');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-11-23 03:10:38');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-01-25 21:46:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-10-04 05:23:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-01-27 11:57:34');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-09-24 20:00:00');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-01-08 13:57:13');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-01-08 14:39:43');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-01-20 14:19:41');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-10-18 08:32:18');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-08-24 18:30:50');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-09-21 06:12:53');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-07-19 19:20:17');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-11-10 04:15:59');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-09-08 04:31:12');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-10-15 13:02:02');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-11-23 03:10:38');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-01-25 21:46:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-10-04 05:23:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-01-27 11:57:34');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-09-24 20:00:00');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-01-08 13:57:13');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-01-08 14:39:43');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-05-04 13:05:30');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-02-25 14:28:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-01-01 22:40:43');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-09-06 00:42:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-12-11 03:48:13');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-10-24 01:07:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-11-19 17:24:22');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-01-03 03:05:45');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-10-01 02:04:04');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-04-16 16:28:28');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2021-11-21 09:52:48');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2021-07-23 11:42:59');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-06-19 14:41:07');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2021-01-21 01:45:56');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2020-05-04 17:26:22');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-05-04 13:05:30');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-02-25 14:28:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-01-01 22:40:43');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-09-06 00:42:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-12-11 03:48:13');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-10-24 01:07:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-11-19 17:24:22');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-01-03 03:05:45');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-10-01 02:04:04');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-04-16 16:28:28');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2021-11-21 09:52:48');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2021-07-23 11:42:59');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-06-19 14:41:07');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2021-01-21 01:45:56');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2020-05-04 17:26:22');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-10-22 15:10:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-02-25 04:38:07');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-11-13 10:51:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-11-07 08:59:33');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-05-10 12:35:35');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-04-14 14:54:01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-10-22 15:10:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-02-25 04:38:07');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-11-13 10:51:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-11-07 08:59:33');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-05-10 12:35:35');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-04-14 14:54:01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-11-03 21:52:21');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-04-08 18:43:26');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-04-16 05:57:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-10-24 16:34:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-04-12 14:08:28');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-11-03 21:52:21');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-04-08 18:43:26');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-04-16 05:57:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-10-24 16:34:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-04-12 14:08:28');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-06-25 18:08:23');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-03-05 04:21:31');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2019-05-23 12:18:20');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-06-24 00:31:24');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-05-04 19:29:09');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2021-01-25 22:02:10');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-03-10 23:16:52');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-02-11 06:06:52');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-02-10 18:27:54');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-02-19 22:52:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-09-27 16:19:54');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-05-26 10:56:04');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2019-02-02 17:24:23');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-06-25 18:08:23');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-03-05 04:21:31');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2019-05-23 12:18:20');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-06-24 00:31:24');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-05-04 19:29:09');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2021-01-25 22:02:10');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-03-10 23:16:52');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-02-11 06:06:52');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-02-10 18:27:54');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-02-19 22:52:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-09-27 16:19:54');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-05-26 10:56:04');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2019-02-02 17:24:23');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-09-23 00:30:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-01-02 05:04:49');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2019-08-04 18:07:40');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-10-13 00:17:41');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-05-27 03:17:03');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-11-11 03:27:17');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-11-23 02:02:19');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-02-01 02:02:06');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2021-11-03 14:17:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2021-01-05 19:58:15');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-07-27 04:25:43');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-09-23 00:30:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-01-02 05:04:49');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2019-08-04 18:07:40');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-10-13 00:17:41');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-05-27 03:17:03');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-11-11 03:27:17');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-11-23 02:02:19');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-02-01 02:02:06');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2021-11-03 14:17:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2021-01-05 19:58:15');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-07-27 04:25:43');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-12-05 19:48:53');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-03-13 18:53:44');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2020-12-19 15:38:45');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-06-24 02:45:37');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-11-11 15:24:09');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2020-12-12 21:46:49');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-03-02 15:17:43');
INSERT INTO Logins (user_id, time_stamp) VALUES ('3', '2019-09-11 03:53:47');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-10-15 08:55:54');
INSERT INTO Logins (user_id, time_stamp) VALUES ('4', '2020-03-28 08:13:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-01-12 00:47:35');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-09-14 16:45:01');
INSERT INTO Logins (user_id, time_stamp) VALUES ('5', '2020-08-18 20:42:28');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-08-26 19:54:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('6', '2019-06-23 17:18:16');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-12-05 19:48:53');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-03-13 18:53:44');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2020-12-19 15:38:45');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-06-24 02:45:37');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-11-11 15:24:09');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2020-12-12 21:46:49');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-03-02 15:17:43');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('3', '2019-09-11 03:53:47');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-10-15 08:55:54');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('4', '2020-03-28 08:13:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-01-12 00:47:35');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-09-14 16:45:01');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('5', '2020-08-18 20:42:28');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-08-26 19:54:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('6', '2019-06-23 17:18:16');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2020-01-25 20:26:10');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-03-03 13:45:35');
INSERT INTO Logins (user_id, time_stamp) VALUES ('1', '2021-09-18 19:28:25');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-01-22 00:25:02');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-05-12 11:30:51');
INSERT INTO Logins (user_id, time_stamp) VALUES ('2', '2021-09-26 06:36:18');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2020-01-25 20:26:10');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-03-03 13:45:35');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('1', '2021-09-18 19:28:25');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-01-22 00:25:02');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-05-12 11:30:51');
INSERT INTO [Logins] ([user_id], [time_stamp]) VALUES ('2', '2021-09-26 06:36:18');
```
