---
title: "Tài khoản Leetflex bị khóa"
slug: "tai-khoan-leetflex-bi-khoa"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "FILTERING", "DATE TIME"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `LogInfo`

| Column Name | Type |
| :--- | :--- |
| account_id | int |
| ip_address | int |
| login | datetime |
| logout | datetime |

Bảng này có thể chứa các dòng trùng lặp.  
Bảng này chứa thông tin về thời điểm đăng nhập (`login`) và đăng xuất (`logout`) của các tài khoản trên nền tảng Leetflex, kèm theo địa chỉ IP (`ip_address`) được sử dụng.  
Đảm bảo rằng thời điểm `logout` luôn sau thời điểm `login`.

Viết giải pháp SQL để tìm `account_id` của các tài khoản cần bị khóa trên Leetflex. Một tài khoản sẽ bị khóa nếu tại một thời điểm bất kỳ, tài khoản đó được đăng nhập đồng thời từ hai địa chỉ IP khác nhau.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `LogInfo`:

| account_id | ip_address | login | logout |
| :--- | :--- | :--- | :--- |
| 1 | 1 | 2021-02-01 09:00:00 | 2021-02-01 09:30:00 |
| 1 | 2 | 2021-02-01 08:00:00 | 2021-02-01 11:30:00 |
| 2 | 6 | 2021-02-01 20:30:00 | 2021-02-01 22:00:00 |
| 2 | 7 | 2021-02-02 20:30:00 | 2021-02-02 22:00:00 |
| 3 | 9 | 2021-02-01 16:00:00 | 2021-02-01 16:59:59 |
| 3 | 13 | 2021-02-01 17:00:00 | 2021-02-01 17:59:59 |
| 4 | 10 | 2021-02-01 16:00:00 | 2021-02-01 17:00:00 |
| 4 | 11 | 2021-02-01 17:00:00 | 2021-02-01 17:59:59 |

#### Kết quả đầu ra (Output):

| account_id |
| :--- |
| 1 |
| 4 |

#### Giải thích:

- Tài khoản 1: hoạt động từ 09:00:00 đến 09:30:00 đồng thời trên cả IP 1 và IP 2 -> bị khóa.
- Tài khoản 2: hoạt động trên 2 IP (6, 7) nhưng vào hai ngày khác nhau nên không bị trùng thời gian.
- Tài khoản 3: hoạt động trên 2 IP nhưng phiên đầu kết thúc lúc 16:59:59 và phiên sau bắt đầu lúc 17:00:00 -> không chồng chéo thời gian.
- Tài khoản 4: phiên đầu kết thúc lúc 17:00:00 trên IP 10 và phiên sau bắt đầu lúc 17:00:00 trên IP 11 -> tại thời điểm chính xác 17:00:00, cả 2 IP đều đang đăng nhập -> bị khóa.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
SELECT DISTINCT a.account_id
FROM LogInfo a
JOIN LogInfo b
    ON a.account_id = b.account_id
    AND a.ip_address != b.ip_address
    AND a.login BETWEEN b.login AND b.logout;
```

```sql:solution:mssql
SELECT DISTINCT a.[account_id]
FROM [LogInfo] a
JOIN [LogInfo] b
    ON a.[account_id] = b.[account_id]
    AND a.[ip_address] != b.[ip_address]
    AND a.[login] BETWEEN b.[login] AND b.[logout];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS LogInfo (
    account_id INT,
    ip_address INT,
    login DATETIME,
    logout DATETIME
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'LogInfo')
CREATE TABLE [LogInfo] (
    [account_id] INT,
    [ip_address] INT,
    [login] DATETIME,
    [logout] DATETIME
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into LogInfo (account_id, ip_address, login, logout) values ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('1', '2', '2021-02-01 08:00:00', '2021-02-01 11:30:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('2', '6', '2021-02-01 20:30:00', '2021-02-01 22:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('2', '7', '2021-02-02 20:30:00', '2021-02-02 22:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('3', '9', '2021-02-01 16:00:00', '2021-02-01 16:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('3', '13', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('4', '10', '2021-02-01 16:00:00', '2021-02-01 17:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('4', '11', '2021-02-01 17:00:00', '2021-02-01 17:59:59');
```

```testcase:001-sample:sample:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '2', '2021-02-01 08:00:00', '2021-02-01 11:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('2', '6', '2021-02-01 20:30:00', '2021-02-01 22:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('2', '7', '2021-02-02 20:30:00', '2021-02-02 22:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('3', '9', '2021-02-01 16:00:00', '2021-02-01 16:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('3', '13', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('4', '10', '2021-02-01 16:00:00', '2021-02-01 17:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('4', '11', '2021-02-01 17:00:00', '2021-02-01 17:59:59');
```

```testcase:002-sample:sample:mysql
insert into LogInfo (account_id, ip_address, login, logout) values ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('1', '2', '2021-02-01 08:00:00', '2021-02-01 11:30:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('1', '2', '2021-02-01 08:00:00', '2021-02-01 11:30:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('2', '6', '2021-02-01 20:30:00', '2021-02-01 22:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('2', '6', '2021-02-01 20:30:00', '2021-02-01 22:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('2', '7', '2021-02-02 20:30:00', '2021-02-02 22:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('2', '7', '2021-02-02 20:30:00', '2021-02-02 22:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('3', '9', '2021-02-01 16:00:00', '2021-02-01 16:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('3', '9', '2021-02-01 16:00:00', '2021-02-01 16:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('3', '13', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('3', '13', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('4', '10', '2021-02-01 16:00:00', '2021-02-01 17:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('4', '10', '2021-02-01 16:00:00', '2021-02-01 17:00:00');

insert into LogInfo (account_id, ip_address, login, logout) values ('4', '11', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

insert into LogInfo (account_id, ip_address, login, logout) values ('4', '11', '2021-02-01 17:00:00', '2021-02-01 17:59:59');
```

```testcase:002-sample:sample:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '2', '2021-02-01 08:00:00', '2021-02-01 11:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '2', '2021-02-01 08:00:00', '2021-02-01 11:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('2', '6', '2021-02-01 20:30:00', '2021-02-01 22:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('2', '6', '2021-02-01 20:30:00', '2021-02-01 22:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('2', '7', '2021-02-02 20:30:00', '2021-02-02 22:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('2', '7', '2021-02-02 20:30:00', '2021-02-02 22:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('3', '9', '2021-02-01 16:00:00', '2021-02-01 16:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('3', '9', '2021-02-01 16:00:00', '2021-02-01 16:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('3', '13', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('3', '13', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('4', '10', '2021-02-01 16:00:00', '2021-02-01 17:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('4', '10', '2021-02-01 16:00:00', '2021-02-01 17:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('4', '11', '2021-02-01 17:00:00', '2021-02-01 17:59:59');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('4', '11', '2021-02-01 17:00:00', '2021-02-01 17:59:59');
```

```testcase:003-sample:sample:mysql
insert into LogInfo (account_id, ip_address, login, logout) values ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');
```

```testcase:003-sample:sample:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES ('1', '1', '2021-02-01 09:00:00', '2021-02-01 09:30:00');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 100, '2021-01-01 10:00:00', '2021-01-01 11:00:00');
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 100, '2021-01-01 10:00:00', '2021-01-01 11:00:00');
```

```testcase:006-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 100, '2021-01-01 10:00:00', '2021-01-01 11:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 100, '2021-01-01 10:30:00', '2021-01-01 11:30:00');
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 100, '2021-01-01 10:00:00', '2021-01-01 11:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 100, '2021-01-01 10:30:00', '2021-01-01 11:30:00');
```

```testcase:007-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 100, '2021-01-01 10:00:00', '2021-01-01 11:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 200, '2021-01-01 11:00:01', '2021-01-01 12:00:00');
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 100, '2021-01-01 10:00:00', '2021-01-01 11:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 200, '2021-01-01 11:00:01', '2021-01-01 12:00:00');
```

```testcase:008-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 10, '2021-01-01 10:00:00', '2021-01-01 11:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 20, '2021-01-01 11:00:00', '2021-01-01 12:00:00');
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 10, '2021-01-01 10:00:00', '2021-01-01 11:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 20, '2021-01-01 11:00:00', '2021-01-01 12:00:00');
```

```testcase:009-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 10, '2021-02-01 08:00:00', '2021-02-01 12:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 20, '2021-02-01 09:00:00', '2021-02-01 10:00:00');
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 10, '2021-02-01 08:00:00', '2021-02-01 12:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 20, '2021-02-01 09:00:00', '2021-02-01 10:00:00');
```

```testcase:010-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-03-01 10:00:00', '2021-03-01 12:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-03-01 11:00:00', '2021-03-01 13:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-03-01 10:00:00', '2021-03-01 10:30:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-03-01 10:30:01', '2021-03-01 11:00:00');
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 1, '2021-03-01 10:00:00', '2021-03-01 12:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-03-01 11:00:00', '2021-03-01 13:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-03-01 10:00:00', '2021-03-01 10:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-03-01 10:30:01', '2021-03-01 11:00:00');
```

```testcase:011-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (5, 1, '2021-04-01 01:00:00', '2021-04-01 05:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (5, 2, '2021-04-01 02:00:00', '2021-04-01 06:00:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (5, 3, '2021-04-01 03:00:00', '2021-04-01 07:00:00');
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (5, 1, '2021-04-01 01:00:00', '2021-04-01 05:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (5, 2, '2021-04-01 02:00:00', '2021-04-01 06:00:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (5, 3, '2021-04-01 03:00:00', '2021-04-01 07:00:00');
```

```testcase:012-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 11:18:00', '2021-05-01 12:28:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 1, '2021-05-01 06:31:00', '2021-05-01 07:41:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 17:42:00', '2021-05-01 18:52:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 10:26:00', '2021-05-01 11:36:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 10:44:00', '2021-05-01 11:54:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 1, '2021-05-01 08:01:00', '2021-05-01 09:11:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 20:36:00', '2021-05-01 21:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 02:17:00', '2021-05-01 03:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 13:40:00', '2021-05-01 14:50:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 12:33:00', '2021-05-01 13:43:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 10:00:00', '2021-05-01 11:10:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 15:15:00', '2021-05-01 16:25:00');
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 11:18:00', '2021-05-01 12:28:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 1, '2021-05-01 06:31:00', '2021-05-01 07:41:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 17:42:00', '2021-05-01 18:52:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 10:26:00', '2021-05-01 11:36:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 10:44:00', '2021-05-01 11:54:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 1, '2021-05-01 08:01:00', '2021-05-01 09:11:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 20:36:00', '2021-05-01 21:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 02:17:00', '2021-05-01 03:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 13:40:00', '2021-05-01 14:50:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 12:33:00', '2021-05-01 13:43:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 10:00:00', '2021-05-01 11:10:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 15:15:00', '2021-05-01 16:25:00');
```

```testcase:013-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 2, '2021-05-01 15:17:00', '2021-05-01 16:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 12:17:00', '2021-05-01 13:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 06:34:00', '2021-05-01 07:44:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 3, '2021-05-01 08:00:00', '2021-05-01 09:10:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 07:34:00', '2021-05-01 08:44:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 12:27:00', '2021-05-01 13:37:00');
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 2, '2021-05-01 15:17:00', '2021-05-01 16:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 12:17:00', '2021-05-01 13:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 06:34:00', '2021-05-01 07:44:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 3, '2021-05-01 08:00:00', '2021-05-01 09:10:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 07:34:00', '2021-05-01 08:44:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 12:27:00', '2021-05-01 13:37:00');
```

```testcase:014-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 3, '2021-05-01 15:32:00', '2021-05-01 16:42:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 10:00:00', '2021-05-01 11:10:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 15:35:00', '2021-05-01 16:45:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 19:05:00', '2021-05-01 20:15:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 11:05:00', '2021-05-01 12:15:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-05-01 09:28:00', '2021-05-01 10:38:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-05-01 00:36:00', '2021-05-01 01:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 18:40:00', '2021-05-01 19:50:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 03:39:00', '2021-05-01 04:49:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 2, '2021-05-01 13:25:00', '2021-05-01 14:35:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 02:12:00', '2021-05-01 03:22:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 06:07:00', '2021-05-01 07:17:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 07:35:00', '2021-05-01 08:45:00');
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 3, '2021-05-01 15:32:00', '2021-05-01 16:42:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 10:00:00', '2021-05-01 11:10:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 15:35:00', '2021-05-01 16:45:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 19:05:00', '2021-05-01 20:15:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 11:05:00', '2021-05-01 12:15:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 1, '2021-05-01 09:28:00', '2021-05-01 10:38:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-05-01 00:36:00', '2021-05-01 01:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 18:40:00', '2021-05-01 19:50:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 03:39:00', '2021-05-01 04:49:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 2, '2021-05-01 13:25:00', '2021-05-01 14:35:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 02:12:00', '2021-05-01 03:22:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 06:07:00', '2021-05-01 07:17:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 07:35:00', '2021-05-01 08:45:00');
```

```testcase:015-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 1, '2021-05-01 07:19:00', '2021-05-01 08:29:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 2, '2021-05-01 01:34:00', '2021-05-01 02:44:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 02:45:00', '2021-05-01 03:55:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 14:39:00', '2021-05-01 15:49:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 02:17:00', '2021-05-01 03:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 03:10:00', '2021-05-01 04:20:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 15:25:00', '2021-05-01 16:35:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 20:31:00', '2021-05-01 21:41:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 19:06:00', '2021-05-01 20:16:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 00:11:00', '2021-05-01 01:21:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 04:13:00', '2021-05-01 05:23:00');
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 1, '2021-05-01 07:19:00', '2021-05-01 08:29:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 2, '2021-05-01 01:34:00', '2021-05-01 02:44:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 02:45:00', '2021-05-01 03:55:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 14:39:00', '2021-05-01 15:49:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 02:17:00', '2021-05-01 03:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 03:10:00', '2021-05-01 04:20:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 15:25:00', '2021-05-01 16:35:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 20:31:00', '2021-05-01 21:41:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 19:06:00', '2021-05-01 20:16:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 00:11:00', '2021-05-01 01:21:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 04:13:00', '2021-05-01 05:23:00');
```

```testcase:016-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 10:37:00', '2021-05-01 11:47:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 3, '2021-05-01 02:11:00', '2021-05-01 03:21:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 04:41:00', '2021-05-01 05:51:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 03:10:00', '2021-05-01 04:20:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 00:28:00', '2021-05-01 01:38:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 07:36:00', '2021-05-01 08:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 06:29:00', '2021-05-01 07:39:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 05:39:00', '2021-05-01 06:49:00');
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 10:37:00', '2021-05-01 11:47:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 3, '2021-05-01 02:11:00', '2021-05-01 03:21:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 04:41:00', '2021-05-01 05:51:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 03:10:00', '2021-05-01 04:20:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 00:28:00', '2021-05-01 01:38:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 07:36:00', '2021-05-01 08:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 06:29:00', '2021-05-01 07:39:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 05:39:00', '2021-05-01 06:49:00');
```

```testcase:017-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 2, '2021-05-01 04:12:00', '2021-05-01 05:22:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-05-01 01:07:00', '2021-05-01 02:17:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 11:32:00', '2021-05-01 12:42:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 04:07:00', '2021-05-01 05:17:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 00:33:00', '2021-05-01 01:43:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 00:37:00', '2021-05-01 01:47:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 04:23:00', '2021-05-01 05:33:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 17:39:00', '2021-05-01 18:49:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-05-01 05:15:00', '2021-05-01 06:25:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 00:04:00', '2021-05-01 01:14:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 01:04:00', '2021-05-01 02:14:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 20:24:00', '2021-05-01 21:34:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-05-01 00:36:00', '2021-05-01 01:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 13:23:00', '2021-05-01 14:33:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 18:40:00', '2021-05-01 19:50:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 04:29:00', '2021-05-01 05:39:00');
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 2, '2021-05-01 04:12:00', '2021-05-01 05:22:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-05-01 01:07:00', '2021-05-01 02:17:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 11:32:00', '2021-05-01 12:42:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 04:07:00', '2021-05-01 05:17:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 00:33:00', '2021-05-01 01:43:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 00:37:00', '2021-05-01 01:47:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 04:23:00', '2021-05-01 05:33:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 17:39:00', '2021-05-01 18:49:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 1, '2021-05-01 05:15:00', '2021-05-01 06:25:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 00:04:00', '2021-05-01 01:14:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 01:04:00', '2021-05-01 02:14:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 20:24:00', '2021-05-01 21:34:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-05-01 00:36:00', '2021-05-01 01:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 13:23:00', '2021-05-01 14:33:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 18:40:00', '2021-05-01 19:50:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 04:29:00', '2021-05-01 05:39:00');
```

```testcase:018-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 20:14:00', '2021-05-01 21:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 20:04:00', '2021-05-01 21:14:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 00:42:00', '2021-05-01 01:52:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 13:02:00', '2021-05-01 14:12:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 12:04:00', '2021-05-01 13:14:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 14:10:00', '2021-05-01 15:20:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 1, '2021-05-01 20:18:00', '2021-05-01 21:28:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 05:00:00', '2021-05-01 06:10:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 18:14:00', '2021-05-01 19:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 10:40:00', '2021-05-01 11:50:00');
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 20:14:00', '2021-05-01 21:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 20:04:00', '2021-05-01 21:14:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 00:42:00', '2021-05-01 01:52:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 13:02:00', '2021-05-01 14:12:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 12:04:00', '2021-05-01 13:14:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 14:10:00', '2021-05-01 15:20:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 1, '2021-05-01 20:18:00', '2021-05-01 21:28:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 05:00:00', '2021-05-01 06:10:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 18:14:00', '2021-05-01 19:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 10:40:00', '2021-05-01 11:50:00');
```

```testcase:019-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 3, '2021-05-01 15:12:00', '2021-05-01 16:22:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 18:03:00', '2021-05-01 19:13:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 06:33:00', '2021-05-01 07:43:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 13:17:00', '2021-05-01 14:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 2, '2021-05-01 10:32:00', '2021-05-01 11:42:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 02:36:00', '2021-05-01 03:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 13:26:00', '2021-05-01 14:36:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 15:33:00', '2021-05-01 16:43:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 01:27:00', '2021-05-01 02:37:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 12:25:00', '2021-05-01 13:35:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 18:06:00', '2021-05-01 19:16:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-05-01 05:06:00', '2021-05-01 06:16:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 16:10:00', '2021-05-01 17:20:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 03:30:00', '2021-05-01 04:40:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 14:21:00', '2021-05-01 15:31:00');
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 3, '2021-05-01 15:12:00', '2021-05-01 16:22:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 18:03:00', '2021-05-01 19:13:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 06:33:00', '2021-05-01 07:43:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 13:17:00', '2021-05-01 14:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 2, '2021-05-01 10:32:00', '2021-05-01 11:42:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 02:36:00', '2021-05-01 03:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 13:26:00', '2021-05-01 14:36:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 15:33:00', '2021-05-01 16:43:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 01:27:00', '2021-05-01 02:37:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 12:25:00', '2021-05-01 13:35:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 18:06:00', '2021-05-01 19:16:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 1, '2021-05-01 05:06:00', '2021-05-01 06:16:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 16:10:00', '2021-05-01 17:20:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 03:30:00', '2021-05-01 04:40:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 14:21:00', '2021-05-01 15:31:00');
```

```testcase:020-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 10:31:00', '2021-05-01 11:41:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 08:27:00', '2021-05-01 09:37:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 16:26:00', '2021-05-01 17:36:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-05-01 03:00:00', '2021-05-01 04:10:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 01:24:00', '2021-05-01 02:34:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 08:23:00', '2021-05-01 09:33:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 19:11:00', '2021-05-01 20:21:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 15:25:00', '2021-05-01 16:35:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-05-01 19:40:00', '2021-05-01 20:50:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 19:25:00', '2021-05-01 20:35:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 04:26:00', '2021-05-01 05:36:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 01:18:00', '2021-05-01 02:28:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 00:36:00', '2021-05-01 01:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 06:33:00', '2021-05-01 07:43:00');
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 10:31:00', '2021-05-01 11:41:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 08:27:00', '2021-05-01 09:37:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 16:26:00', '2021-05-01 17:36:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-05-01 03:00:00', '2021-05-01 04:10:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 01:24:00', '2021-05-01 02:34:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 08:23:00', '2021-05-01 09:33:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 19:11:00', '2021-05-01 20:21:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 15:25:00', '2021-05-01 16:35:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-05-01 19:40:00', '2021-05-01 20:50:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 19:25:00', '2021-05-01 20:35:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 04:26:00', '2021-05-01 05:36:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 01:18:00', '2021-05-01 02:28:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 00:36:00', '2021-05-01 01:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 06:33:00', '2021-05-01 07:43:00');
```

```testcase:021-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 15:37:00', '2021-05-01 16:47:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 3, '2021-05-01 06:20:00', '2021-05-01 07:30:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 01:12:00', '2021-05-01 02:22:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 02:14:00', '2021-05-01 03:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 15:43:00', '2021-05-01 16:53:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 16:29:00', '2021-05-01 17:39:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 1, '2021-05-01 13:32:00', '2021-05-01 14:42:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 02:32:00', '2021-05-01 03:42:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 12:35:00', '2021-05-01 13:45:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 02:45:00', '2021-05-01 03:55:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 14:40:00', '2021-05-01 15:50:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 3, '2021-05-01 00:22:00', '2021-05-01 01:32:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 08:03:00', '2021-05-01 09:13:00');
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 15:37:00', '2021-05-01 16:47:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 3, '2021-05-01 06:20:00', '2021-05-01 07:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 01:12:00', '2021-05-01 02:22:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 02:14:00', '2021-05-01 03:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 15:43:00', '2021-05-01 16:53:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 16:29:00', '2021-05-01 17:39:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 1, '2021-05-01 13:32:00', '2021-05-01 14:42:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 02:32:00', '2021-05-01 03:42:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 12:35:00', '2021-05-01 13:45:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 02:45:00', '2021-05-01 03:55:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 14:40:00', '2021-05-01 15:50:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 3, '2021-05-01 00:22:00', '2021-05-01 01:32:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 08:03:00', '2021-05-01 09:13:00');
```

```testcase:022-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 09:09:00', '2021-05-01 10:19:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 14:16:00', '2021-05-01 15:26:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 5, '2021-05-01 08:22:00', '2021-05-01 09:32:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 09:21:00', '2021-05-01 10:31:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 13:35:00', '2021-05-01 14:45:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-05-01 07:05:00', '2021-05-01 08:15:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 07:33:00', '2021-05-01 08:43:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 03:37:00', '2021-05-01 04:47:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 15:32:00', '2021-05-01 16:42:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 07:20:00', '2021-05-01 08:30:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 19:03:00', '2021-05-01 20:13:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 15:19:00', '2021-05-01 16:29:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 05:16:00', '2021-05-01 06:26:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 3, '2021-05-01 17:38:00', '2021-05-01 18:48:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 2, '2021-05-01 01:41:00', '2021-05-01 02:51:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 07:13:00', '2021-05-01 08:23:00');
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 09:09:00', '2021-05-01 10:19:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 14:16:00', '2021-05-01 15:26:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 5, '2021-05-01 08:22:00', '2021-05-01 09:32:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 09:21:00', '2021-05-01 10:31:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 13:35:00', '2021-05-01 14:45:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 1, '2021-05-01 07:05:00', '2021-05-01 08:15:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 07:33:00', '2021-05-01 08:43:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 03:37:00', '2021-05-01 04:47:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 15:32:00', '2021-05-01 16:42:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 07:20:00', '2021-05-01 08:30:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 19:03:00', '2021-05-01 20:13:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 15:19:00', '2021-05-01 16:29:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 05:16:00', '2021-05-01 06:26:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 3, '2021-05-01 17:38:00', '2021-05-01 18:48:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 2, '2021-05-01 01:41:00', '2021-05-01 02:51:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 07:13:00', '2021-05-01 08:23:00');
```

```testcase:023-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 01:17:00', '2021-05-01 02:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 03:05:00', '2021-05-01 04:15:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 16:14:00', '2021-05-01 17:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 13:31:00', '2021-05-01 14:41:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 10:29:00', '2021-05-01 11:39:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 01:21:00', '2021-05-01 02:31:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 1, '2021-05-01 20:10:00', '2021-05-01 21:20:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 1, '2021-05-01 12:31:00', '2021-05-01 13:41:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 03:44:00', '2021-05-01 04:54:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 5, '2021-05-01 12:30:00', '2021-05-01 13:40:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 04:23:00', '2021-05-01 05:33:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 04:30:00', '2021-05-01 05:40:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 00:38:00', '2021-05-01 01:48:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 2, '2021-05-01 05:04:00', '2021-05-01 06:14:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 5, '2021-05-01 11:06:00', '2021-05-01 12:16:00');
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 01:17:00', '2021-05-01 02:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 03:05:00', '2021-05-01 04:15:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 16:14:00', '2021-05-01 17:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 13:31:00', '2021-05-01 14:41:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 10:29:00', '2021-05-01 11:39:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 01:21:00', '2021-05-01 02:31:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 1, '2021-05-01 20:10:00', '2021-05-01 21:20:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 1, '2021-05-01 12:31:00', '2021-05-01 13:41:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 03:44:00', '2021-05-01 04:54:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 5, '2021-05-01 12:30:00', '2021-05-01 13:40:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 04:23:00', '2021-05-01 05:33:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 04:30:00', '2021-05-01 05:40:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 00:38:00', '2021-05-01 01:48:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 2, '2021-05-01 05:04:00', '2021-05-01 06:14:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 5, '2021-05-01 11:06:00', '2021-05-01 12:16:00');
```

```testcase:024-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 1, '2021-05-01 04:14:00', '2021-05-01 05:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (3, 4, '2021-05-01 18:05:00', '2021-05-01 19:15:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 1, '2021-05-01 03:10:00', '2021-05-01 04:20:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 3, '2021-05-01 09:17:00', '2021-05-01 10:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 3, '2021-05-01 08:18:00', '2021-05-01 09:28:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 05:14:00', '2021-05-01 06:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 3, '2021-05-01 00:37:00', '2021-05-01 01:47:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 5, '2021-05-01 05:14:00', '2021-05-01 06:24:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 4, '2021-05-01 18:36:00', '2021-05-01 19:46:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 09:35:00', '2021-05-01 10:45:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 1, '2021-05-01 16:35:00', '2021-05-01 17:45:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 00:17:00', '2021-05-01 01:27:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 3, '2021-05-01 20:06:00', '2021-05-01 21:16:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 18:05:00', '2021-05-01 19:15:00');
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 1, '2021-05-01 04:14:00', '2021-05-01 05:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (3, 4, '2021-05-01 18:05:00', '2021-05-01 19:15:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 1, '2021-05-01 03:10:00', '2021-05-01 04:20:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 3, '2021-05-01 09:17:00', '2021-05-01 10:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 3, '2021-05-01 08:18:00', '2021-05-01 09:28:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 05:14:00', '2021-05-01 06:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 3, '2021-05-01 00:37:00', '2021-05-01 01:47:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 5, '2021-05-01 05:14:00', '2021-05-01 06:24:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 4, '2021-05-01 18:36:00', '2021-05-01 19:46:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 09:35:00', '2021-05-01 10:45:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 1, '2021-05-01 16:35:00', '2021-05-01 17:45:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 00:17:00', '2021-05-01 01:27:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 3, '2021-05-01 20:06:00', '2021-05-01 21:16:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 18:05:00', '2021-05-01 19:15:00');
```

```testcase:025-hidden:hidden:mysql
INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 4, '2021-05-01 15:27:00', '2021-05-01 16:37:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 1, '2021-05-01 06:15:00', '2021-05-01 07:25:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 1, '2021-05-01 18:08:00', '2021-05-01 19:18:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 3, '2021-05-01 16:00:00', '2021-05-01 17:10:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (1, 2, '2021-05-01 05:24:00', '2021-05-01 06:34:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (2, 4, '2021-05-01 12:41:00', '2021-05-01 13:51:00');

INSERT INTO LogInfo (account_id, ip_address, login, logout) VALUES (4, 2, '2021-05-01 16:40:00', '2021-05-01 17:50:00');
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 4, '2021-05-01 15:27:00', '2021-05-01 16:37:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 1, '2021-05-01 06:15:00', '2021-05-01 07:25:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 1, '2021-05-01 18:08:00', '2021-05-01 19:18:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 3, '2021-05-01 16:00:00', '2021-05-01 17:10:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (1, 2, '2021-05-01 05:24:00', '2021-05-01 06:34:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (2, 4, '2021-05-01 12:41:00', '2021-05-01 13:51:00');

INSERT INTO [LogInfo] ([account_id], [ip_address], [login], [logout]) VALUES (4, 2, '2021-05-01 16:40:00', '2021-05-01 17:50:00');
```
