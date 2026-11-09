---
title: "Phiên người dùng không có quảng cáo"
slug: "phien-nguoi-dung-khong-co-quang-cao"
difficulty: "EASY"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "FILTERING"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Playback`

| Column Name | Type |
| :--- | :--- |
| session_id | int |
| customer_id | int |
| start_time | int |
| end_time | int |

`session_id` là khóa chính của bảng này.  
`customer_id` là mã định danh của khách hàng đang theo dõi phiên này.  
Phiên xem diễn ra trong khoảng thời gian đóng `[start_time, end_time]`.  
Đảm bảo rằng `start_time <= end_time` và không có hai phiên nào của cùng một khách hàng bị trùng lặp thời gian.

Bảng: `Ads`

| Column Name | Type |
| :--- | :--- |
| ad_id | int |
| customer_id | int |
| timestamp | int |

`ad_id` là khóa chính của bảng này.  
`customer_id` là mã định danh của khách hàng xem quảng cáo này.  
`timestamp` là thời điểm quảng cáo được hiển thị.

Viết giải pháp SQL để báo cáo tất cả các mã phiên `session_id` không xuất hiện bất kỳ quảng cáo nào (tức là không có quảng cáo nào của khách hàng đó được hiển thị trong khoảng thời gian từ `start_time` đến `end_time` kể cả hai đầu mút).

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Playback`:

| session_id | customer_id | start_time | end_time |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 1 | 5 |
| 2 | 1 | 15 | 23 |
| 3 | 2 | 10 | 12 |
| 4 | 2 | 17 | 28 |
| 5 | 2 | 2 | 8 |

Bảng `Ads`:

| ad_id | customer_id | timestamp |
| :--- | :--- | :--- |
| 1 | 1 | 5 |
| 2 | 2 | 17 |
| 3 | 2 | 20 |

#### Kết quả đầu ra (Output):

| session_id |
| :--- |
| 2 |
| 3 |
| 5 |

#### Giải thích:

- Quảng cáo 1 hiển thị cho khách hàng 1 tại thời điểm 5, nằm trong phiên 1 (1 đến 5).
- Quảng cáo 2 hiển thị cho khách hàng 2 tại thời điểm 17, nằm trong phiên 4 (17 đến 28).
- Quảng cáo 3 hiển thị cho khách hàng 2 tại thời điểm 20, cũng nằm trong phiên 4.
- Các phiên 2, 3 và 5 không có quảng cáo nào xuất hiện.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT session_id
FROM Playback
WHERE session_id NOT IN (
    SELECT p.session_id
    FROM Playback p
    JOIN Ads a
        ON p.customer_id = a.customer_id
        AND a.timestamp BETWEEN p.start_time AND p.end_time
);
```

```sql:solution:mssql
SELECT [session_id]
FROM [Playback]
WHERE [session_id] NOT IN (
    SELECT p.[session_id]
    FROM [Playback] p
    JOIN [Ads] a
        ON p.[customer_id] = a.[customer_id]
        AND a.[timestamp] BETWEEN p.[start_time] AND p.[end_time]
);
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Playback (
    session_id INT,
    customer_id INT,
    start_time INT,
    end_time INT
);

CREATE TABLE IF NOT EXISTS Ads (
    ad_id INT,
    customer_id INT,
    timestamp INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Playback')
CREATE TABLE [Playback] (
    [session_id] INT,
    [customer_id] INT,
    [start_time] INT,
    [end_time] INT
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Ads')
CREATE TABLE [Ads] (
    [ad_id] INT,
    [customer_id] INT,
    [timestamp] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Playback (session_id, customer_id, start_time, end_time) values ('1', '1', '1', '5');

insert into Playback (session_id, customer_id, start_time, end_time) values ('2', '1', '15', '23');

insert into Playback (session_id, customer_id, start_time, end_time) values ('3', '2', '10', '12');

insert into Playback (session_id, customer_id, start_time, end_time) values ('4', '2', '17', '28');

insert into Playback (session_id, customer_id, start_time, end_time) values ('5', '2', '2', '8');

insert into Ads (ad_id, customer_id, timestamp) values ('1', '1', '5');

insert into Ads (ad_id, customer_id, timestamp) values ('2', '2', '17');

insert into Ads (ad_id, customer_id, timestamp) values ('3', '2', '20');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('1', '1', '1', '5');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('2', '1', '15', '23');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('3', '2', '10', '12');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('4', '2', '17', '28');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('5', '2', '2', '8');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('1', '1', '5');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('2', '2', '17');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('3', '2', '20');
```

```testcase:002-sample:sample:mysql
insert into Playback (session_id, customer_id, start_time, end_time) values ('1', '1', '1', '5');

insert into Playback (session_id, customer_id, start_time, end_time) values ('1', '1', '1', '5');

insert into Playback (session_id, customer_id, start_time, end_time) values ('2', '1', '15', '23');

insert into Playback (session_id, customer_id, start_time, end_time) values ('2', '1', '15', '23');

insert into Playback (session_id, customer_id, start_time, end_time) values ('3', '2', '10', '12');

insert into Playback (session_id, customer_id, start_time, end_time) values ('3', '2', '10', '12');

insert into Playback (session_id, customer_id, start_time, end_time) values ('4', '2', '17', '28');

insert into Playback (session_id, customer_id, start_time, end_time) values ('4', '2', '17', '28');

insert into Playback (session_id, customer_id, start_time, end_time) values ('5', '2', '2', '8');

insert into Playback (session_id, customer_id, start_time, end_time) values ('5', '2', '2', '8');

insert into Ads (ad_id, customer_id, timestamp) values ('1', '1', '5');

insert into Ads (ad_id, customer_id, timestamp) values ('1', '1', '5');

insert into Ads (ad_id, customer_id, timestamp) values ('2', '2', '17');

insert into Ads (ad_id, customer_id, timestamp) values ('2', '2', '17');

insert into Ads (ad_id, customer_id, timestamp) values ('3', '2', '20');

insert into Ads (ad_id, customer_id, timestamp) values ('3', '2', '20');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('1', '1', '1', '5');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('1', '1', '1', '5');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('2', '1', '15', '23');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('2', '1', '15', '23');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('3', '2', '10', '12');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('3', '2', '10', '12');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('4', '2', '17', '28');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('4', '2', '17', '28');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('5', '2', '2', '8');

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('5', '2', '2', '8');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('1', '1', '5');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('1', '1', '5');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('2', '2', '17');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('2', '2', '17');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('3', '2', '20');

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES ('3', '2', '20');
```

```testcase:003-sample:sample:mysql
insert into Playback (session_id, customer_id, start_time, end_time) values ('1', '1', '1', '5');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES ('1', '1', '1', '5');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 10, 20);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 10, 20);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 10, 20);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (101, 1, 15);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 10, 20);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (101, 1, 15);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 10, 20);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (101, 1, 10);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 10, 20);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (101, 1, 10);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 10, 20);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (101, 1, 20);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 10, 20);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (101, 1, 20);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 10, 20);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (101, 1, 9);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (102, 1, 21);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 10, 20);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (101, 1, 9);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (102, 1, 21);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 10, 20);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (101, 2, 15);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 10, 20);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (101, 2, 15);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 0, 10);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 1, 20, 30);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 1, 5);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 0, 10);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 1, 20, 30);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 1, 5);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 19, 37);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 3, 35, 53);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 3, 18, 29);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 3, 4, 9);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 3, 6, 16);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 1, 16, 24);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 1, 34, 40);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (8, 3, 38, 50);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 2, 11);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 3, 63);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 1, 8);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 3, 75);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (5, 3, 28);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (6, 1, 13);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 19, 37);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 3, 35, 53);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 3, 18, 29);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 3, 4, 9);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 3, 6, 16);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 1, 16, 24);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 1, 34, 40);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (8, 3, 38, 50);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 2, 11);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 3, 63);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 1, 8);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 3, 75);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (5, 3, 28);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (6, 1, 13);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 8, 22);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 3, 41, 61);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 2, 4, 9);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 3, 32, 38);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 1, 10, 27);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 1, 43, 58);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 1, 32, 49);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 2, 59);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 3, 27);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 1, 31);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 2, 59);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 8, 22);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 3, 41, 61);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 2, 4, 9);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 3, 32, 38);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 1, 10, 27);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 1, 43, 58);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 1, 32, 49);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 2, 59);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 3, 27);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 1, 31);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 2, 59);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 43, 49);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 3, 38, 55);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 3, 45, 57);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 1, 9, 24);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 1, 20, 37);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 2, 39, 56);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 1, 64);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 2, 35);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 43, 49);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 3, 38, 55);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 3, 45, 57);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 1, 9, 24);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 1, 20, 37);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 2, 39, 56);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 1, 64);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 2, 35);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 2, 15, 29);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 29, 34);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 1, 35, 40);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 3, 5, 20);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 2, 46, 65);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 2, 3, 22);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 69);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 3, 64);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 3, 69);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 2, 26);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 2, 15, 29);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 29, 34);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 1, 35, 40);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 3, 5, 20);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 2, 46, 65);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 2, 3, 22);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 69);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 3, 64);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 3, 69);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 2, 26);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 33, 48);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 1, 21);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 1, 29, 44);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 2, 17, 33);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 2, 25, 43);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 3, 11, 30);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 2, 28, 40);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (8, 3, 24, 30);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 40);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 1, 28);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 33, 48);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 1, 21);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 1, 29, 44);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 2, 17, 33);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 2, 25, 43);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 3, 11, 30);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 2, 28, 40);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (8, 3, 24, 30);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 40);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 1, 28);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 6, 20);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 1, 43, 57);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 2, 31, 49);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 2, 17, 29);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 1, 29, 40);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 1, 44, 60);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 1, 38, 46);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 6);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 2, 16);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 3, 12);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 2, 38);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 6, 20);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 1, 43, 57);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 2, 31, 49);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 2, 17, 29);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 1, 29, 40);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 1, 44, 60);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 1, 38, 46);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 6);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 2, 16);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 3, 12);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 2, 38);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 1, 15);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 1, 20);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 1, 38, 58);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 1, 36, 55);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 74);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 3, 46);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 1, 15);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 1, 20);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 1, 38, 58);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 1, 36, 55);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 74);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 3, 46);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 45, 62);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 48, 65);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 2, 18, 28);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 1, 27, 44);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 2, 5, 25);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 3, 7, 17);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 3, 39, 55);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 14);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 1, 22);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 2, 72);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 3, 1);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (5, 2, 45);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 45, 62);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 48, 65);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 2, 18, 28);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 1, 27, 44);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 2, 5, 25);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 3, 7, 17);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 3, 39, 55);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 14);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 1, 22);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 2, 72);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 3, 1);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (5, 2, 45);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 31, 38);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 25, 39);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 2, 34, 49);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 3, 31, 46);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 1, 21);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 2, 73);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 3, 44);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 1, 71);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (5, 2, 59);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (6, 2, 4);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 31, 38);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 25, 39);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 2, 34, 49);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 3, 31, 46);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 1, 21);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 2, 73);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 3, 44);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 1, 71);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (5, 2, 59);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (6, 2, 4);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 2, 10, 15);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 3, 2, 15);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 3, 24, 42);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 2, 12, 27);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 1, 39, 53);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 3, 15, 30);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 3, 27, 44);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 29);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 1, 27);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 3, 17);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 2, 19);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (5, 3, 8);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 2, 10, 15);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 3, 2, 15);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 3, 24, 42);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 2, 12, 27);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 1, 39, 53);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 3, 15, 30);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 3, 27, 44);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 29);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 1, 27);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 3, 17);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 2, 19);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (5, 3, 8);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 24, 44);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 41, 59);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 1, 39, 51);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 3, 19, 26);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 2, 11, 19);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 1, 50);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 2, 32);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 1, 24);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 24, 44);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 41, 59);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 1, 39, 51);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 3, 19, 26);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 2, 11, 19);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 1, 50);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 2, 32);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 1, 24);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 2, 23, 41);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 3, 36, 54);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 2, 3, 23);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 2, 28, 44);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 2, 14, 34);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 3, 31, 49);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (7, 2, 41, 49);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 3, 28);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 2, 69);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 2, 55);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 1, 69);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (5, 3, 56);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (6, 2, 59);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 2, 23, 41);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 3, 36, 54);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 2, 3, 23);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 2, 28, 44);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 2, 14, 34);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 3, 31, 49);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (7, 2, 41, 49);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 3, 28);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 2, 69);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 2, 55);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 1, 69);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (5, 3, 56);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (6, 2, 59);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 1, 13, 18);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 2, 30, 49);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 1, 18, 23);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 3, 32, 52);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 1, 51);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 1, 27);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 1, 72);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 1, 13, 18);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 2, 30, 49);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 1, 18, 23);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 3, 32, 52);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 1, 51);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 1, 27);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 1, 72);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (1, 3, 11, 28);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (2, 3, 46, 58);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (3, 3, 32, 42);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (4, 2, 38, 50);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (5, 2, 24, 43);

INSERT INTO Playback (session_id, customer_id, start_time, end_time) VALUES (6, 3, 31, 39);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (1, 1, 75);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (2, 2, 45);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (3, 3, 57);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (4, 3, 11);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (5, 2, 51);

INSERT INTO Ads (ad_id, customer_id, timestamp) VALUES (6, 1, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (1, 3, 11, 28);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (2, 3, 46, 58);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (3, 3, 32, 42);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (4, 2, 38, 50);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (5, 2, 24, 43);

INSERT INTO [Playback] ([session_id], [customer_id], [start_time], [end_time]) VALUES (6, 3, 31, 39);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (1, 1, 75);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (2, 2, 45);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (3, 3, 57);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (4, 3, 11);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (5, 2, 51);

INSERT INTO [Ads] ([ad_id], [customer_id], [timestamp]) VALUES (6, 1, 2);
```
