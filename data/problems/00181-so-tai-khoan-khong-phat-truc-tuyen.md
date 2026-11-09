---
title: "Số tài khoản không phát trực tuyến trong năm 2021"
slug: "so-tai-khoan-khong-phat-truc-tuyen"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---

## Mô tả đề bài

Bảng: `Subscriptions`

| Column Name | Type |
| :--- | :--- |
| account_id | int |
| start_date | date |
| end_date | date |

`account_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này biểu thị ngày bắt đầu (`start_date`) và ngày kết thúc (`end_date`) gói đăng ký dịch vụ của tài khoản có mã `account_id`.

Bảng: `Streams`

| Column Name | Type |
| :--- | :--- |
| session_id | int |
| account_id | int |
| stream_date | date |

`session_id` là khóa chính (cột có các giá trị duy nhất) của bảng này.  
Mỗi dòng của bảng này chứa thông tin về mã tài khoản `account_id` và ngày phát trực tuyến (`stream_date`) của một phiên phát trực tuyến.

Viết một giải pháp SQL để báo cáo số lượng tài khoản đã đăng ký gói dịch vụ trong năm 2021 nhưng **không thực hiện bất kỳ phiên phát trực tuyến nào** trong năm 2021.

Lưu ý:
- Một tài khoản được coi là có đăng ký trong năm 2021 nếu khoảng thời gian đăng ký `[start_date, end_date]` giao nhau với năm 2021 (tức là `start_date <= '2021-12-31'` và `end_date >= '2021-01-01'`).
- Một phiên phát trực tuyến thuộc năm 2021 nếu `stream_date` nằm trong khoảng thời gian từ `2021-01-01` đến `2021-12-31`.

Trả về bảng kết quả với cột `accounts_count`.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Subscriptions`:

| account_id | start_date | end_date |
| :--- | :--- | :--- |
| 9 | 2020-02-18 | 2021-10-30 |
| 3 | 2021-09-21 | 2021-11-13 |
| 11 | 2020-02-28 | 2020-08-18 |
| 13 | 2019-12-01 | 2020-10-18 |
| 4 | 2021-10-26 | 2022-10-25 |

Bảng `Streams`:

| session_id | account_id | stream_date |
| :--- | :--- | :--- |
| 14 | 9 | 2020-05-16 |
| 16 | 3 | 2021-10-27 |
| 18 | 11 | 2020-04-29 |
| 17 | 13 | 2021-08-08 |
| 19 | 4 | 2022-01-01 |

#### Kết quả đầu ra (Output):

| accounts_count |
| :--- |
| 2 |

#### Giải thích:

- Tài khoản 9 có gói đăng ký trong năm 2021 (từ 2020-02-18 đến 2021-10-30) và phiên phát trực tuyến duy nhất diễn ra vào năm 2020 (không có phiên nào năm 2021). Do đó, tài khoản này được tính.
- Tài khoản 3 có gói đăng ký trong năm 2021 và có phát trực tuyến vào năm 2021 (2021-10-27), nên không được tính.
- Tài khoản 11 có gói kết thúc năm 2020 (không đăng ký năm 2021), nên không được tính.
- Tài khoản 13 có gói kết thúc năm 2020 (không đăng ký năm 2021), nên không được tính.
- Tài khoản 4 có gói đăng ký trong năm 2021 và phát trực tuyến vào năm 2022 (không có phiên nào năm 2021). Do đó, tài khoản này được tính.
- Tổng cộng có 2 tài khoản (ID 9 và ID 4) thỏa mãn điều kiện.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT COUNT(DISTINCT s.account_id) AS accounts_count
FROM Subscriptions s
WHERE s.start_date <= '2021-12-31' AND s.end_date >= '2021-01-01'
  AND s.account_id NOT IN (
      SELECT account_id
      FROM Streams
      WHERE stream_date >= '2021-01-01' AND stream_date <= '2021-12-31'
  );
```

```sql:solution:mssql
SELECT COUNT(DISTINCT s.[account_id]) AS accounts_count
FROM [Subscriptions] s
WHERE s.[start_date] <= '2021-12-31' AND s.[end_date] >= '2021-01-01'
  AND s.[account_id] NOT IN (
      SELECT [account_id]
      FROM [Streams]
      WHERE [stream_date] >= '2021-01-01' AND [stream_date] <= '2021-12-31'
  );
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Subscriptions (
    account_id INT,
    start_date DATE,
    end_date DATE
);

CREATE TABLE IF NOT EXISTS Streams (
    session_id INT,
    account_id INT,
    stream_date DATE
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Subscriptions')
CREATE TABLE [Subscriptions] (
    [account_id] INT,
    [start_date] DATE,
    [end_date] DATE
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Streams')
CREATE TABLE [Streams] (
    [session_id] INT,
    [account_id] INT,
    [stream_date] DATE
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (9, '2020-02-18', '2021-10-30');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (3, '2021-09-21', '2021-11-13');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (11, '2020-02-28', '2020-08-18');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (13, '2019-12-01', '2020-10-18');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (4, '2021-10-26', '2022-10-25');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (14, 9, '2020-05-16');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (16, 3, '2021-10-27');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (18, 11, '2020-04-29');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (17, 13, '2021-08-08');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (19, 4, '2022-01-01');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (9, '2020-02-18', '2021-10-30');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (3, '2021-09-21', '2021-11-13');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (11, '2020-02-28', '2020-08-18');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (13, '2019-12-01', '2020-10-18');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (4, '2021-10-26', '2022-10-25');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (14, 9, '2020-05-16');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (16, 3, '2021-10-27');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (18, 11, '2020-04-29');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (17, 13, '2021-08-08');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (19, 4, '2022-01-01');
```

```testcase:002-sample:sample:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (1, '2021-01-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 1, '2021-06-01');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (1, '2021-01-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 1, '2021-06-01');
```

```testcase:003-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:003-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (10, '2021-01-01', '2021-12-31');
```

```testcase:004-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (10, '2021-01-01', '2021-12-31');
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (1, '2020-01-01', '2020-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 1, '2020-05-01');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (1, '2020-01-01', '2020-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 1, '2020-05-01');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (2, '2022-01-01', '2022-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (2, 2, '2022-06-01');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (2, '2022-01-01', '2022-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (2, 2, '2022-06-01');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (3, '2020-06-01', '2021-01-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (3, 3, '2021-01-01');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (3, '2020-06-01', '2021-01-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (3, 3, '2021-01-01');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (4, '2021-12-31', '2022-06-01');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (4, '2021-12-31', '2022-06-01');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (1, '2021-01-01', '2021-06-30');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (2, '2021-07-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (101, 1, '2021-03-15');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (1, '2021-01-01', '2021-06-30');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (2, '2021-07-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (101, 1, '2021-03-15');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (5, '2019-01-01', '2020-01-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 5, '2021-05-01');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (5, '2019-01-01', '2020-01-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 5, '2021-05-01');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (7, '2020-01-01', '2022-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (10, 7, '2020-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (11, 7, '2022-01-01');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (7, '2020-01-01', '2022-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (10, 7, '2020-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (11, 7, '2022-01-01');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (8, '2021-01-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (20, 8, '2021-02-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (21, 8, '2021-03-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (22, 8, '2021-04-01');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (8, '2021-01-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (20, 8, '2021-02-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (21, 8, '2021-03-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (22, 8, '2021-04-01');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (100, '2021-01-01', '2021-02-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (101, '2021-03-01', '2021-04-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (102, '2021-05-01', '2021-06-01');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (100, '2021-01-01', '2021-02-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (101, '2021-03-01', '2021-04-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (102, '2021-05-01', '2021-06-01');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (200, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (201, '2021-01-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (301, 200, '2021-05-10');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (302, 201, '2021-07-20');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (200, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (201, '2021-01-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (301, 200, '2021-05-10');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (302, 201, '2021-07-20');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (300, '2021-01-01', '2021-06-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (401, 300, '2021-01-01');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (300, '2021-01-01', '2021-06-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (401, 300, '2021-01-01');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (301, '2021-06-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (402, 301, '2021-12-31');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (301, '2021-06-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (402, 301, '2021-12-31');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (302, '2020-01-01', '2021-05-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (403, 302, '2020-12-31');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (302, '2020-01-01', '2021-05-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (403, 302, '2020-12-31');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (303, '2021-05-01', '2022-05-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (404, 303, '2022-01-01');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (303, '2021-05-01', '2022-05-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (404, 303, '2022-01-01');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (1, '2018-01-01', '2025-01-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (2, '2019-01-01', '2020-01-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (3, '2022-01-01', '2023-01-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (4, '2021-01-01', '2021-01-02');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 1, '2021-06-15');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (2, 2, '2019-06-15');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (1, '2018-01-01', '2025-01-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (2, '2019-01-01', '2020-01-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (3, '2022-01-01', '2023-01-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (4, '2021-01-01', '2021-01-02');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 1, '2021-06-15');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (2, 2, '2019-06-15');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (50, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (51, '2021-01-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 50, '2021-05-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (2, 50, '2021-05-01');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (50, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (51, '2021-01-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 50, '2021-05-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (2, 50, '2021-05-01');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (999999, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (888888, '2021-01-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 999999, '2020-12-31');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (999999, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (888888, '2021-01-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 999999, '2020-12-31');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (10, '2020-01-01', '2020-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (20, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (30, '2021-06-01', '2022-06-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 20, '2021-10-10');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (10, '2020-01-01', '2020-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (20, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (30, '2021-06-01', '2022-06-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 20, '2021-10-10');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (1, '2015-01-01', '2025-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (2, '2015-01-01', '2025-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 1, '2021-08-01');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (1, '2015-01-01', '2025-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (2, '2015-01-01', '2025-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 1, '2021-08-01');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (1, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (2, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (3, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (4, '2021-01-01', '2021-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (5, '2021-01-01', '2021-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 1, '2021-02-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (2, 2, '2021-03-01');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (3, 3, '2021-04-01');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (1, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (2, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (3, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (4, '2021-01-01', '2021-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (5, '2021-01-01', '2021-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 1, '2021-02-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (2, 2, '2021-03-01');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (3, 3, '2021-04-01');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (10, '2020-11-15', '2021-03-15');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (20, '2021-05-01', '2021-09-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (30, '2021-11-01', '2022-04-01');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (40, '2020-01-01', '2020-12-31');
INSERT INTO Subscriptions (account_id, start_date, end_date) VALUES (50, '2022-01-01', '2022-12-31');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (1, 10, '2020-12-25');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (2, 20, '2021-06-10');
INSERT INTO Streams (session_id, account_id, stream_date) VALUES (3, 30, '2022-02-01');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (10, '2020-11-15', '2021-03-15');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (20, '2021-05-01', '2021-09-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (30, '2021-11-01', '2022-04-01');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (40, '2020-01-01', '2020-12-31');
INSERT INTO [Subscriptions] ([account_id], [start_date], [end_date]) VALUES (50, '2022-01-01', '2022-12-31');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (1, 10, '2020-12-25');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (2, 20, '2021-06-10');
INSERT INTO [Streams] ([session_id], [account_id], [stream_date]) VALUES (3, 30, '2022-02-01');
```
