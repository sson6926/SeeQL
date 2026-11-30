---
title: "Danh hiệu Grand Slam"
slug: "danh-hieu-grand-slam"
difficulty: "MEDIUM"
questionType: "QUERY"
status: "DRAFT"
timeLimit: 1000
memoryLimit: 256
topics: ["JOIN", "GROUP BY", "AGGREGATION"]
supportedDialects: ["MYSQL", "MSSQL"]
---
## Mô tả đề bài

Bảng: `Players`

| Column Name | Type |
| :--- | :--- |
| player_id | int |
| player_name | varchar |

`player_id` là khóa chính của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh và tên của một tay vợt quần vợt.

Bảng: `Championships`

| Column Name | Type |
| :--- | :--- |
| year | int |
| Wimbledon | int |
| Fr_open | int |
| US_open | int |
| Au_open | int |

`year` là khóa chính của bảng này.  
Mỗi dòng trong bảng này chứa mã định danh của các tay vợt đã vô địch từng giải đấu thuộc hệ thống Grand Slam (Wimbledon, Roland Garros/Fr_open, US Open, Australian Open) trong năm đó.

Viết giải pháp SQL để báo cáo số lượng danh hiệu Grand Slam mà mỗi tay vợt đã giành được (`grand_slams_count`). Không bao gồm những tay vợt không giành được bất kỳ danh hiệu nào trong kết quả.

Trả về bảng kết quả theo **thứ tự bất kỳ**.

---

### Ví dụ minh họa (Example 1)

#### Dữ liệu đầu vào (Input):

Bảng `Players`:

| player_id | player_name |
| :--- | :--- |
| 1 | Nadal |
| 2 | Federer |
| 3 | Novak |

Bảng `Championships`:

| year | Wimbledon | Fr_open | US_open | Au_open |
| :--- | :--- | :--- | :--- | :--- |
| 2018 | 1 | 1 | 1 | 1 |
| 2019 | 1 | 1 | 2 | 2 |
| 2020 | 2 | 1 | 2 | 2 |

#### Kết quả đầu ra (Output):

| player_id | player_name | grand_slams_count |
| :--- | :--- | :--- |
| 2 | Federer | 5 |
| 1 | Nadal | 7 |

#### Giải thích:

- Tay vợt 1 (Nadal) giành 7 danh hiệu: Wimbledon (2018, 2019), Fr_open (2018, 2019, 2020), US_open (2018), và Au_open (2018).
- Tay vợt 2 (Federer) giành 5 danh hiệu: Wimbledon (2020), US_open (2019, 2020), và Au_open (2019, 2020).
- Tay vợt 3 (Novak) không giành danh hiệu nào trong các năm trên nên không xuất hiện trong kết quả.

```sql:starter:mysql
# Viết câu truy vấn MySQL của bạn bên dưới
```

```sql:starter:mssql
-- Viết câu truy vấn T-SQL (MSSQL) của bạn bên dưới
```

```sql:solution:mysql
WITH T AS (
    SELECT Wimbledon AS player_id FROM Championships
    UNION ALL
    SELECT Fr_open AS player_id FROM Championships
    UNION ALL
    SELECT US_open AS player_id FROM Championships
    UNION ALL
    SELECT Au_open AS player_id FROM Championships
)
SELECT p.player_id, p.player_name, COUNT(*) AS grand_slams_count
FROM T
JOIN Players p ON T.player_id = p.player_id
GROUP BY p.player_id, p.player_name;
```

```sql:solution:mssql
WITH T AS (
    SELECT [Wimbledon] AS player_id FROM [Championships]
    UNION ALL
    SELECT [Fr_open] AS player_id FROM [Championships]
    UNION ALL
    SELECT [US_open] AS player_id FROM [Championships]
    UNION ALL
    SELECT [Au_open] AS player_id FROM [Championships]
)
SELECT p.[player_id], p.[player_name], COUNT(*) AS grand_slams_count
FROM T
JOIN [Players] p ON T.player_id = p.[player_id]
GROUP BY p.[player_id], p.[player_name];
```

## Cấu trúc bảng (Schema)

```sql:schema:mysql
CREATE TABLE IF NOT EXISTS Players (
    player_id INT,
    player_name VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS Championships (
    year INT,
    Wimbledon INT,
    Fr_open INT,
    US_open INT,
    Au_open INT
);
```

```sql:schema:mssql
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Players')
CREATE TABLE [Players] (
    [player_id] INT,
    [player_name] VARCHAR(20)
);

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'Championships')
CREATE TABLE [Championships] (
    [year] INT,
    [Wimbledon] INT,
    [Fr_open] INT,
    [US_open] INT,
    [Au_open] INT
);
```

## Bộ kiểm thử (Testcases)

```testcase:001-sample:sample:mysql
insert into Players (player_id, player_name) values ('1', 'Nadal');

insert into Players (player_id, player_name) values ('2', 'Federer');

insert into Players (player_id, player_name) values ('3', 'Novak');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2018', '1', '1', '1', '1');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2019', '1', '1', '2', '2');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2020', '2', '1', '2', '2');
```

```testcase:001-sample:sample:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES ('1', 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('2', 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('3', 'Novak');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2018', '1', '1', '1', '1');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2019', '1', '1', '2', '2');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2020', '2', '1', '2', '2');
```

```testcase:002-sample:sample:mysql
insert into Players (player_id, player_name) values ('1', 'Nadal');

insert into Players (player_id, player_name) values ('1', 'Nadal');

insert into Players (player_id, player_name) values ('2', 'Federer');

insert into Players (player_id, player_name) values ('2', 'Federer');

insert into Players (player_id, player_name) values ('3', 'Novak');

insert into Players (player_id, player_name) values ('3', 'Novak');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2018', '1', '1', '1', '1');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2018', '1', '1', '1', '1');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2019', '1', '1', '2', '2');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2019', '1', '1', '2', '2');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2020', '2', '1', '2', '2');

insert into Championships (year, Wimbledon, Fr_open, US_open, Au_open) values ('2020', '2', '1', '2', '2');
```

```testcase:002-sample:sample:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES ('1', 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('1', 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('2', 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('2', 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('3', 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES ('3', 'Novak');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2018', '1', '1', '1', '1');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2018', '1', '1', '1', '1');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2019', '1', '1', '2', '2');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2019', '1', '1', '2', '2');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2020', '2', '1', '2', '2');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES ('2020', '2', '1', '2', '2');
```

```testcase:003-sample:sample:mysql
insert into Players (player_id, player_name) values ('1', 'Nadal');
```

```testcase:003-sample:sample:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES ('1', 'Nadal');
```

```testcase:004-hidden:hidden:mysql
-- Bảng rỗng không có dữ liệu
```

```testcase:004-hidden:hidden:mssql
-- Bảng rỗng không có dữ liệu
```

```testcase:005-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2021, 1, 2, 3, 4);
```

```testcase:005-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2021, 1, 2, 3, 4);
```

```testcase:006-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Novak');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2021, 1, 1, 1, 1);
```

```testcase:006-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Novak');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2021, 1, 1, 1, 1);
```

```testcase:007-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Unlucky');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2020, 1, 1, 1, 1);
```

```testcase:007-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Unlucky');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2020, 1, 1, 1, 1);
```

```testcase:008-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Nadal');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2008, 2, 2, 1, 1);
```

```testcase:008-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Nadal');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2008, 2, 2, 1, 1);
```

```testcase:009-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'PlayerA');

INSERT INTO Players (player_id, player_name) VALUES (2, 'PlayerB');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2015, 1, 1, 2, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2016, 2, 1, 1, 2);
```

```testcase:009-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'PlayerA');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'PlayerB');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2015, 1, 1, 2, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2016, 2, 1, 1, 2);
```

```testcase:010-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'A');

INSERT INTO Players (player_id, player_name) VALUES (2, 'B');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2020, 1, 1, 2, 2);
```

```testcase:010-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'A');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'B');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2020, 1, 1, 2, 2);
```

```testcase:011-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'P1');

INSERT INTO Players (player_id, player_name) VALUES (2, 'P2');

INSERT INTO Players (player_id, player_name) VALUES (3, 'P3');

INSERT INTO Players (player_id, player_name) VALUES (4, 'P4');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2020, 1, 2, 3, 4);
```

```testcase:011-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'P1');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'P2');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'P3');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'P4');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2020, 1, 2, 3, 4);
```

```testcase:012-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Players (player_id, player_name) VALUES (6, 'Sinner');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2022, 4, 2, 1, 5);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2023, 1, 1, 6, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2024, 1, 3, 4, 5);
```

```testcase:012-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (6, 'Sinner');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2022, 4, 2, 1, 5);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2023, 1, 1, 6, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2024, 1, 3, 4, 5);
```

```testcase:013-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2023, 2, 2, 1, 3);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2024, 1, 3, 3, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2025, 3, 3, 2, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2026, 1, 1, 1, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2027, 1, 1, 2, 4);
```

```testcase:013-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2023, 2, 2, 1, 3);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2024, 1, 3, 3, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2025, 3, 3, 2, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2026, 1, 1, 1, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2027, 1, 1, 2, 4);
```

```testcase:014-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Players (player_id, player_name) VALUES (6, 'Sinner');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2024, 3, 4, 2, 5);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2025, 1, 2, 2, 3);
```

```testcase:014-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (6, 'Sinner');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2024, 3, 4, 2, 5);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2025, 1, 2, 2, 3);
```

```testcase:015-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Players (player_id, player_name) VALUES (6, 'Sinner');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2025, 6, 1, 3, 3);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2026, 6, 5, 3, 5);
```

```testcase:015-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (6, 'Sinner');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2025, 6, 1, 3, 3);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2026, 6, 5, 3, 5);
```

```testcase:016-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2026, 1, 3, 3, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2027, 4, 4, 3, 3);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2028, 3, 1, 4, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2029, 2, 4, 2, 4);
```

```testcase:016-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2026, 1, 3, 3, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2027, 4, 4, 3, 3);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2028, 3, 1, 4, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2029, 2, 4, 2, 4);
```

```testcase:017-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2027, 2, 1, 2, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2028, 2, 2, 4, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2029, 2, 3, 4, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2030, 4, 4, 4, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2031, 4, 4, 2, 3);
```

```testcase:017-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2027, 2, 1, 2, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2028, 2, 2, 4, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2029, 2, 3, 4, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2030, 4, 4, 4, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2031, 4, 4, 2, 3);
```

```testcase:018-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Players (player_id, player_name) VALUES (6, 'Sinner');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2028, 6, 1, 3, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2029, 1, 4, 3, 5);
```

```testcase:018-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (6, 'Sinner');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2028, 6, 1, 3, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2029, 1, 4, 3, 5);
```

```testcase:019-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2029, 2, 1, 1, 3);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2030, 3, 2, 1, 3);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2031, 4, 3, 4, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2032, 4, 2, 2, 3);
```

```testcase:019-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2029, 2, 1, 1, 3);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2030, 3, 2, 1, 3);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2031, 4, 3, 4, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2032, 4, 2, 2, 3);
```

```testcase:020-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2030, 2, 3, 3, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2031, 1, 1, 3, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2032, 3, 1, 3, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2033, 3, 3, 3, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2034, 1, 2, 2, 3);
```

```testcase:020-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2030, 2, 3, 3, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2031, 1, 1, 3, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2032, 3, 1, 3, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2033, 3, 3, 3, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2034, 1, 2, 2, 3);
```

```testcase:021-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2031, 2, 3, 5, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2032, 2, 3, 4, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2033, 3, 4, 3, 2);
```

```testcase:021-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2031, 2, 3, 5, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2032, 2, 3, 4, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2033, 3, 4, 3, 2);
```

```testcase:022-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2032, 3, 2, 1, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2033, 2, 4, 5, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2034, 3, 4, 4, 4);
```

```testcase:022-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2032, 3, 2, 1, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2033, 2, 4, 5, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2034, 3, 4, 4, 4);
```

```testcase:023-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Players (player_id, player_name) VALUES (5, 'Alcaraz');

INSERT INTO Players (player_id, player_name) VALUES (6, 'Sinner');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2033, 2, 4, 1, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2034, 6, 2, 2, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2035, 6, 4, 5, 6);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2036, 2, 3, 4, 2);
```

```testcase:023-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (5, 'Alcaraz');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (6, 'Sinner');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2033, 2, 4, 1, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2034, 6, 2, 2, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2035, 6, 4, 5, 6);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2036, 2, 3, 4, 2);
```

```testcase:024-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Players (player_id, player_name) VALUES (4, 'Murray');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2034, 3, 4, 1, 4);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2035, 2, 4, 4, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2036, 2, 2, 4, 3);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2037, 4, 2, 2, 3);
```

```testcase:024-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (4, 'Murray');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2034, 3, 4, 1, 4);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2035, 2, 4, 4, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2036, 2, 2, 4, 3);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2037, 4, 2, 2, 3);
```

```testcase:025-hidden:hidden:mysql
INSERT INTO Players (player_id, player_name) VALUES (1, 'Nadal');

INSERT INTO Players (player_id, player_name) VALUES (2, 'Federer');

INSERT INTO Players (player_id, player_name) VALUES (3, 'Novak');

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2035, 3, 2, 2, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2036, 2, 2, 1, 1);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2037, 1, 3, 1, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2038, 1, 2, 1, 2);

INSERT INTO Championships (year, Wimbledon, Fr_open, US_open, Au_open) VALUES (2039, 1, 1, 1, 2);
```

```testcase:025-hidden:hidden:mssql
INSERT INTO [Players] ([player_id], [player_name]) VALUES (1, 'Nadal');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (2, 'Federer');

INSERT INTO [Players] ([player_id], [player_name]) VALUES (3, 'Novak');

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2035, 3, 2, 2, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2036, 2, 2, 1, 1);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2037, 1, 3, 1, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2038, 1, 2, 1, 2);

INSERT INTO [Championships] ([year], [Wimbledon], [Fr_open], [US_open], [Au_open]) VALUES (2039, 1, 1, 1, 2);
```
